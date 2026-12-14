import Link from 'next/link';
import { Users, Briefcase } from 'lucide-react';
import WhatsAppIcon from '@/components/WhatsAppIcon';
import CarPhoto from '@/components/CarPhoto';
import { vehiclesForTrip } from '@/data/fleet';

/** Chauffeur-driven vehicles shown on route and local-service pages (SUVs first; excludes coaches). */
export const bookableVehicles = (qatar = false) => vehiclesForTrip(qatar).filter(v => v.passengers <= 14);

/**
 * "Choose your vehicle" grid. Each card opens WhatsApp with a quote request for that car.
 * `context` completes the sentence "…with driver {context}", e.g. "from Riyadh to Dubai" or "for hourly hire in Riyadh".
 */
export default function VehicleChoice({ id = 'vehicles', title, intro, context, qatar = false }: { id?: string; title: string; intro: string; context: string; qatar?: boolean }) {
  return (
    <section id={id} className="py-24 bg-white border-t border-gray-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl mb-12 space-y-4">
          <p className="text-[11px] uppercase tracking-[0.3em] text-gold-accent font-bold">Choose your vehicle</p>
          <h2 className="text-3xl md:text-4xl font-black text-slate-900 leading-tight">{title}</h2>
          <p className="text-lg text-slate-500 leading-relaxed">{intro}</p>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {bookableVehicles(qatar).map(v => (
            <div key={v.slug} className="bg-slate-50 rounded-2xl overflow-hidden border border-slate-100 hover:shadow-xl transition-all flex flex-col">
              <div className="relative h-40 bg-white">
                <CarPhoto car={v} alt={`${v.name} with driver ${context}`} sizes="(min-width: 1024px) 25vw, (min-width: 640px) 50vw, 100vw" />
              </div>
              <div className="p-5 flex flex-col flex-grow">
                <p className="text-[10px] font-bold uppercase tracking-widest text-gold-accent">{v.category}</p>
                <h3 className="text-lg font-black text-slate-900 mb-3">{v.name}</h3>
                <div className="flex gap-5 text-sm text-slate-600 mb-5">
                  <span className="flex items-center gap-1.5"><Users size={15} className="text-gold-accent" /> Up to {v.passengers}</span>
                  <span className="flex items-center gap-1.5"><Briefcase size={15} className="text-gold-accent" /> {v.luggage} bags</span>
                </div>
                <Link
                  href={`https://wa.me/966549100151?text=${encodeURIComponent(`Hello! I would like a quote for a ${v.name} with driver ${context}.`)}`}
                  className="mt-auto inline-flex items-center justify-center gap-2 py-3 bg-slate-900 text-white text-xs font-bold uppercase tracking-widest rounded-xl hover:bg-[#25D366] transition-colors"
                >
                  <WhatsAppIcon size={15} /> Quote This Car
                </Link>
              </div>
            </div>
          ))}
        </div>
        <p className="text-sm text-slate-500 mt-6">Not sure which to choose? Tell us how many passengers and bags you have and we will recommend the right vehicle.</p>
      </div>
    </section>
  );
}
