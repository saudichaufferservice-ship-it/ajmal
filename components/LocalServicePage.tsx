import Image from 'next/image';
import Link from 'next/link';
import { CheckCircle, MapPin, Clock, Navigation, Plane, ArrowRight } from 'lucide-react';
import BookingForm from '@/components/BookingForm';
import Schema from '@/components/Schema';
import VehicleChoice from '@/components/VehicleChoice';
import FAQList from '@/components/FAQList';
import WhatsAppIcon from '@/components/WhatsAppIcon';
import { localServices, findCityHub, type LocalService } from '@/data/localServices';
import { routes } from '@/data/routes';

const SITE = 'https://saudichauffeurservice.com';

const HOW_IT_WORKS: Record<LocalService['kind'], { title: string; text: string }[]> = {
  hourly: [
    { title: 'Tell us your plan', text: 'Start time, pickup address, roughly how many hours and the places you want to visit.' },
    { title: 'Get your quote', text: 'We reply on WhatsApp with your quote and a recommended vehicle.' },
    { title: 'Your chauffeur arrives', text: 'Your driver arrives early, ready to go, and stays with you for the whole booking.' },
    { title: 'Change plans freely', text: 'Add stops or change the order as your day unfolds. Need more time? Just ask.' },
  ],
  'point-to-point': [
    { title: 'Send pickup & destination', text: 'Your pickup address, destination, date, time and number of passengers.' },
    { title: 'Get your quote', text: 'We reply on WhatsApp with your quote and a recommended vehicle.' },
    { title: 'Your chauffeur arrives', text: 'Your driver arrives early and shares their details before pickup.' },
    { title: 'Arrive relaxed', text: 'A direct, private ride to your destination in a premium car.' },
  ],
};

