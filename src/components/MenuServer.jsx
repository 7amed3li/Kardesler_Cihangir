import Image from "next/image";
import Link from "next/link";
import { Coffee, ChevronRight, UtensilsCrossed, CupSoda } from "lucide-react";
import { menuData } from "@/data/menuData";
import { getLocaleData } from "@/lib/serverLocale";
import { getLivePricesMap } from "@/lib/services/priceService";
import { getDeliveryZones } from "@/lib/services/zoneService";
import { getPortionOptions } from "@/lib/portions";
import { OttomanStar, KebabSkewer } from "@/components/BrandIcons";
import MenuInteractive from "@/components/MenuInteractive";
import ReviewSectionLazy from "@/components/ReviewSectionLazy";
import FaqAccordion from "@/components/FaqAccordion";
import menuFaqTranslations from "@/i18n/menuFaqTranslations";
import { ASK_AI_TEXT, ASK_AI_PROVIDERS, askAiQuestion, askAiLinks } from "@/lib/askAi";
import { ariaLabels } from "@/lib/ariaLabels";
import { formatPrice } from "@/lib/formatPrice";

const featuredDishes = [
  { id: "karisik_kebap_2", image: "/images/28-Karisik-Kebap_2.webp", badgeKey: "signature", defaultBadge: "ŞEFİN SEÇİMİ" },
  { id: "vali_kebabi", image: "/images/17-Vali-Kebabi.webp", badgeKey: "trending", defaultBadge: "EN ÇOK SATAN" },
  { id: "beyti_kebap", image: "/images/beyti-1024x677.webp", badgeKey: "trending", defaultBadge: "EN ÇOK SATAN" },
  { id: "mardin_kebap", image: "/images/12-Mardin-Kebap.webp", badgeKey: "trending", defaultBadge: "EN ÇOK SATAN" },
  { id: "kasarli_sucuklu_pide", image: "/images/kasarli_sucuklu_pide.webp", badgeKey: "trending", defaultBadge: "TAŞ FIRIN" },
  { id: "lahmacun_item", image: "/images/lahmacun.webp", badgeKey: "signature", defaultBadge: "GELENEKSEL LEZZET" },
  { id: "serpme_kahvalti", image: "/images/Serpme-Kahvalti-2-Kisilik.webp", badgeKey: "signature", defaultBadge: "ZENGİN SERPME" },
  { id: "kunefe", image: "/images/kunefe.webp", badgeKey: "signature", defaultBadge: "ŞEFİN İMZASI" },
  { id: "iskender_kebap", image: "/images/18-Iskender-Kebap.webp", badgeKey: "trending", defaultBadge: "EN ÇOK SATAN" },
  { id: "adana_urfa", image: "/images/adana.webp", badgeKey: "trending", defaultBadge: "EN ÇOK SATAN" },
  { id: "karisik_meze_tabagi", image: "/images/karisik_meze.webp", badgeKey: "trending", defaultBadge: "EN ÇOK SATAN" },
  { id: "vejetaryen_vegan_tabagi", image: "/images/vejetaryen_vegan_tabagi.webp", badgeKey: "trending", defaultBadge: "EN ÇOK SATAN" },
];

const bestSellersTitle = {
  ar: "الأكثر مبيعاً", tr: "En Çok Satanlar", fa: "پرفروش‌ترین‌ها", ru: "Хиты продаж",
  de: "Bestseller", it: "I Più Venduti", es: "Los Más Vendidos", zh: "热销推荐",
  ko: "인기 메뉴", fr: "Meilleures Ventes", en: "Best Sellers",
};

