"use client";

import { useId, useState } from 'react';
import { useRouter } from 'next/navigation';
import { MapPin, Navigation, Calendar, Clock, Users, Briefcase, Timer, ArrowLeftRight, Search } from 'lucide-react';
import { PLACES } from '@/data/places';

type Locale = 'en' | 'ar';
export type TripType = 'oneway' | 'hourly';

export interface TripQuery {
  type: TripType;
  from: string;
  to: string;
  date: string;
  time: string;
  passengers: number;
  bags: number;
  hours: number;
}

export const DEFAULT_QUERY: TripQuery = { type: 'oneway', from: '', to: '', date: '', time: '', passengers: 2, bags: 2, hours: 4 };

const T = {
  en: {
    oneway: 'One way', hourly: 'By the hour', from: 'From', to: 'To', pickup: 'Pickup location',
    date: 'Date', time: 'Pickup time', passengers: 'Passengers', bags: 'Bags', hours: 'Hours',
    placeholder: 'Airport, hotel, address or city', submit: 'See available cars', swap: 'Swap pickup and destination',
    fullDay: 'Full day (10 h)',
  },
  ar: {
    oneway: 'ذهاب فقط', hourly: 'بالساعة', from: 'من', to: 'إلى', pickup: 'مكان الاستقبال',
    date: 'التاريخ', time: 'وقت الاستقبال', passengers: 'الركاب', bags: 'الحقائب', hours: 'عدد الساعات',
    placeholder: 'مطار أو فندق أو عنوان أو مدينة', submit: 'عرض السيارات المتاحة', swap: 'تبديل الاستقبال والوجهة',
    fullDay: 'يوم كامل (10 ساعات)',
  },
} as const;

/**
 * Seyaha-style trip search: one way or by the hour → /book/ results page listing the cars that fit.
 * Suggestions use a native <datalist> (no maps API key needed); free text is accepted too.
 */
