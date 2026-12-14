import type { Metadata } from 'next';
import { Suspense } from 'react';
import TripResults, { type RouteSummary } from '@/components/TripResults';
import { arRoutes } from '@/data/ar/routes';

// Search results change with every query → keep them out of Google (the route pages rank instead).
export const metadata: Metadata = {
  title: { absolute: 'احجز سيارة مع سائق – السيارات المتاحة | Saudi Chauffeur Service' },
  description: 'اعرض السيارات المناسبة لمجموعتك واحصل على عرض سعر عبر واتساب خلال دقيقتين.',
  alternates: { canonical: '/ar/book/' },
  robots: { index: false, follow: true },
};

const ROUTES: RouteSummary[] = arRoutes.map(r => ({ slug: r.slug, distance: r.distance, time: r.time, border: r.border }));

export default function ArabicBookPage() {
  return (
    <section className="bg-slate-50 min-h-[70vh] py-12 md:py-16">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <Suspense fallback={<div className="h-64 rounded-3xl bg-slate-200 animate-pulse" />}>
          <TripResults locale="ar" routes={ROUTES} />
        </Suspense>
      </div>
    </section>
  );
}
