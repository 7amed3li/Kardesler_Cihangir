export const revalidate = 604800;
import React from "react";
import ArticlePage from "@/components/ArticlePage";
import serpmeTranslations from "@/i18n/serpmeTranslations";
import additions from "@/i18n/additions/serpmeAdditions";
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
  const base = serpmeTranslations[lang] || serpmeTranslations.en;
  const extra = additions[lang] || additions.en;
  const t = {
    ...base,
    sections: [...base.sections, ...extra.sections],
    faq: [...(base.faq || []), ...extra.faq],
  };
  const livePrices = await getLivePricesMap();
  return <ArticlePage t={t} lang={lang} slug={slug} livePrices={livePrices} />;
}
