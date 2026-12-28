import HomePage from "@/components/HomePage";

// ISR so the time-based hero and the database serpme price in the
// metadata stay current and identical across all 11 languages.
export const revalidate = 86400;

export default async function LocalizedHome({ params }) {
  const { lang } = await params;
  return <HomePage lang={lang} />;
}
