import Link from 'next/link';
import { MapPin, CheckCircle, ArrowRight } from 'lucide-react';
import Schema from '@/components/Schema';
import FAQList from '@/components/FAQList';
import type { CityGuide } from '@/data/cityGuides';

/** Hand-written content for a city or service page: intro, places, travel tips, related pages and FAQs. */
export default function CityGuideSections({ faqTitle, guide }: { faqTitle: string; guide: CityGuide }) {
  return (
    <>
      <Schema
        type="FAQPage"
        data={{ mainEntity: guide.faqs.map(f => ({ '@type': 'Question', name: f.question, acceptedAnswer: { '@type': 'Answer', text: f.answer } })) }}
      />

      <section className="py-16 bg-white">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6 text-lg text-slate-600 leading-relaxed">
          {guide.intro.map(p => <p key={p}>{p}</p>)}
        </div>
      </section>

      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl md:text-4xl font-black text-slate-900 mb-10">{guide.placesTitle}</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {guide.places.map(p => (
              <div key={p.name} className="bg-white rounded-2xl p-7 border border-slate-100">
                <h3 className="flex items-center gap-2 text-xl font-black text-slate-900 mb-2"><MapPin size={20} className="text-gold-accent shrink-0" />{p.name}</h3>
                <p className="text-slate-600 leading-relaxed">{p.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-2 gap-14">
          <div>
            <h2 className="text-3xl font-black text-slate-900 mb-8">Good to know</h2>
            <ul className="space-y-4">
              {guide.tips.map(t => (
                <li key={t} className="flex gap-3 text-slate-600 text-lg leading-relaxed"><CheckCircle size={22} className="text-gold-accent shrink-0 mt-1" />{t}</li>
              ))}
            </ul>
          </div>
          <div>
            <h2 className="text-3xl font-black text-slate-900 mb-8">Plan your trip</h2>
            <ul className="space-y-3">
              {guide.links.map(l => (
                <li key={l.href}>
                  <Link href={l.href} className="group flex items-center justify-between gap-3 bg-slate-50 rounded-xl px-5 py-4 font-bold text-slate-900 border border-slate-100 hover:border-gold-accent">
                    {l.name}<ArrowRight size={16} className="text-gold-accent group-hover:translate-x-1 transition-transform" />
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <section id="faq" className="py-20 bg-gray-50">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl md:text-4xl font-black text-slate-900 mb-10 text-center">{faqTitle}</h2>
          <FAQList faqs={guide.faqs} />
        </div>
      </section>
    </>
  );
}
