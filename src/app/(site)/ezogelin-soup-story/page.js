export const revalidate = 604800;
import EzogelinStoryPage, { generateMetadata as localizedMetadata } from "../../[lang]/ezogelin-soup-story/page";

export async function generateMetadata() {
  return await localizedMetadata({ params: { lang: "tr" } });
}

export default function RootEzogelinStoryPage() {
  return <EzogelinStoryPage params={{ lang: "tr" }} />;
}
