import HomePage from "@/components/HomePage";

export default async function LocalizedHome({ params }) {
  const { lang } = await params;
  return <HomePage lang={lang} />;
}
