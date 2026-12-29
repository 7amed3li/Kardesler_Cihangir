export const revalidate = false;
import CihangirGuidePage, { generateMetadata as localizedMetadata } from "../../[lang]/cihangir-food-guide/page";

export async function generateMetadata() {
  return await localizedMetadata({ params: { lang: "tr" } });
}

export default function RootCihangirGuidePage() {
  return <CihangirGuidePage params={{ lang: "tr" }} />;
}
