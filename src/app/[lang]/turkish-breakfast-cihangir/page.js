import BreakfastLandingPage from "@/components/BreakfastLandingPage";
import breakfastTranslations from "@/i18n/breakfastTranslations";
import { RESTAURANT_INFO } from "@/data/breakfastConfig";

const siteUrl = RESTAURANT_INFO.siteUrl;
const slug = "turkish-breakfast-cihangir";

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

// Hreflang map shared by every locale of this page. The root URL serves
// Turkish, so x-default and tr point at it; every other locale has its
// own /xx/ URL. (Cycle 49, F11: the old map pointed en at the Turkish
// root URL, and the /en/ URL was in neither the sitemap nor this map.)
function buildAlternates() {
  return {
    "x-default": `${siteUrl}/${slug}`,
    tr: `${siteUrl}/${slug}`,
    en: `${siteUrl}/en/${slug}`,
    ar: `${siteUrl}/ar/${slug}`,
    ru: `${siteUrl}/ru/${slug}`,
    fa: `${siteUrl}/fa/${slug}`,
    fr: `${siteUrl}/fr/${slug}`,
    de: `${siteUrl}/de/${slug}`,
    it: `${siteUrl}/it/${slug}`,
    es: `${siteUrl}/es/${slug}`,
    zh: `${siteUrl}/zh/${slug}`,
    ko: `${siteUrl}/ko/${slug}`,
  };
}

export async function generateMetadata({ params }) {
  const resolvedParams = await params;
  const lang = resolvedParams?.lang || "en";
  const t = breakfastTranslations[lang] || breakfastTranslations.en;

  return {
    title: t.metaTitle,
    description: t.metaDescription,
    alternates: {
      canonical: lang === "tr" ? `${siteUrl}/${slug}` : `${siteUrl}/${lang}/${slug}`,
      languages: buildAlternates(),
    },
    openGraph: {
      title: t.metaTitle,
      description: t.metaDescription,
      url: lang === "tr" ? `${siteUrl}/${slug}` : `${siteUrl}/${lang}/${slug}`,
      siteName: "Kardeşler Kebap & Breakfast Cihangir - Istanbul",
      locale: OG_LOCALES[lang] || "en_US",
      type: "website",
      images: [
        {
          url: `${siteUrl}/images/Serpme-Kahvalti-2-Kisilik.webp`,
          width: 1024,
          height: 677,
          alt: t.heroImageAlt,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: t.metaTitle,
      description: t.metaDescription,
      images: [`${siteUrl}/images/Serpme-Kahvalti-2-Kisilik.webp`],
    },
  };
}

// ─── Restaurant JSON-LD (real data only) ───
const restaurantSchema = {
  "@context": "https://schema.org",
  "@type": "Restaurant",
  "@id": `${siteUrl}/#restaurant`,
  name: "Kardeşler Kebap & Cafe Cihangir", // homepage entity name (RootShell)
  alternateName: ["Kardeşler Cihangir", "Kardesler Cihangir", "كارديشلر جيهانكير"],
  description:
    "Authentic Turkish breakfast and kebab restaurant in Cihangir, Beyoğlu, Istanbul. Serving traditional Serpme Kahvaltı and freshly cooked egg dishes daily.",
  url: siteUrl,
  telephone: RESTAURANT_INFO.phone,
  image: [
    {
      "@type": "ImageObject",
      url: `${siteUrl}/images/Serpme-Kahvalti-2-Kisilik.webp`,
      caption: "Traditional Turkish Breakfast Serpme Kahvaltı at Kardeşler Cihangir",
      width: 1024,
      height: 677,
    },
    {
      "@type": "ImageObject",
      url: `${siteUrl}/images/menemen.webp`,
      caption: "Menemen — Turkish egg and pepper dish at Kardeşler Cihangir",
    },
    {
      "@type": "ImageObject",
      url: `${siteUrl}/images/hero-bg.webp`,
      caption: "Kardeşler Kebap & Breakfast Cihangir restaurant exterior",
      width: 1200,
      height: 630,
    },
  ],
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
  servesCuisine: ["Turkish", "Breakfast", "Kebab", "Mediterranean"],
  priceRange: "₺₺",
  menu: `${siteUrl}/menu`,
  acceptsReservations: "False",
  currenciesAccepted: "TRY",
  paymentAccepted: "Cash, Credit Card",
  sameAs: [
    RESTAURANT_INFO.instagram,
    `https://www.google.com/maps/place/?q=place_id:${RESTAURANT_INFO.googleMapsPlaceId}`,
  ],
};

export default async function TurkishBreakfastCihangirPage({ params }) {
  const resolvedParams = await params;
  const lang = resolvedParams?.lang || "en";
  const t = breakfastTranslations[lang] || breakfastTranslations.en;

  // FAQ schema from this locale's own translations, same shape as the
  // root (Turkish) breakfast page. Cycle 49, F11: the old page shipped
  // one hardcoded English FAQ on all 10 locale URLs.
  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: t.faq.map((f) => ({
      "@type": "Question",
      name: f.q,
      acceptedAnswer: { "@type": "Answer", text: f.a },
    })),
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(restaurantSchema) }}
      />
      <BreakfastLandingPage locale={lang} />
    </>
  );
}
