export const revalidate = false;
import Page, { generateMetadata as localizedMetadata } from "../../[lang]/galataport-karakoy-delivery/page";

export async function generateMetadata() {
  return localizedMetadata({ params: { lang: "tr" } });
}

export default function RootPage() {
  return <Page params={{ lang: "tr" }} />;
}
