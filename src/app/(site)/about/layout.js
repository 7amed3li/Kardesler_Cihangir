import { buildStaticPageMetadata } from "@/lib/staticPageMetadata";

// Root variant serves the Turkish page, so its canonical is /about.
export const metadata = buildStaticPageMetadata("about", "tr", "/about");

export default function Layout({ children }) {
  return children;
}
