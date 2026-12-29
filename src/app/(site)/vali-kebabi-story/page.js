export const revalidate = 604800;
import ValiKebabiStoryPage, { generateMetadata as localizedMetadata } from "../../[lang]/vali-kebabi-story/page";

export async function generateMetadata() {
  return await localizedMetadata({ params: { lang: "tr" } });
}

export default function RootValiKebabiStoryPage() {
  return <ValiKebabiStoryPage params={{ lang: "tr" }} />;
}
