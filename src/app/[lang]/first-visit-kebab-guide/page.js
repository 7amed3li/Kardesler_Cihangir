export const revalidate = 604800;
import React from "react";
import ArticlePage from "@/components/ArticlePage";
import firstVisitTranslations from "@/i18n/firstVisitTranslations";
import additions from "@/i18n/additions/orderAdditions";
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
  const base = firstVisitTranslations[lang] || firstVisitTranslations.en;
  const extra = additions[lang] || additions.en;
  const t = {
    ...base,
    sections: [...base.sections, ...extra.sections],
    faq: [...(base.faq || []), ...extra.faq],
  };
  const livePrices = await getLivePricesMap();
  return <ArticlePage t={t} lang={lang} slug={slug} livePrices={livePrices} />;
}
