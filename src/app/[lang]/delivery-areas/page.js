export const revalidate = 604800;
import React from "react";
import Link from "next/link";
import { MapPin, Phone, Truck } from "lucide-react";
import { translations } from "@/i18n/translations";
import { RESTAURANT_INFO } from "@/data/breakfastConfig";
import { getDeliveryZones, DISTRICT_FALLBACK_MINIMUMS } from "@/lib/services/zoneService";
import { aggregateZones, foldZoneName } from "@/lib/zoneMatch";
import { MAHALLELER } from "@/lib/mahalleler";

const slug = "delivery-areas";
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

const DISTRICT_ORDER = ["Beyoğlu", "Şişli", "Beşiktaş", "Fatih"];

function formatPrice(value, lang) {
  const locale = lang === "fa" ? "fa-IR" : lang === "ar" ? "ar-u-nu-latn" : lang;
  return `${new Intl.NumberFormat(locale, { maximumFractionDigits: 0 }).format(value)} ₺`;
}

export async function generateMetadata({ params }) {
  const resolvedParams = await params;
  const lang = resolvedParams?.lang || "tr";
  const t = translations[lang]?.deliveryAreas || translations.en.deliveryAreas;

  const languages = { "x-default": `${siteUrl}/tr/${slug}` };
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

export default async function DeliveryAreasPage({ params }) {
  const resolvedParams = await params;
  const lang = resolvedParams?.lang || "tr";
  const t = translations[lang]?.deliveryAreas || translations.en.deliveryAreas;
  const isRTL = lang === "ar" || lang === "fa";
  const prefix = `/${lang}`;

  // Zones come from the delivery_zones table through the cached service.
  // The page prefers the site's own picker names for display; panel-only
  // names fall back to the cleaned panel name inside aggregateZones.
  const zones = await getDeliveryZones();
  const displayNameFor = (district, foldedName) => {
    const list = MAHALLELER[district] || [];
    return list.find((name) => foldZoneName(name) === foldedName) || null;
  };
  const groups = aggregateZones(zones, displayNameFor);
  const hasZones = groups.length > 0;

  const openByDistrict = DISTRICT_ORDER.map((district) => ({
    district,
    neighborhoods: groups
      .filter((g) => g.district === district && g.open)
      .sort((a, b) => a.name.localeCompare(b.name, "tr")),
  })).filter((entry) => entry.neighborhoods.length > 0);

  return (
    <article className="min-h-screen bg-[#EDE3CE] text-[#2B2620] font-sans selection:bg-[#9C7A3F] selection:text-[#EDE3CE]" dir={isRTL ? "rtl" : "ltr"}>
      {/* ── HERO ── */}
      <section className="relative flex items-center justify-center pt-32 pb-16 px-4 overflow-hidden bg-[#F7F2E7]">
        <div className="absolute inset-0 border-b border-[#9C7A3F]/20"></div>
        <div className="max-w-4xl mx-auto text-center space-y-8 relative z-10">
          <div className="inline-flex items-center gap-3 px-5 py-2 border border-[#9C7A3F]/40 text-[#6E4F1A] text-xs font-bold uppercase tracking-[0.2em]">
            <Truck size={14} />
            <span>{t.minOrderLabel}</span>
          </div>

          <h1
            className="text-4xl sm:text-6xl font-black text-[#2B2620] leading-[1.1] tracking-tight"
            style={{ fontFamily: "var(--font-cairo)" }}
          >
            {t.title}
          </h1>

          <p className="max-w-2xl mx-auto text-sm sm:text-base md:text-lg text-[#2B2620]/75 font-medium leading-relaxed" style={{ fontFamily: "var(--font-inter)" }}>
            {t.intro}
          </p>

          {!hasZones && (
            <p className="max-w-2xl mx-auto text-sm sm:text-base text-[#2B2620]/70 leading-relaxed" style={{ fontFamily: "var(--font-inter)" }}>
              {t.fallbackNote}
            </p>
          )}

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-2">
            <Link
              href={`${prefix}/menu`}
              className="w-full sm:w-auto px-10 py-4 bg-[#4E5F4C] hover:bg-[#3D4B3B] text-[#EDE3CE] font-bold text-xs tracking-[0.15em] uppercase transition-colors"
            >
              {t.orderCta}
            </Link>
            <a
              href={`tel:${RESTAURANT_INFO.phone}`}
              className="w-full sm:w-auto px-10 py-4 border border-[#4E5F4C]/40 text-[#4E5F4C] hover:bg-[#4E5F4C]/10 font-bold text-xs tracking-[0.15em] uppercase transition-colors flex items-center justify-center gap-2"
            >
              <Phone size={16} />
              <span>{RESTAURANT_INFO.phoneDisplay}</span>
            </a>
          </div>
        </div>
      </section>

      {/* ── DISTRICT LISTS ── */}
      {hasZones ? (
        <section className="py-16 px-4 sm:px-6 lg:px-8">
          <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-8">
            {openByDistrict.map(({ district, neighborhoods }) => (
              <div key={district} className="bg-[#F7F2E7] border border-[#9C7A3F]/20 p-7 sm:p-8">
                <div className="flex items-center gap-2.5 mb-6">
                  <MapPin size={20} className="text-[#6E4F1A] shrink-0" />
                  <h2 className="text-xl sm:text-2xl font-black text-[#2B2620]" style={{ fontFamily: "var(--font-cairo)" }}>
                    {t.districtHeading.replace("{district}", district)}
                  </h2>
                </div>
                <ul className="divide-y divide-[#9C7A3F]/15">
                  {neighborhoods.map((n) => (
                    <li key={n.name} className="flex items-baseline justify-between gap-4 py-2.5">
                      <span className="font-medium text-[#2B2620] text-sm sm:text-base" style={{ fontFamily: "var(--font-inter)" }}>
                        {n.name}
                      </span>
                      <span className="shrink-0 text-right">
                        <span className="block text-[10px] uppercase tracking-widest text-[#514A3C]">{t.minOrderLabel}</span>
                        <span className="font-black text-[#6E4F1A] text-sm sm:text-base whitespace-nowrap">
                          {formatPrice(n.minOrder, lang)}
                        </span>
                      </span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </section>
      ) : (
        <section className="py-16 px-4 sm:px-6 lg:px-8">
          <div className="max-w-4xl mx-auto grid grid-cols-1 sm:grid-cols-2 gap-6">
            {DISTRICT_ORDER.map((district) => (
              <div key={district} className="bg-[#F7F2E7] border border-[#9C7A3F]/20 p-7 flex items-center justify-between gap-4">
                <div className="flex items-center gap-2.5">
                  <MapPin size={20} className="text-[#6E4F1A] shrink-0" />
                  <h2 className="text-lg sm:text-xl font-black text-[#2B2620]" style={{ fontFamily: "var(--font-cairo)" }}>
                    {t.districtHeading.replace("{district}", district)}
                  </h2>
                </div>
                <span className="shrink-0 text-right">
                  <span className="block text-[10px] uppercase tracking-widest text-[#514A3C]">{t.minOrderLabel}</span>
                  <span className="font-black text-[#6E4F1A] text-base whitespace-nowrap">
                    {formatPrice(DISTRICT_FALLBACK_MINIMUMS[district], lang)}
                  </span>
                </span>
              </div>
            ))}
          </div>
        </section>
      )}
    </article>
  );
}
