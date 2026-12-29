export const revalidate = 604800;
import LahmacunStoryPage, { generateMetadata as localizedMetadata } from "../../[lang]/lahmacun-story/page";

export async function generateMetadata() {
  return await localizedMetadata({ params: { lang: "tr" } });
}

export default function RootLahmacunStoryPage() {
  return <LahmacunStoryPage params={{ lang: "tr" }} />;
}
