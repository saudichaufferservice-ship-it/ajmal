import Link from 'next/link';
import { Users, Briefcase, MapPin, FileCheck, ShieldCheck, Baby, ClipboardList, Repeat, CheckCircle } from 'lucide-react';
import WhatsAppIcon from '@/components/WhatsAppIcon';
import type { Route } from '@/data/routes';
import { reverseRoute } from '@/data/routeGuide';
import VehicleChoice from '@/components/VehicleChoice';

const WA = 'https://wa.me/966549100151';
const waText = (text: string) => `${WA}?text=${encodeURIComponent(text)}`;
/** First number in a distance such as "1,000 km" or "700–800 km". */
const km = (d: string) => Number((d.match(/[\d,]+/)?.[0] ?? '0').replace(/,/g, ''));

function SectionHeading({ eyebrow, title, intro }: { eyebrow: string; title: string; intro?: string }) {
  return (
    <div className="max-w-3xl mb-12 space-y-4">
      <p className="text-[11px] uppercase tracking-[0.3em] text-gold-deep font-bold">{eyebrow}</p>
      <h2 className="text-3xl md:text-4xl font-black text-slate-900 leading-tight">{title}</h2>
      {intro && <p className="text-lg text-slate-500 leading-relaxed">{intro}</p>}
    </div>
  );
}

/**
 * Long-form guide for route pages: vehicles, road sequence, border documents (cross-border only),
 * pickup/drop-off areas, families, booking steps and return trips. Never shows prices.
 */
