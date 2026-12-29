export const revalidate = false;
import Page, { generateMetadata as localizedMetadata } from "../../[lang]/halal-restaurant-taksim/page";

export async function generateMetadata() {
  return localizedMetadata({ params: { lang: "tr" } });
}

export default function RootPage() {
  return <Page params={{ lang: "tr" }} />;
}
