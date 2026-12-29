export const revalidate = 604800;
import React from "react";
import ArticlePage from "@/components/ArticlePage";
import valiKebabiTranslations from "@/i18n/valiKebabiTranslations";
import { buildArticleMetadata } from "@/lib/articleMetadata";
import { getLivePricesMap } from "@/lib/services/priceService";

const slug = "vali-kebabi-story";

export async function generateMetadata({ params }) {
  const resolvedParams = await params;
  const lang = resolvedParams?.lang || "tr";
  return buildArticleMetadata(valiKebabiTranslations, slug, lang);
}

export default async function ValiKebabiStoryPage({ params }) {
  const resolvedParams = await params;
  const lang = resolvedParams?.lang || "tr";
  const t = valiKebabiTranslations[lang] || valiKebabiTranslations.en;
  const livePrices = await getLivePricesMap();
  return <ArticlePage t={t} lang={lang} slug={slug} livePrices={livePrices} />;
}
