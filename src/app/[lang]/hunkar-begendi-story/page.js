export const revalidate = 604800;
import React from "react";
import ArticlePage from "@/components/ArticlePage";
import hunkarBegendiTranslations from "@/i18n/hunkarBegendiTranslations";
import additions from "@/i18n/additions/hunkarAdditions";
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
  const base = hunkarBegendiTranslations[lang] || hunkarBegendiTranslations.en;
  const extra = additions[lang] || additions.en;
  const t = {
    ...base,
    sections: [...base.sections, ...extra.sections],
    faq: [...(base.faq || []), ...extra.faq],
  };
  const livePrices = await getLivePricesMap();
  return <ArticlePage t={t} lang={lang} slug={slug} livePrices={livePrices} />;
}