const menuH1 = {
  tr: "Kardeşler Kebap Menü Fiyatları",
  en: "Kardeşler Kebap Menu and Prices",
  ar: "منيو مطعم كارديشلر كباب والأسعار",
  fa: "منو و قیمت‌های رستوران کاردشلر کباب",
  ru: "Меню и цены ресторана Kardeşler Kebap",
  fr: "Menu et prix du restaurant Kardeşler Kebap",
  de: "Speisekarte und Preise, Kardeşler Kebap",
  it: "Menu e prezzi del ristorante Kardeşler Kebap",
  es: "Menú y precios del restaurante Kardeşler Kebap",
  zh: "Kardeşler 烤肉餐厅菜单和价格",
  ko: "Kardeşler 케밥 메뉴와 가격",
};

const breakfastLabel = {
  ar: "استكشف الإفطار التركي ←", tr: "Türk Kahvaltısını Keşfet →", ru: "Турецкий завтрак →",
  fa: "صبحانه ترکی ←", fr: "Découvrir le petit-déjeuner turc →", de: "Türkisches Frühstück entdecken →",
  it: "Scopri la colazione turca →", es: "Descubre el desayuno turco →",
  zh: "探索土耳其早餐 →", ko: "터키식 아침 식사 보기 →", en: "Explore Our Turkish Breakfast →",
};

