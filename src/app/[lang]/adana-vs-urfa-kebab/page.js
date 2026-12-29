export const revalidate = 604800;
import React from "react";
import ArticlePage from "@/components/ArticlePage";
import adanaUrfaTranslations from "@/i18n/adanaUrfaTranslations";
import { buildArticleMetadata } from "@/lib/articleMetadata";
import { getLivePricesMap } from "@/lib/services/priceService";

const slug = "adana-vs-urfa-kebab";

export async function generateMetadata({ params }) {
  const resolvedParams = await params;
  const lang = resolvedParams?.lang || "tr";
  return buildArticleMetadata(adanaUrfaTranslations, slug, lang);
}

export default async function AdanaVsUrfaPage({ params }) {
  const resolvedParams = await params;
  const lang = resolvedParams?.lang || "tr";
  const t = adanaUrfaTranslations[lang] || adanaUrfaTranslations.en;
  const livePrices = await getLivePricesMap();
  return <ArticlePage t={t} lang={lang} slug={slug} livePrices={livePrices} />;
}
