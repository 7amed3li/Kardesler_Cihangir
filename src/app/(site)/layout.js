import RootShell, { rootMetadata } from "@/components/RootShell";
import { getSerpmePriceText, withSerpmePrice } from "@/lib/serpmeMetadata";

// Root home metadata carries the live serpme price from the price
// database; the phrase is omitted when the database does not answer.
export async function generateMetadata() {
  const priceText = await getSerpmePriceText("tr");
  const priced = withSerpmePrice(
    { title: rootMetadata.title, description: rootMetadata.description },
    "tr",
    priceText
  );
  const pricedOg = withSerpmePrice(
    { title: rootMetadata.openGraph.title, description: rootMetadata.openGraph.description },
    "tr",
    priceText
  );
  const pricedTwitter = withSerpmePrice(
    { title: rootMetadata.twitter.title, description: rootMetadata.twitter.description },
    "tr",
    priceText
  );
  return {
    ...rootMetadata,
    title: priced.title,
    description: priced.description,
    openGraph: { ...rootMetadata.openGraph, title: pricedOg.title, description: pricedOg.description },
    twitter: { ...rootMetadata.twitter, title: pricedTwitter.title, description: pricedTwitter.description },
  };
}

// Root layer is the Turkish canonical layer (Hamed, 18 Dec 2026).
export default function SiteRootLayout({ children }) {
  return <RootShell locale="tr" appLocale="tr">{children}</RootShell>;
}
