'use client';

// Custom next/image loader. Every width is served from pre-sized WebP
// variants in /public/img/v2 on the same origin. The v2 folder is the
// cache version: bump it whenever variant files change so the 1 year
// immutable cache never serves a stale image. The external R2 domain is
// deliberately not used for rendered images: on some networks it is slow
// or blocked, which left menu and hero photos blank even though the
// files existed. Same-origin variants always render and consume no
// Vercel Image Optimization transformations.
const VARIANT_WIDTHS = [96, 192, 384, 640, 1024];

export default function mediaLoader({ src, width }) {
  if (src.startsWith("http://") || src.startsWith("https://")) return src;
  const variant = width <= 128 ? 96 : width <= 192 ? 192 : width <= 384 ? 384 : width <= 828 ? 512 : 1024;
  if (src.startsWith("/images/") || src === "/logo.webp") {
    return `/img/v2/${variant}${encodeURI(src)}`;
  }
  return src;
}
