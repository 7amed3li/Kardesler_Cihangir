// Cairo is self-hosted via @font-face in globals.css and only downloads
// on pages that render Arabic-script glyphs (unicode-range), so this
// wrapper no longer needs to load a font. Kept as a pass-through so
// RootShell structure stays unchanged.
export default function CairoWrap({ children }) {
  return <div className="contents">{children}</div>;
}
