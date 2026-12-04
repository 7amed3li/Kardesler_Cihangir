import React from "react";
import Link from "next/link";
import { Navigation, UtensilsCrossed } from "lucide-react";
import pricesTranslations from "@/i18n/pricesTranslations";
import { buildArticleMetadata } from "@/lib/articleMetadata";
import { getLivePricesMap } from "@/lib/services/priceService";
import { menuData } from "@/data/menuData";
import { menuTranslations } from "@/i18n/translations";
import { RESTAURANT_INFO } from "@/data/breakfastConfig";

const slug = "menu-prices";

export async function generateMetadata({ params }) {
  const resolvedParams = await params;
  const lang = resolvedParams?.lang || "tr";
  return buildArticleMetadata(pricesTranslations, slug, lang);
}

function formatPrice(value, lang) {
  const locale = lang === "fa" ? "fa-IR" : lang === "ar" ? "ar-u-nu-latn" : lang;
  return `${new Intl.NumberFormat(locale, { maximumFractionDigits: 0 }).format(value)} ₺`;
}

/**
 * Live price list page.
 *
 * PRICE RULE: nothing on this page is a stored price. Structure (which
 * dishes exist, in which category) comes from menuData; every price shown
 * comes from getLivePricesMap(), the database price map behind /api/prices
 * (Supabase items table via priceService). A dish with no database record
 * is listed without a price. There is no "last checked" date because the
 * page never shows a snapshot.
 */
