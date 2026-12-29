import { createClient } from '@supabase/supabase-js';
import { unstable_cache } from 'next/cache';

// Fallback district minimums (₺), used only when the delivery_zones
// table is empty or unreachable, so the delivery-areas page can still
// show the district-wide amounts. Mirrors the cart's DISTRICT_MINIMUMS
// in OrderFlow (owner rule 2026-11-26: Beyoğlu ₺400, the rest ₺1,000).
export const DISTRICT_FALLBACK_MINIMUMS = {
  "Beyoğlu": 400,
  "Şişli": 1000,
  "Beşiktaş": 1000,
  "Fatih": 1000,
};

// Fetch directly from supabase. Any failure (table not created yet,
// network error) returns an empty list: callers then fall back to the
// district minimums, exactly like the site behaved before zones existed.
async function fetchZonesFromDb() {
  try {
    const supabase = createClient(
      process.env.NEXT_PUBLIC_SUPABASE_URL,
      process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY
    );
    const { data, error } = await supabase
      .from('delivery_zones')
      .select('district, neighborhood, active, min_order')
      .order('district')
      .order('neighborhood');

    if (error) {
      console.error("Error fetching delivery zones from Supabase:", error);
      return [];
    }
    return (data || []).map((row) => ({
      district: row.district,
      neighborhood: row.neighborhood,
      active: Boolean(row.active),
      minOrder: Number(row.min_order) || 0,
    }));
  } catch (error) {
    console.error("Error in fetchZonesFromDb:", error);
    return [];
  }
}

// Cached with no time expiry, same as menu prices: zones stay frozen
// in the static pages until an admin zone edit invalidates the
// 'delivery-zones' tag on demand, so no timed ISR writes occur.
export const getDeliveryZones = unstable_cache(
  fetchZonesFromDb,
  ['delivery-zones-v1'],
  { tags: ['delivery-zones'], revalidate: false }
);
