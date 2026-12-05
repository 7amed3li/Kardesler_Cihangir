import React from "react";
import Link from "next/link";
import Image from "next/image";
import {
  MapPin,
  Clock,
  Phone,
  Navigation,
  Star,
  UtensilsCrossed,
  Truck,
  CalendarCheck,
  Footprints,
  TrainFront,
  CableCar,
} from "lucide-react";
import lateNightTranslations from "@/i18n/lateNightTranslations";
import { menuTranslations } from "@/i18n/translations";
import { menuData } from "@/data/menuData";
import { RESTAURANT_INFO } from "@/data/breakfastConfig";
import { getLivePricesMap } from "@/lib/services/priceService";

const slug = "late-night-food-taksim";
const siteUrl = RESTAURANT_INFO.siteUrl;

const LOCALES = ["tr", "en", "ar", "ru", "fa", "fr", "de", "it", "es", "zh", "ko"];

const OG_LOCALES = {
  tr: "tr_TR",
  en: "en_US",
  ar: "ar_EG",
  ru: "ru_RU",
  fa: "fa_IR",
  fr: "fr_FR",
  de: "de_DE",
  it: "it_IT",
  es: "es_ES",
  zh: "zh_CN",
  ko: "ko_KR",
};

// Dish groups shown on the page, aligned with t.dishGroups order.
// Names, descriptions and images come from the menu data and translations;
// prices are NEVER read from static files. They are rendered from the live
// database price map (getLivePricesMap, the same source as /api/prices),
// so a price change in the database updates this page automatically.
const DISH_GROUPS = [
  ["hunkarbegendi", "adana_kuzu_sis_kebap", "adana_tavuk_sis_kebap", "kuzu_ciger_menu"],
  ["pastirma_kavurmali_kasarli_pide", "ispanakli_pide", "etli_konya", "peymacun"],
  ["ezogelin_mercimek_corbasi", "sehriyeli_tavuk_corbasi", "humus", "icli_kofte"],
  ["kunefe", "firin_sutlac"],
];

const MENU_BY_ID = {};
for (const category of menuData) {
  for (const item of category.items) {
    MENU_BY_ID[item.id] = item;
  }
}

function formatPrice(value, lang) {
  const locale = lang === "fa" ? "fa-IR" : lang === "ar" ? "ar-u-nu-latn" : lang;
  return `${new Intl.NumberFormat(locale, { maximumFractionDigits: 0 }).format(value)} ₺`;
}

const FACT_ICONS = [Clock, UtensilsCrossed, MapPin, CalendarCheck, Truck];
const ROUTE_ICONS = [Footprints, TrainFront, CableCar];

export async function generateMetadata({ params }) {
  const resolvedParams = await params;
  const lang = resolvedParams?.lang || "tr";
  const t = lateNightTranslations[lang] || lateNightTranslations.en;

  const languages = { "x-default": `${siteUrl}/${slug}` };
  for (const locale of LOCALES) {
    languages[locale] = `${siteUrl}/${locale}/${slug}`;
  }

  return {
    title: t.metaTitle,
    description: t.metaDescription,
    alternates: {
      canonical: `${siteUrl}/${lang}/${slug}`,
      languages,
    },
    openGraph: {
      title: t.metaTitle,
      description: t.metaDescription,
      url: `${siteUrl}/${lang}/${slug}`,
      siteName: RESTAURANT_INFO.name,
      locale: OG_LOCALES[lang] || "en_US",
      type: "website",
    },
  };
}

