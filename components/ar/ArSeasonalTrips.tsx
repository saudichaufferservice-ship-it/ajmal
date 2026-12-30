import Link from 'next/link';
import { CalendarDays, CheckCircle } from 'lucide-react';
import WhatsAppIcon from '@/components/WhatsAppIcon';
import { routes } from '@/data/routes';
import type { ArRoute } from '@/data/ar/routes';
import { activeEventsForRoute } from '@/data/seasonal';

/**
 * Arabic "travelling for the holidays?" section. Event timing comes from the English route with the
 * same slug, so both languages show and expire the same events on the same days.
 */
export default function ArSeasonalTrips({ route }: { route: ArRoute }) {
  const en = routes.find(r => r.slug === route.slug);
  const events = en ? activeEventsForRoute(en) : [];
  if (events.length === 0) return null;

  return (
    <section id="seasonal" className="py-16 bg-[#0c1320] text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <p className="text-sm text-[#C49A6C] font-bold mb-3">مواعيد الذروة القادمة</p>
        <h2 className="text-3xl md:text-4xl font-bold mb-10">مسافر من {route.from} إلى {route.to} في العطلات؟</h2>
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {events.map(e => {
            const wa = `https://wa.me/966549100151?text=${encodeURIComponent(`مرحبًا، أرغب في عرض سعر لسائق خاص من ${route.from} إلى ${route.to} بمناسبة ${e.ar.name} (${e.ar.dates}).`)}`;
            return (
              <article key={e.id} className="bg-white/5 border border-white/10 rounded-3xl p-8 flex flex-col">
                <div className="flex items-center gap-2 text-[#C49A6C] text-sm font-bold mb-2"><CalendarDays size={16} /> {e.ar.dates}</div>
                <h3 className="text-2xl font-bold mb-3">من {route.from} إلى {route.to} في {e.ar.name}</h3>
                <p className="text-slate-300 leading-relaxed mb-5">{e.ar.text}</p>
                <ul className="space-y-2 mb-6">
                  {e.ar.tips.map(t => (
                    <li key={t} className="flex gap-2 text-sm text-slate-300"><CheckCircle size={16} className="text-[#C49A6C] shrink-0 mt-0.5" />{t}</li>
                  ))}
                </ul>
                <Link href={wa} className="mt-auto inline-flex items-center justify-center gap-2 py-4 bg-[#25D366] text-[#0c1320] font-bold rounded-xl hover:bg-[#128C7E] transition-colors">
                  <WhatsAppIcon size={18} /> احجز رحلة {e.ar.name} الآن
                </Link>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
