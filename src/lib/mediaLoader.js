'use client';

// Custom next/image loader. Small widths are served from pre-sized WebP
// variants in /public/img (generated from the same originals) so phones
// do not download full-size images; larger widths come from the
// Cloudflare R2 media base. No Vercel Image Optimization is consumed.
import { MEDIA_BASE } from "./media";

const VARIANT_WIDTHS = [96, 192, 384, 640];

export default function mediaLoader({ src, width }) {
  if (src.startsWith("http://") || src.startsWith("https://")) return src;
  const variant = VARIANT_WIDTHS.find((w) => width <= w) || (width <= 828 ? 640 : null);
  if (variant && (src.startsWith("/images/") || src === "/logo.webp")) {
    return `/img/${variant}${encodeURI(src)}`;
  }
  if (!MEDIA_BASE) return src;
  return MEDIA_BASE + encodeURI(src);
}