export default async function MenuPricesPage({ params }) {
  const resolvedParams = await params;
  const lang = resolvedParams?.lang || "tr";
  const t = pricesTranslations[lang] || pricesTranslations.en;
  const livePrices = await getLivePricesMap();
  const menuT = menuTranslations[lang] || menuTranslations.en;
  const isRTL = lang === "ar" || lang === "fa";
  const prefix = `/${lang}`;
  const siteUrl = RESTAURANT_INFO.siteUrl;

  const livePrice = (id) => {
    const value = livePrices?.[id];
    return value == null || value === "" ? null : Number(value);
  };
  const dishName = (id) =>
    menuT.items[id]?.name || menuTranslations.en.items[id]?.name || menuTranslations.tr.items[id]?.name || id;
  const dishDesc = (id) =>
    menuT.items[id]?.desc || menuTranslations.en.items[id]?.desc || "";

  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: t.faq.map((f) => ({
      "@type": "Question",
      name: f.q,
      acceptedAnswer: { "@type": "Answer", text: f.a },
    })),
  };

  const restaurantSchema = {
    "@context": "https://schema.org",
    "@type": "Restaurant",
    "@id": `${siteUrl}/#restaurant`,
    name: RESTAURANT_INFO.name,
    description: t.metaDescription,
    url: siteUrl,
    telephone: RESTAURANT_INFO.phone,
    servesCuisine: ["Turkish", "Kebab", "Pide", "Lahmacun"],
    priceRange: "₺₺",
    menu: `${siteUrl}/menu`,
    aggregateRating: { "@type": "AggregateRating", ratingValue: "4.6", reviewCount: "1738" },
  };

  return (
    <article className="min-h-screen bg-[#EDE3CE] text-[#2B2620] font-sans selection:bg-[#9C7A3F] selection:text-[#EDE3CE]" dir={isRTL ? "rtl" : "ltr"}>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(restaurantSchema) }} />

      {/* HERO */}
      <section className="relative flex items-center justify-center pt-32 pb-16 px-4 overflow-hidden bg-[#F7F2E7]">
        <div className="absolute inset-0 border-b border-[#9C7A3F]/20"></div>
        <div className="max-w-4xl mx-auto text-center space-y-8 relative z-10">
          <div className="inline-flex items-center gap-3 px-5 py-2 border border-[#9C7A3F]/40 text-[#9C7A3F] text-xs font-bold uppercase tracking-[0.2em]">
            <UtensilsCrossed size={14} />
            <span>{t.badge}</span>
          </div>
          <h1 className="text-4xl sm:text-6xl font-black text-[#2B2620] leading-[1.1] tracking-tight" style={{ fontFamily: "var(--font-cairo)" }}>
            {t.h1}
          </h1>
          <p className="max-w-2xl mx-auto text-sm sm:text-base md:text-lg text-[#2B2620]/75 font-medium leading-relaxed" style={{ fontFamily: "var(--font-inter)" }}>
            {t.lead}
          </p>
          <p className="max-w-2xl mx-auto text-sm sm:text-base text-[#2B2620]/60 font-medium leading-relaxed" style={{ fontFamily: "var(--font-inter)" }}>
            {t.sourceNote}
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-2">
            <Link href={`${prefix}/menu`} className="w-full sm:w-auto px-10 py-4 bg-[#4E5F4C] hover:bg-[#3D4B3B] text-[#EDE3CE] font-bold text-xs tracking-[0.15em] uppercase transition-colors">
              {t.btnMenu}
            </Link>
            <a href={RESTAURANT_INFO.googleMapsUrl} target="_blank" rel="noopener noreferrer" className="w-full sm:w-auto px-10 py-4 border border-[#4E5F4C]/40 text-[#4E5F4C] hover:bg-[#4E5F4C]/10 font-bold text-xs tracking-[0.15em] uppercase transition-colors flex items-center justify-center gap-2">
              <Navigation size={16} />
              <span>{t.btnDirections}</span>
            </a>
          </div>
        </div>
      </section>

      {/* CATEGORIES: structure from menuData, prices only from the live DB map */}
      {menuData.map((category, ci) => (
        <section key={category.id} className={`py-14 px-4 sm:px-6 lg:px-8 ${ci % 2 === 1 ? "bg-[#F7F2E7] border-y border-[#9C7A3F]/20" : ""}`}>
          <div className="max-w-4xl mx-auto">
            <h2 className="text-3xl sm:text-4xl font-black text-[#2B2620] mb-8" style={{ fontFamily: "var(--font-cairo)" }}>
              {menuT.categories[category.id] || menuTranslations.en.categories[category.id] || category.id}
            </h2>
            <ul className="divide-y divide-[#9C7A3F]/15">
              {category.items.map((item) => {
                const price = livePrice(item.id);
                return (
                  <li key={item.id} className="py-4 flex items-start justify-between gap-4">
                    <div className="space-y-1">
                      <h3 className="font-bold text-[#2B2620] text-sm sm:text-base" style={{ fontFamily: "var(--font-inter)" }}>
                        {dishName(item.id)}
                      </h3>
                      {dishDesc(item.id) && (
                        <p className="text-xs sm:text-sm text-[#2B2620]/60 leading-relaxed" style={{ fontFamily: "var(--font-inter)" }}>
                          {dishDesc(item.id)}
                        </p>
                      )}
                    </div>
                    {price != null && (
                      <span className="shrink-0 font-black text-[#9C7A3F] text-sm sm:text-base whitespace-nowrap">
                        {formatPrice(price, lang)}
                      </span>
                    )}
                  </li>
                );
              })}
            </ul>
          </div>
        </section>
      ))}

      {/* FAQ */}
      <section className="py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl mx-auto">
          <h2 className="text-3xl sm:text-4xl font-black text-[#2B2620] text-center mb-12" style={{ fontFamily: "var(--font-cairo)" }}>
            {t.faqTitle}
          </h2>
          <div className="space-y-8">
            {t.faq.map((f) => (
              <div key={f.q} className="border-b border-[#9C7A3F]/20 pb-8">
                <h3 className="font-bold text-[#2B2620] text-base sm:text-lg mb-2" style={{ fontFamily: "var(--font-inter)" }}>
                  {f.q}
                </h3>
                <p className="text-[#2B2620]/70 text-sm sm:text-base leading-relaxed" style={{ fontFamily: "var(--font-inter)" }}>
                  {f.a}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* RELATED */}
      <section className="py-16 px-4 sm:px-6 lg:px-8 border-t border-[#9C7A3F]/20">
        <div className="max-w-3xl mx-auto">
          <h2 className="text-2xl sm:text-3xl font-black text-[#2B2620] mb-8" style={{ fontFamily: "var(--font-cairo)" }}>
            {t.relatedTitle}
          </h2>
          <ul className="space-y-4">
            {t.related.map((rel) => (
              <li key={rel.slug}>
                <Link href={`${prefix}/${rel.slug}`} className="inline-flex items-center gap-2 text-[#9C7A3F] font-bold text-sm hover:text-[#2B2620] transition-colors">
                  <span className="underline underline-offset-4 decoration-[#9C7A3F]/50">{rel.title}</span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>
    </article>
  );
}
