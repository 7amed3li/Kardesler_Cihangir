import HomePage from "@/components/HomePage";

// Static (no timed revalidation): the breakfast hero swap happens
// client-side by Istanbul time, and the database serpme price in the
// metadata refreshes on demand when the admin edits a price
// (revalidateTag + revalidatePath('/', 'layout')). Identical across
// all 11 languages, with zero daily ISR writes.
export const revalidate = false;

export default async function LocalizedHome({ params }) {
  const { lang } = await params;
  return <HomePage lang={lang} />;
}
