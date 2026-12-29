export const revalidate = 604800;
import LateNightFoodTaksimPage, { generateMetadata as localizedMetadata } from "../../[lang]/late-night-food-taksim/page";

export async function generateMetadata() {
  return await localizedMetadata({ params: { lang: "tr" } });
}

export default function RootLateNightFoodTaksimPage() {
  return <LateNightFoodTaksimPage params={{ lang: "tr" }} />;
}
