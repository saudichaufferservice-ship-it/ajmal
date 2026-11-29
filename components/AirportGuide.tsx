import Link from 'next/link';
import { CheckCircle, ArrowRight } from 'lucide-react';
import Schema from '@/components/Schema';
import FAQList from '@/components/FAQList';
import type { Airport } from '@/data/airports';

/** Intro, drive-time table, arrival tips, related links and FAQs for priority airport pages. */
export default function AirportGuide({ airport }: { airport: Airport }) {
  const seo = airport.seo;
  if (!seo) return null;

  return (
    <>
      <Schema
        type="FAQPage"
        data={{ mainEntity: seo.faqs.map(f => ({ '@type': 'Question', name: f.question, acceptedAnswer: { '@type': 'Answer', text: f.answer } })) }}
      />

      <section className="py-16 bg-white">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6 text-lg text-slate-600 leading-relaxed">
          {seo.intro.map((p, i) => <p key={i}>{p}</p>)}
        </div>
      </section>

      <section className="py-24 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-2 gap-16">
          <div>
            <p className="text-[11px] uppercase tracking-[0.3em] text-gold-accent font-bold mb-4">Drive times</p>
            <h2 className="text-3xl md:text-4xl font-black text-slate-900 mb-8">Driving times from {airport.code}</h2>
            <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white">
              <table className="w-full text-left text-sm">
                <thead className="bg-slate-900 text-white">
                  <tr>
                    <th scope="col" className="px-5 py-4 font-bold">From {airport.code} to</th>
                    <th scope="col" className="px-5 py-4 font-bold">Distance</th>
                    <th scope="col" className="px-5 py-4 font-bold">Typical time</th>
                  </tr>
                </thead>
                <tbody>
                  {seo.drives.map(d => (
                    <tr key={d.place} className="border-t border-slate-100">
                      <td className="px-5 py-4 font-medium text-slate-900">
                        {d.href ? <Link href={d.href} className="text-primary underline underline-offset-4">{d.place}</Link> : d.place}
                      </td>
                      <td className="px-5 py-4 text-slate-600">{d.distance}</td>
                      <td className="px-5 py-4 text-slate-600">{d.time}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p className="text-xs text-slate-500 mt-3">Approximate figures; actual times depend on traffic and your exact address.</p>
          </div>
          <div>
            <p className="text-[11px] uppercase tracking-[0.3em] text-gold-accent font-bold mb-4">Arrival tips</p>
            <h2 className="text-3xl md:text-4xl font-black text-slate-900 mb-8">How your {airport.code} pickup works</h2>
            <ul className="space-y-4">
              {seo.tips.map(t => (
                <li key={t} className="flex gap-3 bg-white rounded-2xl p-5 border border-slate-100 text-slate-600">
                  <CheckCircle size={20} className="text-gold-accent shrink-0 mt-0.5" />{t}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-2xl md:text-3xl font-black text-slate-900 mb-6">Related chauffeur services</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {seo.related.map(r => (
              <Link key={r.href} href={r.href} className="group flex items-center justify-between gap-3 bg-slate-50 rounded-xl p-5 border border-slate-100 hover:border-gold-accent hover:shadow-lg transition-all">
                <span className="font-bold text-slate-900">{r.name}</span>
                <ArrowRight size={16} className="text-gold-accent shrink-0 group-hover:translate-x-1 transition-transform" />
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section id="faq" className="py-24 bg-gray-50">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl md:text-4xl font-black text-slate-900 mb-10 text-center">{seo.h1}: FAQs</h2>
          <FAQList faqs={seo.faqs} />
        </div>
      </section>
    </>
  );
}
