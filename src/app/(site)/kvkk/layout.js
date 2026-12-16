import { buildStaticPageMetadata } from "@/lib/staticPageMetadata";

// Root variant serves the Turkish page, so its canonical is /kvkk.
export const metadata = buildStaticPageMetadata("kvkk", "tr", "/kvkk");

export default function Layout({ children }) {
  return children;
}
