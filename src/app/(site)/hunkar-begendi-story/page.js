export const revalidate = false;
import HunkarBegendiStoryPage, { generateMetadata as localizedMetadata } from "../../[lang]/hunkar-begendi-story/page";

export async function generateMetadata() {
  return await localizedMetadata({ params: { lang: "tr" } });
}

export default function RootHunkarBegendiStoryPage() {
  return <HunkarBegendiStoryPage params={{ lang: "tr" }} />;
}
