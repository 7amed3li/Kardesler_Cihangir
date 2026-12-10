// Media base: images and video are served from Cloudflare R2 so Vercel
// Image Optimization Transformations are not consumed. The public R2
// bucket URL is the default; NEXT_PUBLIC_MEDIA_BASE can override it
// (for example with media.kardeslercihangir.com once the zone is active),
// and setting it to "local" rolls back to the public/ folder on Vercel.
const envBase = process.env.NEXT_PUBLIC_MEDIA_BASE;

export const MEDIA_BASE =
  envBase === "local"
    ? ""
    : envBase || "https://pub-2c65725fdf114185b904043a2571a089.r2.dev";

export const mediaUrl = (p) => (MEDIA_BASE ? MEDIA_BASE + encodeURI(p) : p);
