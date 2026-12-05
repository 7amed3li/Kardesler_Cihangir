import React from "react";
import ArticlePage from "@/components/ArticlePage";
import serpmeTranslations from "@/i18n/serpmeTranslations";
import { buildArticleMetadata } from "@/lib/articleMetadata";
import { getLivePricesMap } from "@/lib/services/priceService";

const slug = "serpme-story";

export async function generateMetadata({ params }) {
  const resolvedParams = await params;
  const lang = resolvedParams?.lang || "tr";
  return buildArticleMetadata(serpmeTranslations, slug, lang);
}

export default async function SerpmeStoryPage({ params }) {
  const resolvedParams = await params;
  const lang = resolvedParams?.lang || "tr";
  const t = serpmeTranslations[lang] || serpmeTranslations.en;
  const livePrices = await getLivePricesMap();
  return <ArticlePage t={t} lang={lang} slug={slug} livePrices={livePrices} />;
}
