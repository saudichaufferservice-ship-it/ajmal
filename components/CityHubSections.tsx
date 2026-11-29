import Link from 'next/link';
import { Clock, Navigation, Plane, ArrowRight } from 'lucide-react';
import Schema from '@/components/Schema';
import FAQList from '@/components/FAQList';
import { localServices, type CityHub } from '@/data/localServices';
import { routes } from '@/data/routes';

/** Intro, service cards, long-distance routes and FAQs for priority city hubs (Riyadh, Al Khobar). */
export default function CityHubSections({ hub }: { hub: CityHub }) {
  const services = localServices.filter(s => s.citySlug === hub.citySlug);
  const hubRoutes = hub.routeSlugs.map(slug => routes.find(r => r.slug === slug)).filter(r => r !== undefined);

  return (
    <>
      <Schema
        type="FAQPage"
        data={{ mainEntity: hub.faqs.map(f => ({ '@type': 'Question', name: f.question, acceptedAnswer: { '@type': 'Answer', text: f.answer } })) }}
      />

      <section className="py-16 bg-white">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6 text-lg text-slate-600 leading-relaxed">
          {hub.intro.map((p, i) => <p key={i}>{p}</p>)}
        </div>
      </section>

      <section className="py-24 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <p className="text-[11px] uppercase tracking-[0.3em] text-gold-accent font-bold mb-4">Our services in {hub.city}</p>
          <h2 className="text-3xl md:text-4xl font-black text-slate-900 mb-12">Car with driver in {hub.city}</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {services.map(s => (
              <Link key={s.slug} href={`/${s.slug}/`} className="group bg-white rounded-2xl p-8 border border-slate-100 hover:border-gold-accent hover:shadow-xl transition-all">
                {s.kind === 'hourly' ? <Clock className="text-gold-accent mb-4" size={28} /> : <Navigation className="text-gold-accent mb-4" size={28} />}
                <h3 className="text-xl font-black text-slate-900 mb-2">{s.h1}</h3>
                <p className="text-slate-600 text-sm mb-4">{s.subtitle}</p>
                <span className="inline-flex items-center gap-2 text-primary font-bold text-sm">Learn more <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform" /></span>
              </Link>
            ))}
            <Link href={hub.airport.href} className="group bg-white rounded-2xl p-8 border border-slate-100 hover:border-gold-accent hover:shadow-xl transition-all">
              <Plane className="text-gold-accent mb-4" size={28} />
              <h3 className="text-xl font-black text-slate-900 mb-2">{hub.airport.name}</h3>
              <p className="text-slate-600 text-sm mb-4">Meet & greet at arrivals with flight tracking and luggage help.</p>
              <span className="inline-flex items-center gap-2 text-primary font-bold text-sm">Learn more <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform" /></span>
            </Link>
          </div>

          {hubRoutes.length > 0 && (
            <div className="mt-16">
              <h2 className="text-2xl md:text-3xl font-black text-slate-900 mb-6">Long-distance trips from {hub.city}</h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                {hubRoutes.map(r => (
                  <Link key={r.slug} href={`/routes/${r.slug}/`} className="group bg-white rounded-xl p-5 border border-slate-100 hover:border-gold-accent hover:shadow-lg transition-all">
                    <p className="font-black text-slate-900">{r.from} to {r.to}</p>
                    <p className="text-xs text-slate-500 mt-1">{r.distance} · {r.time}{r.border ? ' · cross-border' : ''}</p>
                  </Link>
                ))}
              </div>
            </div>
          )}
        </div>
      </section>

      <section className="py-24 bg-white">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl md:text-4xl font-black text-slate-900 mb-10 text-center">Chauffeur service in {hub.city}: FAQs</h2>
          <FAQList faqs={hub.faqs} />
        </div>
      </section>
    </>
  );
}
