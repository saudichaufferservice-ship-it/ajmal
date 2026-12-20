import { MetadataRoute } from 'next';
import { cities } from '@/data/cities';
import { airports } from '@/data/airports';
import { routes } from '@/data/routes';
import { services } from '@/data/services';
import { blogPosts } from '@/data/blog';
import { localServices, cityHubs } from '@/data/localServices';
import { AR_ROUTE_SLUGS, hasArabicRoute } from '@/data/ar/slugs';

const BASE_URL = 'https://saudichauffeurservice.com';

/**
 * Date the site content last changed. Update this when you publish content changes —
 * a stable date is a more trustworthy signal to Google than "now" on every build.
 */
const CONTENT_UPDATED = new Date('2026-12-14');

/** Priority markets: Riyadh ⇄ Dubai / Qatar / Bahrain / Khobar / Jeddah. */
const PRIORITY_ROUTES = new Set([
  'riyadh-to-dubai', 'dubai-to-riyadh', 'riyadh-to-doha', 'doha-to-riyadh', 'riyadh-to-bahrain', 'bahrain-to-riyadh',
  'riyadh-to-khobar', 'khobar-to-riyadh', 'riyadh-to-jeddah', 'jeddah-to-riyadh',
  'khobar-to-bahrain', 'bahrain-to-khobar', 'dammam-to-bahrain', 'bahrain-to-dammam',
  'dammam-to-dubai', 'dubai-to-dammam', 'khobar-to-dubai', 'dubai-to-khobar', 'bahrain-to-dubai', 'dubai-to-bahrain',
  'dammam-to-kuwait', 'kuwait-to-dammam', 'khobar-to-kuwait', 'kuwait-to-khobar', 'bahrain-to-kuwait', 'kuwait-to-bahrain',
]);
const PRIORITY_AIRPORTS = new Set(['riyadh-airport', 'dammam-airport', 'bahrain-airport']);
const PRIORITY_HUBS = new Set(cityHubs.map(h => h.citySlug));

type Entry = MetadataRoute.Sitemap[number];
const entry = (path: string, priority: number, changeFrequency: Entry['changeFrequency']): Entry => ({
  url: `${BASE_URL}${path}`,
  lastModified: CONTENT_UPDATED,
  changeFrequency,
  priority,
});

/** hreflang alternates for an English/Arabic page pair. */
const pairLangs = (en: string, ar: string) => ({ languages: { en: `${BASE_URL}${en}`, ar: `${BASE_URL}${ar}` } });

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    { ...entry('/', 1, 'weekly'), alternates: pairLangs('/', '/ar/') },
    { ...entry('/ar/', 0.9, 'weekly'), alternates: pairLangs('/', '/ar/') },
    ...AR_ROUTE_SLUGS.map(slug => ({
      ...entry(`/ar/routes/${slug}/`, 0.9, 'monthly'),
      alternates: pairLangs(`/routes/${slug}/`, `/ar/routes/${slug}/`),
    })),

    ...cities.map(c => {
      const slug = `${c.slug}-chauffeur-service`;
      return entry(`/${slug}/`, PRIORITY_HUBS.has(slug) ? 0.9 : 0.6, 'monthly');
    }),
    ...localServices.map(s => entry(`/${s.slug}/`, 0.9, 'monthly')),
    ...routes.map(r => ({
      ...entry(`/routes/${r.slug}/`, PRIORITY_ROUTES.has(r.slug) ? 0.9 : 0.6, 'monthly'),
      ...(hasArabicRoute(r.slug) ? { alternates: pairLangs(`/routes/${r.slug}/`, `/ar/routes/${r.slug}/`) } : {}),
    })),
    ...airports.map(a => entry(`/airport-transfer/${a.slug}/`, PRIORITY_AIRPORTS.has(a.slug) ? 0.9 : 0.6, 'monthly')),
    ...services.map(s => entry(`/${s.slug}/`, 0.7, 'monthly')),

    ...['/about/', '/contact/', '/blog/'].map(p => entry(p, 0.5, 'monthly')),
    ...blogPosts.map(p => entry(`/blog/${p.slug}/`, 0.5, 'monthly')),
    ...['/privacy-policy/', '/terms-and-conditions/', '/booking-policy/'].map(p => entry(p, 0.2, 'yearly')),
  ];
}