function DishCard({ item, lang, t, menuT, prices, priority = false }) {
  const isRTL = lang === "ar" || lang === "fa";
  const name = menuT.items?.[item.id]?.name || item?.name?.en || "Yeni Ürün";
  const description = menuT.items?.[item.id]?.desc || item?.description?.en || "";
  const price = prices[item.id] !== undefined ? prices[item.id] : item.price ?? null;
  const isFeatured = item.tags?.includes("signature") || item.trending;
  const portionOptions = getPortionOptions(item.id);
  const portionLabels = t.portions || {};
  const portionFallback = { half: "Yarım", full: "1 Porsiyon", oneHalf: "1,5 Porsiyon", double: "Duble" };
  const askText = ASK_AI_TEXT[lang] || ASK_AI_TEXT.en;
  const askLinks = askAiLinks(askAiQuestion(lang, name, item.id));

  return (
    <div
      id={item.id}
      dir={isRTL ? "rtl" : "ltr"}
      data-dish-card
      data-id={item.id}
      data-tags={(item.tags || []).join(" ")}
      data-image={item.image || ""}
      data-price={price ?? ""}
      data-name={name}
      data-desc={description}
      data-portion="full"
      className={`group relative rounded-xl bg-[#F7F2E7] ${isFeatured ? "border border-[#9C7A3F]/60 shadow-xs" : "border border-[#9C7A3F]/20 hover:border-[#9C7A3F]/50"} overflow-hidden transition-all duration-200 flex flex-row items-stretch min-h-[9rem] sm:min-h-[10rem] text-start`}
    >
      {item.image && (
        <div
          className="w-32 sm:w-36 h-full shrink-0 relative overflow-hidden bg-white z-10 cursor-pointer"
          data-open-modal
        >
          <div className="absolute inset-0 group-hover:scale-105 transition-transform duration-500">
            <Image
              src={item.image}
              alt={name}
              fill
              style={{ objectFit: "contain" }}
              sizes="(max-width: 640px) 128px, 144px"
              priority={priority}
              fetchPriority={priority ? "high" : undefined}
            />
          </div>
          <div className="absolute top-2 start-2 z-20 flex items-center pointer-events-none">
            <span
              data-price-badge
              className="flex items-center px-2.5 py-1 rounded-[4px] bg-[#6E4F1A] text-[#FFFFFF] font-bold text-xs tracking-wide shadow-xs"
              style={{ fontFamily: "var(--font-inter)" }}
            >
              {price === null ? "-" : formatPrice(price, lang)}
            </span>
          </div>
          <div className="absolute bottom-2 start-2 z-20 flex flex-wrap gap-1 pointer-events-none">
            {item.tags?.includes("signature") && (
              <span className="px-1.5 py-0.5 text-[9px] uppercase tracking-wider text-[#FFFFFF] bg-[#6E4F1A] rounded-[3px] font-bold">
                {t.signature || "Signature"}
              </span>
            )}
            {item.tags?.includes("spicy") && (
              <span className="px-1.5 py-0.5 text-[9px] uppercase tracking-wider text-[#EAF0E6] bg-[#A0422E] rounded-[3px] font-bold">
                {t.spicy || "Spicy"}
              </span>
            )}
            {item.tags?.includes("vegetarian") && (
              <span className="px-1.5 py-0.5 text-[9px] uppercase tracking-wider text-[#EAF0E6] bg-[#4E5F4C] rounded-[3px] font-bold">
                {t.vegetarian || "Veg"}
              </span>
            )}
          </div>
        </div>
      )}

      <div
        dir={isRTL ? "rtl" : "ltr"}
        className="flex flex-col flex-grow p-3 sm:p-4 justify-between relative z-10 w-full min-w-0 bg-[#F7F2E7] text-start"
      >
        <div className="cursor-pointer flex-1 text-start flex flex-col" data-open-modal>
          <div className="flex items-start justify-between gap-2 mb-1">
            <h3 className="font-bold text-base md:text-lg text-[#2B2620] leading-tight min-w-0 break-words [overflow-wrap:anywhere] line-clamp-2 group-hover:text-[#6E4F1A] transition-colors text-start" style={{ fontFamily: "var(--font-cairo)" }}>
              {name}
            </h3>
            <div className="shrink-0 w-6 h-6 rounded-full bg-[#9C7A3F]/10 flex items-center justify-center text-[#6E4F1A] group-hover:bg-[#9C7A3F] group-hover:text-white transition-colors">
              <ChevronRight size={14} strokeWidth={2.5} className={isRTL ? "-scale-x-100" : ""} />
            </div>
          </div>
          {description && (
            <p className="text-xs md:text-sm text-[#514A3C] mt-1 line-clamp-2 leading-relaxed font-medium text-start" style={{ fontFamily: isRTL ? "var(--font-cairo)" : "var(--font-inter)" }}>
              {description}
            </p>
          )}
        </div>

        <div className="flex flex-col gap-2 mt-2">
          {portionOptions.length > 0 && (
            <div
              role="radiogroup"
              aria-label={portionLabels.label || "Porsiyon"}
              className="inline-flex max-w-full overflow-x-auto no-scrollbar items-center rounded-lg border border-[#9C7A3F]/30 bg-[#EDE3CE] p-0.5 gap-0.5 self-start"
            >
              {portionOptions.map((opt) => (
                <button
                  key={opt.key}
                  type="button"
                  role="radio"
                  aria-checked={opt.key === "full" ? "true" : "false"}
                  data-portion-btn={opt.key}
                  className={`rounded-md font-bold whitespace-nowrap transition-colors px-2.5 py-1.5 text-[11px] ${opt.key === "full" ? "bg-[#6E4F1A] text-white shadow-sm" : "text-[#514A3C] hover:text-[#2B2620] hover:bg-[#9C7A3F]/10"}`}
                  style={{ fontFamily: "var(--font-inter)" }}
                >
                  {portionLabels[opt.key] || portionFallback[opt.key]}
                </button>
              ))}
            </div>
          )}
          {!item.image && (
            <span data-price-badge className="text-[#6E4F1A] font-bold text-sm" style={{ fontFamily: "var(--font-inter)" }}>
              {price === null ? "-" : formatPrice(price, lang)}
            </span>
          )}
          <div className="flex min-w-0 items-center justify-between gap-2">
            <button type="button" data-ask-ai aria-haspopup="menu" aria-expanded="false" className="inline-flex min-w-0 max-w-full items-center gap-1 rounded-full border border-[#D8C9AE] bg-white/70 px-2.5 py-2 text-[11px] xl:text-xs font-bold text-[#5C4A2E] transition-colors hover:border-[#9C7A3F] hover:bg-white">
              <svg width="13" height="13" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" className="shrink-0"><path d="M12 2l1.8 6.2L20 10l-6.2 1.8L12 18l-1.8-6.2L4 10l6.2-1.8z" /><path d="M19 15l.9 3.1L23 19l-3.1.9L19 23l-.9-3.1L15 19l3.1-.9z" /></svg>
              <span className="min-w-0 break-words text-center leading-tight">{askText.label}</span>
              <svg data-ask-chevron width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" className="shrink-0 transition-transform duration-200"><path d="m6 9 6 6 6-6" /></svg>
            </button>
            <div data-counter className="shrink-0">
              <button data-add aria-label={ariaLabels(lang).addToList} className="flex items-center justify-center rounded-md border border-[#9C7A3F] text-[#6E4F1A] hover:bg-[#9C7A3F] hover:text-white transition-colors w-8 h-8">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round"><path d="M12 5v14M5 12h14" /></svg>
              </button>
            </div>
          </div>
          <div role="menu" data-ask-panel className="hidden overflow-hidden rounded-xl border border-[#E6DAC4] bg-[#FFFDF8]">
            {ASK_AI_PROVIDERS.map((provider, i) => (
              <a
                key={provider.id}
                role="menuitem"
                href={askLinks[provider.id]}
                target="_blank"
                rel="noopener noreferrer"
                {...(provider.id === "gemini" ? { "data-ask-gemini": "" } : {})}
                className={`flex items-center gap-2.5 px-3 py-2.5 text-sm font-semibold text-[#2B2620] transition-colors hover:bg-[#F7F2E7] ${i > 0 ? "border-t border-[#F0E6D2]" : ""}`}
              >
                <span aria-hidden="true" className="flex h-6 w-6 shrink-0 items-center justify-center rounded-md text-[11px] font-extrabold text-white" style={{ backgroundColor: provider.color }}>
                  {provider.mark}
                </span>
                {provider.name}
                <span data-ask-note className="ms-auto ps-3 text-[11px] font-medium text-[#9A8A70]">
                  {provider.id === "gemini" ? askText.copiedNote : askText.ready}
                </span>
              </a>
            ))}
          </div>
        </div>
      </div>

      {item.image && (
        <div data-qty-badge className="hidden absolute top-3 end-3 z-20 w-6 h-6 rounded-full bg-[#4E5F4C] text-[#EAF0E6] text-xs font-bold flex items-center justify-center border-2 border-[#F7F2E7] pointer-events-none">
          0
        </div>
      )}
    </div>
  );
}