export default function TripSearch({ locale = 'en', initial = DEFAULT_QUERY, dark = true }: { locale?: Locale; initial?: TripQuery; dark?: boolean }) {
  const t = T[locale];
  const router = useRouter();
  const uid = useId();
  const fid = (n: string) => `${uid}-${n}`;
  const [q, setQ] = useState<TripQuery>(initial);
  const set = <K extends keyof TripQuery>(k: K, v: TripQuery[K]) => setQ(prev => ({ ...prev, [k]: v }));

  const setMinToToday = (e: React.FocusEvent<HTMLInputElement> | React.PointerEvent<HTMLInputElement>) => {
    const d = new Date();
    d.setMinutes(d.getMinutes() - d.getTimezoneOffset());
    e.currentTarget.min = d.toISOString().slice(0, 10);
  };

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    const p = new URLSearchParams({
      type: q.type, from: q.from, date: q.date, time: q.time,
      passengers: String(q.passengers), bags: String(q.bags),
      ...(q.type === 'oneway' ? { to: q.to } : { hours: String(q.hours) }),
    });
    router.push(`${locale === 'ar' ? '/ar' : ''}/book/?${p.toString()}`);
  };

  const box = dark
    ? 'w-full ps-10 pe-3 py-3.5 bg-slate-800 border border-slate-700 text-white placeholder-slate-500 rounded-xl text-sm focus:border-[#C49A6C] focus:outline-none'
    : 'w-full ps-10 pe-3 py-3.5 bg-slate-50 border border-slate-200 text-slate-900 placeholder-slate-400 rounded-xl text-sm focus:border-[#701D45] focus:outline-none';
  const label = `block text-xs font-bold mb-1.5 ${dark ? 'text-slate-400' : 'text-slate-500'}`;
  const icon = `absolute start-3.5 top-1/2 -translate-y-1/2 ${dark ? 'text-slate-500' : 'text-slate-400'}`;
  const listId = fid('places');

  return (
    <form onSubmit={submit} className="space-y-4">
      <datalist id={listId}>
        {PLACES.map(p => <option key={p.en} value={locale === 'ar' ? p.ar : p.en} />)}
      </datalist>

      {/* Trip type */}
      <div className={`inline-flex p-1 rounded-xl ${dark ? 'bg-slate-800' : 'bg-slate-100'}`} role="radiogroup">
        {(['oneway', 'hourly'] as const).map(type => (
          <button
            key={type}
            type="button"
            role="radio"
            aria-checked={q.type === type}
            onClick={() => set('type', type)}
            className={`px-5 py-2 rounded-lg text-sm font-bold transition-colors ${q.type === type ? 'bg-[#C49A6C] text-[#0c1320]' : dark ? 'text-slate-300 hover:text-white' : 'text-slate-600 hover:text-slate-900'}`}
          >
            {t[type]}
          </button>
        ))}
      </div>

      {/* Where */}
      <div className={`grid grid-cols-1 gap-3 ${q.type === 'oneway' ? 'md:grid-cols-[1fr_auto_1fr]' : ''} items-end`}>
        <div>
          <label htmlFor={fid('from')} className={label}>{q.type === 'oneway' ? t.from : t.pickup}</label>
          <div className="relative">
            <MapPin size={16} className={icon} />
            <input id={fid('from')} list={listId} required value={q.from} onChange={e => set('from', e.target.value)} placeholder={t.placeholder} className={box} autoComplete="off" />
          </div>
        </div>
        {q.type === 'oneway' && (
          <>
            <button
              type="button"
              onClick={() => setQ(prev => ({ ...prev, from: prev.to, to: prev.from }))}
              aria-label={t.swap}
              title={t.swap}
              className={`hidden md:flex h-[50px] w-11 items-center justify-center rounded-xl border ${dark ? 'border-slate-700 text-slate-400 hover:text-white' : 'border-slate-200 text-slate-500 hover:text-slate-900'}`}
            >
              <ArrowLeftRight size={16} />
            </button>
            <div>
              <label htmlFor={fid('to')} className={label}>{t.to}</label>
              <div className="relative">
                <Navigation size={16} className={icon} />
                <input id={fid('to')} list={listId} required value={q.to} onChange={e => set('to', e.target.value)} placeholder={t.placeholder} className={box} autoComplete="off" />
              </div>
            </div>
          </>
        )}
      </div>

      {/* When + who */}
      <div className={`grid grid-cols-2 gap-3 ${q.type === 'hourly' ? 'md:grid-cols-5' : 'md:grid-cols-4'}`}>
        <div>
          <label htmlFor={fid('date')} className={label}>{t.date}</label>
          <div className="relative">
            <Calendar size={16} className={icon} />
            <input id={fid('date')} type="date" required value={q.date} onFocus={setMinToToday} onPointerDown={setMinToToday} onChange={e => set('date', e.target.value)} className={box} />
          </div>
        </div>
        <div>
          <label htmlFor={fid('time')} className={label}>{t.time}</label>
          <div className="relative">
            <Clock size={16} className={icon} />
            <input id={fid('time')} type="time" required value={q.time} onChange={e => set('time', e.target.value)} className={box} />
          </div>
        </div>
        {q.type === 'hourly' && (
          <div>
            <label htmlFor={fid('hours')} className={label}>{t.hours}</label>
            <div className="relative">
              <Timer size={16} className={icon} />
              <select id={fid('hours')} value={q.hours} onChange={e => set('hours', Number(e.target.value))} className={`${box} appearance-none`}>
                {[2, 3, 4, 5, 6, 8].map(h => <option key={h} value={h}>{h}</option>)}
                <option value={10}>{t.fullDay}</option>
              </select>
            </div>
          </div>
        )}
        <div>
          <label htmlFor={fid('passengers')} className={label}>{t.passengers}</label>
          <div className="relative">
            <Users size={16} className={icon} />
            <select id={fid('passengers')} value={q.passengers} onChange={e => set('passengers', Number(e.target.value))} className={`${box} appearance-none`}>
              {[1, 2, 3, 4, 5, 6, 7, 8, 10, 12, 14].map(n => <option key={n} value={n}>{n}</option>)}
            </select>
          </div>
        </div>
        <div>
          <label htmlFor={fid('bags')} className={label}>{t.bags}</label>
          <div className="relative">
            <Briefcase size={16} className={icon} />
            <select id={fid('bags')} value={q.bags} onChange={e => set('bags', Number(e.target.value))} className={`${box} appearance-none`}>
              {[0, 1, 2, 3, 4, 5, 6, 8, 10].map(n => <option key={n} value={n}>{n}</option>)}
            </select>
          </div>
        </div>
      </div>

      <button type="submit" className="w-full md:w-auto inline-flex items-center justify-center gap-2 px-10 py-4 bg-[#C49A6C] hover:bg-[#b0885c] text-[#0c1320] font-black rounded-xl transition-colors">
        <Search size={18} /> {t.submit}
      </button>
    </form>
  );
}
