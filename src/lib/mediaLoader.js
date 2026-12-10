'use client';

// Custom next/image loader: every local image path is served from the
// Cloudflare R2 media base instead of the Vercel image optimizer, so no
// Image Optimization Transformations are consumed. Originals are WebP
// and are cached immutably on the R2 side.
import { MEDIA_BASE } from "./media";

export default function mediaLoader({ src }) {
  if (!MEDIA_BASE || src.startsWith("http://") || src.startsWith("https://")) {
    return src;
  }
  return MEDIA_BASE + encodeURI(src);
}
