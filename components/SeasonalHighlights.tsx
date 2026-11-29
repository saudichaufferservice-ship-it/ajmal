import Link from 'next/link';
import { CalendarDays, ArrowRight } from 'lucide-react';
import { crossBorderRoutes } from '@/data/routes';
import { activeEvents, activeEventsForRoute } from '@/data/seasonal';

/** Home-page strip: current GCC holiday/event peaks, each linking to the matching Riyadh cross-border routes. */
export default function SeasonalHighlights() {
  const events = activeEvents();
  if (events.length === 0) return null;
  // Riyadh-outbound routes first: Riyadh is the main hub.
  const candidates = [...crossBorderRoutes].sort((a, b) => Number(b.from === 'Riyadh') - Number(a.from === 'Riyadh'));

  return (
    <section className="py-20 bg-[#0c1320] text-white">
      <div className="max-w-7xl mx-auto px-6 lg:px-12">
        <div className="text-center mb-12">
          <p className="text-[11px] uppercase tracking-[0.3em] text-[#C49A6C] font-bold mb-3">Book early</p>
          <h2 className="text-3xl md:text-4xl font-black">Upcoming GCC Holidays & Events</h2>
          <p className="text-slate-400 mt-3 max-w-2xl mx-auto">Border crossings get busiest around these dates. Reserve your car with driver now.</p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {events.map(e => {
            const routes = candidates.filter(r => activeEventsForRoute(r).some(x => x.id === e.id)).slice(0, 3);
            return (
              <div key={e.id} className="bg-white/5 border border-white/10 rounded-2xl p-6">
                <div className="flex items-center gap-2 text-[#C49A6C] text-xs font-bold mb-2"><CalendarDays size={14} /> {e.dates}</div>
                <h3 className="text-xl font-black mb-4">{e.name}</h3>
                <ul className="space-y-2">
                  {routes.map(r => (
                    <li key={r.slug}>
                      <Link href={`/routes/${r.slug}/#seasonal`} className="group flex items-center justify-between text-sm text-slate-300 hover:text-white">
                        {r.from} to {r.to} <ArrowRight size={14} className="text-[#C49A6C] group-hover:translate-x-1 transition-transform" />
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
