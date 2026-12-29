import { AppProvider } from "@/context/AppContext";
import Header from "@/components/Header";
import dynamic from "next/dynamic";
const OrderFlowWrapper = dynamic(() => import("@/components/OrderFlowWrapper"));
const ReservationModalWrapper = dynamic(() => import("@/components/ReservationModalWrapper"));
const MobileStickyCTA = dynamic(() => import("@/components/MobileStickyCTAWrapper"));
const OfferPopup = dynamic(() => import("@/components/OfferPopup"));
const CairoWrap = dynamic(() => import("@/components/CairoWrap"));
import { getLocaleData } from "@/lib/serverLocale";
import { getLivePricesMap } from "@/lib/services/priceService";
import "@/app/globals.css";
import { Analytics } from "@vercel/analytics/next";
import { SpeedInsights } from "@vercel/speed-insights/next";
import Script from "next/script";




export const rootMetadata = {
  metadataBase: new URL("https://www.kardeslercihangir.com"),
  title: "Kardeşler Kebap & Pide Cihangir | 1998'den Beri Geleneksel Lezzetler",
  description:
    "Cihangir'de 1998'den beri Kardeşler Kebap: Adana kebap, taş fırın pide, lahmacun, serpme kahvaltı, 100+ lezzet. Taksim'e 10 dakika, her gün 09:00–02:00.",
  keywords: [
    // Core Brand & Location
    "Kardeşler Cihangir",
    "Kardesler Kebap Cihangir",
    "Cihangir restaurant",
    "kebab Istanbul",
    "pide Cihangir",
    "Turkish restaurant Beyoğlu",
    "Firuzağa mahallesi",
    // Breakfast Specific
    "turkish breakfast cihangir",
    "authentic serpme kahvalti istanbul",
    "breakfast near taksim square",
    "traditional turkish breakfast beyoglu",
    "menemen istanbul",
    "halal breakfast taksim",
    "cihangir cafes",
    "family breakfast istanbul",
    // Kebab & Dining Specific
    "best kebab taksim",
    "adana kebab istanbul",
    "wood fired kebab beyoglu",
    "halal restaurant istanbul",
    "stone oven pide",
    "lahmacun taksim",
    "authentic anatolian cuisine",
    "charcoal grilled meat",
    "best doner taksim",
    "late night food taksim",
    "affordable restaurant taksim",
    // Tourist & Landmarks
    "restaurants near galata tower",
    "best restaurants in istiklal street",
    "food near galataport",
    "where to eat in taksim",
    "istanbul food guide",
    // Multi-lang support
    "أفضل كباب تقسيم",
    "مطعم تركي حلال جيهانكير",
    "فطور تركي أصيل إسطنبول",
    "лучший кебаб Таксим",
    "турецкий завтрак Стамбул",
    "کباب حلال تکسیم",
    "petit déjeuner turc istanbul",
  ],
  alternates: {
    canonical: "/",
    languages: {
      "x-default": "/",
      tr: "/",
      en: "/en",
      ar: "/ar",
      ru: "/ru",
      fa: "/fa",
      fr: "/fr",
      de: "/de",
      it: "/it",
      es: "/es",
      zh: "/zh",
      ko: "/ko",
    },
  },
  icons: {
    icon: [
      { url: "/favicon.ico", sizes: "16x16 32x32 48x48 64x64", type: "image/x-icon" },
      { url: "/icon-192.png", sizes: "192x192", type: "image/png" },
      { url: "/icon-512.png", sizes: "512x512", type: "image/png" },
    ],
    apple: [{ url: "/apple-icon.png", sizes: "180x180", type: "image/png" }],
  },
  authors: [{ name: "Kardeşler Kebap Cihangir" }],
  creator: "Hamed Mohamed",
  openGraph: {
    title: "Kardeşler Kebap & Pide Cihangir | Geleneksel Türk Mutfağı",
    description:
      "Cihangir'in kalbinde 1998'den beri: Adana kebap, taş fırın pide, lahmacun, serpme kahvaltı ve 100+ geleneksel lezzet.",
    url: "https://www.kardeslercihangir.com/",
    siteName: "Kardeşler Cihangir",
    locale: "tr_TR",
    type: "website",
    images: [
      {
        url: "/images/hero-bg.webp",
        width: 1200,
        height: 630,
        alt: "Kardeşler Kebap & Pide — Turkish Restaurant in Cihangir",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Kardeşler Kebap & Pide Cihangir | Geleneksel Lezzetler",
    description:
      "Cihangir'de 1998'den beri — 100+ geleneksel lezzet. Dijital menümüzü keşfedin.",
    images: ["/images/hero-bg.webp"],
  },
  robots: {
    index: true,
    follow: true,
  },
  verification: {
    other: {
      "yandex-verification": "710cc37d4dff5409",
      "naver-site-verification": "b6319ec49f26fbce746741e399b67884a3cd1be3",
    },
  },
  other: {
    "theme-color": "#EDE3CE",
    "apple-mobile-web-app-capable": "yes",
    "apple-mobile-web-app-status-bar-style": "default",
  },
};

// Dynamic URL for Schema
const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || "https://www.kardeslercihangir.com";

// Comprehensive Schema.org JSON-LD Graph (Restaurant + WebSite + Person Creator + ImageGallery)
const globalSchemaGraph = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Restaurant",
      "@id": `${siteUrl}/#restaurant`,
      name: "Kardeşler Kebap & Cafe Cihangir",
      alternateName: ["Kardeşler Cihangir", "Kardesler Cihangir", "Kardeşler Kebap", "Kardesler Kebap", "Kardeşler Pide", "Kardeşler Kebap Cihangir", "كاردشلر جيهانغير", "كاردشلر كباب"],
      description: "Authentic Turkish kebab, pide & lahmacun restaurant in Cihangir, 10 minutes from Taksim Square. Serving traditional wood-fired cuisine for 28 years since 1998.",
      url: siteUrl,
      telephone: "+905439233696",
      logo: {
        "@type": "ImageObject",
        "@id": `${siteUrl}/#logo`,
        url: `${siteUrl}/logo.webp`,
        contentUrl: `${siteUrl}/logo.webp`,
        caption: "Kardeşler Kebap & Cafe Cihangir — Restaurant Logo",
        width: 512,
        height: 512,
      },
      image: [
        {
          "@type": "ImageObject",
          url: `${siteUrl}/images/hero-bg.webp`,
          caption: "Kardeşler Cihangir — Traditional Turkish Kebab & Pide Restaurant",
          width: 1200,
          height: 630,
        },
        {
          "@type": "ImageObject",
          url: `${siteUrl}/images/adana.webp`,
          caption: "Adana Kebab — Charcoal-grilled spiced lamb kebab at Kardeşler Cihangir",
          width: 1024,
          height: 677,
        },
        {
          "@type": "ImageObject",
          url: `${siteUrl}/images/Serpme-Kahvalti-2-Kisilik.webp`,
          caption: "Traditional Turkish Breakfast at Kardeşler Cihangir",
          width: 1024,
          height: 677,
        },
        {
          "@type": "ImageObject",
          url: `${siteUrl}/images/lahmacun.webp`,
          caption: "Wood-fired Lahmacun — Thin crispy Turkish pizza at Kardeşler Cihangir",
          width: 1024,
          height: 691,
        },
        {
          "@type": "ImageObject",
          url: `${siteUrl}/images/kasarli_pide.webp`,
          caption: "Kaşarlı Pide — Cheese-filled Turkish pide baked in stone oven",
          width: 1024,
          height: 425,
        },
        {
          "@type": "ImageObject",
          url: `${siteUrl}/images/27-Karisik-Kebap_1.webp`,
          caption: "Karışık Kebap — Mixed grill platter with lamb, chicken & Adana kebab",
          width: 1024,
          height: 677,
        },
        {
          "@type": "ImageObject",
          url: `${siteUrl}/images/kunefe.webp`,
          caption: "Künefe — Traditional hot cheese dessert with syrup",
          width: 1024,
          height: 677,
        },
        {
          "@type": "ImageObject",
          url: `${siteUrl}/images/21-Ali-Nazik-Kebap.webp`,
          caption: "Ali Nazik Kebab — Smoky eggplant purée topped with tender lamb",
          width: 1024,
          height: 677,
        },
      ],
      address: {
        "@type": "PostalAddress",
        streetAddress: "Firuzağa Camii Sok. No:1/A, Firuzağa Mah.",
        addressLocality: "Cihangir, Beyoğlu",
        addressRegion: "İstanbul",
        postalCode: "34433",
        addressCountry: "TR",
      },
      geo: {
        "@type": "GeoCoordinates",
        latitude: 41.0310944,
        longitude: 28.9824818,
      },
      openingHoursSpecification: {
        "@type": "OpeningHoursSpecification",
        dayOfWeek: [
          "Monday",
          "Tuesday",
          "Wednesday",
          "Thursday",
          "Friday",
          "Saturday",
          "Sunday",
        ],
        opens: "09:00",
        closes: "02:00",
      },
      servesCuisine: ["Turkish", "Kebab", "Mediterranean", "Pide", "Lahmacun"],
      priceRange: "₺₺",
      menu: `${siteUrl}/menu`,
      acceptsReservations: "True",
      currenciesAccepted: "TRY",
      paymentAccepted: "Cash, Credit Card",
      hasMenu: {
        "@type": "Menu",
        name: "Kardeşler Cihangir Menu",
        url: `${siteUrl}/menu`,
        hasMenuSection: [
          { "@type": "MenuSection", name: "Kahvaltı" },
          { "@type": "MenuSection", name: "Kebap" },
          { "@type": "MenuSection", name: "Özel Menü" },
          { "@type": "MenuSection", name: "Mezeli Kebaplar" },
          { "@type": "MenuSection", name: "Dürümler" },
          { "@type": "MenuSection", name: "Pide" },
          { "@type": "MenuSection", name: "Lahmacun" },
          { "@type": "MenuSection", name: "Meze" },
          { "@type": "MenuSection", name: "Salata" },
          { "@type": "MenuSection", name: "Tatlı" },
          { "@type": "MenuSection", name: "Soğuk İçecek" },
        ],
      },
      sameAs: [
        "https://www.instagram.com/kardeslerkebapcihangir/",
        "https://www.google.com/maps/place/Karde%C5%9Fler+Kebap+Cihangir/",
      ],
    },
    {
      "@type": "WebSite",
      "@id": `${siteUrl}/#website`,
      url: siteUrl,
      name: "Kardeşler Cihangir",
      publisher: {
        "@id": `${siteUrl}/#restaurant`,
      },
      creator: {
        "@type": "Person",
        "@id": `${siteUrl}/tasarim-gelistirme#hamed-mohamed`,
        name: "Hamed Mohamed",
        jobTitle: "Web Designer & Developer",
        url: "https://www.hamedmohamed.dev/",
        sameAs: ["https://www.hamedmohamed.dev/"],
      },
    },
    {
      "@type": "ImageGallery",
      "@id": `${siteUrl}/#gallery`,
      name: "Kardeşler Cihangir — Photo Gallery",
      url: `${siteUrl}/menu`,
      about: { "@id": `${siteUrl}/#restaurant` },
      image: [
        `${siteUrl}/images/hero-bg.webp`,
        `${siteUrl}/images/adana.webp`,
        `${siteUrl}/images/Serpme-Kahvalti-2-Kisilik.webp`,
        `${siteUrl}/images/lahmacun.webp`,
        `${siteUrl}/images/kasarli_pide.webp`,
        `${siteUrl}/images/27-Karisik-Kebap_1.webp`,
        `${siteUrl}/images/kunefe.webp`,
        `${siteUrl}/images/21-Ali-Nazik-Kebap.webp`,
        `${siteUrl}/images/18-Iskender-Kebap.webp`,
        `${siteUrl}/images/beyti-1024x677.webp`,
        `${siteUrl}/images/mezeli_adana.webp`,
        `${siteUrl}/images/24-Kuzu-Pirzola.webp`,
      ],
    },
  ],
};

