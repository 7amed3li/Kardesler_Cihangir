import MenuServer from "@/components/MenuServer";

// ISR so the database serpme price in the menu metadata stays current.
export const revalidate = 300;

export default function MenuPage() {
  return <MenuServer lang="tr" />;
}
