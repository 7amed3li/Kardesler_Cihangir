import RootShell, { rootMetadata } from "@/components/RootShell";

export const metadata = rootMetadata;

// Non-localized routes previously rendered with lang="en" (proxy default).
export default function SiteRootLayout({ children }) {
  return <RootShell locale="en" appLocale="tr">{children}</RootShell>;
}
