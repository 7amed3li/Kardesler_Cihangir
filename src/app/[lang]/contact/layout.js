import { buildStaticPageMetadata } from "@/lib/staticPageMetadata";

export async function generateMetadata({ params }) {
  const { lang } = await params;
  return buildStaticPageMetadata("contact", lang);
}

export default function Layout({ children }) {
  return children;
}
