export const revalidate = 604800;
import FirstVisitGuidePage, { generateMetadata as localizedMetadata } from "../../[lang]/first-visit-kebab-guide/page";

export async function generateMetadata() {
  return await localizedMetadata({ params: { lang: "tr" } });
}

export default function RootFirstVisitGuidePage() {
  return <FirstVisitGuidePage params={{ lang: "tr" }} />;
}
