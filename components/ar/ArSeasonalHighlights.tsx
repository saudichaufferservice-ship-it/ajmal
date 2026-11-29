import Link from 'next/link';
import { CalendarDays, ArrowLeft } from 'lucide-react';
import { routes } from '@/data/routes';
import { arRoutes } from '@/data/ar/routes';
import { activeEvents, activeEventsForRoute } from '@/data/seasonal';

/** Arabic home strip: current GCC holiday peaks, each linking to matching Arabic routes (Riyadh first). */
export default function ArSeasonalHighlights() {
  const events = activeEvents();
  if (events.length === 0) return null;
  const candidates = [...arRoutes].sort((a, b) => Number(b.from === 'الرياض') - Number(a.from === 'الرياض'));

  return (
    <section className="py-20 bg-[#0c1320] text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <p className="text-sm text-[#C49A6C] font-bold mb-3">احجز مبكرًا</p>
          <h2 className="text-3xl md:text-4xl font-bold">العطلات والمناسبات القادمة في الخليج</h2>
          <p className="text-slate-400 mt-3 max-w-2xl mx-auto">تزدحم المنافذ الحدودية حول هذه المواعيد، فاحجز سائقك الخاص الآن.</p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {events.map(e => {
            const matching = candidates.filter(ar => {
              const en = routes.find(r => r.slug === ar.slug);
              return en ? activeEventsForRoute(en).some(x => x.id === e.id) : false;
            }).slice(0, 3);
            if (matching.length === 0) return null;
            return (
              <div key={e.id} className="bg-white/5 border border-white/10 rounded-2xl p-6">
                <div className="flex items-center gap-2 text-[#C49A6C] text-xs font-bold mb-2"><CalendarDays size={14} /> {e.ar.dates}</div>
                <h3 className="text-xl font-bold mb-4">{e.ar.name}</h3>
                <ul className="space-y-2">
                  {matching.map(r => (
                    <li key={r.slug}>
                      <Link href={`/ar/routes/${r.slug}/#seasonal`} className="group flex items-center justify-between text-sm text-slate-300 hover:text-white">
                        من {r.from} إلى {r.to} <ArrowLeft size={14} className="text-[#C49A6C] group-hover:-translate-x-1 transition-transform" />
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
