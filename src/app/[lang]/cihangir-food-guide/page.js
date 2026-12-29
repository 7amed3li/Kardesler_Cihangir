export const revalidate = 604800;
import React from "react";
import ArticlePage from "@/components/ArticlePage";
import cihangirGuideTranslations from "@/i18n/cihangirGuideTranslations";
import { buildArticleMetadata } from "@/lib/articleMetadata";
import { getLivePricesMap } from "@/lib/services/priceService";

const slug = "cihangir-food-guide";

export async function generateMetadata({ params }) {
  const resolvedParams = await params;
  const lang = resolvedParams?.lang || "tr";
  return buildArticleMetadata(cihangirGuideTranslations, slug, lang);
}

export default async function CihangirGuidePage({ params }) {
  const resolvedParams = await params;
  const lang = resolvedParams?.lang || "tr";
  const t = cihangirGuideTranslations[lang] || cihangirGuideTranslations.en;
  const livePrices = await getLivePricesMap();
  return <ArticlePage t={t} lang={lang} slug={slug} livePrices={livePrices} />;
}
