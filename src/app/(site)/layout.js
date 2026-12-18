import RootShell, { rootMetadata } from "@/components/RootShell";

export const metadata = rootMetadata;

// Root layer is the Turkish canonical layer (Hamed, 18 Dec 2026).
export default function SiteRootLayout({ children }) {
  return <RootShell locale="tr" appLocale="tr">{children}</RootShell>;
}
