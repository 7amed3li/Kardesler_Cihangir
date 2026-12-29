export const revalidate = false;
import FirstVisitGuidePage, { generateMetadata as localizedMetadata } from "../../[lang]/first-visit-kebab-guide/page";

export async function generateMetadata() {
  return await localizedMetadata({ params: { lang: "tr" } });
}

export default function RootFirstVisitGuidePage() {
  return <FirstVisitGuidePage params={{ lang: "tr" }} />;
}
