import React from "react";
import { menuData } from "@/data/menuData";
import trMenu from "@/i18n/menu/tr.json";

export const metadata = {
  title: "Menu | Kardeşler Cihangir — Authentic Kebap, Lahmacun & Stone-Oven Pide",
  description:
    "Explore our complete digital menu: authentic wood-fired kebabs, crispy stone-baked lahmacun (لحم بعجين), pide, rich Turkish breakfast & fresh mezes. 5 min from Taksim Square, Istanbul.",
  keywords: [
    "best kebab taksim",
    "lahmacun taksim",
    "لحم بعجين تقسيم",
    "لحم معجون اسطنبول",
    "en iyi lahmacun beyoğlu",
    "adana kebap taksim",
    "كباب أضنة تقسيم",
    "pide taksim",
    "فطائر بيدا تركية",
    "turkish breakfast taksim",
    "فطور تركي جيهانكير",
    "halal restaurant taksim",
    "مطعم حلال تقسيم",
    "Kardeşler Cihangir menu",
    "Cihangir restaurants",
  ],
  alternates: {
    canonical: "https://www.kardeslercihangir.com/menu",
    languages: {
      "x-default": "https://www.kardeslercihangir.com/menu",
      en: "https://www.kardeslercihangir.com/menu",
      ar: "https://www.kardeslercihangir.com/ar/menu",
      tr: "https://www.kardeslercihangir.com/tr/menu",
      ru: "https://www.kardeslercihangir.com/ru/menu",
      fa: "https://www.kardeslercihangir.com/fa/menu",
      fr: "https://www.kardeslercihangir.com/fr/menu",
      de: "https://www.kardeslercihangir.com/de/menu",
      it: "https://www.kardeslercihangir.com/it/menu",
      es: "https://www.kardeslercihangir.com/es/menu",
      zh: "https://www.kardeslercihangir.com/zh/menu",
      ko: "https://www.kardeslercihangir.com/ko/menu",
    },
  },
  openGraph: {
    title: "Menu | Kardeşler Cihangir — Kebap, Lahmacun & Pide",
    description:
      "Explore 100+ authentic Turkish dishes: kebabs, stone-baked lahmacun, pide, breakfast and mezes in Cihangir, Taksim.",
    url: "https://www.kardeslercihangir.com/menu",
    siteName: "Kardeşler Cihangir",
    images: [
      {
        url: "https://www.kardeslercihangir.com/images/27-Karisik-Kebap_1.webp",
        width: 1200,
        height: 630,
        alt: "Kardeşler Cihangir Menu — Kebap & Lahmacun",
      },
    ],
  },
};

import { getLivePricesMap } from "@/lib/services/priceService";

export default async function MenuLayout({ children }) {
  const siteUrl = "https://www.kardeslercihangir.com";
  
  // Fetch live prices from Supabase on the server
  const livePrices = await getLivePricesMap();

  // Build dynamic Menu Schema with all sections and items. Kept lean:
  // repeated brand/shipping/return blocks per item added ~150KB to
  // every menu page and hurt mobile parsing without SEO value.
  const menuSections = menuData.map((cat) => ({
    "@type": "MenuSection",
    name: trMenu.categories?.[cat.id] || cat.id,
    hasMenuItem: (cat.items || []).map((item) => {
      const trItem = trMenu.items?.[item.id] || {};
      const price = livePrices[item.id] ?? item.price ?? null;
      return {
        "@type": "MenuItem",
        name: trItem.name || item.id,
        ...(trItem.desc ? { description: trItem.desc } : {}),
        ...(item.image ? { image: item.image.startsWith('http') ? item.image : `${siteUrl}${item.image}` } : {}),
        ...(price ? {
          offers: {
            "@type": "Offer",
            price,
            priceCurrency: "TRY",
            availability: "https://schema.org/InStock",
            url: `${siteUrl}/menu#${cat.id}`,
          },
        } : {}),
      };
    }),
  }));

  const menuSchema = {
    "@context": "https://schema.org",
    "@type": "Menu",
    name: "Kardeşler Cihangir Full Digital Menu",
    url: `${siteUrl}/menu`,
    mainEntityOfPage: `${siteUrl}/menu`,
    inLanguage: ["tr", "ar"],
    hasMenuSection: menuSections,
  };

  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: [
      {
        "@type": "Question",
        name: "Where can I eat the best authentic Lahmacun (لحم بعجين) near Taksim Square?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "Kardeşler Kebap Cihangir serves crispy, stone-oven baked Lahmacun prepared with fresh minced lamb & beef, herbs, and served with sumac onions and fresh lemon. Located at Firuzağa Camii Sok. No:1/A, Firuzağa Mah., Cihangir, just a 5-minute walk from Taksim Square.",
        },
      },
      {
        "@type": "Question",
        name: "أين أجد أفضل لحم بعجين (لحم معجون) وكباب مشوي في تقسيم؟",
        acceptedAnswer: {
          "@type": "Answer",
          text: "يقدم مطعم كارديشلر جيهانكير (Kardeşler Cihangir) أشهى لحم بعجين مقرمش على الحطب وكباب أضنة ومشاوي تركية أصيلة بلحوم حلال طازجة يومياً منذ عام 1998، على بعد 5 دقائق مشياً من ميدان تقسيم.",
        },
      },
      {
        "@type": "Question",
        name: "What are the signature dishes at Kardeşler Kebap Cihangir?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "Our signature dishes include the Grand Mixed Kebab Feast (Karışık Kebap), Adana Kebab, Wood-Fired Sucuk & Kashar Pide, Crispy Lahmacun, Mardin Kebab, and the traditional 2-person Turkish Breakfast spread.",
        },
      },
    ],
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(menuSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />
      {children}
    </>
  );
}
