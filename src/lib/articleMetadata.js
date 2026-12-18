import { RESTAURANT_INFO } from "@/data/breakfastConfig";

export const ARTICLE_LOCALES = ["tr", "en", "ar", "ru", "fa", "fr", "de", "it", "es", "zh", "ko"];

export const ARTICLE_OG_LOCALES = {
  tr: "tr_TR",
  en: "en_US",
  ar: "ar_EG",
  ru: "ru_RU",
  fa: "fa_IR",
  fr: "fr_FR",
  de: "de_DE",
  it: "it_IT",
  es: "es_ES",
  zh: "zh_CN",
  ko: "ko_KR",
};

// Builds metadata for a story/guide page from its translations object,
// with canonical and hreflang alternates for all 11 locales.
export function buildArticleMetadata(translations, slug, lang) {
  const siteUrl = RESTAURANT_INFO.siteUrl;
  const t = translations[lang] || translations.en;

  const languages = { "x-default": `${siteUrl}/${slug}` };
  for (const locale of ARTICLE_LOCALES) {
    languages[locale] = locale === "tr" ? `${siteUrl}/${slug}` : `${siteUrl}/${locale}/${slug}`;
  }

  return {
    title: t.metaTitle,
    description: t.metaDescription,
    alternates: {
      canonical: lang === "tr" ? `${siteUrl}/${slug}` : `${siteUrl}/${lang}/${slug}`,
      languages,
    },
    openGraph: {
      title: t.metaTitle,
      description: t.metaDescription,
      url: lang === "tr" ? `${siteUrl}/${slug}` : `${siteUrl}/${lang}/${slug}`,
      siteName: RESTAURANT_INFO.name,
      locale: ARTICLE_OG_LOCALES[lang] || "en_US",
      type: "website",
    },
  };
}