export default async function LateNightFoodTaksimPage({ params }) {
  const resolvedParams = await params;
  const lang = resolvedParams?.lang || "tr";
  const t = lateNightTranslations[lang] || lateNightTranslations.en;
  const isRTL = lang === "ar" || lang === "fa";
  const prefix = `/${lang}`;
  const menuT = menuTranslations[lang] || menuTranslations.en;

  // Live prices from the database (Supabase items table via priceService).
  const livePrices = await getLivePricesMap();
  const livePrice = (id) => {
    const value = livePrices[id];
    return value == null || value === "" ? null : Number(value);
  };
  // Fills {ayranPrice} / {juicePrice} tokens in prose with live prices.
  // Returns null when a needed price has no database record, so the caller
  // can drop the sentence instead of showing a stale or invented number.
  const fillDrinkPrices = (text) => {
    const ayran = livePrice("ayran_kucuk");
    const juice = livePrice("sikma_portakal");
    if (ayran == null || juice == null) return null;
    return text
      .replaceAll("{ayranPrice}", formatPrice(ayran, lang))
      .replaceAll("{juicePrice}", formatPrice(juice, lang));
  };
  const drinkNotes = t.dishGroups.map((g) => (g.drinkNote ? fillDrinkPrices(g.drinkNote) : null));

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
    alternateName: ["Kardeşler Cihangir", "Kardesler Cihangir"],
    description: t.metaDescription,
    url: siteUrl,
    telephone: RESTAURANT_INFO.phone,
    address: {
      "@type": "PostalAddress",
      streetAddress: RESTAURANT_INFO.address.street,
      addressLocality: RESTAURANT_INFO.address.locality,
      addressRegion: RESTAURANT_INFO.address.region,
      postalCode: RESTAURANT_INFO.address.postalCode,
      addressCountry: RESTAURANT_INFO.address.country,
    },
    geo: {
      "@type": "GeoCoordinates",
      latitude: RESTAURANT_INFO.coordinates.latitude,
      longitude: RESTAURANT_INFO.coordinates.longitude,
    },
    openingHoursSpecification: [
      {
        "@type": "OpeningHoursSpecification",
        dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"],
        opens: RESTAURANT_INFO.generalHours.opens,
        closes: RESTAURANT_INFO.generalHours.closes,
      },
    ],
    servesCuisine: ["Turkish", "Kebab", "Pide", "Lahmacun"],
    priceRange: "₺₺",
    menu: `${siteUrl}/menu`,
    acceptsReservations: "False",
    currenciesAccepted: "TRY",
    paymentAccepted: "Cash, Credit Card",
    aggregateRating: {
      "@type": "AggregateRating",
      ratingValue: "4.6",
      reviewCount: "1743",
    },
    sameAs: [
      RESTAURANT_INFO.instagram,
      `https://www.google.com/maps/place/?q=place_id:${RESTAURANT_INFO.googleMapsPlaceId}`,
    ],
  };

  return (
    <article className="min-h-screen bg-[#EDE3CE] text-[#2B2620] font-sans selection:bg-[#9C7A3F] selection:text-[#EDE3CE]" dir={isRTL ? "rtl" : "ltr"}>
      {/* Schema Injection */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(restaurantSchema) }}
      />

      {/* ── 1. HERO ── */}
      <section className="relative flex items-center justify-center pt-32 pb-20 px-4 overflow-hidden bg-[#F7F2E7]">
        <div className="absolute inset-0 border-b border-[#9C7A3F]/20"></div>
        <div className="max-w-4xl mx-auto text-center space-y-8 relative z-10">
          <div className="inline-flex items-center gap-3 px-5 py-2 border border-[#9C7A3F]/40 text-[#9C7A3F] text-xs font-bold uppercase tracking-[0.2em]">
            <Clock size={14} />
            <span>{t.badge}</span>
          </div>

          <h1
            className="text-4xl sm:text-6xl font-black text-[#2B2620] leading-[1.1] tracking-tight"
            style={{ fontFamily: "var(--font-cairo)" }}
          >
            {t.h1}
          </h1>

          <p className="max-w-2xl mx-auto text-sm sm:text-base md:text-lg text-[#2B2620]/75 font-medium leading-relaxed" style={{ fontFamily: "var(--font-inter)" }}>
            {t.lead}
          </p>
          <p className="max-w-2xl mx-auto text-sm sm:text-base md:text-lg text-[#2B2620]/75 font-medium leading-relaxed" style={{ fontFamily: "var(--font-inter)" }}>
            {t.second}
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-4">
            <Link
              href={`${prefix}/menu`}
              className="w-full sm:w-auto px-10 py-4 bg-[#4E5F4C] hover:bg-[#3D4B3B] text-[#EDE3CE] font-bold text-xs tracking-[0.15em] uppercase transition-colors"
            >
              {t.btnMenu}
            </Link>
            <a
              href={RESTAURANT_INFO.googleMapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full sm:w-auto px-10 py-4 border border-[#4E5F4C]/40 text-[#4E5F4C] hover:bg-[#4E5F4C]/10 font-bold text-xs tracking-[0.15em] uppercase transition-colors flex items-center justify-center gap-2"
            >
              <Navigation size={16} />
              <span>{t.btnDirections}</span>
            </a>
          </div>
        </div>
      </section>

      {/* ── 2. QUICK FACTS ── */}
      <section className="py-14 px-4 sm:px-6 lg:px-8 border-b border-[#9C7A3F]/20">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-2xl sm:text-3xl font-black text-[#2B2620] text-center mb-10" style={{ fontFamily: "var(--font-cairo)" }}>
            {t.factsTitle}
          </h2>
          <div className="grid grid-cols-2 md:grid-cols-3 xl:grid-cols-5 gap-4">
            {t.facts.map((fact, i) => {
              const Icon = FACT_ICONS[i] || Clock;
              return (
                <div key={fact.label} className="bg-[#F7F2E7] border border-[#9C7A3F]/20 p-5 space-y-2">
                  <div className="flex items-center gap-2">
                    <Icon size={18} className="text-[#9C7A3F] shrink-0" />
                    <h3 className="font-bold text-[#2B2620] uppercase tracking-widest text-[11px]">{fact.label}</h3>
                  </div>
                  <p className="text-sm text-[#2B2620]/75 font-medium leading-relaxed" style={{ fontFamily: "var(--font-inter)" }}>
                    {fact.value}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* ── 3. WHAT TO EAT AFTER MIDNIGHT ── */}
      <section className="py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-6xl mx-auto">
          <div className="text-center space-y-4 mb-14">
            <h2 className="text-3xl sm:text-4xl font-black text-[#2B2620]" style={{ fontFamily: "var(--font-cairo)" }}>
              {t.dishesTitle}
            </h2>
            <p className="max-w-2xl mx-auto text-[#2B2620]/70 text-sm sm:text-base leading-relaxed" style={{ fontFamily: "var(--font-inter)" }}>
              {t.dishesIntro}
            </p>
          </div>

          {DISH_GROUPS.map((groupIds, gi) => (
            <div key={gi} className="mb-14 last:mb-0">
              <div className="flex items-center gap-3 mb-2">
                <UtensilsCrossed size={20} className="text-[#9C7A3F] shrink-0" />
                <h3 className="text-xl sm:text-2xl font-black text-[#2B2620]" style={{ fontFamily: "var(--font-cairo)" }}>
                  {t.dishGroups[gi].title}
                </h3>
              </div>
              <p className="text-[#2B2620]/70 text-sm sm:text-base leading-relaxed mb-6 max-w-3xl" style={{ fontFamily: "var(--font-inter)" }}>
                {t.dishGroups[gi].intro}
                {drinkNotes[gi] && <> {drinkNotes[gi]}</>}
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
                {groupIds.map((id) => {
                  const item = MENU_BY_ID[id];
                  if (!item) return null;
                  const price = livePrice(id);
                  return (
                    <div key={id} className="bg-[#F7F2E7] border border-[#9C7A3F]/20 overflow-hidden flex flex-col">
                      {item.image && (
                        <div className="relative w-full h-44">
                          <Image
                            src={item.image}
                            alt={dishName(id)}
                            fill
                            sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                            style={{ objectFit: "cover" }}
                          />
                        </div>
                      )}
                      <div className="p-5 flex flex-col gap-2 flex-1">
                        <div className="flex items-start justify-between gap-3">
                          <h4 className="font-bold text-[#2B2620] text-sm sm:text-base leading-snug" style={{ fontFamily: "var(--font-inter)" }}>
                            {dishName(id)}
                          </h4>
                          {price != null && (
                            <span className="shrink-0 font-black text-[#9C7A3F] text-sm sm:text-base whitespace-nowrap">
                              {formatPrice(price, lang)}
                            </span>
                          )}
                        </div>
                        <p className="text-xs sm:text-sm text-[#2B2620]/65 leading-relaxed" style={{ fontFamily: "var(--font-inter)" }}>
                          {dishDesc(id)}
                        </p>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* ── 4. FULL MENU PROSE ── */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-[#F7F2E7] border-y border-[#9C7A3F]/20">
        <div className="max-w-3xl mx-auto text-center space-y-6">
          <h2 className="text-3xl sm:text-4xl font-black text-[#2B2620]" style={{ fontFamily: "var(--font-cairo)" }}>
            {t.fullMenuTitle}
          </h2>
          <p className="text-[#2B2620]/75 text-sm sm:text-base md:text-lg leading-relaxed" style={{ fontFamily: "var(--font-inter)" }}>
            {t.fullMenuP1}
          </p>
          <p className="text-[#2B2620]/75 text-sm sm:text-base md:text-lg leading-relaxed" style={{ fontFamily: "var(--font-inter)" }}>
            {t.fullMenuP2}
          </p>
        </div>
      </section>

      {/* ── 5. GETTING HERE LATE ── */}
      <section className="py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-6xl mx-auto">
          <div className="text-center space-y-4 mb-12">
            <h2 className="text-3xl sm:text-4xl font-black text-[#2B2620]" style={{ fontFamily: "var(--font-cairo)" }}>
              {t.directionsTitle}
            </h2>
            <p className="max-w-2xl mx-auto text-[#2B2620]/70 text-sm sm:text-base leading-relaxed" style={{ fontFamily: "var(--font-inter)" }}>
              {t.directionsIntro}
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {t.routes.map((route, i) => {
              const Icon = ROUTE_ICONS[i] || Footprints;
              return (
                <div key={route.title} className="bg-[#F7F2E7] border border-[#9C7A3F]/20 p-7 space-y-3">
                  <div className="flex items-center gap-2.5">
                    <Icon size={20} className="text-[#9C7A3F] shrink-0" />
                    <h3 className="font-bold text-[#2B2620] text-base" style={{ fontFamily: "var(--font-inter)" }}>
                      {route.title}
                    </h3>
                  </div>
                  <p className="text-sm text-[#2B2620]/70 leading-relaxed" style={{ fontFamily: "var(--font-inter)" }}>
                    {route.text}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* ── 6. DELIVERY ── */}
      <section className="py-16 px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto bg-[#F7F2E7] border border-[#9C7A3F]/20 p-8 sm:p-10 flex flex-col sm:flex-row items-start gap-6">
          <div className="flex-1 space-y-4">
            <div className="flex items-center gap-3">
              <Truck size={24} className="text-[#9C7A3F] shrink-0" />
              <h2 className="text-xl sm:text-2xl font-black text-[#2B2620]" style={{ fontFamily: "var(--font-cairo)" }}>
                {t.deliveryTitle}
              </h2>
            </div>
            <p className="text-[#2B2620]/75 text-sm sm:text-base leading-relaxed" style={{ fontFamily: "var(--font-inter)" }}>
              {t.deliveryText}
            </p>
          </div>
          <Link
            href={`${prefix}/menu`}
            className="shrink-0 px-8 py-3.5 bg-[#2B2620] hover:bg-[#1A1814] text-[#EDE3CE] font-bold text-xs tracking-[0.15em] uppercase transition-colors"
          >
            {t.btnMenu}
          </Link>
        </div>
      </section>

      {/* ── 7. BUSINESS BLOCK ── */}
      <section className="py-16 px-4 sm:px-6 lg:px-8 border-t border-[#9C7A3F]/20 bg-[#F7F2E7]">
        <div className="max-w-5xl mx-auto grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          <div className="p-8 border border-[#9C7A3F]/20 bg-[#EDE3CE] space-y-4">
            <div className="flex items-center gap-2.5">
              <MapPin size={22} className="text-[#9C7A3F] shrink-0" />
              <h3 className="font-bold text-[#2B2620] uppercase tracking-widest text-sm">{t.addressLabel}</h3>
            </div>
            <p className="text-xs text-[#2B2620]/60 leading-relaxed">
              {RESTAURANT_INFO.address.street} {RESTAURANT_INFO.address.locality}, {RESTAURANT_INFO.address.region} {RESTAURANT_INFO.address.postalCode}
            </p>
          </div>

          <div className="p-8 border border-[#9C7A3F]/20 bg-[#EDE3CE] space-y-4">
            <div className="flex items-center gap-2.5">
              <Clock size={22} className="text-[#9C7A3F] shrink-0" />
              <h3 className="font-bold text-[#2B2620] uppercase tracking-widest text-sm">{t.hoursLabel}</h3>
            </div>
            <p className="text-xs text-[#2B2620]/60 leading-relaxed">{t.hoursText}</p>
          </div>

          <div className="p-8 border border-[#9C7A3F]/20 bg-[#EDE3CE] space-y-4">
            <div className="flex items-center gap-2.5">
              <UtensilsCrossed size={22} className="text-[#9C7A3F] shrink-0" />
              <h3 className="font-bold text-[#2B2620] uppercase tracking-widest text-sm">{t.cuisineLabel}</h3>
            </div>
            <p className="text-xs text-[#2B2620]/60 leading-relaxed">
              {t.cuisineText} · {t.priceLabel}: ₺₺
            </p>
          </div>

          <div className="p-8 border border-[#9C7A3F]/20 bg-[#EDE3CE] space-y-4">
            <div className="flex items-center gap-2.5">
              <Star size={22} className="text-[#9C7A3F] shrink-0" />
              <h3 className="font-bold text-[#2B2620] uppercase tracking-widest text-sm">{t.ratingLabel}</h3>
            </div>
            <p className="text-xs text-[#2B2620]/60 leading-relaxed">{t.ratingText}</p>
            <a href="tel:+905439233696" className="flex items-center gap-2 text-[#9C7A3F] font-bold text-xs uppercase tracking-[0.1em] hover:text-[#2B2620] transition-colors">
              <Phone size={14} />
              <span>{RESTAURANT_INFO.phoneDisplay}</span>
            </a>
          </div>
        </div>
      </section>

      {/* ── 8. FAQ ── */}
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

          <div className="text-center mt-14">
            <Link
              href={`${prefix}/turkish-breakfast-cihangir`}
              className="inline-flex items-center gap-2 text-[#9C7A3F] font-bold text-xs uppercase tracking-[0.15em] hover:text-[#2B2620] transition-colors"
            >
              <span className="underline underline-offset-4 decoration-[#9C7A3F]/50">{t.breakfastLinkText}</span>
            </Link>
          </div>
        </div>
      </section>
    </article>
  );
}
