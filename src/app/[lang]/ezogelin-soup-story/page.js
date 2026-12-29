export const revalidate = 604800;
import React from "react";
import ArticlePage from "@/components/ArticlePage";
import ezogelinTranslations from "@/i18n/ezogelinTranslations";
import { buildArticleMetadata } from "@/lib/articleMetadata";
import { getLivePricesMap } from "@/lib/services/priceService";

const slug = "ezogelin-soup-story";

export async function generateMetadata({ params }) {
  const resolvedParams = await params;
  const lang = resolvedParams?.lang || "tr";
  return buildArticleMetadata(ezogelinTranslations, slug, lang);
}

export default async function EzogelinStoryPage({ params }) {
  const resolvedParams = await params;
  const lang = resolvedParams?.lang || "tr";
  const t = ezogelinTranslations[lang] || ezogelinTranslations.en;
  const livePrices = await getLivePricesMap();
  return <ArticlePage t={t} lang={lang} slug={slug} livePrices={livePrices} />;
}
