import { NextResponse } from "next/server";
import { menuData } from "@/data/menuData";
import { getLocaleData } from "@/lib/serverLocale";
import { getLivePricesMap } from "@/lib/services/priceService";

const LOCALES = ["tr", "en", "ar", "ru", "fa", "fr", "de", "it", "es", "zh", "ko"];

// Full menu item data for client-side category building, fetched only
// when a visitor opens a non-first category. Keeping this out of the
// initial HTML removes ~55KB of duplicated JSON/flight payload from
// every menu page. Prices come from the database (ISR-cached 60s),
// same source as the server-rendered cards and /api/prices.
export async function GET(_request, { params }) {
  const { lang } = await params;
  if (!LOCALES.includes(lang)) {
    return NextResponse.json({ success: false, error: "Unknown locale" }, { status: 404 });
  }
  const { menuT } = getLocaleData(lang);
  let prices = {};
  try { prices = await getLivePricesMap(); } catch (_) { prices = {}; }
  const data = Object.fromEntries(
    menuData.map((category) => [
      category.id,
      (category.items || []).filter((i) => i && i.id).map((item) => ({
        id: item.id,
        image: item.image || "",
        tags: item.tags || [],
        trending: !!item.trending,
        price: prices[item.id] !== undefined ? prices[item.id] : item.price ?? null,
        name: menuT.items?.[item.id]?.name || item?.name?.en || "Yeni Ürün",
        desc: menuT.items?.[item.id]?.desc || item?.description?.en || "",
      })),
    ])
  );
  return NextResponse.json(
    { success: true, data },
    { headers: { "Cache-Control": "public, max-age=0, s-maxage=3600, stale-while-revalidate=86400" } }
  );
}
