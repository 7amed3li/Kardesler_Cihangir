import { getLivePricesMap } from "@/lib/services/priceService";
import { formatPrice } from "@/lib/formatPrice";

// Serpme price for home and menu metadata, always read from the live
// price database (same source as /api/prices, key serpme_kahvalti).
// No number is ever written into content or translations: when the
// key is missing, the whole price phrase is omitted instead of
// showing a stale figure.
const SERPME_PHRASES = {
  tr: "İki kişilik serpme kahvaltı {price}.",
  en: "Serpme breakfast for two {price}.",
  ar: "فطور سيربمه لشخصين {price}.",
  ru: "Серпме завтрак на двоих {price}.",
  fa: "صبحانه سرپمه برای دو نفر {price}.",
  fr: "Petit-déjeuner serpme pour deux {price}.",
  de: "Serpme-Frühstück für zwei {price}.",
  it: "Colazione serpme per due {price}.",
  es: "Desayuno serpme para dos {price}.",
  zh: "双人 Serpme 早餐 {price}。",
  ko: "2인 세르프메 아침 식사 {price}.",
};

export async function getSerpmePriceText(lang = "tr") {
  // No catch: with the no-expiry price cache, a swallowed database
  // failure would freeze price-less metadata into the static pages.
  const prices = await getLivePricesMap();
  const price = Number(prices?.serpme_kahvalti);
  if (!Number.isFinite(price) || price <= 0) return null;
  return formatPrice(price, lang);
}

// Title gets a compact "Serpme {price}" suffix so the restaurant name
// and Cihangir stay first and readable; the description carries the
// full phrase in the page language.
export function withSerpmePrice({ title, description }, lang, priceText) {
  if (!priceText) return { title, description };
  const phrase = (SERPME_PHRASES[lang] || SERPME_PHRASES.en).replace("{price}", priceText);
  return {
    title: title ? `${title} | Serpme ${priceText}` : title,
    description: description ? `${description} ${phrase}` : phrase,
  };
}
