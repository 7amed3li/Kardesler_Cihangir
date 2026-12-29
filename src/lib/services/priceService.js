import { createClient } from '@supabase/supabase-js';
import { unstable_cache } from 'next/cache';

// Fetch directly from supabase. Failures throw instead of returning
// an empty list: the cache below has no time expiry, so a swallowed
// failure would freeze priceless pages until the next admin edit.
// Throwing keeps the failure out of the cache and fails the build /
// regeneration loudly while the previous deployment stays live.
async function fetchPricesFromDb() {
  const supabase = createClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL,
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY
  );
  const { data, error } = await supabase
    .from('items')
    .select('id, price');

  if (error) {
    throw new Error(`Error fetching prices from Supabase: ${error.message}`);
  }
  if (!data || data.length === 0) {
    throw new Error('Price database returned no items');
  }
  return data;
}

// Cached with no time expiry: database prices stay frozen in the
// static pages until the admin price edit invalidates the
// 'menu-prices' tag (revalidateTag in /api/admin/update-price),
// which regenerates them on demand. No timed revalidation means
// no daily ISR writes across the ~1,700 dish/landing URLs.
export const getCurrentMenuItems = unstable_cache(
  fetchPricesFromDb,
  ['menu-prices-v2'],
  { tags: ['menu-prices'], revalidate: false }
);

export async function getLivePricesMap() {
  const items = await getCurrentMenuItems();
  const pricesMap = {};
  items.forEach(item => {
    pricesMap[item.id] = item.price;
  });
  return pricesMap;
}
