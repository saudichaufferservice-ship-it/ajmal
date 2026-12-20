import Link from 'next/link';
import { ArrowRight, Clock, Navigation, Plane, Globe, MapPin } from 'lucide-react';
import { routes } from '@/data/routes';

const FEATURED_ROUTES = ['riyadh-to-dubai', 'riyadh-to-doha', 'riyadh-to-bahrain', 'riyadh-to-khobar', 'riyadh-to-jeddah', 'khobar-to-bahrain', 'dammam-to-bahrain', 'dammam-to-dubai', 'khobar-to-dubai', 'bahrain-to-dubai', 'dammam-to-kuwait', 'khobar-to-kuwait', 'dubai-to-riyadh', 'doha-to-riyadh', 'bahrain-to-riyadh', 'khobar-to-riyadh', 'jeddah-to-riyadh', 'bahrain-to-khobar', 'bahrain-to-dammam'];

const CITY_SERVICES = [
  { city: 'Riyadh', links: [
    { name: 'Chauffeur Service in Riyadh', href: '/riyadh-chauffeur-service/', icon: MapPin },
    { name: 'Hourly Chauffeur in Riyadh', href: '/hourly-chauffeur-riyadh/', icon: Clock },
    { name: 'Point-to-Point Transfers in Riyadh', href: '/point-to-point-chauffeur-riyadh/', icon: Navigation },
    { name: 'Riyadh Airport Transfer (RUH)', href: '/airport-transfer/riyadh-airport/', icon: Plane },
  ] },
  { city: 'Al Khobar', links: [
    { name: 'Chauffeur Service in Al Khobar', href: '/khobar-chauffeur-service/', icon: MapPin },
    { name: 'Hourly Chauffeur in Al Khobar', href: '/hourly-chauffeur-khobar/', icon: Clock },
    { name: 'Point-to-Point Transfers in Al Khobar', href: '/point-to-point-chauffeur-khobar/', icon: Navigation },
    { name: 'Dammam Airport Transfer (DMM)', href: '/airport-transfer/dammam-airport/', icon: Plane },
  ] },
];

/** Home-page hub linking the priority route and city-service pages. */
export default function PopularRoutes() {
  const featured = FEATURED_ROUTES.map(slug => routes.find(r => r.slug === slug)).filter(r => r !== undefined);

  return (
    <section id="routes" className="py-24 bg-white border-t border-slate-100">
      <div className="max-w-7xl mx-auto px-6 lg:px-12">
        <div className="text-center mb-14">
          <p className="text-[11px] uppercase tracking-[0.3em] text-[#701D45] font-bold mb-3">Most booked</p>
          <h2 className="text-3xl md:text-4xl font-black text-slate-900">Popular Car with Driver Routes from Riyadh</h2>
          <p className="text-slate-500 mt-3 max-w-2xl mx-auto">Private, door-to-door chauffeur trips across Saudi Arabia and the GCC, including Dubai, Qatar and Bahrain.</p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4 mb-20">
          {featured.map(r => (
            <Link key={r.slug} href={`/routes/${r.slug}/`} className="group bg-slate-50 rounded-2xl p-5 border border-slate-100 hover:border-[#C49A6C] hover:bg-white hover:shadow-lg transition-all">
              <div className="flex items-center gap-2 text-[10px] font-bold uppercase tracking-widest text-[#C49A6C] mb-2">
                {r.border ? <Globe size={12} /> : <Navigation size={12} />} {r.border ? 'Cross-border' : 'Intercity'}
              </div>
              <p className="font-black text-slate-900 leading-snug">{r.from} to {r.to}</p>
              <p className="text-xs text-slate-500 mt-1">{r.distance} · {r.time}</p>
              <span className="inline-flex items-center gap-1 text-xs font-bold text-[#701D45] mt-3">View route <ArrowRight size={12} className="group-hover:translate-x-1 transition-transform" /></span>
            </Link>
          ))}
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {CITY_SERVICES.map(group => (
            <div key={group.city} className="bg-slate-950 rounded-3xl p-8 text-white">
              <h3 className="text-2xl font-black mb-6">Car with Driver in {group.city}</h3>
              <ul className="space-y-3">
                {group.links.map(l => (
                  <li key={l.href}>
                    <Link href={l.href} className="group flex items-center justify-between gap-3 bg-white/5 hover:bg-white/10 rounded-xl px-5 py-4 transition-colors">
                      <span className="flex items-center gap-3 font-bold"><l.icon size={18} className="text-[#C49A6C]" />{l.name}</span>
                      <ArrowRight size={16} className="text-[#C49A6C] group-hover:translate-x-1 transition-transform" />
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
