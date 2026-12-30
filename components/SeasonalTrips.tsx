import Link from 'next/link';
import { CalendarDays, CheckCircle } from 'lucide-react';
import WhatsAppIcon from '@/components/WhatsAppIcon';
import type { Route } from '@/data/routes';
import { activeEventsForRoute } from '@/data/seasonal';

/** Time-limited "travelling for <holiday/event>?" section on route pages. Renders nothing off-season. */
export default function SeasonalTrips({ route }: { route: Route }) {
  const events = activeEventsForRoute(route);
  if (events.length === 0) return null;

  return (
    <section id="seasonal" className="py-16 bg-[#0c1320] text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <p className="text-[11px] uppercase tracking-[0.3em] text-[#C49A6C] font-bold mb-3">Upcoming peak dates</p>
        <h2 className="text-3xl md:text-4xl font-black mb-10">Travelling from {route.from} to {route.to} for the holidays?</h2>
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {events.map(e => {
            const wa = `https://wa.me/966549100151?text=${encodeURIComponent(`Hello! I would like a quote for a car with driver from ${route.from} to ${route.to} for ${e.name} (${e.dates}).`)}`;
            return (
              <article key={e.id} className="bg-white/5 border border-white/10 rounded-3xl p-8 flex flex-col">
                <div className="flex items-center gap-2 text-[#C49A6C] text-sm font-bold mb-2">
                  <CalendarDays size={16} /> {e.dates}
                </div>
                <h3 className="text-2xl font-black mb-3">{route.from} to {route.to} for {e.name}</h3>
                <p className="text-slate-300 leading-relaxed mb-5">{e.text}</p>
                <ul className="space-y-2 mb-6">
                  {e.tips.map(t => (
                    <li key={t} className="flex gap-2 text-sm text-slate-300"><CheckCircle size={16} className="text-[#C49A6C] shrink-0 mt-0.5" />{t}</li>
                  ))}
                </ul>
                <Link href={wa} className="mt-auto inline-flex items-center justify-center gap-2 py-4 bg-[#25D366] text-[#0c1320] font-black rounded-xl hover:bg-[#128C7E] transition-colors uppercase tracking-widest text-xs">
                  <WhatsAppIcon size={18} /> Book Your {e.name} Trip Now
                </Link>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