export default function LocalServicePage({ service }: { service: LocalService }) {
  const hub = findCityHub(service.citySlug);
  const siblings = localServices.filter(s => s.citySlug === service.citySlug && s.slug !== service.slug);
  const hubRoutes = (hub?.routeSlugs ?? []).map(slug => routes.find(r => r.slug === slug)).filter(r => r !== undefined);
  const kindLabel = service.label ? `a ${service.label.toLowerCase()}` : service.kind === 'hourly' ? 'hourly hire' : 'a point-to-point transfer';
  const waQuote = `https://wa.me/966549100151?text=${encodeURIComponent(`Hello! I would like a quote for ${kindLabel} with a chauffeur in ${service.city}.`)}`;

  return (
    <>
      <Schema
        type="Service"
        data={{
          name: service.h1,
          serviceType: service.label ?? (service.kind === 'hourly' ? 'Hourly Chauffeur Service' : 'Point-to-Point Chauffeur Transfer'),
          description: service.metaDescription,
          provider: { '@id': SITE },
          areaServed: { '@type': 'City', name: service.city, containedInPlace: { '@type': 'Country', name: service.country ?? 'Saudi Arabia' } },
          url: `${SITE}/${service.slug}/`,
        }}
      />
      <Schema
        type="FAQPage"
        data={{ mainEntity: service.faqs.map(f => ({ '@type': 'Question', name: f.question, acceptedAnswer: { '@type': 'Answer', text: f.answer } })) }}
      />
      <Schema
        type="BreadcrumbList"
        data={{
          itemListElement: [
            { '@type': 'ListItem', position: 1, name: 'Home', item: `${SITE}/` },
            { '@type': 'ListItem', position: 2, name: `Chauffeur Service in ${service.city}`, item: `${SITE}/${service.citySlug}/` },
            { '@type': 'ListItem', position: 3, name: service.h1, item: `${SITE}/${service.slug}/` },
          ],
        }}
      />

      {/* Hero */}
      <section className="relative flex items-center pt-24 pb-28 overflow-hidden bg-slate-900">
        <div className="absolute inset-0 z-0">
          <Image src="/gmc-fleet/chauffeur-driven-gmc-yukon-saudi.webp" alt={`${service.h1} – private car with driver`} fill className="object-cover opacity-30" priority />
          <div className="absolute inset-0 bg-gradient-to-b from-slate-900/70 via-slate-900/40 to-slate-900" />
        </div>
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 w-full relative z-10 text-center space-y-8">
          <nav aria-label="Breadcrumb" className="text-xs text-slate-400">
            <Link href="/" className="hover:text-white">Home</Link> <span className="mx-2">/</span>
            <Link href={`/${service.citySlug}/`} className="hover:text-white">{service.city}</Link> <span className="mx-2">/</span>
            <span className="text-slate-200">{service.label ?? (service.kind === 'hourly' ? 'Hourly Chauffeur' : 'Point-to-Point')}</span>
          </nav>
          <h1 className="text-4xl md:text-5xl font-black leading-tight text-white">{service.h1}</h1>
          <p className="text-lg md:text-xl text-slate-200 max-w-3xl mx-auto">{service.subtitle}</p>
          <div className="flex flex-col sm:flex-row justify-center gap-4 pt-4">
            <Link href="#book" className="px-10 py-5 bg-white text-slate-900 font-bold rounded-xl hover:bg-gold-accent hover:text-white transition-all uppercase tracking-widest text-xs">
              Get a Quote in 2 Minutes
            </Link>
            <Link href={waQuote} className="inline-flex items-center justify-center gap-3 px-10 py-5 bg-[#25D366] text-[#0c1320] font-bold rounded-xl hover:bg-[#128C7E] transition-all uppercase tracking-widest text-xs">
              <WhatsAppIcon size={18} /> Book on WhatsApp Now
            </Link>
          </div>
        </div>
      </section>

      {/* Booking form */}
      <section id="book" className="relative -mt-12 z-20 pb-16 scroll-mt-24">
        <div className="max-w-5xl mx-auto px-0 md:px-4">
          <div className="bg-white rounded-none md:rounded-[2.5rem] shadow-2xl p-5 md:p-12 border-y md:border border-slate-100">
            <BookingForm title={service.h1} />
          </div>
        </div>
      </section>

      {/* Intro */}
      <section className="py-16 bg-white">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6 text-lg text-slate-600 leading-relaxed">
          {service.intro.map((p, i) => <p key={i}>{p}</p>)}
        </div>
      </section>

      {/* Use cases */}
      <section className="py-24 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl md:text-4xl font-black text-slate-900 mb-12 max-w-3xl">{service.useCasesTitle}</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {service.useCases.map(u => (
              <div key={u.title} className="bg-white rounded-2xl p-8 border border-slate-100 hover:shadow-xl transition-all">
                <CheckCircle className="text-gold-accent mb-4" size={28} />
                <h3 className="text-xl font-black text-slate-900 mb-2">{u.title}</h3>
                <p className="text-slate-600 text-sm leading-relaxed">{u.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <VehicleChoice
        title={`Cars with driver in ${service.city}`}
        intro={`Every car comes with a professional chauffeur. Choose an executive sedan for solo business travel, an SUV for families, or a van for groups.`}
        context={`for ${kindLabel} in ${service.city}`}
      />

      {/* How it works */}
      <section className="py-24 bg-slate-950 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <p className="text-[11px] uppercase tracking-[0.3em] text-gold-accent font-bold mb-4">How it works</p>
          <h2 className="text-3xl md:text-4xl font-black mb-12">Book your {service.label ? service.label.toLowerCase() : service.kind === 'hourly' ? 'hourly chauffeur' : 'transfer'} in {service.city} in 4 steps</h2>
          <ol className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {HOW_IT_WORKS[service.kind].map((step, i) => (
              <li key={step.title} className="space-y-3">
                <span className="w-10 h-10 rounded-full bg-gold-accent text-slate-950 font-black flex items-center justify-center">{i + 1}</span>
                <h3 className="font-black text-lg">{step.title}</h3>
                <p className="text-slate-400 text-sm leading-relaxed">{step.text}</p>
              </li>
            ))}
          </ol>
          <Link href={waQuote} className="mt-12 inline-flex items-center gap-3 px-10 py-5 bg-[#25D366] text-[#0c1320] font-black rounded-xl hover:bg-[#128C7E] transition-colors uppercase tracking-widest text-sm">
            <WhatsAppIcon size={20} /> Get a Quote Instantly in 2 Minutes
          </Link>
        </div>
      </section>

      {/* Areas */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl md:text-4xl font-black text-slate-900 mb-4">Areas we cover in {service.city}</h2>
          <p className="text-lg text-slate-500 mb-10 max-w-3xl">Pickups and drop-offs at homes, hotels, offices, malls and venues across the city, including:</p>
          <ul className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {service.areas.map(a => (
              <li key={a} className="flex items-start gap-2 text-slate-700"><MapPin size={18} className="text-gold-accent shrink-0 mt-0.5" />{a}</li>
            ))}
          </ul>
        </div>
      </section>

      {/* Related services in this city */}
      <section className="py-24 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl md:text-4xl font-black text-slate-900 mb-12">More chauffeur services in {service.city}</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {siblings.map(s => (
              <Link key={s.slug} href={`/${s.slug}/`} className="group bg-white rounded-2xl p-8 border border-slate-100 hover:border-gold-accent hover:shadow-xl transition-all">
                {s.kind === 'hourly' ? <Clock className="text-gold-accent mb-4" size={28} /> : <Navigation className="text-gold-accent mb-4" size={28} />}
                <h3 className="text-xl font-black text-slate-900 mb-2">{s.h1}</h3>
                <p className="text-slate-600 text-sm mb-4">{s.subtitle}</p>
                <span className="inline-flex items-center gap-2 text-primary font-bold text-sm">Learn more <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform" /></span>
              </Link>
            ))}
            {hub && (
              <Link href={hub.airport.href} className="group bg-white rounded-2xl p-8 border border-slate-100 hover:border-gold-accent hover:shadow-xl transition-all">
                <Plane className="text-gold-accent mb-4" size={28} />
                <h3 className="text-xl font-black text-slate-900 mb-2">{hub.airport.name}</h3>
                <p className="text-slate-600 text-sm mb-4">Meet & greet at arrivals with flight tracking and luggage help.</p>
                <span className="inline-flex items-center gap-2 text-primary font-bold text-sm">Learn more <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform" /></span>
              </Link>
            )}
            <Link href={`/${service.citySlug}/`} className="group bg-white rounded-2xl p-8 border border-slate-100 hover:border-gold-accent hover:shadow-xl transition-all">
              <MapPin className="text-gold-accent mb-4" size={28} />
              <h3 className="text-xl font-black text-slate-900 mb-2">All chauffeur services in {service.city}</h3>
              <p className="text-slate-600 text-sm mb-4">Everything we offer in {service.city}, from city rides to long-distance trips.</p>
              <span className="inline-flex items-center gap-2 text-primary font-bold text-sm">Learn more <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform" /></span>
            </Link>
          </div>
          {hubRoutes.length > 0 && (
            <div className="mt-12">
              <h3 className="text-lg font-black text-slate-900 mb-4">Long-distance trips from {service.city}</h3>
              <div className="flex flex-wrap gap-3">
                {hubRoutes.map(r => (
                  <Link key={r.slug} href={`/routes/${r.slug}/`} className="px-4 py-2 bg-white text-slate-700 rounded-full text-sm font-medium border border-slate-200 hover:bg-gold-accent hover:text-white hover:border-gold-accent transition-all">
                    {r.from} to {r.to} Car with Driver
                  </Link>
                ))}
              </div>
            </div>
          )}
        </div>
      </section>

      {/* FAQ */}
      <section id="faq" className="py-24 bg-white">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl md:text-4xl font-black text-slate-900 mb-10 text-center">{service.h1}: FAQs</h2>
          <FAQList faqs={service.faqs} />
        </div>
      </section>
    </>
  );
}
