import { Cairo } from "next/font/google";

// Loaded only on ar/fa routes via dynamic import in RootShell, so the
// Cairo @font-face CSS stays out of every other locale's bundle.
const cairo = Cairo({
  subsets: ["latin", "arabic"],
  weight: ["400", "700", "800"],
  display: "swap",
  variable: "--font-cairo",
  preload: false,
});

export default function CairoWrap({ children }) {
  return <div className={`${cairo.variable} contents`}>{children}</div>;
}
