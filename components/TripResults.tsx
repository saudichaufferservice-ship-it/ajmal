"use client";

import { useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { useSearchParams } from 'next/navigation';
import { Users, Briefcase, MapPin, Navigation, Calendar, Pencil, Route as RouteIcon, ArrowRight, Info } from 'lucide-react';
import WhatsAppIcon from '@/components/WhatsAppIcon';
import TripSearch, { DEFAULT_QUERY, type TripQuery } from '@/components/TripSearch';
import { vehicles } from '@/data/fleet';
import { detectCity } from '@/data/places';
import { WHATSAPP_NUMBER } from '@/lib/leads';

type Locale = 'en' | 'ar';

export interface RouteSummary {
  slug: string;
  distance: string;
  time: string;
  border?: string;
}

const CARS = vehicles.filter(v => v.image);

const CATEGORY_AR: Record<string, string> = {
  'VIP Sedan': 'سيدان VIP', 'Luxury SUV': 'دفع رباعي فاخر', 'Executive SUV': 'دفع رباعي تنفيذي',
  'Executive Sedan': 'سيدان تنفيذي', 'Luxury Sedan': 'سيدان فاخر', 'Premium Sedan': 'سيدان مميز',
  'Luxury Van': 'فان فاخر', 'VIP Minibus': 'ميني باص VIP',
};

const T = {
  en: {
    title: 'Available cars for your trip', edit: 'Edit search', fits: (n: number) => `${n} cars fit your group`,
    noneFit: 'Your group needs more than one car, or our bus. Message us and we will arrange it.',
    upTo: (n: number) => `Up to ${n}`, bags: (n: number) => `${n} bags`, quote: 'Get quote on WhatsApp',
    hourly: (h: number) => `${h} hours with driver`, guide: 'Full route guide', priceNote: 'Your price depends on the exact addresses, date and car. Tap a car and we reply on WhatsApp with your quote in about 2 minutes.',
    empty: 'Tell us your trip to see the cars that fit.', route: 'Route', border: 'Border',
    msg: (q: TripQuery, car: string) =>
      `Hello! I would like a quote:\n` +
      (q.type === 'oneway' ? `🚗 One way: ${q.from} → ${q.to}\n` : `⏱ By the hour: ${q.hours} hours from ${q.from}\n`) +
      `📅 ${q.date} at ${q.time}\n👥 ${q.passengers} passengers, 🧳 ${q.bags} bags\n🚘 Car: ${car}`,
  },
  ar: {
    title: 'السيارات المتاحة لرحلتك', edit: 'تعديل البحث', fits: (n: number) => `${n} سيارات تناسب مجموعتك`,
    noneFit: 'مجموعتك تحتاج أكثر من سيارة أو حافلة. راسلنا وسنرتب ذلك لك.',
    upTo: (n: number) => `حتى ${n} ركاب`, bags: (n: number) => `${n} حقائب`, quote: 'عرض سعر عبر واتساب',
    hourly: (h: number) => `${h} ساعات مع سائق`, guide: 'دليل الرحلة الكامل', priceNote: 'يعتمد السعر على العناوين والتاريخ ونوع السيارة. اضغط على السيارة وسنرسل لك عرض السعر عبر واتساب خلال دقيقتين تقريبًا.',
    empty: 'أدخل تفاصيل رحلتك لعرض السيارات المناسبة.', route: 'المسار', border: 'المنفذ',
    msg: (q: TripQuery, car: string) =>
      `مرحبًا، أرغب في عرض سعر:\n` +
      (q.type === 'oneway' ? `🚗 ذهاب: ${q.from} ← ${q.to}\n` : `⏱ بالساعة: ${q.hours} ساعات من ${q.from}\n`) +
      `📅 ${q.date} الساعة ${q.time}\n👥 ${q.passengers} ركاب، 🧳 ${q.bags} حقائب\n🚘 السيارة: ${car}`,
  },
} as const;

function readQuery(p: URLSearchParams): TripQuery | null {
  const from = p.get('from') ?? '';
  if (!from) return null;
  const num = (k: string, d: number) => { const n = Number(p.get(k)); return Number.isFinite(n) && n > 0 ? n : d; };
  return {
    type: p.get('type') === 'hourly' ? 'hourly' : 'oneway',
    from, to: p.get('to') ?? '', date: p.get('date') ?? '', time: p.get('time') ?? '',
    passengers: num('passengers', DEFAULT_QUERY.passengers), bags: Number(p.get('bags') ?? 0) || 0, hours: num('hours', DEFAULT_QUERY.hours),
  };
}

/** Results for /book/: cars that fit the group, each with a WhatsApp quote button (no prices, by site rule). */
export default function TripResults({ locale = 'en', routes }: { locale?: Locale; routes: RouteSummary[] }) {
  const t = T[locale];
  const params = useSearchParams();
  const q = readQuery(params);
  const [editing, setEditing] = useState(false);

  if (!q || editing) {
    return (
      <div className="bg-slate-950 rounded-3xl p-6 md:p-10">
        <h1 className="text-white text-xl font-black mb-6">{q ? t.edit : t.empty}</h1>
        <TripSearch locale={locale} initial={q ?? DEFAULT_QUERY} />
      </div>
    );
  }

  const fit = CARS.filter(v => v.passengers >= q.passengers && v.luggage >= q.bags).sort((a, b) => a.passengers - b.passengers || a.luggage - b.luggage);
  const fromCity = detectCity(q.from), toCity = q.type === 'oneway' ? detectCity(q.to) : undefined;
  const route = fromCity && toCity ? routes.find(r => r.slug === `${fromCity}-to-${toCity}`) : undefined;
  const routeBase = locale === 'ar' ? '/ar/routes/' : '/routes/';
  const wa = (car: string) => `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(t.msg(q, car))}`;

  return (
    <div className="space-y-8">
      {/* Trip summary */}
      <div className="bg-slate-950 text-white rounded-3xl p-6 md:p-8 flex flex-col md:flex-row md:items-center gap-6 justify-between">
        <div className="space-y-2 min-w-0">
          <p className="flex items-center gap-2 font-bold text-lg flex-wrap">
            <MapPin size={18} className="text-[#C49A6C] shrink-0" /> <span className="break-words">{q.from}</span>
            {q.type === 'oneway' ? (<><ArrowRight size={16} className="text-slate-500 rtl:rotate-180" /> <Navigation size={18} className="text-[#C49A6C] shrink-0" /> <span className="break-words">{q.to}</span></>) : <span className="text-slate-400 text-base">· {t.hourly(q.hours)}</span>}
          </p>
          <p className="flex items-center gap-4 text-sm text-slate-400 flex-wrap">
            <span className="flex items-center gap-1.5"><Calendar size={14} /> {q.date} · {q.time}</span>
            <span className="flex items-center gap-1.5"><Users size={14} /> {q.passengers}</span>
            <span className="flex items-center gap-1.5"><Briefcase size={14} /> {q.bags}</span>
          </p>
        </div>
        <button onClick={() => setEditing(true)} className="inline-flex items-center justify-center gap-2 px-5 py-3 border border-white/20 rounded-xl text-sm font-bold hover:bg-white/10 shrink-0">
          <Pencil size={14} /> {t.edit}
        </button>
      </div>

      {/* Matching route guide */}
      {route && (
        <Link href={`${routeBase}${route.slug}/`} className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 bg-[#C49A6C]/10 border border-[#C49A6C]/30 rounded-2xl p-5 hover:bg-[#C49A6C]/15">
          <span className="flex items-center gap-3 text-slate-800 flex-wrap">
            <RouteIcon size={20} className="text-[#C49A6C] shrink-0" />
            <span className="font-bold">{t.route}: {route.distance} · {route.time}</span>
            {route.border && <span className="text-sm text-slate-600">{t.border}: {route.border}</span>}
          </span>
          <span className="inline-flex items-center gap-1 text-sm font-bold text-[#701D45]">{t.guide} <ArrowRight size={14} className="rtl:rotate-180" /></span>
        </Link>
      )}

      <div>
        <h1 className="text-2xl md:text-3xl font-black text-slate-900">{t.title}</h1>
        <p className="text-slate-500 mt-1">{fit.length ? t.fits(fit.length) : t.noneFit}</p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {(fit.length ? fit : CARS.slice().sort((a, b) => b.passengers - a.passengers).slice(0, 2)).map(v => (
          <article key={v.slug} className="bg-white rounded-2xl border border-slate-200 overflow-hidden flex flex-col hover:shadow-xl transition-shadow">
            <div className="relative h-44 bg-slate-50">
              <Image src={v.image} alt={v.name} fill className="object-contain p-4" sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw" />
              {v.badge && <span className="absolute top-3 start-3 px-3 py-1 rounded-full text-[11px] font-bold text-white" style={{ background: v.badgeColor ?? '#701D45' }}>{v.badge}</span>}
            </div>
            <div className="p-5 flex flex-col flex-grow">
              <p className="text-xs font-bold text-[#C49A6C]">{locale === 'ar' ? (CATEGORY_AR[v.category] ?? v.category) : v.category}</p>
              <h2 className="text-lg font-black text-slate-900 mb-3" dir="ltr" style={{ textAlign: locale === 'ar' ? 'right' : 'left' }}>{v.name}</h2>
              <div className="flex gap-5 text-sm text-slate-600 mb-5">
                <span className="flex items-center gap-1.5"><Users size={15} className="text-[#C49A6C]" /> {t.upTo(v.passengers)}</span>
                <span className="flex items-center gap-1.5"><Briefcase size={15} className="text-[#C49A6C]" /> {t.bags(v.luggage)}</span>
              </div>
              <a href={wa(v.name)} target="_blank" rel="noopener" className="mt-auto inline-flex items-center justify-center gap-2 py-3.5 bg-[#25D366] hover:bg-[#128C7E] text-white font-black rounded-xl transition-colors">
                <WhatsAppIcon size={18} /> {t.quote}
              </a>
            </div>
          </article>
        ))}
      </div>

      <p className="flex items-start gap-2 text-sm text-slate-500"><Info size={16} className="shrink-0 mt-0.5" /> {t.priceNote}</p>
    </div>
  );
}
