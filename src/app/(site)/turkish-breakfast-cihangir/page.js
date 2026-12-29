export const revalidate = 604800;
import BreakfastLandingPage from "@/components/BreakfastLandingPage";
import breakfastTranslations from "@/i18n/breakfastTranslations";
import { RESTAURANT_INFO } from "@/data/breakfastConfig";

const siteUrl = RESTAURANT_INFO.siteUrl;
const slug = "turkish-breakfast-cihangir";
const locale = "tr";
const bt = breakfastTranslations[locale];

const allAlternates = {
  "x-default": `${siteUrl}/${slug}`,
  tr: `${siteUrl}/${slug}`,
  en: `${siteUrl}/en/${slug}`,
  ar: `${siteUrl}/ar/${slug}`,
  ru: `${siteUrl}/ru/${slug}`,
  fa: `${siteUrl}/fa/${slug}`,
  fr: `${siteUrl}/fr/${slug}`,
  de: `${siteUrl}/de/${slug}`,
  it: `${siteUrl}/it/${slug}`,
  es: `${siteUrl}/es/${slug}`,
  zh: `${siteUrl}/zh/${slug}`,
  ko: `${siteUrl}/ko/${slug}`,
};

export const metadata = {
  title: bt.metaTitle,
  description: bt.metaDescription,
  alternates: { canonical: `${siteUrl}/${slug}`, languages: allAlternates },
  openGraph: {
    title: bt.metaTitle, description: bt.metaDescription, url: `${siteUrl}/${slug}`,
    siteName: RESTAURANT_INFO.name, locale: "tr_TR", type: "website",
    images: [{ url: `${siteUrl}/images/Serpme-Kahvalti-2-Kisilik.webp`, width: 1024, height: 677, alt: bt.heroImageAlt }],
  },
  twitter: { card: "summary_large_image", title: bt.metaTitle, description: bt.metaDescription, images: [`${siteUrl}/images/Serpme-Kahvalti-2-Kisilik.webp`] },
};

const faqSchema = { "@context": "https://schema.org", "@type": "FAQPage", mainEntity: bt.faq.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })) };



export default function TurkishBreakfastPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />
      
      <BreakfastLandingPage locale={locale} />
    </>
  );
}
