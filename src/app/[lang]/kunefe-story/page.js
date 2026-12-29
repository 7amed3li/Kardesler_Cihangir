export const revalidate = 604800;
import React from "react";
import ArticlePage from "@/components/ArticlePage";
import kunefeTranslations from "@/i18n/kunefeTranslations";
import { buildArticleMetadata } from "@/lib/articleMetadata";
import { getLivePricesMap } from "@/lib/services/priceService";

const slug = "kunefe-story";

export async function generateMetadata({ params }) {
  const resolvedParams = await params;
  const lang = resolvedParams?.lang || "tr";
  return buildArticleMetadata(kunefeTranslations, slug, lang);
}

export default async function KunefeStoryPage({ params }) {
  const resolvedParams = await params;
  const lang = resolvedParams?.lang || "tr";
  const t = kunefeTranslations[lang] || kunefeTranslations.en;
  const livePrices = await getLivePricesMap();
  return <ArticlePage t={t} lang={lang} slug={slug} livePrices={livePrices} />;
}
