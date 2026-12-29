export const revalidate = 604800;
import AdanaVsUrfaPage, { generateMetadata as localizedMetadata } from "../../[lang]/adana-vs-urfa-kebab/page";

export async function generateMetadata() {
  return await localizedMetadata({ params: { lang: "tr" } });
}

export default function RootAdanaVsUrfaPage() {
  return <AdanaVsUrfaPage params={{ lang: "tr" }} />;
}
