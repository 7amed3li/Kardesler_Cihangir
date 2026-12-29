import MenuServer from "@/components/MenuServer";

// Static: the database serpme price in the menu metadata refreshes
// on demand when the admin edits a price (no timed ISR writes).
export const revalidate = false;

export default function MenuPage() {
  return <MenuServer lang="tr" />;
}