import Footer from "@/components/Footer";

export default async function RootShell({ locale = 'en', appLocale, children }) {
  const initialLang = appLocale || locale;
  const { t, menuT } = getLocaleData(initialLang);
  // Database prices rendered on the server into the static pages
  // (cache has no time expiry; admin price edits invalidate it on
  // demand) so first paint shows live prices with zero client fetch.
  // No catch: a database failure must fail the build/regeneration
  // rather than freeze priceless static pages (no-expiry cache).
  const initialLivePrices = await getLivePricesMap();
  const dir = locale === 'ar' || locale === 'fa' ? 'rtl' : 'ltr';
  
  return (
    <html
      lang={locale}
      dir={dir}
      suppressHydrationWarning
      className="h-full antialiased"
      data-scroll-behavior="smooth"
    >
      <head>
        <link rel="preload" href="/fonts/inter-latin.woff2" as="font" type="font/woff2" crossOrigin="anonymous" />
        {(locale === 'ar' || locale === 'fa') && (
          <link rel="preload" href="/fonts/cairo-arabic.woff2" as="font" type="font/woff2" crossOrigin="anonymous" />
        )}
        {locale === 'ko' && (
          <>
            <link rel="preconnect" href="https://fonts.googleapis.com" />
            <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
            <link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Noto+Sans+KR:wght@400;700&display=swap" />
          </>
        )}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(globalSchemaGraph),
          }}
        />
      </head>
      <body className="min-h-full flex flex-col bg-[#EDE3CE] text-[#2B2620] font-[var(--font-inter)]" suppressHydrationWarning>
        <Script id="gtag-stub" strategy="afterInteractive" dangerouslySetInnerHTML={{ __html: `window.dataLayer=window.dataLayer||[];window.gtag=window.gtag||function(){window.dataLayer.push(arguments)};window.gtag("js",new Date());window.gtag("config","AW-17852480798");var ga4=${JSON.stringify(process.env.NEXT_PUBLIC_GA4_ID || "")};if(ga4)window.gtag("config",ga4);window.dataLayer.push({"gtm.start":Date.now(),event:"gtm.js"});` }} />
        <Script id="gtag-js" strategy="afterInteractive" src={`https://www.googletagmanager.com/gtag/js?id=${process.env.NEXT_PUBLIC_GA4_ID || "AW-17852480798"}`} />
        <Script id="gtm-js" strategy="afterInteractive" src="https://www.googletagmanager.com/gtm.js?id=GTM-PRHLP84Z" />

        {(() => {
          const inner = (
            <AppProvider initialLang={initialLang} initialTranslations={t} initialMenuTranslations={{ categories: menuT.categories, items: Object.fromEntries(Object.entries(menuT.items || {}).map(([id, v]) => [id, { name: v?.name }])) }} initialLivePrices={initialLivePrices}>
              <Header lang={initialLang} t={t} />
              <main className="flex-grow w-full max-w-7xl mx-auto flex flex-col relative">
                {children}
              </main>
              <Footer lang={initialLang} t={t} />
              <MobileStickyCTA />
              <OfferPopup />
              <OrderFlowWrapper />
              <ReservationModalWrapper />
            </AppProvider>
          );
          if (locale === 'ar' || locale === 'fa') return <CairoWrap>{inner}</CairoWrap>;
          return inner;
        })()}
        <Analytics />
        <SpeedInsights />
      </body>
    </html>
  );
}
