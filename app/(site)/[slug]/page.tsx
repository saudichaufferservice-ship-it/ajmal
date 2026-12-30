import { Metadata } from 'next';
import Image from 'next/image';
import { cities } from '@/data/cities';
import { services } from '@/data/services';
import { routes, crossBorderRoutes } from '@/data/routes';
import { localServices, findLocalService, findCityHub } from '@/data/localServices';
import LocalServicePage from '@/components/LocalServicePage';
import CityHubSections from '@/components/CityHubSections';
import CityGuideSections from '@/components/CityGuideSections';
import { cityGuides } from '@/data/cityGuides';
import { serviceGuides } from '@/data/serviceGuides';
import BorderRoutesTable from '@/components/BorderRoutesTable';

/** Cross-border route pages to link from each border-crossing service page. */
const BORDER_SERVICE_PLACES: Record<string, string[] | 'all'> = {
  'saudi-border-crossing-transport': 'all',
  'uae-border-crossing-transport': ['Dubai', 'Abu Dhabi'],
  'kuwait-border-crossing-transport': ['Kuwait City', 'Kuwait'],
  'bahrain-border-crossing-transport': ['Bahrain'],
  'qatar-border-crossing-transport': ['Doha, Qatar'],
};

function crossBorderRoutesFor(serviceSlug: string) {
  const places = BORDER_SERVICE_PLACES[serviceSlug];
  if (!places) return [];
  if (places === 'all') return crossBorderRoutes;
  return crossBorderRoutes.filter(r => places.includes(r.from) || places.includes(r.to));
}
import BookingForm from '@/components/BookingForm';
import { Clock, Shield, Users, Wifi } from 'lucide-react';
import Link from 'next/link';
import Schema from '@/components/Schema';
import WhatsAppIcon from '@/components/WhatsAppIcon';
import { notFound } from 'next/navigation';
import ServiceClustering from '@/components/ServiceClustering';
import TrustSignals from '@/components/TrustSignals';

export async function generateStaticParams() {
  const cityParams = cities.map((city) => ({
    slug: city.slug + '-chauffeur-service',
  }));
  const serviceParams = services.map((service) => ({
    slug: service.slug,
  }));
  const localParams = localServices.map((s) => ({ slug: s.slug }));
  return [...cityParams, ...serviceParams, ...localParams];
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const citySlug = slug.replace('-chauffeur-service', '');
  const city = cities.find(c => c.slug === citySlug);
  if (city && slug.endsWith('-chauffeur-service')) {
    const hub = findCityHub(slug);
    return {
      title: { absolute: hub ? hub.title : `Chauffeur Service in ${city.name} 24/7 – Private Car with Driver` },
      description: hub?.metaDescription ?? `Private chauffeur & car with driver in ${city.name}, 24/7: airport transfers, hourly hire, city rides and intercity trips. Arabic & English speaking drivers.`,
      alternates: { canonical: `/${slug}/` },
    };
  }
  const local = findLocalService(slug);
  if (local) {
    return {
      title: { absolute: local.title },
      description: local.metaDescription,
      alternates: { canonical: `/${slug}/` },
    };
  }
  const service = services.find(s => s.slug === slug);
  if (service) {
    return {
      title: { absolute: serviceGuides[slug].title },
      description: serviceGuides[slug].metaDescription,
      alternates: { canonical: `/${slug}/` },
    };
  }
  return {};
}