export default function RouteGuide({ route }: { route: Route }) {
  const { from, to, border } = route;
  const reverse = reverseRoute(route);
  const quoteMsg = `Hello! I would like a quote for a car with driver from ${from} to ${to}.`;

  return (
    <>
      <VehicleChoice
        title={`Cars with driver for ${from} to ${to}`}
        intro="Pick the vehicle that fits your group and luggage. On a long drive, extra legroom and boot space make a real difference. Every vehicle comes with a professional chauffeur for the whole journey."
        context={`from ${from} to ${to}`}
        qatar={route.slug.includes('doha')}
      />

      {/* ── Road sequence ─────────────────────────────────── */}
      {route.stages && (
        <section id="road" className="py-24 bg-gray-50">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-5 gap-16">
            <div className="lg:col-span-2">
              <SectionHeading
                eyebrow="The journey"
                title={`${from} to ${to} by road, step by step`}
                intro={`About ${route.distance} and ${route.time} of driving${border ? `, plus time at the ${border} border` : ', plus rest stops'}. Here is how the journey unfolds.`}
              />
            </div>
            <ol className="lg:col-span-3 relative border-l-2 border-dashed border-gold-accent/40 ml-3 space-y-8">
              {route.stages.map((stage, i) => (
                <li key={stage.name} className="pl-8 relative">
                  <span className="absolute -left-[17px] top-0 w-8 h-8 rounded-full bg-white border-2 border-gold-accent text-gold-accent text-sm font-black flex items-center justify-center">
                    {i + 1}
                  </span>
                  <h3 className="text-lg font-black text-slate-900">{stage.name}</h3>
                  <p className="text-slate-600 leading-relaxed">{stage.detail}</p>
                </li>
              ))}
            </ol>
          </div>
        </section>
      )}

      {/* ── Border & documents ────────────────────────────── */}
      {border && (
      <section id="border" className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeading
            eyebrow="Border crossing"
            title={`Crossing the ${border} border`}
            intro="A smooth crossing comes down to preparation. Here is what you need to have ready and what your chauffeur takes care of."
          />
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="bg-slate-50 rounded-2xl p-8 border border-slate-100">
              <div className="flex items-center gap-3 mb-5">
                <FileCheck className="text-gold-accent" size={26} />
                <h3 className="text-xl font-black text-slate-900">What passengers need</h3>
              </div>
              <ul className="space-y-3 text-slate-600">
                {[
                  'A passport valid for at least six months for every traveller, including children.',
                  [from, to].includes('Bahrain') && [from, to].some(p => ['Dubai', 'Kuwait'].includes(p))
                    ? 'A Saudi visa or transit visa, because the road passes through Saudi Arabia (not needed for GCC citizens).'
                    : 'A valid Saudi visa, Iqama or exit/re-entry permit as applicable to leave or enter the Kingdom.',
                  `Permission to enter ${['Riyadh', 'Al Khobar', 'Dammam', 'Jeddah', 'Makkah', 'Madinah'].includes(to) ? 'Saudi Arabia' : to}: a visa, eVisa, visa on arrival or GCC residency, depending on your nationality.`,
                  'Any supporting documents your nationality requires, such as hotel bookings or onward tickets.',
                ].map(item => (
                  <li key={item} className="flex gap-3"><CheckCircle size={18} className="text-gold-accent shrink-0 mt-0.5" />{item}</li>
                ))}
              </ul>
            </div>
            <div className="bg-slate-900 rounded-2xl p-8 text-white">
              <div className="flex items-center gap-3 mb-5">
                <ShieldCheck className="text-gold-accent" size={26} />
                <h3 className="text-xl font-black">What your chauffeur handles</h3>
              </div>
              <ul className="space-y-3 text-slate-300">
                {[
                  'Vehicle registration, cross-border insurance and permits for the car.',
                  'Planning a departure time that avoids the busiest border hours where possible.',
                  'Guiding you through each checkpoint and helping with luggage at inspections.',
                  'Keeping you updated if there are queues or delays at the border.',
                ].map(item => (
                  <li key={item} className="flex gap-3"><CheckCircle size={18} className="text-gold-accent shrink-0 mt-0.5" />{item}</li>
                ))}
              </ul>
            </div>
          </div>
          <p className="text-sm text-slate-500 mt-6 max-w-3xl">
            Entry decisions are made by border authorities, and booking a transfer is not a visa. Please check the latest official entry requirements for your nationality before travelling.
          </p>
        </div>
      </section>
      )}

      {/* ── Pickup & drop-off areas ───────────────────────── */}
      {route.pickupAreas && route.dropoffAreas && (
        <section id="areas" className="py-24 bg-gray-50">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <SectionHeading
              eyebrow="Door to door"
              title={`Pickup in ${from}, drop-off in ${to}`}
              intro="We collect you from your door and drop you at your exact address, including homes, hotels, offices and airports."
            />
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {[
                { label: `Pickup areas in ${from}`, items: route.pickupAreas },
                { label: `Drop-off areas in ${to}`, items: route.dropoffAreas },
              ].map(col => (
                <div key={col.label} className="bg-white rounded-2xl p-8 border border-slate-100">
                  <h3 className="text-xl font-black text-slate-900 mb-5">{col.label}</h3>
                  <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    {col.items.map(area => (
                      <li key={area} className="flex items-start gap-2 text-slate-600"><MapPin size={16} className="text-gold-accent shrink-0 mt-1" />{area}</li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* ── Car with driver or flying (long cross-border trips) ── */}
      {border && km(route.distance) >= 300 && (
        <section id="car-or-flying" className="py-24 bg-gray-50">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <SectionHeading
              eyebrow="Compare"
              title={`${from} to ${to}: car with driver or flying?`}
              intro="Both are good choices. It depends on how many people travel, how much luggage you have and where exactly you start and finish."
            />
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="bg-white rounded-2xl p-8 border border-gold-accent/40">
                <h3 className="font-black text-slate-900 text-xl mb-4">Car with driver is better when…</h3>
                <ul className="space-y-3 text-slate-600 text-sm leading-relaxed">
                  {[
                    'You travel as a family or group: one car carries everyone, and you pay for the car, not for each seat.',
                    'You have a lot of luggage, shopping, prams or wheelchairs. There are no airline baggage limits.',
                    `You want to go from your door in ${from} to your exact address in ${to}, with no airport transfers at either end.`,
                    'You prefer not to fly, or there are no good flights on your date.',
                    'You want to stop when you need to, for prayer, food or rest.',
                  ].map(t => <li key={t} className="flex gap-3"><CheckCircle className="text-gold-accent shrink-0 mt-0.5" size={18} />{t}</li>)}
                </ul>
              </div>
              <div className="bg-white rounded-2xl p-8 border border-slate-100">
                <h3 className="font-black text-slate-900 text-xl mb-4">Flying may be better when…</h3>
                <ul className="space-y-3 text-slate-600 text-sm leading-relaxed">
                  {[
                    'You travel alone with a small bag.',
                    'You live close to the airport at both ends.',
                    'You must arrive within a few hours and the flight times suit you.',
                  ].map(t => <li key={t} className="flex gap-3"><CheckCircle className="text-slate-400 shrink-0 mt-0.5" size={18} />{t}</li>)}
                </ul>
                <p className="text-slate-500 text-sm mt-6">Flying but need a ride to or from the airport? We also do airport transfers with meet and greet.</p>
              </div>
            </div>
          </div>
        </section>
      )}

      {/* ── Families & special requirements ───────────────── */}
      <section id="families" className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <SectionHeading
            eyebrow="Families & special needs"
            title="Travelling with children, elderly passengers or extra needs"
            intro={`A ${route.time} drive is easier when it is planned around you. Tell us about your group when you book and we will plan the trip accordingly.`}
          />
          <ul className="space-y-5">
            {[
              { icon: Baby, title: 'Children', text: 'Share the number and ages of children so we can plan seating, ask about child seats and schedule extra breaks.' },
              { icon: Users, title: 'Elderly or reduced-mobility passengers', text: 'Let us know about mobility needs, wheelchairs or medical equipment so we choose the right vehicle and stops.' },
              { icon: Briefcase, title: 'Luggage', text: 'Give us your bag count, including prams and large items, so everything fits comfortably. We carry passengers and their luggage, not household moves.' },
            ].map(item => (
              <li key={item.title} className="flex gap-5 bg-slate-50 rounded-2xl p-6">
                <item.icon className="text-gold-accent shrink-0" size={26} />
                <div>
                  <h3 className="font-black text-slate-900 mb-1">{item.title}</h3>
                  <p className="text-slate-600 text-sm leading-relaxed">{item.text}</p>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* ── How to book & what affects the quote ──────────── */}
      <section id="booking" className="py-24 bg-slate-950 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-2 gap-16">
          <div>
            <p className="text-[11px] uppercase tracking-[0.3em] text-gold-accent font-bold mb-4">How to book</p>
            <h2 className="text-3xl md:text-4xl font-black leading-tight mb-10">Book your {from} to {to} car with driver in 4 steps</h2>
            <ol className="space-y-6">
              {[
                { title: 'Send your trip details', text: 'Pickup and drop-off addresses, date, time, passengers and bags via WhatsApp or the booking form.' },
                { title: 'Get your quote', text: 'We reply quickly with your quote and a recommended vehicle.' },
                { title: 'Confirm your booking', text: border ? 'Confirm the details and share passenger names for the border crossing.' : 'Confirm the details and share the lead passenger’s name and phone number.' },
                { title: 'Meet your chauffeur', text: `Your chauffeur arrives early at your door in ${from} and drives you all the way to ${to}.` },
              ].map((step, i) => (
                <li key={step.title} className="flex gap-5">
                  <span className="w-10 h-10 rounded-full bg-gold-accent text-slate-950 font-black flex items-center justify-center shrink-0">{i + 1}</span>
                  <div>
                    <h3 className="font-black text-lg">{step.title}</h3>
                    <p className="text-slate-400 text-sm leading-relaxed">{step.text}</p>
                  </div>
                </li>
              ))}
            </ol>
          </div>
          <div className="bg-white/5 border border-white/10 rounded-3xl p-10 space-y-6 self-start">
            <div className="flex items-center gap-3">
              <ClipboardList className="text-gold-accent" size={26} />
              <h3 className="text-2xl font-black">What affects your quote</h3>
            </div>
            <ul className="space-y-3 text-slate-300">
              {['Vehicle type and size', 'Exact pickup and drop-off addresses', 'Travel date and time, including holiday periods', 'Extra stops, detours or waiting time', 'One-way, return or multi-day trip'].map(item => (
                <li key={item} className="flex gap-3"><CheckCircle size={18} className="text-gold-accent shrink-0 mt-0.5" />{item}</li>
              ))}
            </ul>
            <Link href={waText(quoteMsg)} className="flex items-center justify-center gap-3 w-full py-5 bg-[#25D366] text-[#0c1320] font-black rounded-xl hover:bg-[#128C7E] transition-colors uppercase tracking-widest text-sm">
              <WhatsAppIcon size={20} /> Get Your Quote in 2 Minutes
            </Link>
          </div>
        </div>
      </section>

      {/* ── One-way, return & groups ──────────────────────── */}
      <section id="return" className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeading eyebrow="Trip options" title="One-way, return and group transfers" />
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="bg-slate-50 rounded-2xl p-8">
              <h3 className="text-xl font-black text-slate-900 mb-3">One-way</h3>
              <p className="text-slate-600 text-sm leading-relaxed">A direct transfer from your door in {from} to your address in {to}.</p>
            </div>
            <div className="bg-slate-50 rounded-2xl p-8">
              <div className="flex items-center gap-2 mb-3"><Repeat size={20} className="text-gold-accent" /><h3 className="text-xl font-black text-slate-900">Return</h3></div>
              <p className="text-slate-600 text-sm leading-relaxed">
                Book both directions together, or add the return later.
                {reverse && <> See our <Link href={`/routes/${reverse.slug}/`} className="text-primary font-bold underline underline-offset-4">{reverse.from} to {reverse.to} car with driver</Link> page.</>}
              </p>
            </div>
            <div className="bg-slate-50 rounded-2xl p-8">
              <div className="flex items-center gap-2 mb-3"><Users size={20} className="text-gold-accent" /><h3 className="text-xl font-black text-slate-900">Groups</h3></div>
              <p className="text-slate-600 text-sm leading-relaxed">For families and delegations, we can arrange a Mercedes Vito or Sprinter, or several cars travelling together.</p>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
