import React from "react";
import { menuData } from "@/data/menuData";
import trMenu from "@/i18n/menu/tr.json";

const baseMetadata = {
  title: "Menü Fiyatları | Kardeşler Kebap Cihangir, Taksim",
  description:
    "Cihangir menü fiyatları: kebap, taş fırın pide, lahmacun ve serpme kahvaltı güncel fiyatlarıyla. Taksim Meydanı'na on dakika, her gün 09.00 ile 02.00 arası açık.",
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
      en: "https://www.kardeslercihangir.com/en/menu",
      ar: "https://www.kardeslercihangir.com/ar/menu",
      tr: "https://www.kardeslercihangir.com/menu",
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
    title: "Menü Fiyatları | Kardeşler Kebap Cihangir",
    description:
      "Cihangir menü fiyatları: kebap, taş fırın pide, lahmacun ve serpme kahvaltı güncel fiyatlarıyla.",
    url: "https://www.kardeslercihangir.com/menu",
    siteName: "Kardeşler Cihangir",
    images: [
      {
        url: "https://www.kardeslercihangir.com/images/27-Karisik-Kebap_1.webp",
        width: 1200,
        height: 630,
        alt: "Kardeşler Cihangir menü fiyatları, kebap ve lahmacun",
      },
    ],
  },
};

import { getLivePricesMap } from "@/lib/services/priceService";
import { getSerpmePriceText, withSerpmePrice } from "@/lib/serpmeMetadata";

// Turkish menu metadata carries the live serpme price from the price
// database; omitted entirely when the database does not answer.
export async function generateMetadata() {
  const priceText = await getSerpmePriceText("tr");
  const priced = withSerpmePrice(
    { title: baseMetadata.title, description: baseMetadata.description },
    "tr",
    priceText
  );
  const pricedOg = withSerpmePrice(
    { title: baseMetadata.openGraph.title, description: baseMetadata.openGraph.description },
    "tr",
    priceText
  );
  return {
    ...baseMetadata,
    title: priced.title,
    description: priced.description,
    openGraph: { ...baseMetadata.openGraph, title: pricedOg.title, description: pricedOg.description },
  };
}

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

  // FAQPage schema lives in MenuServer, next to the visible accordion,
  // so it matches the page language on every menu URL.

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(menuSchema) }}
      />
      {children}
    </>
  );
}
