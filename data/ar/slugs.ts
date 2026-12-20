/**
 * Route slugs that have an Arabic page (/ar/routes/{slug}/).
 * Kept separate from data/ar/routes.ts so client components (language switchers) can use it
 * without bundling the Arabic content. data/ar/routes.ts checks at build time that the two match.
 */
export const AR_ROUTE_SLUGS = [
  'riyadh-to-dubai', 'dubai-to-riyadh',
  'riyadh-to-abu-dhabi', 'abu-dhabi-to-riyadh',
  'riyadh-to-doha', 'doha-to-riyadh',
  'riyadh-to-bahrain', 'bahrain-to-riyadh',
  'riyadh-to-kuwait', 'kuwait-to-riyadh',
  'khobar-to-bahrain', 'bahrain-to-khobar',
  'dammam-to-bahrain', 'bahrain-to-dammam',
  'dammam-to-dubai', 'dubai-to-dammam',
  'khobar-to-dubai', 'dubai-to-khobar',
  'bahrain-to-dubai', 'dubai-to-bahrain',
  'dammam-to-kuwait', 'kuwait-to-dammam',
  'khobar-to-kuwait', 'kuwait-to-khobar',
  'bahrain-to-kuwait', 'kuwait-to-bahrain',
] as const;

const SET = new Set<string>(AR_ROUTE_SLUGS);

/** Arabic URL for an English path, or the Arabic home when there is no Arabic version. */
export function arabicPathFor(englishPath: string): string {
  const m = englishPath.match(/^\/routes\/([^/]+)\/?$/);
  return m && SET.has(m[1]) ? `/ar/routes/${m[1]}/` : '/ar/';
}

/** English URL for an Arabic path. */
export function englishPathFor(arabicPath: string): string {
  const m = arabicPath.match(/^\/ar\/routes\/([^/]+)\/?$/);
  return m ? `/routes/${m[1]}/` : '/';
}

export const hasArabicRoute = (slug: string) => SET.has(slug);
