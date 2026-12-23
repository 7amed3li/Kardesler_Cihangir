import path from "path";
import { fileURLToPath } from "url";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

/** @type {import('next').NextConfig} */
const nextConfig = {
  poweredByHeader: false,
  turbopack: {
    root: __dirname,
  },
  experimental: {
    optimizePackageImports: ['@phosphor-icons/react', 'lucide-react'],
  },
  // Images are served from Cloudflare R2 via a custom loader so Vercel
  // Image Optimization Transformations are not consumed.
  images: {
    loader: "custom",
    loaderFile: "./src/lib/mediaLoader.js",
    remotePatterns: [
      { protocol: "https", hostname: "pub-2c65725fdf114185b904043a2571a089.r2.dev" },
      { protocol: "https", hostname: "media.kardeslercihangir.com" },
    ],
    formats: ["image/avif", "image/webp"],
    qualities: [60, 70, 75, 80, 85, 90, 100],
    deviceSizes: [375, 640, 750, 828, 1080, 1200],
    imageSizes: [16, 32, 48, 64, 96, 128, 256],
    minimumCacheTTL: 60 * 60 * 24 * 30, // 30 days
  },

  // 301 Permanent Redirects for legacy WordPress / WooCommerce URLs
  async redirects() {
    return [
      // Domain Canonicalization: non-www to www
      {
        source: '/:path*',
        has: [
          {
            type: 'host',
            value: 'kardeslercihangir.com',
          },
        ],
        destination: 'https://www.kardeslercihangir.com/:path*',
        permanent: true,
      },
      {
        source: "/delivery-areas",
        destination: "/tr/delivery-areas",
        permanent: true,
      },
      // Old WordPress WooCommerce product pages -> /menu
      {
        source: "/urun/:slug*",
        destination: "/menu",
        permanent: true,
      },
      {
        source: "/urun-etiketi/:slug*",
        destination: "/menu",
        permanent: true,
      },
      {
        source: "/product/:slug*",
        destination: "/menu",
        permanent: true,
      },
      {
        source: "/urun-kategori/:slug*",
        destination: "/menu",
        permanent: true,
      },
      {
        source: "/product-category/:slug*",
        destination: "/menu",
        permanent: true,
      },
      {
        source: "/product-tag/:slug*",
        destination: "/menu",
        permanent: true,
      },
      {
        source: "/kategori/:slug*",
        destination: "/menu",
        permanent: true,
      },
      {
        source: "/category/:slug*",
        destination: "/menu",
        permanent: true,
      },
      {
        source: "/shop/:slug*",
        destination: "/menu",
        permanent: true,
      },
      {
        source: "/shop",
        destination: "/menu",
        permanent: true,
      },
      {
        source: "/magaza/:slug*",
        destination: "/menu",
        permanent: true,
      },
      {
        source: "/magaza",
        destination: "/menu",
        permanent: true,
      },
      {
        source: "/cart",
        destination: "/menu",
        permanent: true,
      },
      {
        source: "/checkout",
        destination: "/menu",
        permanent: true,
      },
      {
        source: "/my-account/:slug*",
        destination: "/menu",
        permanent: true,
      },
      {
        source: "/menumuz",
        destination: "/menu",
        permanent: true,
      },
      {
        source: "/menu-2",
        destination: "/menu",
        permanent: true,
      },
      // Old Turkish Pages -> New Clean Routes
      {
        source: "/hakkimizda",
        destination: "/about",
        permanent: true,
      },
      {
        source: "/hakkimizda/:slug*",
        destination: "/about",
        permanent: true,
      },
      {
        source: "/about-us",
        destination: "/en/about",
        permanent: true,
      },
      {
        source: "/iletisim",
        destination: "/contact",
        permanent: true,
      },
      {
        source: "/iletisim/:slug*",
        destination: "/contact",
        permanent: true,
      },
      {
        source: "/contact-us",
        destination: "/en/contact",
        permanent: true,
      },
      {
        source: "/bize-ulasin",
        destination: "/contact",
        permanent: true,
      },
      // Guessed money-path URLs a customer types by hand
      {
        source: "/siparis",
        destination: "/menu",
        permanent: true,
      },
      {
        source: "/order",
        destination: "/en/menu",
        permanent: true,
      },
      {
        source: "/rezervasyon",
        destination: "/contact",
        permanent: true,
      },
      {
        source: "/reservation",
        destination: "/en/contact",
        permanent: true,
      },
      {
        source: "/reservations",
        destination: "/en/contact",
        permanent: true,
      },
      // Language-prefixed money-path guesses (cycle 175: were 404)
      {
        source: "/:locale(en|ar|fa|ru|de|fr|es|it|zh|ko)/order",
        destination: "/:locale/menu",
        permanent: true,
      },
      {
        source: "/:locale(en|ar|fa|ru|de|fr|es|it|zh|ko)/reservation",
        destination: "/:locale/contact",
        permanent: true,
      },
      {
        source: "/tr/order",
        destination: "/menu",
        permanent: true,
      },
      {
        source: "/tr/reservation",
        destination: "/contact",
        permanent: true,
      },
      {
        source: "/tr/iletisim",
        destination: "/contact",
        permanent: true,
      },
      // Old WordPress Admin & System paths -> /
      {
        source: "/wp-admin/:slug*",
        destination: "/",
        permanent: true,
      },
      {
        source: "/wp-content/:path*",
        destination: "/",
        permanent: true,
      },
      {
        source: "/wp-login.php",
        destination: "/",
        permanent: true,
      },
      {
        source: "/xmlrpc.php",
        destination: "/",
        permanent: true,
      },
      // Fix for malformed /https:// or /http:// URLs indexed by Google
      {
        source: "/https\\://kardeslercihangir.com/:path*",
        destination: "/:path*",
        permanent: true,
      },
      {
        source: "/http\\://kardeslercihangir.com/:path*",
        destination: "/:path*",
        permanent: true,
      },
      {
        source: "/https\\://www.kardeslercihangir.com/:path*",
        destination: "/:path*",
        permanent: true,
      },
      {
        source: "/http\\://www.kardeslercihangir.com/:path*",
        destination: "/:path*",
        permanent: true,
      },
    ];
  },

  // Security & static asset performance headers
  async headers() {
    return [
      {
        source: "/(.*)",
        headers: [
          {
            key: "X-Content-Type-Options",
            value: "nosniff",
          },
          {
            key: "X-Frame-Options",
            value: "SAMEORIGIN",
          },
          {
            key: "X-XSS-Protection",
            value: "1; mode=block",
          },
          {
            key: "Referrer-Policy",
            value: "strict-origin-when-cross-origin",
          },
        ],
      },
      {
        // Strict CSP only for Admin Routes to prevent XSS without breaking public site scripts
        source: "/admin/:path*",
        headers: [
          {
            key: "Content-Security-Policy",
            value: "default-src 'self'; script-src 'self' 'unsafe-inline' 'unsafe-eval'; style-src 'self' 'unsafe-inline'; img-src 'self' data: https:; font-src 'self' data:; connect-src 'self' https://evkcvnyahjxrsglythgt.supabase.co wss://evkcvnyahjxrsglythgt.supabase.co;"
          }
        ]
      },
      {
        // Cache static font assets aggressively (1 year immutable)
        source: "/fonts/:path*",
        headers: [
          {
            key: "Cache-Control",
            value: "public, max-age=31536000, immutable",
          },
        ],
      },
      {
        // Pre-sized WebP variants live in a versioned folder (/img/v2/...).
        // Bump the folder version whenever variant files change, so a
        // 1 year immutable cache is safe and repeat visits and CDN hits
        // never revalidate against the origin.
        source: "/img/:path*",
        headers: [
          {
            key: "Cache-Control",
            value: "public, max-age=31536000, immutable",
          },
        ],
      },
      {
        // Video files carry a version in the filename (hero-promo-v3.mp4),
        // so they can be cached immutably for a year as well.
        source: "/videos/:path*",
        headers: [
          {
            key: "Cache-Control",
            value: "public, max-age=31536000, immutable",
          },
        ],
      },
      {
        // Source images keep fixed filenames, so no immutable: fresh for
        // 30 days, then served stale while revalidating in the background
        // for up to a year. A replaced photo propagates after 30 days
        // instead of being stuck in caches for a year.
        source: "/images/:path*",
        headers: [
          {
            key: "Cache-Control",
            value: "public, max-age=2592000, stale-while-revalidate=31536000",
          },
        ],
      },
      {
        source: "/logo.webp",
        headers: [
          {
            key: "Cache-Control",
            value: "public, max-age=2592000, stale-while-revalidate=31536000",
          },
        ],
      },
      // Icons keep fixed filenames: same 30 day fresh plus background
      // revalidation policy as the source images above.
      ...["/icon-192.png", "/icon-512.png", "/apple-icon.png", "/icon.png", "/favicon.ico"].map(
        (source) => ({
          source,
          headers: [
            {
              key: "Cache-Control",
              value: "public, max-age=2592000, stale-while-revalidate=31536000",
            },
          ],
        })
      ),
    ];
  },
};

export default nextConfig;
