import type { NextConfig } from "next";

/**
 * Retired thin "border hub" pages → the full route guides that replaced them.
 * Permanent (308) redirects pass their ranking signals to the new pages.
 */
const RETIRED_ROUTES: Record<string, string> = {
  'king-fahd-causeway-saudi-bahrain': 'khobar-to-bahrain',
  'salwa-saudi-qatar': 'riyadh-to-doha',
  'al-batha-saudi-uae': 'riyadh-to-dubai',
  'al-nuwaiseeb-saudi-kuwait': 'riyadh-to-kuwait',
  'al-khafji-saudi-kuwait': 'riyadh-to-kuwait',
};

/**
 * Security headers on every response. Kept compatible with the site's inline JSON-LD,
 * Google Analytics and WhatsApp/phone links (no script-blocking CSP).
 */
const SECURITY_HEADERS = [
  // Don't let other sites embed the pages in a frame (clickjacking).
  { key: 'X-Frame-Options', value: 'SAMEORIGIN' },
  { key: 'Content-Security-Policy', value: "frame-ancestors 'self'" },
  // Browsers must not guess file types.
  { key: 'X-Content-Type-Options', value: 'nosniff' },
  // Send only the domain (not full URLs) to other sites.
  { key: 'Referrer-Policy', value: 'strict-origin-when-cross-origin' },
  // The site never needs camera, microphone or location.
  { key: 'Permissions-Policy', value: 'camera=(), microphone=(), geolocation=(), browsing-topics=()' },
];

const nextConfig: NextConfig = {
  trailingSlash: true,
  // Don't advertise the framework in an X-Powered-By header.
  poweredByHeader: false,
  async headers() {
    return [{ source: '/:path*', headers: SECURITY_HEADERS }];
  },
  experimental: {
    // Two root layouts (English + Arabic) → app/global-not-found.tsx handles unmatched URLs.
    globalNotFound: true,
  },
  async redirects() {
    return Object.entries(RETIRED_ROUTES).map(([from, to]) => ({
      source: `/routes/${from}/`,
      destination: `/routes/${to}/`,
      permanent: true,
    }));
  },
  images: {
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'saudichauffeurservice.com',
      }
    ],
  },
};

export default nextConfig;
