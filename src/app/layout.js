import { Cairo, Inter, Noto_Sans_KR } from "next/font/google";
import { AppProvider } from "@/context/AppContext";
import Header from "@/components/Header";
import SmartSplash from "@/components/SmartSplash";
import OrderFlowWrapper from "@/components/OrderFlowWrapper";
import ReservationModalWrapper from "@/components/ReservationModalWrapper";
import MobileStickyCTA from "@/components/MobileStickyCTA";
import { Analytics } from "@vercel/analytics/next";
import { GoogleTagManager } from '@next/third-parties/google';
import Script from "next/script";
import { headers } from "next/headers";
import "./globals.css";

const cairo = Cairo({
  subsets: ["latin", "arabic"],
  weight: ["400", "500", "600", "700", "800", "900"],
  display: "swap",
  variable: "--font-cairo",
  preload: true,
});

// Korean only: Cairo and Inter carry no Hangul glyphs, so the ko locale
// renders in Noto Sans KR (loaded with the same next/font pattern; the
// font files download only when Korean text is rendered).
const notoSansKr = Noto_Sans_KR({
  subsets: ["latin"],
  weight: ["400", "500", "700", "900"],
  display: "swap",
  variable: "--font-noto-kr",
  preload: false,
});

const inter = Inter({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700", "800", "900"],
  display: "swap",
  variable: "--font-inter",
  preload: true,
});

export const metadata = {
  metadataBase: new URL("https://www.kardeslercihangir.com"),
  title: "Kardeşler Kebap & Pide Cihangir | 1998'den Beri Geleneksel Lezzetler",
  description:
    "Cihangir'in kalbinde 1998'den beri hizmet veren Kardeşler Kebap — Adana kebap, taş fırın pide, lahmacun, serpme kahvaltı ve 100+ geleneksel lezzet. Taksim'e 10 dk yürüme mesafesinde. Her gün 09:00–02:00.",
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
    icon: "/logo.webp",
    apple: "/logo.webp",
  },
  authors: [{ name: "Kardeşler Kebap Cihangir" }],
  creator: "Hamed Mohamed",
  openGraph: {
    title: "Kardeşler Kebap & Pide Cihangir | Geleneksel Türk Mutfağı",
    description:
      "Cihangir'in kalbinde 1998'den beri: Adana kebap, taş fırın pide, lahmacun, serpme kahvaltı ve 100+ geleneksel lezzet.",
    url: "https://www.kardeslercihangir.com",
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
      description: "Authentic Turkish kebab, pide & lahmacun restaurant in Cihangir, 5 minutes from Taksim Square. Serving traditional wood-fired cuisine for 28 years since 1998.",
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
        streetAddress: "Defterdar Yokuşu No:1/A, Firuzağa Mah.",
        addressLocality: "Cihangir, Beyoğlu",
        addressRegion: "İstanbul",
        postalCode: "34425",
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
      aggregateRating: {
        "@type": "AggregateRating",
        ratingValue: "4.6",
        reviewCount: "1725",
        bestRating: "5",
        worstRating: "1",
      },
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

export default async function RootLayout({ children }) {
  const headersList = await headers();
  const locale = headersList.get('x-locale') || 'tr';
  const dir = locale === 'ar' || locale === 'fa' ? 'rtl' : 'ltr';
  
  return (
    <html
      lang={locale}
      dir={dir}
      suppressHydrationWarning
      className={`h-full antialiased ${cairo.variable} ${inter.variable} ${notoSansKr.variable}`}
      data-scroll-behavior="smooth"
    >
      <head>
      {/* ── Google Tag Manager
           Set NEXT_PUBLIC_GTM_ID in your .env.local or hosting env vars
           Example: NEXT_PUBLIC_GTM_ID=GTM-XXXXXXX
      ── */}
      {/* ── Google Ads & GA4 gtag.js ── */}
      <Script
        strategy="afterInteractive"
        src={`https://www.googletagmanager.com/gtag/js?id=${process.env.NEXT_PUBLIC_GA4_ID || "AW-17852480798"}`}
      />
      <Script
        id="gtag-init"
        strategy="afterInteractive"
        dangerouslySetInnerHTML={{
          __html: `window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments);}gtag('js',new Date());gtag('config','AW-17852480798');${
            process.env.NEXT_PUBLIC_GA4_ID
              ? `gtag('config','${process.env.NEXT_PUBLIC_GA4_ID}');`
              : ""
          }`,
        }}
      />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(globalSchemaGraph),
          }}
        />
      </head>
      <body className="min-h-full flex flex-col bg-[#EDE3CE] text-[#2B2620] font-[var(--font-inter)]" suppressHydrationWarning>
        <GoogleTagManager gtmId="GTM-PRHLP84Z" />

        <AppProvider>
          <SmartSplash />
          <Analytics />
          <Header />
          <main className="flex-grow w-full max-w-5xl mx-auto flex flex-col relative">
            {children}
          </main>
          <Footer />
          <MobileStickyCTA />
          <OrderFlowWrapper />
          <ReservationModalWrapper />
        </AppProvider>
      </body>
    </html>
  );
}
