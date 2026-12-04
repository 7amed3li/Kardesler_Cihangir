import React from "react";
import ArticlePage from "@/components/ArticlePage";
import firstVisitTranslations from "@/i18n/firstVisitTranslations";
import { buildArticleMetadata } from "@/lib/articleMetadata";
import { getLivePricesMap } from "@/lib/services/priceService";

const slug = "first-visit-kebab-guide";

export async function generateMetadata({ params }) {
  const resolvedParams = await params;
  const lang = resolvedParams?.lang || "tr";
  return buildArticleMetadata(firstVisitTranslations, slug, lang);
}

export default async function FirstVisitGuidePage({ params }) {
  const resolvedParams = await params;
  const lang = resolvedParams?.lang || "tr";
  const t = firstVisitTranslations[lang] || firstVisitTranslations.en;
  const livePrices = await getLivePricesMap();
  return <ArticlePage t={t} lang={lang} slug={slug} livePrices={livePrices} />;
}
