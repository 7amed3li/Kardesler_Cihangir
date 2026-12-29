import { NextResponse } from 'next/server';
import { createClient } from '@/lib/supabase/server';
import { createAdminClient } from '@/lib/supabase/admin';
import { revalidatePath, revalidateTag } from 'next/cache';
import { z } from 'zod';
import { foldZoneName } from '@/lib/zoneMatch';
import { MAHALLELER } from '@/lib/mahalleler';

// The only districts the site delivers to (the DELIVERY_DISTRICTS list
// in OrderFlow). New zones can only be created inside one of these;
// Kağıthane is not a delivery district and is rejected.
const DELIVERY_DISTRICTS = ['Beyoğlu', 'Şişli', 'Beşiktaş', 'Fatih'];

// One strict schema per operation. .strict() rejects unknown keys, and
// minOrder is a real JSON number: no string coercion, so a value like
// "12abc" can never slip through as a valid prefix number.
const createZoneSchema = z.object({
  district: z.enum(DELIVERY_DISTRICTS),
  neighborhood: z.string().trim().min(1).max(80).regex(/^[^<>'"\u0000-\u001F\u007F]+$/, "Invalid characters detected"),
  active: z.boolean().optional(),
  minOrder: z.number().int().min(0).max(100000),
}).strict();

const updateZoneSchema = z.object({
  zoneId: z.string().uuid(),
  active: z.boolean().optional(),
  minOrder: z.number().int().min(0).max(100000).optional(),
}).strict().refine((data) => data.active !== undefined || data.minOrder !== undefined, {
  message: 'Nothing to update',
});

const deleteZoneSchema = z.object({
  zoneId: z.string().uuid(),
}).strict();

// Basic in-memory rate limiter (same store as update-price)
// Use globalThis to persist the Map across Next.js dev reloads
const rateLimitMap = globalThis.apiRateLimitMap || new Map();
if (process.env.NODE_ENV !== 'production') globalThis.apiRateLimitMap = rateLimitMap;

function isRateLimited(userId) {
  const now = Date.now();
  const windowMs = 60 * 1000; // 1 minute
  const limit = 50; // max requests per minute

  if (!rateLimitMap.has(userId)) {
    rateLimitMap.set(userId, { count: 1, resetAt: now + windowMs });
    return false;
  }

  const userRecord = rateLimitMap.get(userId);
  if (now > userRecord.resetAt) {
    userRecord.count = 1;
    userRecord.resetAt = now + windowMs;
    return false;
  }

  userRecord.count++;
  if (userRecord.count > limit) {
    return true;
  }

  return false;
}

// Shared gate for every handler, in this order: verified session,
// role check, per-user rate limit. Role and user id come only from the
// verified session object, never from the request. Returns { user } on
// success or { response } with the error to send back.
async function authorize(allowedRoles) {
  const supabase = await createClient();

  const { data: { user }, error: authError } = await supabase.auth.getUser();
  if (authError || !user) {
    return { response: NextResponse.json({ error: 'Unauthorized' }, { status: 401 }) };
  }

  const role = user.user_metadata?.role || 'user';
  if (!allowedRoles.includes(role)) {
    return { response: NextResponse.json({ error: 'Forbidden' }, { status: 403 }) };
  }

  if (isRateLimited(user.id)) {
    return { response: NextResponse.json({ error: 'Too Many Requests. Please wait a minute.' }, { status: 429 }) };
  }

  return { user };
}

// Audit row for a successful mutation. Unlike price_history in
// update-price, a failed history insert fails the whole request: a
// zone change with no audit row is treated as a failed operation,
// because zone minimums and closures decide who can order.
async function writeHistory(adminClient, entry) {
  const { error } = await adminClient.from('delivery_zone_history').insert(entry);
  if (error) {
    console.error('Zone history insert failed:', error);
    return false;
  }
  return true;
}

// Runs only after a mutation and its history row both succeeded.
function revalidateZones() {
  // Pages are static with no timed revalidation and zones render on
  // the delivery-areas and SEO landing pages, so a zone edit purges
  // the zone cache tag plus every page under the root layout.
  revalidateTag('delivery-zones', { expire: 0 });
  revalidatePath('/', 'layout');
  revalidatePath('/api/delivery-zones');
}

function zonePayload(row) {
  return {
    zoneId: row.id,
    district: row.district,
    neighborhood: row.neighborhood,
    active: Boolean(row.active),
    minOrder: Number(row.min_order) || 0,
    note: row.note || null,
  };
}

// CREATE a new zone (owner or developer). The neighborhood must be a
// known name for the district: an entry in the site picker list
// (MAHALLELER) or a panel sub-area name already in the table. A name
// that fold-matches an existing row in the district is a duplicate.
export async function POST(request) {
  try {
    const { user, response } = await authorize(['owner', 'developer']);
    if (response) return response;

    const body = await request.json();
    const validationResult = createZoneSchema.safeParse(body);
    if (!validationResult.success) {
      console.warn("Zod validation failed:", validationResult.error);
      return NextResponse.json({ error: 'Invalid input format' }, { status: 400 });
    }

    const { district, neighborhood, active, minOrder } = validationResult.data;

    const adminClient = createAdminClient();

    const { data: existing, error: listError } = await adminClient
      .from('delivery_zones')
      .select('neighborhood')
      .eq('district', district);

    if (listError) {
      console.error('Zone list error:', listError);
      return NextResponse.json({ error: 'Failed to create zone' }, { status: 500 });
    }

    const foldedNew = foldZoneName(neighborhood);
    const allowedNames = new Set(
      [...(MAHALLELER[district] || []), ...(existing || []).map((row) => row.neighborhood)].map(foldZoneName)
    );
    if (!allowedNames.has(foldedNew)) {
      return NextResponse.json({ error: 'Invalid input format' }, { status: 400 });
    }

    const duplicate = (existing || []).some((row) => foldZoneName(row.neighborhood) === foldedNew);
    if (duplicate) {
      return NextResponse.json({ error: 'Zone already exists' }, { status: 409 });
    }

    const { data: created, error: insertError } = await adminClient
      .from('delivery_zones')
      .insert({
        district,
        neighborhood,
        active: active !== undefined ? active : true,
        min_order: minOrder,
      })
      .select('id, district, neighborhood, active, min_order, note')
      .single();

    if (insertError) {
      // Unique constraint backstop (23505): a race produced the same row
      if (insertError.code === '23505') {
        return NextResponse.json({ error: 'Zone already exists' }, { status: 409 });
      }
      console.error('Zone insert error:', insertError);
      return NextResponse.json({ error: 'Failed to create zone' }, { status: 500 });
    }

    const historyOk = await writeHistory(adminClient, {
      zone_id: created.id,
      district: created.district,
      neighborhood: created.neighborhood,
      action: 'create',
      old_active: null,
      new_active: Boolean(created.active),
      old_min_order: null,
      new_min_order: Number(created.min_order) || 0,
      modified_by: user.id,
    });
    if (!historyOk) {
      return NextResponse.json({ error: 'Internal Server Error' }, { status: 500 });
    }

    revalidateZones();

    return NextResponse.json({
      success: true,
      message: 'Zone created successfully',
      data: zonePayload(created),
    });

  } catch (error) {
    console.error('Create zone error:', error);
    return NextResponse.json({ error: 'Internal Server Error' }, { status: 500 });
  }
}

// UPDATE one zone's active flag and/or minimum (owner or developer).
export async function PATCH(request) {
  try {
    const { user, response } = await authorize(['owner', 'developer']);
    if (response) return response;

    const body = await request.json();
    const validationResult = updateZoneSchema.safeParse(body);
    if (!validationResult.success) {
      console.warn("Zod validation failed:", validationResult.error);
      return NextResponse.json({ error: 'Invalid input format' }, { status: 400 });
    }

    const { zoneId, active, minOrder } = validationResult.data;

    const adminClient = createAdminClient();

    const { data: current, error: fetchError } = await adminClient
      .from('delivery_zones')
      .select('id, district, neighborhood, active, min_order, note')
      .eq('id', zoneId)
      .maybeSingle();

    if (fetchError) {
      console.error('Zone fetch error:', fetchError);
      return NextResponse.json({ error: 'Failed to update zone' }, { status: 500 });
    }

    if (!current) {
      return NextResponse.json({ error: 'Zone not found' }, { status: 404 });
    }

    const updates = { updated_at: new Date().toISOString() };
    if (active !== undefined) updates.active = active;
    if (minOrder !== undefined) updates.min_order = minOrder;

    const { data: updated, error: updateError } = await adminClient
      .from('delivery_zones')
      .update(updates)
      .eq('id', zoneId)
      .select('id, district, neighborhood, active, min_order, note')
      .single();

    if (updateError) {
      console.error('Zone update error:', updateError);
      return NextResponse.json({ error: 'Failed to update zone' }, { status: 500 });
    }

    const historyOk = await writeHistory(adminClient, {
      zone_id: updated.id,
      district: updated.district,
      neighborhood: updated.neighborhood,
      action: 'update',
      old_active: Boolean(current.active),
      new_active: Boolean(updated.active),
      old_min_order: Number(current.min_order) || 0,
      new_min_order: Number(updated.min_order) || 0,
      modified_by: user.id,
    });
    if (!historyOk) {
      return NextResponse.json({ error: 'Internal Server Error' }, { status: 500 });
    }

    revalidateZones();

    return NextResponse.json({
      success: true,
      message: 'Zone updated successfully',
      data: zonePayload(updated),
    });

  } catch (error) {
    console.error('Update zone error:', error);
    return NextResponse.json({ error: 'Internal Server Error' }, { status: 500 });
  }
}

// DELETE one zone (developer only). Day-to-day removal from sale is
// done with active = false; delete exists for rows created in error.
// The history row carries district and neighborhood snapshots and a
// null zone_id, because the zone row it pointed at is gone (the
// foreign key is ON DELETE SET NULL for the same reason).
export async function DELETE(request) {
  try {
    const { user, response } = await authorize(['developer']);
    if (response) return response;

    const body = await request.json();
    const validationResult = deleteZoneSchema.safeParse(body);
    if (!validationResult.success) {
      console.warn("Zod validation failed:", validationResult.error);
      return NextResponse.json({ error: 'Invalid input format' }, { status: 400 });
    }

    const { zoneId } = validationResult.data;

    const adminClient = createAdminClient();

    const { data: current, error: fetchError } = await adminClient
      .from('delivery_zones')
      .select('id, district, neighborhood, active, min_order')
      .eq('id', zoneId)
      .maybeSingle();

    if (fetchError) {
      console.error('Zone fetch error:', fetchError);
      return NextResponse.json({ error: 'Failed to delete zone' }, { status: 500 });
    }

    if (!current) {
      return NextResponse.json({ error: 'Zone not found' }, { status: 404 });
    }

    const { error: deleteError } = await adminClient
      .from('delivery_zones')
      .delete()
      .eq('id', zoneId);

    if (deleteError) {
      console.error('Zone delete error:', deleteError);
      return NextResponse.json({ error: 'Failed to delete zone' }, { status: 500 });
    }

    const historyOk = await writeHistory(adminClient, {
      zone_id: null,
      district: current.district,
      neighborhood: current.neighborhood,
      action: 'delete',
      old_active: Boolean(current.active),
      new_active: null,
      old_min_order: Number(current.min_order) || 0,
      new_min_order: null,
      modified_by: user.id,
    });
    if (!historyOk) {
      return NextResponse.json({ error: 'Internal Server Error' }, { status: 500 });
    }

    revalidateZones();

    return NextResponse.json({
      success: true,
      message: 'Zone deleted successfully',
      data: { zoneId },
    });

  } catch (error) {
    console.error('Delete zone error:', error);
    return NextResponse.json({ error: 'Internal Server Error' }, { status: 500 });
  }
}
