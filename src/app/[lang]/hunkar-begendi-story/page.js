import React from "react";
import ArticlePage from "@/components/ArticlePage";
import hunkarBegendiTranslations from "@/i18n/hunkarBegendiTranslations";
import { buildArticleMetadata } from "@/lib/articleMetadata";
import { getLivePricesMap } from "@/lib/services/priceService";

const slug = "hunkar-begendi-story";

export async function generateMetadata({ params }) {
  const resolvedParams = await params;
  const lang = resolvedParams?.lang || "tr";
  return buildArticleMetadata(hunkarBegendiTranslations, slug, lang);
}

export default async function HunkarBegendiStoryPage({ params }) {
  const resolvedParams = await params;
  const lang = resolvedParams?.lang || "tr";
  const t = hunkarBegendiTranslations[lang] || hunkarBegendiTranslations.en;
  const livePrices = await getLivePricesMap();
  return <ArticlePage t={t} lang={lang} slug={slug} livePrices={livePrices} />;
}
