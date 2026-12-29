export const revalidate = 604800;
import SeoLandingPage, { buildSeoLandingMetadata } from "@/components/SeoLandingPage";

const SLUG = "galataport-karakoy-delivery";

export async function generateMetadata({ params }) {
  const { lang = "tr" } = (await params) || {};
  return buildSeoLandingMetadata(SLUG, lang);
}

export default async function Page({ params }) {
  const { lang = "tr" } = (await params) || {};
  return <SeoLandingPage slug={SLUG} lang={lang} />;
}
