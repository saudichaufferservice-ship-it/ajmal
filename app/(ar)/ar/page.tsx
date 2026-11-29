import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { CheckCircle, ArrowLeft, Globe, Clock, ShieldCheck, Car } from 'lucide-react';
import BookingForm from '@/components/BookingForm';
import Schema from '@/components/Schema';
import FAQList from '@/components/FAQList';
import WhatsAppIcon from '@/components/WhatsAppIcon';
import { arRoutes } from '@/data/ar/routes';
import ArSeasonalHighlights from '@/components/ar/ArSeasonalHighlights';

/** Rebuild daily so the holiday strip stays current. */
export const revalidate = 86400;

export const metadata: Metadata = {
  title: { absolute: 'سائق خاص من الرياض إلى دبي وقطر والبحرين | توصيل بين دول الخليج' },
  description: 'سائق خاص وسيارة مع سائق من الرياض إلى دبي وأبوظبي والدوحة والبحرين والكويت: نفس السائق من الباب إلى الباب عبر الحدود. عرض سعر خلال دقيقتين.',
  alternates: {
    canonical: '/ar/',
    languages: { ar: '/ar/', en: '/', 'x-default': '/' },
  },
  openGraph: { locale: 'ar_SA', url: '/ar/', title: 'سائق خاص وتوصيل بين دول الخليج' },
};

const GROUPS = [
  { title: 'من الرياض إلى دول الخليج', match: (from: string) => from === 'الرياض' },
  { title: 'إلى الرياض من دول الخليج', match: (from: string, to: string) => to === 'الرياض' },
  { title: 'من المنطقة الشرقية إلى البحرين', match: (from: string, to: string) => ['الخبر', 'الدمام'].includes(from) || ['الخبر', 'الدمام'].includes(to) },
];

const FAQS = [
  { question: 'ما الدول التي توصلون إليها من السعودية؟', answer: 'نوفر سائقًا خاصًا من الرياض والمنطقة الشرقية إلى الإمارات (دبي وأبوظبي)، وقطر (الدوحة)، والبحرين، والكويت، والعكس.' },
  { question: 'هل يعبر نفس السائق الحدود معي؟', answer: 'نعم. هذه خدمة توصيل خاصة من الباب إلى الباب: نفس السيارة ونفس السائق من عنوان الاستقبال حتى عنوان الوصول، دون تغيير المركبة عند المنفذ.' },
  { question: 'كيف أحصل على عرض سعر؟', answer: 'أرسل لنا عبر واتساب عنوان الاستقبال والوجهة والتاريخ وعدد الركاب والحقائب، أو استخدم نموذج الحجز، ونرسل لك عرض السعر خلال دقائق.' },
  { question: 'هل الخدمة متاحة على مدار الساعة؟', answer: 'نعم. نستقبل الحجوزات على مدار الساعة طوال أيام الأسبوع، بما في ذلك الرحلات المبكرة والاستقبال من المطار.' },
];

