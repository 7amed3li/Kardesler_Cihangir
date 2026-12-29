export const revalidate = 604800;
import React from "react";
import ArticlePage from "@/components/ArticlePage";
import lahmacunTranslations from "@/i18n/lahmacunTranslations";
import additions from "@/i18n/additions/lahmacunAdditions";
import { buildArticleMetadata } from "@/lib/articleMetadata";
import { getLivePricesMap } from "@/lib/services/priceService";

const slug = "lahmacun-story";

export async function generateMetadata({ params }) {
  const resolvedParams = await params;
  const lang = resolvedParams?.lang || "tr";
  return buildArticleMetadata(lahmacunTranslations, slug, lang);
}

export default async function LahmacunStoryPage({ params }) {
  const resolvedParams = await params;
  const lang = resolvedParams?.lang || "tr";
  const base = lahmacunTranslations[lang] || lahmacunTranslations.en;
  const extra = additions[lang] || additions.en;
  const t = {
    ...base,
    sections: [...base.sections, ...extra.sections],
    faq: [...(base.faq || []), ...extra.faq],
  };
  const livePrices = await getLivePricesMap();
  return <ArticlePage t={t} lang={lang} slug={slug} livePrices={livePrices} />;
}
