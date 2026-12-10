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
} from "lucide-react";
import lateNightTranslations from "@/i18n/lateNightTranslations";
import { menuTranslations } from "@/i18n/translations";
import { menuData } from "@/data/menuData";
import { RESTAURANT_INFO } from "@/data/breakfastConfig";

/**
 * Shared renderer for the story and guide pages (dish stories, first-visit
 * guide, Cihangir guide). Copy comes from the page's own translations file.
 *
 * PRICE RULE: this component never reads a price from a static file. The
 * page passes `livePrices`, the database price map from getLivePricesMap()
 * (the same source that serves /api/prices). A dish card shows a price only
 * when the database has a record for that dish; otherwise the dish is named
 * without a price.
 */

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

export default function ArticlePage({ t, lang, slug, livePrices }) {
  const siteUrl = RESTAURANT_INFO.siteUrl;
  const isRTL = lang === "ar" || lang === "fa";
  const prefix = `/${lang}`;
  const menuT = menuTranslations[lang] || menuTranslations.en;
  const block = lateNightTranslations[lang] || lateNightTranslations.en;

  const livePrice = (id) => {
    const value = livePrices?.[id];
    return value == null || value === "" ? null : Number(value);
  };
  const dishName = (id) =>
    menuT.items[id]?.name || menuTranslations.en.items[id]?.name || menuTranslations.tr.items[id]?.name || id;
  const dishDesc = (id) =>
    menuT.items[id]?.desc || menuTranslations.en.items[id]?.desc || "";

  const faqSchema = t.faq
    ? {
        "@context": "https://schema.org",
        "@type": "FAQPage",
        mainEntity: t.faq.map((f) => ({
          "@type": "Question",
          name: f.q,
          acceptedAnswer: { "@type": "Answer", text: f.a },
        })),
      }
    : null;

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

  const renderDishCard = (id) => {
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
            <h3 className="font-bold text-[#2B2620] text-sm sm:text-base leading-snug" style={{ fontFamily: "var(--font-inter)" }}>
              {dishName(id)}
            </h3>
            {price != null && (
              <span className="shrink-0 font-black text-[#6E4F1A] text-sm sm:text-base whitespace-nowrap">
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
  };

  return (
    <article className="min-h-screen bg-[#EDE3CE] text-[#2B2620] font-sans selection:bg-[#9C7A3F] selection:text-[#EDE3CE]" dir={isRTL ? "rtl" : "ltr"}>
      {faqSchema && (
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
        />
      )}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(restaurantSchema) }}
      />

      {/* ── HERO ── */}
      <section className="relative flex items-center justify-center pt-32 pb-20 px-4 overflow-hidden bg-[#F7F2E7]">
        <div className="absolute inset-0 border-b border-[#9C7A3F]/20"></div>
        <div className="max-w-4xl mx-auto text-center space-y-8 relative z-10">
          {t.badge && (
            <div className="inline-flex items-center gap-3 px-5 py-2 border border-[#9C7A3F]/40 text-[#6E4F1A] text-xs font-bold uppercase tracking-[0.2em]">
              <UtensilsCrossed size={14} />
              <span>{t.badge}</span>
            </div>
          )}

          <h1
            className="text-4xl sm:text-6xl font-black text-[#2B2620] leading-[1.1] tracking-tight"
            style={{ fontFamily: "var(--font-cairo)" }}
          >
            {t.h1}
          </h1>

          <p className="max-w-2xl mx-auto text-sm sm:text-base md:text-lg text-[#2B2620]/75 font-medium leading-relaxed" style={{ fontFamily: "var(--font-inter)" }}>
            {t.lead}
          </p>
          {t.second && (
            <p className="max-w-2xl mx-auto text-sm sm:text-base md:text-lg text-[#2B2620]/75 font-medium leading-relaxed" style={{ fontFamily: "var(--font-inter)" }}>
              {t.second}
            </p>
          )}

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

      {/* ── QUICK FACTS (optional) ── */}
      {t.facts && (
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
                      <Icon size={18} className="text-[#6E4F1A] shrink-0" />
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
      )}

      {/* ── SECTIONS ── */}
      {t.sections.map((section, si) => (
        <section
          key={si}
          className={`py-16 px-4 sm:px-6 lg:px-8 ${si % 2 === 1 ? "bg-[#F7F2E7] border-y border-[#9C7A3F]/20" : ""}`}
        >
          <div className="max-w-3xl mx-auto space-y-5">
            <h2 className="text-3xl sm:text-4xl font-black text-[#2B2620]" style={{ fontFamily: "var(--font-cairo)" }}>
              {section.title}
            </h2>
            {section.paras.map((para, pi) => (
              <p key={pi} className="text-[#2B2620]/75 text-sm sm:text-base md:text-lg leading-relaxed" style={{ fontFamily: "var(--font-inter)" }}>
                {para}
              </p>
            ))}
            {section.link && (
              <p>
                <Link
                  href={`${prefix}/${section.link.slug}`}
                  className="inline-flex items-center gap-2 text-[#6E4F1A] font-bold text-xs uppercase tracking-[0.15em] hover:text-[#2B2620] transition-colors"
                >
                  <span className="underline underline-offset-4 decoration-[#9C7A3F]/50">{section.link.label}</span>
                </Link>
              </p>
            )}
          </div>
          {section.dishes && (
            <div className="max-w-6xl mx-auto mt-10">
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
                {section.dishes.map((id) => renderDishCard(id))}
              </div>
            </div>
          )}
        </section>
      ))}

      {/* ── BUSINESS BLOCK ── */}
      <section className="py-16 px-4 sm:px-6 lg:px-8 border-t border-[#9C7A3F]/20 bg-[#F7F2E7]">
        <div className="max-w-5xl mx-auto grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          <div className="p-8 border border-[#9C7A3F]/20 bg-[#EDE3CE] space-y-4">
            <div className="flex items-center gap-2.5">
              <MapPin size={22} className="text-[#6E4F1A] shrink-0" />
              <h3 className="font-bold text-[#2B2620] uppercase tracking-widest text-sm">{block.addressLabel}</h3>
            </div>
            <p className="text-xs text-[#2B2620]/60 leading-relaxed">
              {RESTAURANT_INFO.address.street} {RESTAURANT_INFO.address.locality}, {RESTAURANT_INFO.address.region} {RESTAURANT_INFO.address.postalCode}
            </p>
          </div>

          <div className="p-8 border border-[#9C7A3F]/20 bg-[#EDE3CE] space-y-4">
            <div className="flex items-center gap-2.5">
              <Clock size={22} className="text-[#6E4F1A] shrink-0" />
              <h3 className="font-bold text-[#2B2620] uppercase tracking-widest text-sm">{block.hoursLabel}</h3>
            </div>
            <p className="text-xs text-[#2B2620]/60 leading-relaxed">{block.hoursText}</p>
          </div>

          <div className="p-8 border border-[#9C7A3F]/20 bg-[#EDE3CE] space-y-4">
            <div className="flex items-center gap-2.5">
              <UtensilsCrossed size={22} className="text-[#6E4F1A] shrink-0" />
              <h3 className="font-bold text-[#2B2620] uppercase tracking-widest text-sm">{block.cuisineLabel}</h3>
            </div>
            <p className="text-xs text-[#2B2620]/60 leading-relaxed">
              {block.cuisineText} · {block.priceLabel}: ₺₺
            </p>
          </div>

          <div className="p-8 border border-[#9C7A3F]/20 bg-[#EDE3CE] space-y-4">
            <div className="flex items-center gap-2.5">
              <Star size={22} className="text-[#6E4F1A] shrink-0" />
              <h3 className="font-bold text-[#2B2620] uppercase tracking-widest text-sm">{block.ratingLabel}</h3>
            </div>
            <p className="text-xs text-[#2B2620]/60 leading-relaxed">{block.ratingText}</p>
            <a href="tel:+905439233696" className="flex items-center gap-2 text-[#6E4F1A] font-bold text-xs uppercase tracking-[0.1em] hover:text-[#2B2620] transition-colors">
              <Phone size={14} />
              <span>{RESTAURANT_INFO.phoneDisplay}</span>
            </a>
          </div>
        </div>
      </section>

      {/* ── FAQ ── */}
      {t.faq && (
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
      )}

      {/* ── RELATED ── */}
      {t.related && (
        <section className="py-16 px-4 sm:px-6 lg:px-8 border-t border-[#9C7A3F]/20">
          <div className="max-w-3xl mx-auto">
            <h2 className="text-2xl sm:text-3xl font-black text-[#2B2620] mb-8" style={{ fontFamily: "var(--font-cairo)" }}>
              {t.relatedTitle}
            </h2>
            <ul className="space-y-4">
              {t.related.map((rel) => (
                <li key={rel.slug}>
                  <Link
                    href={`${prefix}/${rel.slug}`}
                    className="inline-flex items-center gap-2 text-[#6E4F1A] font-bold text-sm hover:text-[#2B2620] transition-colors"
                  >
                    <span className="underline underline-offset-4 decoration-[#9C7A3F]/50">{rel.title}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </section>
      )}
    </article>
  );
}
