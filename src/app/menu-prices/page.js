import MenuPricesPage, { generateMetadata as localizedMetadata } from "../[lang]/menu-prices/page";

export async function generateMetadata() {
  return await localizedMetadata({ params: { lang: "tr" } });
}

export default function RootMenuPricesPage() {
  return <MenuPricesPage params={{ lang: "tr" }} />;
}
