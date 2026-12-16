import { buildStaticPageMetadata } from "@/lib/staticPageMetadata";

// Root variant serves the Turkish page, so its canonical is /contact.
export const metadata = buildStaticPageMetadata("contact", "tr", "/contact");

export default function Layout({ children }) {
  return children;
}
