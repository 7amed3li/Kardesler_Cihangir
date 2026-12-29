export const revalidate = 604800;
import SerpmeStoryPage, { generateMetadata as localizedMetadata } from "../../[lang]/serpme-story/page";

export async function generateMetadata() {
  return await localizedMetadata({ params: { lang: "tr" } });
}

export default function RootSerpmeStoryPage() {
  return <SerpmeStoryPage params={{ lang: "tr" }} />;
}
