'use client';

// Custom next/image loader. Every width is served from pre-sized WebP
// variants in /public/img on the same origin. The external R2 domain is
// deliberately not used for rendered images: on some networks it is slow
// or blocked, which left menu and hero photos blank even though the
// files existed. Same-origin variants always render and consume no
// Vercel Image Optimization transformations.
const VARIANT_WIDTHS = [96, 192, 384, 640, 1024];

export default function mediaLoader({ src, width }) {
  if (src.startsWith("http://") || src.startsWith("https://")) return src;
  const variant = VARIANT_WIDTHS.find((w) => width <= w) || 1024;
  if (src.startsWith("/images/") || src === "/logo.webp") {
    return `/img/${variant}${encodeURI(src)}`;
  }
  return src;
}