export default function ArabicHome() {
  const wa = `https://wa.me/966549100151?text=${encodeURIComponent('مرحبًا، أرغب في عرض سعر لسائق خاص بين دول الخليج.')}`;
  return (
    <>
      <Schema type="FAQPage" data={{ inLanguage: 'ar', mainEntity: FAQS.map(f => ({ '@type': 'Question', name: f.question, acceptedAnswer: { '@type': 'Answer', text: f.answer } })) }} />

      {/* Hero */}
      <section className="relative overflow-hidden bg-[#0c1320] text-white">
        <Image src="/gmc-fleet/chauffeur-driven-gmc-yukon-saudi.webp" alt="سائق خاص بسيارة جي إم سي يوكن" fill className="object-cover opacity-25" priority />
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24 md:py-32 space-y-8">
          <p className="text-[#C49A6C] font-bold">توصيل خاص عبر الحدود على مدار الساعة</p>
          <h1 className="text-4xl md:text-6xl font-bold leading-tight max-w-4xl">سائق خاص وتوصيل من الرياض إلى دول الخليج</h1>
          <p className="text-lg md:text-2xl text-slate-200 max-w-3xl leading-relaxed">سيارة مع سائق من الباب إلى الباب إلى دبي وأبوظبي وقطر والبحرين والكويت، بنفس السيارة ونفس السائق عبر الحدود.</p>
          <ul className="space-y-3">
            {['نفس السائق من الباب إلى الباب دون تغيير السيارة عند المنفذ', 'عرض سعر خلال دقيقتين عبر واتساب', 'أسطول فاخر: جي إم سي يوكن، كاديلاك إسكاليد، مرسيدس'].map(p => (
              <li key={p} className="flex items-center gap-3 text-lg"><CheckCircle size={22} className="text-[#25D366] shrink-0" />{p}</li>
            ))}
          </ul>
          <div className="flex flex-col sm:flex-row gap-4 pt-2">
            <Link href={wa} className="inline-flex items-center justify-center gap-3 px-10 py-5 bg-[#25D366] font-bold rounded-xl hover:bg-[#128C7E]">
              <WhatsAppIcon size={22} /> احجز رحلتك عبر واتساب الآن
            </Link>
            <Link href="#book" className="px-10 py-5 bg-white text-slate-900 font-bold rounded-xl hover:bg-[#C49A6C] hover:text-white text-center">احصل على عرض سعر خلال دقيقتين</Link>
          </div>
        </div>
      </section>

      <ArSeasonalHighlights />

      {/* Routes */}
      <section id="routes" className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-14">
          {GROUPS.map(g => {
            const items = arRoutes.filter(r => g.match(r.from, r.to));
            return (
              <div key={g.title}>
                <h2 className="text-3xl font-bold text-slate-900 mb-6">{g.title}</h2>
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                  {items.map(r => (
                    <Link key={r.slug} href={`/ar/routes/${r.slug}/`} className="group bg-slate-50 rounded-2xl p-6 border border-slate-100 hover:border-[#C49A6C] hover:bg-white hover:shadow-lg transition-all">
                      <p className="flex items-center gap-2 text-xs font-bold text-[#C49A6C] mb-2"><Globe size={12} /> {r.border}</p>
                      <p className="text-xl font-bold text-slate-900">سائق خاص من {r.from} إلى {r.to}</p>
                      <p className="text-sm text-slate-500 mt-1">{r.distance} · {r.time}</p>
                      <span className="inline-flex items-center gap-1 text-sm font-bold text-[#701D45] mt-3">تفاصيل الرحلة <ArrowLeft size={14} className="group-hover:-translate-x-1 transition-transform" /></span>
                    </Link>
                  ))}
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* Why us */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl md:text-4xl font-bold text-slate-900 mb-12 text-center">لماذا تختار سائقنا الخاص للسفر بين دول الخليج؟</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              { icon: ShieldCheck, t: 'نفس السائق عبر الحدود', d: 'لا تغيير للسيارة عند المنفذ؛ يرافقك السائق من الباب إلى الباب.' },
              { icon: Car, t: 'أسطول فاخر', d: 'جي إم سي يوكن XL وكاديلاك إسكاليد ومرسيدس، وفانات للمجموعات.' },
              { icon: Clock, t: 'متاحون على مدار الساعة', d: 'رحلات مبكرة واستقبال من المطار مع تتبع الرحلات الجوية.' },
              { icon: Globe, t: 'خبرة في المنافذ', d: 'جسر الملك فهد وسلوى والبطحاء والرقعي والخفجي.' },
            ].map(x => (
              <div key={x.t} className="bg-white rounded-2xl p-8 border border-slate-100">
                <x.icon className="text-[#C49A6C] mb-4" size={30} />
                <h3 className="text-xl font-bold mb-2">{x.t}</h3>
                <p className="text-slate-600 text-sm leading-relaxed">{x.d}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Booking */}
      <section id="book" className="py-20 bg-white scroll-mt-24">
        <div className="max-w-5xl mx-auto px-4">
          <div className="bg-slate-950 rounded-3xl p-6 md:p-12">
            <h2 className="text-2xl md:text-3xl font-bold text-white mb-8">احجز سائقك الخاص الآن</h2>
            <BookingForm dark locale="ar" title="حجز من الصفحة العربية" />
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-3xl mx-auto px-4">
          <h2 className="text-3xl font-bold text-slate-900 mb-10 text-center">أسئلة شائعة</h2>
          <FAQList faqs={FAQS} />
        </div>
      </section>
    </>
  );
}