/**
 * Menu page rendered entirely on the server: featured dishes, category
 * bar, filters and every category section with database prices in the
 * HTML. MenuInteractive wires up clicks/cart without hydrating cards.
 */
export default async function MenuServer({ lang = "tr" }) {
  const { t, menuT } = getLocaleData(lang);
  let prices = {};
  try { prices = await getLivePricesMap(); } catch (_) { prices = {}; }
  let cihangirMin = 400;
  try {
    const zones = await getDeliveryZones();
    const row = zones.find((z) => z.active && /cihangir/i.test(z.neighborhood));
    if (row?.minOrder) cihangirMin = row.minOrder;
  } catch (_) { /* district fallback */ }
  const firstCategory = menuData[0].id;
  const breakfastHref = `/${lang}/turkish-breakfast-cihangir`;
  const filters = [
    { id: "signature", label: t.signature || "Signature" },
    { id: "vegetarian", label: t.vegetarian || "Vegetarian" },
    { id: "spicy", label: t.spicy || "Spicy" },
    { id: "vegan", label: t.vegan || "Vegan" },
  ];

  return (
    <div data-menu-root className="pb-12 bg-[#EDE3CE] min-h-screen text-[#2B2620] font-sans">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "BreadcrumbList",
            itemListElement: [
              { "@type": "ListItem", position: 1, name: "Home", item: "https://www.kardeslercihangir.com/" },
              { "@type": "ListItem", position: 2, name: "Menu", item: "https://www.kardeslercihangir.com/menu" },
            ],
          }),
        }}
      />
      
        <h1 className="sr-only">
          {menuH1[lang] || menuH1.en}
        </h1>
        <p className="max-w-7xl mx-auto px-3 sm:px-5 lg:px-8 pt-3 text-[13px] font-semibold text-[#2B2620]">
          <Link href={`/${lang}/delivery-areas`} className="underline underline-offset-4">
            {(t.deliveryMinNote || "").replace("{min}", String(cihangirMin))}
          </Link>
        </p>

        {/* Featured dishes */}
        <section className="relative w-full overflow-hidden bg-[#F7F2E7] pt-2.5 pb-1">
          <div className="max-w-7xl mx-auto px-2.5 sm:px-5 lg:px-8">
            <div className="bg-[#FAF7F0] border-2 border-[#9C7A3F]/35 rounded-xl p-3 sm:p-4 shadow-xs relative">
              <h2 className="text-base sm:text-lg font-black text-[#2B2620] mb-2.5 flex items-center gap-1.5" style={{ fontFamily: "var(--font-cairo)" }}>
                <KebabSkewer size={16} className="text-[#6E4F1A]" />
                <span>{bestSellersTitle[lang] || bestSellersTitle.en}</span>
              </h2>
              <div className="flex overflow-x-auto gap-2.5 sm:gap-4 xl:gap-3 no-scrollbar pb-1 px-0.5 snap-x snap-mandatory">
                {featuredDishes.map((dish, dishIndex) => {
                  const name = menuT.items?.[dish.id]?.name || "Special Dish";
                  const desc = menuT.items?.[dish.id]?.desc || "";
                  const item = menuData.flatMap((c) => c.items || []).find((i) => i.id === dish.id);
                  const price = prices[dish.id] !== undefined ? prices[dish.id] : item?.price ?? "";
                  return (
                    <div
                      key={dish.id}
                      data-featured
                      data-id={dish.id}
                      data-name={name}
                      data-desc={desc}
                      data-image={dish.image}
                      data-price={price}
                      className="relative flex flex-col items-center gap-1.5 shrink-0 cursor-pointer group w-[78px] sm:w-[96px] xl:w-[88px] snap-center"
                    >
                      <div className="relative w-[68px] h-[68px] sm:w-[84px] sm:h-[84px] rounded-full p-[2px] bg-[#9C7A3F]/30 group-hover:bg-[#9C7A3F] transition-colors shadow-xs">
                        <div className="relative w-full h-full rounded-full overflow-hidden bg-[#EDE3CE] border border-[#F7F2E7] p-0.5">
                          <Image
                            src={dish.image}
                            alt={name}
                            fill
                            style={{ objectFit: "contain" }}
                            sizes="(max-width: 640px) 68px, 84px"
                            priority={dishIndex < 4}
                            fetchPriority={dishIndex < 4 ? "high" : undefined}
                            className="transition-transform duration-500 group-hover:scale-105 p-0.5"
                          />
                        </div>
                        <div className="absolute -bottom-1.5 inset-x-0 flex justify-center z-10">
                          <span className="px-1.5 py-0.5 bg-[#4E5F4C] text-[#EAF0E6] rounded text-[8px] sm:text-[9px] font-bold whitespace-nowrap shadow-xs uppercase tracking-tight scale-90 max-w-full overflow-hidden text-ellipsis">
                            {t[dish.badgeKey] || dish.defaultBadge}
                          </span>
                        </div>
                      </div>
                      <span className="text-[10px] sm:text-[11px] text-center font-bold text-[#2B2620] leading-tight mt-0.5 group-hover:text-[#6E4F1A] transition-colors line-clamp-2 px-0.5" style={{ fontFamily: "var(--font-cairo)" }}>
                        {name}
                      </span>
                      <span data-bestseller-price className="text-[10px] sm:text-[11px] text-center font-black text-[#6E4F1A] leading-none whitespace-nowrap" style={{ fontFamily: "var(--font-inter)" }}>
                        {price === "" || price === null || price === undefined ? "-" : formatPrice(price, lang)}
                      </span>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        </section>

        {/* Breakfast banner */}
        <div className="max-w-7xl mx-auto px-3 sm:px-6 lg:px-8 py-3">
          <Link
            prefetch={false}
            href={breakfastHref}
            className="flex items-center justify-center gap-2.5 px-5 py-3 rounded-xl bg-[#F7F2E7] border border-[#9C7A3F]/25 hover:border-[#9C7A3F]/50 hover:bg-[#9C7A3F]/5 transition-all group"
          >
            <Coffee size={16} strokeWidth={2.5} className="text-[#6E4F1A]" />
            <span className="text-sm font-semibold text-[#6E4F1A] group-hover:text-[#7A5F2E] transition-colors">
              {breakfastLabel[lang] || breakfastLabel.en}
            </span>
          </Link>
        </div>

        <div data-menu-anchor className="invisible h-0 w-0 -mt-20 pt-20"></div>

        {/* Sticky category bar + filters */}
        <div className="sticky top-[56px] z-30 shadow-sm">
          <div className="relative w-full bg-[#F7F2E7] pt-1 pb-2">
            <div className="max-w-7xl mx-auto px-4 lg:px-8 my-1 flex items-center justify-center gap-2">
              <div className="h-[1px] bg-gradient-to-r from-transparent via-[#9C7A3F]/30 to-transparent flex-grow max-w-[120px]" />
              <OttomanStar size={10} className="text-[#6E4F1A]/40 shrink-0" />
              <div className="h-[1px] bg-gradient-to-r from-transparent via-[#9C7A3F]/30 to-transparent flex-grow max-w-[120px]" />
            </div>
            <div className="max-w-7xl mx-auto px-2.5 sm:px-5 lg:px-8">
              <div className="bg-[#FAF7F0] border-2 border-[#9C7A3F]/35 rounded-xl p-2.5 sm:p-3.5 shadow-xs relative">
                <div className="px-0.5 mb-2">
                  <h3 className="text-xs sm:text-sm font-bold text-[#514A3C] tracking-wide" style={{ fontFamily: "var(--font-cairo)" }}>
                    {t.exploreMenu || "Menüyü İncele"}
                  </h3>
                </div>
                <div className="flex items-start gap-2 sm:gap-3 px-0.5 pe-8 overflow-x-auto no-scrollbar pb-0.5 pt-0.5">
                  {menuData.map((cat) => {
                    const isActive = cat.id === firstCategory;
                    const firstItemImage = cat.image || cat.items?.find((i) => i.image)?.image || "";
                    return (
                      <button
                        key={cat.id}
                        data-cat-btn={cat.id}
                        className={`relative shrink-0 flex flex-col items-center gap-1 w-[56px] sm:w-[68px] group transition-all duration-200 ${isActive ? "scale-105" : "hover:scale-105"}`}
                      >
                        <div
                          data-cat-thumb
                          className={`relative w-[46px] h-[46px] sm:w-[56px] sm:h-[56px] rounded-lg sm:rounded-xl overflow-hidden transition-all duration-200 ${isActive ? "border-2 border-[#4E5F4C] shadow-xs" : "border border-[#9C7A3F]/30 group-hover:border-[#9C7A3F]"}`}
                        >
                          <div className="absolute inset-0 bg-[#EDE3CE]" />
                          {firstItemImage ? (
                            <Image
                              src={firstItemImage}
                              alt={menuT.categories?.[cat.id] || cat.category.en}
                              fill
                              style={{ objectFit: "cover" }}
                              sizes="56px"
                              className="transition-transform duration-300 group-hover:scale-105"
                            />
                          ) : (
                            <div className="absolute inset-0 flex items-center justify-center text-[#6E4F1A]">
                              {cat.id === "soguk_icecek" ? (
                                <CupSoda size={20} strokeWidth={1.5} />
                              ) : cat.id === "sicak_icecek" || cat.id.includes("kahve") ? (
                                <Coffee size={20} />
                              ) : (
                                <UtensilsCrossed size={20} />
                              )}
                            </div>
                          )}
                        </div>
                        <span
                          data-cat-label
                          className={`text-[9.5px] sm:text-[10.5px] font-bold text-center leading-tight px-0.5 transition-colors line-clamp-2 ${isActive ? "text-[#2B2620]" : "text-[#514A3C] group-hover:text-[#2B2620]"}`}
                        >
                          {menuT.categories?.[cat.id] || cat.category.en}
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>
          </div>
          <div className="bg-[#F7F2E7] border-b border-[#9C7A3F]/20 py-1">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-3 flex flex-wrap items-center gap-2 bg-transparent">
              {filters.map((f) => (
                <button
                  key={f.id}
                  data-filter-btn={f.id}
                  className="flex items-center gap-1.5 px-3.5 py-1.5 rounded-md text-xs font-semibold tracking-wider uppercase transition-colors border bg-[#F7F2E7] border-[#9C7A3F]/30 text-[#2B2620] hover:border-[#9C7A3F]"
                >
                  <span>{f.label}</span>
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* All category sections, server-rendered; island toggles visibility */}
        <section className="w-full max-w-7xl mx-auto px-3 sm:px-6 lg:px-8 py-6 min-h-[60vh] bg-[#EDE3CE] scroll-mt-[120px]">
          {menuData.map((category) => (
            <div
              key={category.id}
              data-cat-section={category.id}
              data-built={category.id === firstCategory ? "true" : "false"}
              className={category.id === firstCategory ? "" : "hidden"}
            >
              {category.id === firstCategory ? (
                <div className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-3.5 sm:gap-4 animate-fadeIn">
                  {category.items.filter((item) => item && item.id).map((item, itemIndex) => (
                    <DishCard key={item.id} item={item} lang={lang} t={t} menuT={menuT} prices={prices} priority={itemIndex < 2} />
                  ))}
                  <div data-no-results className="hidden col-span-full py-20 text-center">
                    <p className="text-[#514A3C] font-medium tracking-wide">
                      {t.noResults || "No dishes match the selected filter."}
                    </p>
                  </div>
                </div>
              ) : (
                /* Compact crawlable list; the island builds full cards
                   from the embedded JSON when this category is opened,
                   keeping 130 full cards out of the initial HTML. */
                <ul className="sr-only">
                  {category.items.filter((item) => item && item.id).map((item) => {
                    const price = prices[item.id] !== undefined ? prices[item.id] : item.price ?? null;
                    return (
                      <li key={item.id}>
                        {menuT.items?.[item.id]?.name || item?.name?.en || item.id}
                        {price !== null ? ` - ${formatPrice(price, lang)}` : ""}
                        {menuT.items?.[item.id]?.desc ? ` - ${menuT.items[item.id].desc}` : ""}
                      </li>
                    );
                  })}
                </ul>
              )}
            </div>
          ))}
        </section>
      <MenuInteractive firstCategory={firstCategory} lang={lang} labels={{ signature: t.signature, spicy: t.spicy, vegetarian: t.vegetarian, noResults: t.noResults, portions: t.portions || {} }} />

      <ReviewSectionLazy />

      {/* FAQ: visible accordion plus matching FAQPage schema, per locale */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "FAQPage",
            mainEntity: (menuFaqTranslations[lang] || menuFaqTranslations.en).faq.map((f) => ({
              "@type": "Question",
              name: f.q,
              acceptedAnswer: { "@type": "Answer", text: f.a },
            })),
          }),
        }}
      />
      <div dir={lang === "ar" || lang === "fa" ? "rtl" : "ltr"}>
        <FaqAccordion
          title={(menuFaqTranslations[lang] || menuFaqTranslations.en).faqTitle}
          items={(menuFaqTranslations[lang] || menuFaqTranslations.en).faq}
        />
      </div>
    </div>
  );
}
