import { Metadata } from 'next';
import Image from 'next/image';
import { routes, relatedRoutes } from '@/data/routes';
import BookingForm from '@/components/BookingForm';
import { Star, CheckCircle, Navigation } from 'lucide-react';
import WhatsAppIcon from '@/components/WhatsAppIcon';
import Link from 'next/link';
import Schema from '@/components/Schema';
import { notFound } from 'next/navigation';
import ExecutiveSummary from '@/components/ExecutiveSummary';
import ServiceClustering from '@/components/ServiceClustering';
import ContentStructureTOC from '@/components/ContentStructureTOC';
import RouteGuide from '@/components/RouteGuide';
import SeasonalTrips from '@/components/SeasonalTrips';
import { allRouteFaqs } from '@/data/routeGuide';
import { hasArabicRoute } from '@/data/ar/slugs';

/** Rebuild daily so seasonal sections appear and expire on schedule. */
export const revalidate = 86400;

export async function generateStaticParams() {
  return routes.map((route) => ({
    slug: route.slug,
  }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const route = routes.find(r => r.slug === slug);
  
  if (!route) return {};

  return {
    title: { absolute: route.border ? `${route.from} to ${route.to} Private Taxi & Chauffeur – Car with Driver` : `${route.from} to ${route.to} Chauffeur & Car with Driver` },
    description: route.border
      ? (route.border.length > 30
        ? `Private taxi & car with driver from ${route.from} to ${route.to}: the same chauffeur door to door across the border. ${route.distance}, ${route.time}. Quote in 2 min.`
        : `Private taxi & car with driver from ${route.from} to ${route.to}: the same chauffeur through the ${route.border} border. ${route.distance}, ${route.time}. Quote in 2 min.`)
      : `Private car with driver & transfer from ${route.from} to ${route.to}, a premium taxi alternative. Door to door, ${route.distance}, about ${route.time}. Quote in 2 min.`,
    alternates: {
      canonical: `/routes/${route.slug}/`,
      ...(hasArabicRoute(route.slug) ? {
        languages: { en: `/routes/${route.slug}/`, ar: `/ar/routes/${route.slug}/`, 'x-default': `/routes/${route.slug}/` },
      } : {}),
    },
  };
}

export default async function RoutePage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const route = routes.find(r => r.slug === slug);

  if (!route) {
    notFound();
  }

  const faqs = allRouteFaqs(route);

  return (
    <>
      <Schema 
        type="Service"
        data={{
          name: `${route.from} to ${route.to} Car with Driver`,
          serviceType: "Chauffeur Transfer",
          description: `Professional inter-city chauffeur service from ${route.from} to ${route.to}.`,
          areaServed: [
            { "@type": "Place", "name": route.from },
            { "@type": "Place", "name": route.to }
          ],
          provider: { "@id": "https://saudichauffeurservice.com" },
          url: `https://saudichauffeurservice.com/routes/${route.slug}/`
        }}
      />

      {faqs.length > 0 && (
        <Schema
          type="FAQPage"
          data={{
            mainEntity: faqs.map(f => ({
              "@type": "Question",
              name: f.question,
              acceptedAnswer: { "@type": "Answer", text: f.answer }
            }))
          }}
        />
      )}

        <Schema 
          type="BreadcrumbList"
          data={{
            itemListElement: [
              {
                "@type": "ListItem",
                "position": 1,
                "name": "Home",
                "item": "https://saudichauffeurservice.com/"
              },
              {
                "@type": "ListItem",
                "position": 2,
                "name": route.border ? "Border Crossing" : "City to City Transfer",
                "item": route.border
                  ? "https://saudichauffeurservice.com/saudi-border-crossing-transport/"
                  : "https://saudichauffeurservice.com/saudi-city-to-city-transfer/"
              },
              {
                "@type": "ListItem",
                "position": 3,
                "name": `${route.from} to ${route.to} Car with Driver`,
                "item": `https://saudichauffeurservice.com/routes/${route.slug}/`
              }
            ]
          }}
        />

        <section className="bg-white pt-24 pb-32 border-b border-gray-100">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col lg:flex-row items-center gap-20">
            <div className="w-full min-w-0 lg:w-3/5 space-y-10 animate-in slide-in-from-left duration-700">
              <div className="flex flex-wrap items-center gap-4">
                <span className="px-5 py-2 bg-black text-white rounded-full text-sm font-bold tracking-widest uppercase">
                  {route.border ? 'Cross-Border' : 'City-to-City'}
                </span>
                <span className="text-gray-500 font-bold uppercase tracking-widest text-sm flex items-center">
                  <Navigation size={16} className="mr-2" />
                  Popular Route
                </span>
                {hasArabicRoute(route.slug) && (
                  <Link href={`/ar/routes/${route.slug}/`} hrefLang="ar" lang="ar" className="text-sm font-bold text-[#701D45] underline underline-offset-4">
                    اقرأ بالعربية
                  </Link>
                )}
              </div>
              
              <h1 className="text-[32px] font-normal leading-tight text-black uppercase md:capitalize">
                {route.from} to {route.to} {route.border ? 'Private Taxi & Chauffeur' : 'Chauffeur & Car with Driver'}
                <span className="block text-lg md:text-xl text-gray-500 normal-case mt-2">{route.border ? 'Private transfer: the same car & chauffeur door to door, through the border' : 'Private transfer & chauffeur service, door to door'}</span>
              </h1>

              <ul className="space-y-3">
                {[
                  route.border
                    ? 'Same car and chauffeur all the way. No changing vehicles at the border.'
                    : 'Door to door. No stations, airport queues or taxi ranks.',
                  'Quote in 2 minutes on WhatsApp, agreed before you travel.',
                  'Pickup from your door 24/7, with flight tracking for airport pickups.',
                ].map(point => (
                  <li key={point} className="flex items-start gap-3 text-base md:text-lg text-slate-700">
                    <CheckCircle size={22} className="text-[#25D366] shrink-0 mt-0.5" />
                    <span>{point}</span>
                  </li>
                ))}
              </ul>

              <ExecutiveSummary 
                intent={`Booking a car from ${route.from} to ${route.to}?`}
                entities={[`${route.from}`, `${route.to}`, "Intercity Transfer", "GMC SUV", `${route.distance}`]}
                summary={route.intro ?? `Secure a premium VIP transfer from ${route.from} to ${route.to}. We provide door-to-door ground transportation covering ${route.distance} in approximately ${route.time}. Enjoy a comfortable, uninterrupted journey in our luxury GMC fleet.`}
              />

              <ContentStructureTOC 
                items={[
                  { id: "overview", title: `Route Overview & Details` },
                  { id: "included", title: `What's Included in Your Trip` },
                  { id: "fleet", title: route.notes ? `Route Guide: ${route.from} to ${route.to}` : `Premium Intercity Fleet` },
                  ...(route.stages ? [
                    { id: "vehicles", title: "Choose Your Vehicle" },
                    { id: "road", title: `${route.from} to ${route.to} by Road` },
                    ...(route.border ? [{ id: "border", title: `Crossing the ${route.border} Border` }] : []),
                    { id: "areas", title: "Pickup & Drop-off Areas" },
                    { id: "booking", title: "How to Book & Get a Quote" },
                  ] : []),
                  ...(faqs.length > 0 ? [{ id: "faq", title: `${route.from} to ${route.to}: FAQs` }] : [])
                ]}
              />

              <div id="overview" className="grid grid-cols-2 md:grid-cols-3 gap-8 py-8 border-y border-gray-100 mt-8">
                <div className="space-y-1">
                  <p className="text-sm font-bold text-gray-500 uppercase tracking-widest">Travel Distance</p>
                  <p className="text-3xl font-bold">{route.distance}</p>
                </div>
                <div className="space-y-1">
                  <p className="text-sm font-bold text-gray-500 uppercase tracking-widest">{route.border ? 'Est. Driving Time' : 'Est. Travel Time'}</p>
                  <p className="text-3xl font-bold">{route.time}</p>
                </div>
                {route.border ? (
                  <div className="space-y-1 col-span-2 md:col-span-1">
                    <p className="text-sm font-bold text-gray-500 uppercase tracking-widest">Border Crossing</p>
                    <p className="text-lg font-bold leading-snug">{route.border}</p>
                  </div>
                ) : (
                  <div className="space-y-1">
                    <p className="text-sm font-bold text-gray-500 uppercase tracking-widest">Service Level</p>
                    <p className="text-3xl font-bold">Premium</p>
                  </div>
                )}
              </div>
              <p className="text-xl text-gray-500 leading-relaxed max-w-2xl">
                {route.border
                  ? <>Skip the flight connections and airport queues. Your chauffeur drives you door to door from {route.from} to {route.to}, handling the route and the border crossing so you can relax in a private GMC SUV. Driving time excludes border clearance.</>
                  : <>Avoid the stress of public transport and travel in comfort. Book a private chauffeur service from {route.from} to {route.to} and enjoy a premium travel experience in our chauffeur-driven GMC SUVs.</>}
              </p>
              <div className="flex flex-col sm:flex-row gap-4 pt-10 px-2 sm:px-0">
                <Link href="#book" className="w-full sm:w-auto px-10 py-5 bg-[#C49A6C] text-[#0c1320] font-bold rounded-xl hover:bg-black hover:text-white transition-all shadow-lg active:scale-95 text-center uppercase tracking-widest">
                  Get a Quote in 2 Minutes
                </Link>
                <Link href={`https://wa.me/966549100151?text=${encodeURIComponent(`Hello! I would like a quote for a car with driver from ${route.from} to ${route.to}.`)}`} className="w-full sm:w-auto px-10 py-5 bg-white border-2 border-black text-black font-bold rounded-xl hover:bg-black hover:text-white transition-all flex items-center justify-center">
                  <WhatsAppIcon size={20} className="mr-3 text-[#25D366]" />
                  Book on WhatsApp Now
                </Link>
              </div>
            </div>
            <div id="book" className="lg:w-2/5 w-full bg-slate-900 md:bg-transparent -mx-4 md:mx-0 px-4 md:px-0 py-8 md:py-0 rounded-none md:rounded-3xl mt-8 lg:mt-0">
              <BookingForm title={`${route.from} to ${route.to} Transfer`} dark compact />
            </div>
          </div>
        </div>
      </section>

      <SeasonalTrips route={route} />

      <section id="included" className="py-24 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-20 space-y-4">
            <h2 className="text-[32px] font-normal">What&apos;s included in your trip from {route.from}</h2>
            <p className="text-gray-500">Premium service standards for all inter-city transfers.</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              { title: "Point-to-Point Pickup", desc: "Enjoy the convenience of door-to-door transportation, exactly as you scheduled." },
              { title: "Complimentary Stops", desc: "For long journeys, we include short stops for rest, prayer, or snacks in between cities." },
              { title: "Bottled Water & Wi-Fi", desc: "Stay refreshed and connected throughout your ride across Saudi Arabia." },
              { title: "Spacious Luggage Area", desc: "Our GMC SUVs offer ample room for your suitcases, ensuring a clutter-free ride." }
            ].map((feature, idx) => (
              <div key={idx} className="bg-white p-10 rounded-2xl hover:shadow-2xl transition-all border border-transparent hover:border-gold-light group">
                <div className="p-4 bg-gray-50 rounded-xl mb-6 inline-block group-hover:bg-gold-light transition-colors">
                  <CheckCircle className="text-gold-accent" size={32} />
                </div>
                <h3 className="text-xl font-bold mb-4">{feature.title}</h3>
                <p className="text-gray-500 text-sm leading-relaxed">{feature.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="fleet" className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
            <div className="order-2 lg:order-1 relative aspect-video rounded-3xl overflow-hidden shadow-2xl skew-x-1">
              <Image 
                src="/gmc-fleet/premium-gmc-fleet-riyadh.webp" 
                alt={`Premium GMC Yukon chauffeur for ${route.from} to ${route.to} transfer`} 
                fill
                className="object-cover"
              />
              <div className="absolute inset-x-0 bottom-0 p-8 bg-gradient-to-t from-black/80 to-transparent">
                <div className="flex items-center text-white space-x-12">
                  <div className="text-center">
                    <p className="text-xs uppercase font-bold tracking-widest mb-1 text-gold-accent">{route.from}</p>
                    <p className="text-xl font-bold">Origin</p>
                  </div>
                  <div className="flex-grow border-t border-dashed border-gold-accent relative">
                    <Navigation className="absolute top-1/2 left-1/2 -translate-y-1/2 -translate-x-1/2 rotate-90 text-gold-accent" size={24} />
                  </div>
                  <div className="text-center">
                    <p className="text-xs uppercase font-bold tracking-widest mb-1 text-gold-accent">{route.to}</p>
                    <p className="text-xl font-bold">Destination</p>
                  </div>
                </div>
              </div>
            </div>
            <div className="order-1 lg:order-2 space-y-8">
              <h2 className="text-[32px] font-normal">Effortless travel from {route.from} to {route.to}</h2>
              <p className="text-lg text-gray-500 leading-relaxed">
                Traveling between {route.from} and {route.to} can be exhausting and stressful. 
                Our chauffeur service provides the perfect solution, offering privacy, safety, and 
                comfort for individuals and groups.
              </p>
              <div className="space-y-4">
                <p className="font-bold border-l-4 border-gold-accent pl-4 text-xl">Travel Guide:</p>
                <div className="grid grid-cols-1 gap-4">
                  <p className="text-gray-600 flex items-start">
                    <Star className="text-gold-accent mr-3 mt-1 flex-shrink-0" size={18} fill="currentColor" />
                    <strong>Pickup:</strong> Any hotel, residence, or airport in {route.from}.
                  </p>
                  {route.notes ? route.notes.map((note, i) => (
                    <p key={i} className="text-gray-600 flex items-start">
                      <Star className="text-gold-accent mr-3 mt-1 flex-shrink-0" size={18} fill="currentColor" />
                      <span>{note}</span>
                    </p>
                  )) : (
                    <p className="text-gray-600 flex items-start">
                      <Star className="text-gold-accent mr-3 mt-1 flex-shrink-0" size={18} fill="currentColor" />
                      <strong>Route:</strong> Scenic views and smooth highways between the cities.
                    </p>
                  )}
                  <p className="text-gray-600 flex items-start">
                    <Star className="text-gold-accent mr-3 mt-1 flex-shrink-0" size={18} fill="currentColor" />
                    <strong>Drop-off:</strong> Any destination in {route.to} including major landmarks.
                  </p>
                </div>
              </div>
              <Link href={`https://wa.me/966549100151?text=${encodeURIComponent(`Hello! I would like a quote for a car with driver from ${route.from} to ${route.to}.`)}`} className="inline-flex items-center gap-3 px-10 py-5 bg-black text-white font-bold rounded-xl hover:bg-gold-accent transition-all ring-offset-2 hover:ring-2 ring-gold-accent" rel="nofollow">
                <WhatsAppIcon size={20} />
                Book Your Ride to {route.to} Now
              </Link>
            </div>
          </div>
        </div>
      </section>

      {route.stages && <RouteGuide route={route} />}

      {faqs.length > 0 && (
        <section id="faq" className="py-24 bg-white border-t border-gray-100">
          <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
            <h2 className="text-[32px] font-normal mb-10 text-center">{route.from} to {route.to} Car with Driver: FAQs</h2>
            <div className="space-y-4">
              {faqs.map((faq, i) => (
                <details key={i} className="group bg-gray-50 rounded-2xl p-6 open:bg-white open:shadow-lg open:border open:border-gold-light transition-all" open={i === 0}>
                  <summary className="cursor-pointer list-none flex justify-between items-start gap-4 font-bold text-lg text-slate-900">
                    {faq.question}
                    <span className="text-gold-accent text-2xl leading-none group-open:rotate-45 transition-transform" aria-hidden="true">+</span>
                  </summary>
                  <p className="mt-4 text-gray-600 leading-relaxed">{faq.answer}</p>
                </details>
              ))}
            </div>
          </div>
        </section>
      )}

      <section className="py-24 bg-gray-50">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-[32px] font-normal mb-8">Ready for your trip?</h2>
          <p className="text-gray-500 text-lg mb-12">
            Experience the comfort and reliability of our professional chauffeur service from {route.from} to {route.to} today.
          </p>
          <Link href={`https://wa.me/966549100151?text=${encodeURIComponent(`Hello! I would like a quote for a car with driver from ${route.from} to ${route.to}.`)}`} className="px-10 py-5 bg-gold-accent text-[#0c1320] font-bold rounded-xl hover:bg-black hover:text-white transition-all flex items-center justify-center w-full sm:w-auto mx-auto shadow-2xl" rel="nofollow">
            <WhatsAppIcon className="mr-3" />
            Instant WhatsApp Booking
          </Link>
        </div>
      </section>

      <ServiceClustering 
        title="Other Popular Routes"
        items={relatedRoutes(route).map(r => ({
          name: `${r.from} to ${r.to} Chauffeur`,
          url: `/routes/${r.slug}/`
        }))}
      />
    </>
  );
}
