import { NextResponse } from 'next/server';
import { createClient } from '@/lib/supabase/server';
import { createAdminClient } from '@/lib/supabase/admin';
import { revalidateTag } from 'next/cache';
import { z } from 'zod';

const updateZoneSchema = z.object({
  zoneId: z.string().uuid(),
  active: z.boolean().optional(),
  minOrder: z.number().min(0).max(1000000).optional(),
}).refine((data) => data.active !== undefined || data.minOrder !== undefined, {
  message: 'Nothing to update',
});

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

export async function POST(request) {
  try {
    const supabase = await createClient();

    // 1. Authenticate and get user
    const { data: { user }, error: authError } = await supabase.auth.getUser();
    if (authError || !user) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    const role = user.user_metadata?.role || 'user';
    if (role !== 'owner' && role !== 'developer') {
      return NextResponse.json({ error: 'Forbidden' }, { status: 403 });
    }

    // Apply Rate Limiting
    if (isRateLimited(user.id)) {
      return NextResponse.json({ error: 'Too Many Requests. Please wait a minute.' }, { status: 429 });
    }

    // 2. Parse and strictly validate payload with Zod
    const body = await request.json();

    // Convert minOrder to number if it's string (since UI might send string)
    if (typeof body.minOrder === 'string') {
      body.minOrder = parseFloat(body.minOrder);
    }

    const validationResult = updateZoneSchema.safeParse(body);
    if (!validationResult.success) {
      console.warn("Zod validation failed:", validationResult.error);
      return NextResponse.json({ error: 'Invalid input format' }, { status: 400 });
    }

    const { zoneId, active, minOrder } = validationResult.data;

    // 3. Update the zone row through the service role client
    const updates = { updated_at: new Date().toISOString() };
    if (active !== undefined) updates.active = active;
    if (minOrder !== undefined) updates.min_order = minOrder;

    const adminClient = createAdminClient();
    const { data: updated, error: updateError } = await adminClient
      .from('delivery_zones')
      .update(updates)
      .eq('id', zoneId)
      .select('id, district, neighborhood, active, min_order')
      .maybeSingle();

    if (updateError) {
      console.error('Zone update error:', updateError);
      return NextResponse.json({ error: 'Failed to update zone' }, { status: 500 });
    }

    if (!updated) {
      return NextResponse.json({ error: 'Zone not found' }, { status: 404 });
    }

    // Invalidate cached zones so the cart and the public page pick the
    // change up right away
    revalidateTag('delivery-zones', { expire: 0 });

    return NextResponse.json({
      success: true,
      message: 'Zone updated successfully',
      data: {
        zoneId: updated.id,
        district: updated.district,
        neighborhood: updated.neighborhood,
        active: Boolean(updated.active),
        minOrder: Number(updated.min_order) || 0,
      },
    });

  } catch (error) {
    console.error('Update zone error:', error);
    return NextResponse.json({ error: 'Internal Server Error' }, { status: 500 });
  }
}
