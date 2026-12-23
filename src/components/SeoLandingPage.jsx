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
  ShieldCheck,
  MessageCircle,
} from "lucide-react";
import { menuTranslations } from "@/i18n/translations";
import { menuData } from "@/data/menuData";
import { RESTAURANT_INFO } from "@/data/breakfastConfig";
import { getLivePricesMap } from "@/lib/services/priceService";
import { getDeliveryZones, DISTRICT_FALLBACK_MINIMUMS } from "@/lib/services/zoneService";
import FaqAccordion from "@/components/FaqAccordion";
import {
  SEO_LANDING_LOCALES,
  commonLabels,
  seoLandingTranslations,
} from "@/i18n/seoLandingTranslations";

const siteUrl = RESTAURANT_INFO.siteUrl;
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

// Page configuration: dish ids per group (aligned with t.groups order),
// optional nearby-zone filter and reservation block. Prices are NEVER
// static: they come from the live price map at render time.
export const SEO_LANDING_PAGES = {
  "pide-lahmacun-cihangir": {
    icon: UtensilsCrossed,
    dishGroups: [
      ["lahmacun_item", "ozel_lahmacun", "etli_konya", "peymacun"],
      ["kasarli_pide", "kiymali_pide", "kusbasili_pide", "kavurmali_kasarli_pide"],
      ["pastirma_kavurmali_kasarli_pide", "ispanakli_pide", "beyaz_peynirli_pide", "kasarli_mantarli_sebzeli_pide"],
    ],
    menuHash: "pide",
  },
  "halal-restaurant-taksim": {
    icon: ShieldCheck,
    dishGroups: [
      ["adana_kuzu_sis_kebap", "iskender_kebap", "beyti_kebap", "kuzu_sis_kebap"],
      ["adana_durum", "tavuk_sis_durum", "lahmacun_item", "kiymali_pide"],
      ["ezogelin_mercimek_corbasi", "humus", "kunefe", "firin_sutlac"],
    ],
  },
  "group-dinner-taksim": {
    icon: CalendarCheck,
    dishGroups: [
      ["karisik_kebap_1", "karisik_kebap_2", "vali_kebabi", "kiremit_kebap"],
      ["karisik_meze_tabagi", "humus", "icli_kofte", "coban_salata"],
      ["kunefe", "kazandibi", "trilece", "ayran_litrelik"],
    ],
    reservation: true,
  },
  "galataport-karakoy-delivery": {
    icon: Truck,
    dishGroups: [
      ["adana_durum", "iskender_kebap", "lahmacun_item", "kiymali_kasarli_pide"],
      ["adana_kuzu_sis_kebap", "tavuk_sis_izgara", "karisik_meze_tabagi", "kunefe"],
    ],
    // Neighbourhoods around Karaköy / Tophane / Galataport / Cihangir
    // (folded, accent-free). Only rows that exist AND are active in the
    // live delivery_zones table are shown.
    zoneKeywords: [
      "kilicali", "kemankes", "mueyyetzade", "muyyetzade", "arap cami", "bereketzade",
      "sahkulu", "tomtom", "purtelas", "cihangir", "firuzaga", "kuloglu",
      "gumussuyu", "omer avni", "hacimimi", "katip mustafa", "asmali mescit",
    ],
  },
};

const MENU_BY_ID = {};
for (const category of menuData) {
  for (const item of category.items) MENU_BY_ID[item.id] = item;
}

const fold = (s) =>
  String(s || "")
    .replace(/İ/g, "i")
    .replace(/I/g, "ı")
    .toLowerCase()
    .replace(/ı/g, "i")
    .replace(/ş/g, "s")
    .replace(/ç/g, "c")
    .replace(/ğ/g, "g")
    .replace(/ü/g, "u")
    .replace(/ö/g, "o")
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "");

function formatPrice(value, lang) {
  const locale = lang === "fa" ? "fa-IR" : lang === "ar" ? "ar-u-nu-latn" : lang;
  return `${new Intl.NumberFormat(locale, { maximumFractionDigits: 0 }).format(value)} ₺`;
}