export default async function DynamicSlugPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const citySlug = slug.replace('-chauffeur-service', '');
  const city = cities.find(c => c.slug === citySlug && slug.endsWith('-chauffeur-service'));
  const service = services.find(s => s.slug === slug);
  const local = findLocalService(slug);
  const hub = city ? findCityHub(slug) : undefined;

  if (local) {
    return <LocalServicePage service={local} />;
  }

  if (city) {
    return (
      <>
        <Schema
          type="Service"
          data={{
            name: `Chauffeur Service in ${city.name}`,
            serviceType: "Chauffeur Service",
            description: `Professional chauffeur service in ${city.name}, ${city.country ?? 'Saudi Arabia'}.`,
            provider: { "@id": "https://saudichauffeurservice.com" },
            areaServed: { "@type": "City", "name": city.name, "containedInPlace": { "@type": "Country", "name": city.country ?? "Saudi Arabia" } },
            url: `https://saudichauffeurservice.com/${slug}/`
          }}
        />

        {/* Elite 5-Star City Hero */}
        <section className="relative min-h-[80vh] flex items-center pt-24 pb-20 overflow-hidden bg-slate-900">
          <div className="absolute inset-0 z-0">
            <Image 
              src="/gmc-fleet/chauffeur-driven-gmc-yukon-saudi.webp" 
              alt={`${city.name} Premium Chauffeur Service`} 
              fill 
              className="object-cover opacity-40"
              priority
            />
            <div className="absolute inset-0 bg-gradient-to-b from-slate-900/60 via-transparent to-slate-900" />
          </div>
          
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full relative z-10 text-center">
             <div className="space-y-10 animate-in fade-in slide-in-from-bottom duration-1000">
                <div className="flex justify-center">
                  <div className="inline-flex items-center gap-3 px-6 py-2 bg-white/10 backdrop-blur-md border border-white/20 rounded-full">
                    <div className="w-2 h-2 rounded-full bg-gold-accent animate-pulse" />
                    <span className="text-[10px] font-bold tracking-[0.4em] uppercase text-white">{city.name} Executive Hub</span>
                  </div>
                </div>

                <h1 className="text-4xl md:text-5xl font-black leading-tight text-white font-heading px-2">
                  Chauffeur Service in <span className="text-gold-accent">{hub?.city ?? city.name}</span>
                </h1>

                <p className="text-lg md:text-xl lg:text-2xl text-slate-200 max-w-3xl mx-auto leading-relaxed font-light px-4 sm:px-0">
                  {hub?.subtitle ?? `Private car with driver in ${city.name} for airport transfers, hourly hire and city-to-city trips in our signature GMC fleet.`}
                </p>

                <div className="flex justify-center pt-12 sm:pt-20 px-6">
                   <Link href="#book" className="w-full sm:w-auto px-12 sm:px-16 py-5 sm:py-6 bg-white text-slate-900 font-bold rounded-full hover:bg-gold-accent hover:text-white shadow-2xl tracking-[0.3em] uppercase text-[10px] sm:text-xs transition-all active:scale-95 text-center">
                     Get a Quote in 2 Minutes
                   </Link>
                </div>
             </div>
          </div>
        </section>

        {/* Integrated 5-Star Booking Form */}
        <section id="book" className="relative -mt-12 z-20 pb-24">
           <div className="max-w-5xl mx-auto px-0 md:px-4">
              <div className="bg-white rounded-none md:rounded-[2.5rem] shadow-[0_50px_100px_rgba(0,0,0,0.15)] p-5 md:p-12 border-y md:border border-slate-100 overflow-hidden relative">
                <div className="absolute top-0 left-0 w-full h-1 bg-primary" />
                <div className="text-center mb-12">
                   <h2 className="text-3xl font-black text-slate-900 uppercase tracking-widest font-heading">Book a Car with Driver in {city.name}</h2>
                   <div className="w-16 h-1 bg-gold-accent mx-auto mt-4" />
                </div>
                <BookingForm title={`${city.name} Chauffeur`} />
              </div>
           </div>
        </section>

        {hub
          ? <CityHubSections hub={hub} />
          : cityGuides[city.slug] && <CityGuideSections faqTitle={`Chauffeur service in ${city.name}: FAQs`} guide={cityGuides[city.slug]} />}

        {/* Local service pages for cities without a hub (Dammam shares the Al Khobar pages) */}
        {!hub && (() => {
          const serviceCity = slug === 'dammam-chauffeur-service' ? 'khobar-chauffeur-service' : slug;
          const cityServices = localServices.filter(s => s.citySlug === serviceCity);
          return cityServices.length > 0 && (
            <ServiceClustering
              title={`Car with Driver Services in ${city.name}`}
              items={cityServices.map(s => ({ name: s.h1, url: `/${s.slug}/` }))}
            />
          );
        })()}

        {/* Saudi-wide services (not shown on Dubai, Doha and Bahrain pages) */}
        {!city.country && (
          <ServiceClustering
            title={`Executive Mobility in ${city.name}`}
            items={services.map(s => ({
              name: `${s.title} in ${city.name}`,
              url: `/${s.slug}/`
            }))}
          />
        )}

        {(() => {
          const cityRoutes = routes.filter(r => r.from.includes(city.name) || r.to.includes(city.name));
          return cityRoutes.length > 0 && (
            <ServiceClustering
              title={`Chauffeur Routes from & to ${city.name}`}
              items={cityRoutes.map(r => ({ name: `${r.from} to ${r.to} Chauffeur`, url: `/routes/${r.slug}/` }))}
            />
          );
        })()}

        <TrustSignals />
      </>
    );
  }

  if (service) {
    const guide = serviceGuides[service.slug];
    return (
      <>
        <Schema 
          type="Service"
          data={{
            name: guide.h1,
            serviceType: service.title,
            description: guide.metaDescription,
            provider: { "@id": "https://saudichauffeurservice.com" },
            areaServed: { "@type": "Country", "name": "Saudi Arabia" },
            url: `https://saudichauffeurservice.com/${slug}/`
          }}
        />

        {/* Elite 5-Star Service Hero */}
        <section className="relative min-h-[80vh] flex items-center pt-24 pb-20 overflow-hidden bg-slate-900">
          <div className="absolute inset-0 z-0">
            <Image 
              src="/gmc-fleet/premium-gmc-fleet-riyadh.webp" 
              alt={`${guide.h1} – GMC and SUV fleet`} 
              fill 
              className="object-cover opacity-30"
              priority
            />
            <div className="absolute inset-0 bg-gradient-to-b from-slate-900/80 via-transparent to-slate-900" />
          </div>
          
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full relative z-10 text-center">
             <div className="space-y-10 animate-in fade-in slide-in-from-bottom duration-1000">
                <h1 className="text-4xl md:text-5xl font-black leading-tight text-white font-heading px-2 text-balance">{guide.h1}</h1>
                <p className="text-lg md:text-xl lg:text-2xl text-slate-200 max-w-3xl mx-auto leading-relaxed font-light px-4 sm:px-0">
                  {guide.subtitle}
                </p>
                <div className="flex justify-center pt-12 sm:pt-20 px-6">
                   <Link href="#book" className="w-full sm:w-auto px-12 sm:px-16 py-5 sm:py-6 bg-white text-slate-900 font-bold rounded-full hover:bg-gold-accent hover:text-white shadow-2xl tracking-[0.3em] uppercase text-[10px] sm:text-xs transition-all active:scale-95 text-center">
                     Get a Quote in 2 Minutes
                   </Link>
                </div>
             </div>
          </div>
        </section>

        {/* Integrated Booking Form */}
        <section id="book" className="relative -mt-12 z-20 pb-24">
           <div className="max-w-5xl mx-auto px-0 md:px-4">
              <div className="bg-white rounded-none md:rounded-[2.5rem] shadow-3xl p-5 md:p-12 border-y md:border border-slate-100">
                <BookingForm title={service.title} />
              </div>
           </div>
        </section>

        {service.slug in BORDER_SERVICE_PLACES && <BorderRoutesTable routes={crossBorderRoutesFor(service.slug)} />}

        <CityGuideSections faqTitle={`${guide.h1}: FAQs`} guide={guide} />

        {/* Service promises + WhatsApp */}
        <section className="py-20 bg-slate-900 text-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <ul className="grid grid-cols-2 lg:grid-cols-4 gap-8 mb-12">
              {[
                { icon: Shield, text: 'Licensed, since 2018' },
                { icon: Clock, text: '60 minutes free airport waiting' },
                { icon: Users, text: 'Arabic & English speaking drivers' },
                { icon: Wifi, text: 'Free Wi-Fi and bottled water' },
              ].map(p => (
                <li key={p.text} className="flex flex-col items-center gap-3 font-bold"><p.icon size={26} className="text-gold-accent" />{p.text}</li>
              ))}
            </ul>
            <Link href={`https://wa.me/966549100151?text=${encodeURIComponent(`Hello! I would like a quote: ${guide.h1}.`)}`} className="inline-flex items-center gap-3 px-10 py-5 bg-[#25D366] text-[#0c1320] font-black rounded-xl hover:bg-[#128C7E] transition-colors uppercase tracking-widest text-sm">
              <WhatsAppIcon size={20} /> Get a Quote Instantly in 2 Minutes
            </Link>
          </div>
        </section>

        {!(service.slug in BORDER_SERVICE_PLACES) && (
          <ServiceClustering
            title="Cities we serve"
            items={cities.map(c => ({ name: `Chauffeur service in ${c.name}`, url: `/${c.slug}-chauffeur-service/` }))}
          />
        )}
      </>
    );
  }

  notFound();
}
