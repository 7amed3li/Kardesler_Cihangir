export const revalidate = false;
import KunefeStoryPage, { generateMetadata as localizedMetadata } from "../../[lang]/kunefe-story/page";

export async function generateMetadata() {
  return await localizedMetadata({ params: { lang: "tr" } });
}

export default function RootKunefeStoryPage() {
  return <KunefeStoryPage params={{ lang: "tr" }} />;
}