const pageUrl = (slug, lang) => (lang === "tr" ? `${siteUrl}/${slug}` : `${siteUrl}/${lang}/${slug}`);

export function buildSeoLandingMetadata(slug, lang) {
  const all = seoLandingTranslations[slug];
  const contentLang = all[lang] ? lang : "en";
  const t = all[contentLang];
  const languages = { "x-default": pageUrl(slug, "tr") };
  for (const l of SEO_LANDING_LOCALES) languages[l] = pageUrl(slug, l);
  return {
    title: t.metaTitle,
    description: t.metaDescription,
    alternates: {
      canonical: pageUrl(slug, lang),
      languages,
    },
    openGraph: {
      title: t.metaTitle,
      description: t.metaDescription,
      url: pageUrl(slug, lang),
      siteName: RESTAURANT_INFO.name,
      locale: OG_LOCALES[lang] || "en_US",
      type: "website",
    },
  };
}

const FACT_ICONS = [Clock, MapPin, Truck, ShieldCheck];

export default async function SeoLandingPage({ slug, lang = "tr" }) {
  const config = SEO_LANDING_PAGES[slug];
  const all = seoLandingTranslations[slug];
  const contentLang = all[lang] ? lang : "en";
  const t = all[contentLang];
  const c = commonLabels[contentLang];
  const isRTL = contentLang === "ar" || contentLang === "fa";
  const prefix = `/${lang}`;
  const menuT = menuTranslations[contentLang] || menuTranslations.en;
  const HeroIcon = config.icon || UtensilsCrossed;

  let livePrices = {};
  try { livePrices = await getLivePricesMap(); } catch (_) { livePrices = {}; }
  const livePrice = (id) => {
    const v = livePrices[id];
    return v == null || v === "" ? null : Number(v);
  };

  let zones = [];
  try { zones = await getDeliveryZones(); } catch (_) { zones = []; }
  const cihangirRow = zones.find((z) => z.active && /cihangir/i.test(z.neighborhood));
  const cihangirMin = cihangirRow?.minOrder || DISTRICT_FALLBACK_MINIMUMS["Beyoğlu"];

  const nearbyZones = config.zoneKeywords
    ? zones
        .filter((z) => z.active && /beyo/i.test(fold(z.district)) && config.zoneKeywords.some((k) => fold(z.neighborhood).includes(k)))
        .sort((a, b) => a.minOrder - b.minOrder || a.neighborhood.localeCompare(b.neighborhood, "tr"))
    : [];

  const dishName = (id) =>
    menuT.items?.[id]?.name || menuTranslations.en.items?.[id]?.name || menuTranslations.tr.items?.[id]?.name || id;
  const dishDesc = (id) => menuT.items?.[id]?.desc || menuTranslations.en.items?.[id]?.desc || "";

  const waHref = `https://wa.me/${RESTAURANT_INFO.phone.replace(/\D/g, "")}?text=${encodeURIComponent(t.waText)}`;
  const telHref = `tel:${RESTAURANT_INFO.phone}`;

  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: t.faq.map((f) => ({
      "@type": "Question",
      name: f.q,
      acceptedAnswer: { "@type": "Answer", text: f.a },
    })),
  };

  const related = Object.keys(seoLandingTranslations)
    .filter((s) => s !== slug)
    .map((s) => ({ href: `${prefix}/${s}`, title: (seoLandingTranslations[s][contentLang] || seoLandingTranslations[s].en).navTitle }));

  return (
    <article
      className="min-h-screen bg-[#EDE3CE] text-[#2B2620] font-sans selection:bg-[#9C7A3F] selection:text-[#EDE3CE]"
      dir={isRTL ? "rtl" : "ltr"}
      lang={contentLang}
    >
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />

      {/* ── 1. HERO ── */}
      <section className="relative flex items-center justify-center pt-32 pb-16 px-4 overflow-hidden bg-[#F7F2E7]">
        <div className="absolute inset-0 border-b border-[#9C7A3F]/20"></div>
        <div className="max-w-4xl mx-auto text-center space-y-7 relative z-10">
          <div className="inline-flex items-center gap-3 px-5 py-2 border border-[#9C7A3F]/40 text-[#6E4F1A] text-xs font-bold uppercase tracking-[0.2em]">
            <HeroIcon size={14} />
            <span>{t.badge}</span>
          </div>
          <h1 className="text-4xl sm:text-6xl font-black text-[#2B2620] leading-[1.1] tracking-tight" style={{ fontFamily: "var(--font-cairo)" }}>
            {t.h1}
          </h1>
          <p className="max-w-2xl mx-auto text-sm sm:text-base md:text-lg text-[#2B2620]/75 font-medium leading-relaxed" style={{ fontFamily: "var(--font-inter)" }}>
            {t.lead}
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-3 pt-2">
            <a
              href={waHref}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full sm:w-auto px-8 py-4 bg-[#25D366] hover:bg-[#1EB856] text-white font-bold text-xs tracking-[0.15em] uppercase transition-colors flex items-center justify-center gap-2"
            >
              <MessageCircle size={16} />
              <span>{t.ctaWhatsApp}</span>
            </a>
            <Link
              href={`${prefix}/menu${config.menuHash ? `#${config.menuHash}` : ""}`}
              className="w-full sm:w-auto px-8 py-4 bg-[#2B2620] hover:bg-[#1A1814] text-[#EDE3CE] font-bold text-xs tracking-[0.15em] uppercase transition-colors"
            >
              {c.ctaMenu}
            </Link>
            <a
              href={RESTAURANT_INFO.googleMapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full sm:w-auto px-8 py-4 border border-[#2B2620]/40 text-[#2B2620] hover:bg-[#2B2620]/5 font-bold text-xs tracking-[0.15em] uppercase transition-colors flex items-center justify-center gap-2"
            >
              <Navigation size={16} />
              <span>{c.ctaDirections}</span>
            </a>
          </div>

          <p className="text-[13px] font-semibold text-[#2B2620]">
            <Link href={`${prefix}/delivery-areas`} className="underline underline-offset-4">
              {c.deliveryMinNote.replace("{min}", String(cihangirMin))}
            </Link>
          </p>
        </div>
      </section>

      {/* ── 2. QUICK FACTS ── */}
      <section className="py-12 px-4 sm:px-6 lg:px-8 border-b border-[#9C7A3F]/20">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-2xl sm:text-3xl font-black text-center mb-8" style={{ fontFamily: "var(--font-cairo)" }}>
            {t.factsTitle}
          </h2>
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
            {t.facts.map((fact, i) => {
              const Icon = FACT_ICONS[i] || Clock;
              return (
                <div key={fact.label} className="bg-[#F7F2E7] border border-[#9C7A3F]/20 p-5 space-y-2">
                  <div className="flex items-center gap-2">
                    <Icon size={18} className="text-[#6E4F1A] shrink-0" />
                    <h3 className="font-bold uppercase tracking-widest text-[11px]">{fact.label}</h3>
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

      {/* ── 3. NEARBY ZONES (delivery page only, live data) ── */}
      {config.zoneKeywords && (
        <section className="py-16 px-4 sm:px-6 lg:px-8 bg-[#F7F2E7] border-b border-[#9C7A3F]/20">
          <div className="max-w-4xl mx-auto space-y-6">
            <div className="text-center space-y-3">
              <h2 className="text-2xl sm:text-3xl font-black" style={{ fontFamily: "var(--font-cairo)" }}>{t.zonesTitle}</h2>
              <p className="text-sm sm:text-base text-[#2B2620]/70" style={{ fontFamily: "var(--font-inter)" }}>{t.zonesIntro}</p>
            </div>
            {nearbyZones.length > 0 ? (
              <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {nearbyZones.map((z) => (
                  <li key={`${z.district}-${z.neighborhood}`} className="flex items-center justify-between gap-3 bg-[#EDE3CE] border border-[#9C7A3F]/20 px-4 py-3">
                    <span className="font-semibold text-sm">{z.neighborhood}</span>
                    <span className="text-sm font-black text-[#6E4F1A] whitespace-nowrap">
                      {t.zoneMinLabel}: {formatPrice(z.minOrder, contentLang)}
                    </span>
                  </li>
                ))}
              </ul>
            ) : (
              <p className="text-center font-semibold">
                {t.zonesFallback.replace("{min}", String(DISTRICT_FALLBACK_MINIMUMS["Beyoğlu"]))}
              </p>
            )}
            <p className="text-center">
              <Link href={`${prefix}/delivery-areas`} className="underline underline-offset-4 font-bold text-sm text-[#6E4F1A]">
                {c.deliveryAreasLink}
              </Link>
            </p>
          </div>
        </section>
      )}

      {/* ── 4. DISHES (live prices) ── */}
      <section className="py-16 px-4 sm:px-6 lg:px-8">
        <div className="max-w-6xl mx-auto">
          <div className="text-center space-y-3 mb-12">
            <h2 className="text-3xl sm:text-4xl font-black" style={{ fontFamily: "var(--font-cairo)" }}>{t.dishesTitle}</h2>
            <p className="max-w-2xl mx-auto text-[#2B2620]/70 text-sm sm:text-base" style={{ fontFamily: "var(--font-inter)" }}>
              {t.dishesIntro} {c.pricesNote}
            </p>
          </div>
          {config.dishGroups.map((ids, gi) => {
            const items = ids.filter((id) => MENU_BY_ID[id]);
            if (!items.length || !t.groups[gi]) return null;
            return (
              <div key={gi} className="mb-12 last:mb-0">
                <div className="flex items-center gap-3 mb-2">
                  <UtensilsCrossed size={20} className="text-[#6E4F1A] shrink-0" />
                  <h3 className="text-xl sm:text-2xl font-black" style={{ fontFamily: "var(--font-cairo)" }}>{t.groups[gi].title}</h3>
                </div>
                <p className="text-[#2B2620]/70 text-sm sm:text-base mb-5 max-w-3xl" style={{ fontFamily: "var(--font-inter)" }}>{t.groups[gi].intro}</p>
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
                  {items.map((id) => {
                    const item = MENU_BY_ID[id];
                    const price = livePrice(id);
                    return (
                      <div key={id} className="bg-[#F7F2E7] border border-[#9C7A3F]/20 overflow-hidden flex flex-col">
                        {item.image && (
                          <div className="relative w-full h-44">
                            <Image
                              src={item.image}
                              alt={dishName(id)}
                              fill
                              loading="lazy"
                              sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                              style={{ objectFit: "cover" }}
                            />
                          </div>
                        )}
                        <div className="p-5 flex flex-col gap-2 flex-1">
                          <div className="flex items-start justify-between gap-3">
                            <h4 className="font-bold text-sm sm:text-base leading-snug" style={{ fontFamily: "var(--font-inter)" }}>{dishName(id)}</h4>
                            {price != null && (
                              <span className="shrink-0 font-black text-[#6E4F1A] text-sm sm:text-base whitespace-nowrap">{formatPrice(price, contentLang)}</span>
                            )}
                          </div>
                          <p className="text-xs sm:text-sm text-[#2B2620]/65 leading-relaxed" style={{ fontFamily: "var(--font-inter)" }}>{dishDesc(id)}</p>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* ── 5. RESERVATION (group page only) ── */}
      {config.reservation && (
        <section className="py-14 px-4 sm:px-6 lg:px-8">
          <div className="max-w-4xl mx-auto bg-[#F7F2E7] border border-[#9C7A3F]/20 p-8 sm:p-10 flex flex-col sm:flex-row items-start sm:items-center gap-6">
            <div className="flex-1 space-y-3">
              <div className="flex items-center gap-3">
                <CalendarCheck size={24} className="text-[#6E4F1A] shrink-0" />
                <h2 className="text-xl sm:text-2xl font-black" style={{ fontFamily: "var(--font-cairo)" }}>{t.reservationTitle}</h2>
              </div>
              <p className="text-[#2B2620]/75 text-sm sm:text-base" style={{ fontFamily: "var(--font-inter)" }}>{t.reservationText}</p>
            </div>
            <div className="flex flex-col gap-3 w-full sm:w-auto">
              <a href={waHref} target="_blank" rel="noopener noreferrer" className="px-8 py-3.5 bg-[#25D366] hover:bg-[#1EB856] text-white font-bold text-xs tracking-[0.15em] uppercase text-center">
                {t.ctaWhatsApp}
              </a>
              <a href={telHref} className="px-8 py-3.5 border border-[#2B2620]/40 font-bold text-xs tracking-[0.15em] uppercase text-center flex items-center justify-center gap-2">
                <Phone size={14} />
                <span dir="ltr">{RESTAURANT_INFO.phoneDisplay}</span>
              </a>
            </div>
          </div>
        </section>
      )}

      {/* ── 6. BUSINESS BLOCK ── */}
      <section className="py-14 px-4 sm:px-6 lg:px-8 border-t border-[#9C7A3F]/20 bg-[#F7F2E7]">
        <div className="max-w-5xl mx-auto grid grid-cols-1 sm:grid-cols-3 gap-6">
          <div className="p-7 border border-[#9C7A3F]/20 bg-[#EDE3CE] space-y-3">
            <div className="flex items-center gap-2.5">
              <MapPin size={20} className="text-[#6E4F1A] shrink-0" />
              <h3 className="font-bold uppercase tracking-widest text-sm">{c.addressLabel}</h3>
            </div>
            <p className="text-xs text-[#2B2620]/60 leading-relaxed" dir="ltr">
              {RESTAURANT_INFO.address.street} {RESTAURANT_INFO.address.locality}, {RESTAURANT_INFO.address.region} {RESTAURANT_INFO.address.postalCode}
            </p>
          </div>
          <div className="p-7 border border-[#9C7A3F]/20 bg-[#EDE3CE] space-y-3">
            <div className="flex items-center gap-2.5">
              <Clock size={20} className="text-[#6E4F1A] shrink-0" />
              <h3 className="font-bold uppercase tracking-widest text-sm">{c.hoursLabel}</h3>
            </div>
            <p className="text-xs text-[#2B2620]/60">{c.hoursText}</p>
          </div>
          <div className="p-7 border border-[#9C7A3F]/20 bg-[#EDE3CE] space-y-3">
            <div className="flex items-center gap-2.5">
              <Star size={20} className="text-[#6E4F1A] shrink-0" />
              <h3 className="font-bold uppercase tracking-widest text-sm">{c.ratingLabel}</h3>
            </div>
            <p className="text-xs text-[#2B2620]/60">{c.ratingText}</p>
            <a href={telHref} className="flex items-center gap-2 text-[#6E4F1A] font-bold text-xs uppercase tracking-[0.1em]">
              <Phone size={14} />
              <span dir="ltr">{RESTAURANT_INFO.phoneDisplay}</span>
            </a>
          </div>
        </div>
      </section>

      {/* ── 7. FAQ ── */}
      <FaqAccordion title={t.faqTitle} items={t.faq} />

      {/* ── 8. RELATED PAGES ── */}
      <section className="pb-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl mx-auto text-center space-y-4">
          <h2 className="text-lg font-black" style={{ fontFamily: "var(--font-cairo)" }}>{c.relatedTitle}</h2>
          <div className="flex flex-wrap justify-center gap-x-6 gap-y-3">
            {related.map((r) => (
              <Link key={r.href} href={r.href} className="text-[#6E4F1A] font-bold text-xs uppercase tracking-[0.12em] underline underline-offset-4 decoration-[#9C7A3F]/50">
                {r.title}
              </Link>
            ))}
            <Link href={`${prefix}/late-night-food-taksim`} className="text-[#6E4F1A] font-bold text-xs uppercase tracking-[0.12em] underline underline-offset-4 decoration-[#9C7A3F]/50">
              Late Night · 02:00
            </Link>
            <Link href={`${prefix}/turkish-breakfast-cihangir`} className="text-[#6E4F1A] font-bold text-xs uppercase tracking-[0.12em] underline underline-offset-4 decoration-[#9C7A3F]/50">
              Breakfast · 09:00–13:00
            </Link>
          </div>
        </div>
      </section>
    </article>
  );
}
