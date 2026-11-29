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

const nextConfig: NextConfig = {
  trailingSlash: true,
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
