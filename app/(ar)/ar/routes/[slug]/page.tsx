import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { CheckCircle, MapPin, FileCheck, ShieldCheck, Users, Briefcase, ClipboardList, ArrowLeft, Repeat } from 'lucide-react';
import BookingForm from '@/components/BookingForm';
import Schema from '@/components/Schema';
import FAQList from '@/components/FAQList';
import WhatsAppIcon from '@/components/WhatsAppIcon';
import { arRoutes, findArRoute, arGeneralFaqs } from '@/data/ar/routes';
import { bookableVehicles } from '@/components/VehicleChoice';
import CarPhoto from '@/components/CarPhoto';
import ArSeasonalTrips from '@/components/ar/ArSeasonalTrips';

const SITE = 'https://saudichauffeurservice.com';

const CATEGORY_AR: Record<string, string> = {
  'VIP Sedan': 'سيدان VIP', 'Luxury SUV': 'دفع رباعي فاخر', 'Executive SUV': 'دفع رباعي تنفيذي',
  'Executive Sedan': 'سيدان تنفيذي', 'Luxury Sedan': 'سيدان فاخر', 'Premium Sedan': 'سيدان مميز',
  'Luxury Van': 'فان فاخر', 'VIP Minibus': 'ميني باص VIP',
};

/** Rebuild daily so seasonal sections appear and expire on schedule. */
export const revalidate = 86400;

export async function generateStaticParams() {
  return arRoutes.map(r => ({ slug: r.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const r = findArRoute(slug);
  if (!r) return {};
  return {
    title: { absolute: `تاكسي خاص من ${r.from} إلى ${r.to} | سائق خاص وسيارة مع سائق` },
    description: `سائق خاص من ${r.from} إلى ${r.to} عبر ${r.border.length > 30 ? 'الحدود' : r.border}: نفس السيارة ونفس السائق من الباب إلى الباب. ${r.distance}، ${r.time}. عرض سعر خلال دقيقتين عبر واتساب.`,
    alternates: {
      canonical: `/ar/routes/${slug}/`,
      languages: { ar: `/ar/routes/${slug}/`, en: `/routes/${slug}/`, 'x-default': `/routes/${slug}/` },
    },
    openGraph: { locale: 'ar_SA', url: `/ar/routes/${slug}/`, title: `سائق خاص من ${r.from} إلى ${r.to}` },
  };
}

export default async function ArabicRoutePage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const r = findArRoute(slug);
  if (!r) notFound();

  const faqs = [...r.faqs, ...arGeneralFaqs(r)];
  const reverse = arRoutes.find(x => x.slug === r.reverseSlug);
  const related = arRoutes.filter(x => x.slug !== r.slug && x.slug !== r.reverseSlug);
  const wa = (text: string) => `https://wa.me/966549100151?text=${encodeURIComponent(text)}`;
  const quoteText = `مرحبًا، أرغب في عرض سعر لسائق خاص من ${r.from} إلى ${r.to}.`;

  return (
    <>
      <Schema
        type="Service"
        data={{
          name: `سائق خاص من ${r.from} إلى ${r.to}`,
          serviceType: 'توصيل خاص عبر الحدود',
          description: r.intro,
          inLanguage: 'ar',
          provider: { '@id': SITE },
          url: `${SITE}/ar/routes/${slug}/`,
        }}
      />
      <Schema
        type="FAQPage"
        data={{ inLanguage: 'ar', mainEntity: faqs.map(f => ({ '@type': 'Question', name: f.question, acceptedAnswer: { '@type': 'Answer', text: f.answer } })) }}
      />
      <Schema
        type="BreadcrumbList"
        data={{
          itemListElement: [
            { '@type': 'ListItem', position: 1, name: 'الرئيسية', item: `${SITE}/ar/` },
            { '@type': 'ListItem', position: 2, name: `${r.from} إلى ${r.to}`, item: `${SITE}/ar/routes/${slug}/` },
          ],
        }}
      />

      {/* Hero + booking */}
      <section className="bg-white pt-16 pb-20 border-b border-gray-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-5 gap-12 items-start">
          <div className="lg:col-span-3 space-y-8 min-w-0">
            <nav aria-label="مسار التنقل" className="text-sm text-slate-500">
              <Link href="/ar/" className="hover:text-slate-900">الرئيسية</Link>
              <span className="mx-2">/</span>
              <span className="text-slate-900">{r.from} إلى {r.to}</span>
            </nav>
            <span className="inline-block px-5 py-2 bg-black text-white rounded-full text-sm font-bold">توصيل عبر الحدود</span>
            <h1 className="text-4xl md:text-5xl font-bold leading-tight text-slate-900">
              سائق خاص من {r.from} إلى {r.to}
              <span className="block text-lg md:text-xl font-normal text-slate-500 mt-3">توصيل خاص من الباب إلى الباب، بنفس السيارة ونفس السائق عبر الحدود</span>
            </h1>
            <ul className="space-y-3">
              {[
                'نفس السيارة ونفس السائق طوال الرحلة، دون تغيير المركبة عند المنفذ.',
                'عرض سعر خلال دقيقتين عبر واتساب، متفق عليه قبل السفر.',
                'استقبال من باب منزلك على مدار الساعة، مع تتبع الرحلات للاستقبال من المطار.',
              ].map(p => (
                <li key={p} className="flex items-start gap-3 text-lg text-slate-700"><CheckCircle size={22} className="text-[#25D366] shrink-0 mt-1" />{p}</li>
              ))}
            </ul>
            <div className="grid grid-cols-2 md:grid-cols-3 gap-6 py-6 border-y border-gray-100">
              <div><p className="text-sm font-bold text-gray-400">المسافة</p><p className="text-2xl font-bold">{r.distance}</p></div>
              <div><p className="text-sm font-bold text-gray-400">مدة القيادة</p><p className="text-2xl font-bold">{r.time}</p></div>
              <div className="col-span-2 md:col-span-1"><p className="text-sm font-bold text-gray-400">المنفذ الحدودي</p><p className="text-lg font-bold leading-snug">{r.border}</p></div>
            </div>
            <p className="text-lg text-slate-600 leading-relaxed">{r.intro}</p>
            <div className="flex flex-col sm:flex-row gap-4">
              <Link href="#book" className="px-10 py-5 bg-[#C49A6C] text-[#0c1320] font-bold rounded-xl hover:bg-black hover:text-white transition-all text-center">احصل على عرض سعر خلال دقيقتين</Link>
              <Link href={wa(quoteText)} className="inline-flex items-center justify-center gap-3 px-10 py-5 border-2 border-black font-bold rounded-xl hover:bg-black hover:text-white transition-all">
                <WhatsAppIcon size={20} className="text-[#25D366]" /> احجز عبر واتساب الآن
              </Link>
            </div>
          </div>
          <div id="book" className="lg:col-span-2 bg-slate-900 rounded-3xl p-6 md:p-8 scroll-mt-24">
            <p className="text-white text-xl font-bold mb-6">احجز سائقك الخاص من {r.from} إلى {r.to}</p>
            <BookingForm title={`${r.from} إلى ${r.to}`} dark compact locale="ar" />
          </div>
        </div>
      </section>

      <ArSeasonalTrips route={r} />

      {/* Route guide */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-2 gap-16">
          <div>
            <p className="text-sm font-bold text-[#C49A6C] mb-3">دليل الرحلة</p>
            <h2 className="text-3xl md:text-4xl font-bold text-slate-900 mb-8">من {r.from} إلى {r.to} بالسيارة، خطوة بخطوة</h2>
            <ol className="relative border-s-2 border-dashed border-[#C49A6C]/40 ms-3 space-y-8">
              {r.stages.map((s, i) => (
                <li key={s.name} className="ps-8 relative">
                  <span className="absolute -start-[17px] top-0 w-8 h-8 rounded-full bg-white border-2 border-[#C49A6C] text-[#C49A6C] text-sm font-bold flex items-center justify-center">{i + 1}</span>
                  <h3 className="text-lg font-bold text-slate-900">{s.name}</h3>
                  <p className="text-slate-600 leading-relaxed">{s.detail}</p>
                </li>
              ))}
            </ol>
          </div>
          <div>
            <p className="text-sm font-bold text-[#C49A6C] mb-3">نصائح للرحلة</p>
            <h2 className="text-3xl md:text-4xl font-bold text-slate-900 mb-8">ما يجب معرفته قبل السفر</h2>
            <ul className="space-y-4">
              {r.notes.map(n => (
                <li key={n} className="flex gap-3 bg-white rounded-2xl p-5 border border-slate-100 text-slate-700 leading-relaxed"><CheckCircle size={20} className="text-[#C49A6C] shrink-0 mt-1" />{n}</li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* Border */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <p className="text-sm font-bold text-[#C49A6C] mb-3">عبور الحدود</p>
          <h2 className="text-3xl md:text-4xl font-bold text-slate-900 mb-10">عبور {r.border}</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="bg-slate-50 rounded-2xl p-8 border border-slate-100">
              <div className="flex items-center gap-3 mb-5"><FileCheck className="text-[#C49A6C]" size={26} /><h3 className="text-xl font-bold">ما يحتاجه المسافر</h3></div>
              <ul className="space-y-3 text-slate-700">
                {[
                  'جواز سفر ساري المفعول لكل مسافر، بما في ذلك الأطفال.',
                  'تأشيرة أو إقامة سارية للمملكة العربية السعودية حسب الحالة.',
                  `تأشيرة دخول ${r.country} أو إقامة خليجية، حسب جنسيتك.`,
                  'أي مستندات إضافية تتطلبها جنسيتك، مثل حجز الفندق.',
                ].map(t => <li key={t} className="flex gap-3"><CheckCircle size={18} className="text-[#C49A6C] shrink-0 mt-1" />{t}</li>)}
              </ul>
            </div>
            <div className="bg-slate-900 text-white rounded-2xl p-8">
              <div className="flex items-center gap-3 mb-5"><ShieldCheck className="text-[#C49A6C]" size={26} /><h3 className="text-xl font-bold">ما يتولاه السائق</h3></div>
              <ul className="space-y-3 text-slate-300">
                {[
                  'أوراق السيارة والتأمين والتصاريح اللازمة لعبور الحدود.',
                  'اختيار وقت الانطلاق لتجنب ساعات الذروة في المنفذ قدر الإمكان.',
                  'إرشادك في كل نقطة تفتيش ومساعدتك في الأمتعة أثناء التفتيش.',
                  'إبقاؤك على اطلاع في حال وجود طوابير أو تأخير.',
                ].map(t => <li key={t} className="flex gap-3"><CheckCircle size={18} className="text-[#C49A6C] shrink-0 mt-1" />{t}</li>)}
              </ul>
            </div>
          </div>
          <p className="text-sm text-slate-500 mt-6 max-w-3xl">قرارات الدخول تعود لسلطات الحدود، والحجز معنا ليس تأشيرة. يرجى التأكد من أحدث متطلبات الدخول الرسمية لجنسيتك قبل السفر.</p>
        </div>
      </section>

      {/* Vehicles */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <p className="text-sm font-bold text-[#C49A6C] mb-3">اختر سيارتك</p>
          <h2 className="text-3xl md:text-4xl font-bold text-slate-900 mb-10">سيارات مع سائق من {r.from} إلى {r.to}</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {bookableVehicles(slug.includes('doha')).map(v => (
              <div key={v.slug} className="bg-white rounded-2xl overflow-hidden border border-slate-100 flex flex-col">
                <div className="relative h-40"><CarPhoto car={v} alt={`${v.name} مع سائق من ${r.from} إلى ${r.to}`} sizes="(min-width: 1024px) 25vw, (min-width: 640px) 50vw, 100vw" /></div>
                <div className="p-5 flex flex-col flex-grow">
                  <p className="text-xs font-bold text-gold-deep">{CATEGORY_AR[v.category] ?? v.category}</p>
                  <h3 className="text-lg font-bold text-slate-900 mb-3" dir="ltr" style={{ textAlign: 'right' }}>{v.name}</h3>
                  <div className="flex gap-5 text-sm text-slate-600 mb-5">
                    <span className="flex items-center gap-1.5"><Users size={15} className="text-[#C49A6C]" /> حتى {v.passengers} ركاب</span>
                    <span className="flex items-center gap-1.5"><Briefcase size={15} className="text-[#C49A6C]" /> {v.luggage} حقائب</span>
                  </div>
                  <Link href={wa(`مرحبًا، أرغب في عرض سعر لسيارة ${v.name} مع سائق من ${r.from} إلى ${r.to}.`)} className="mt-auto inline-flex items-center justify-center gap-2 py-3 bg-slate-900 text-white text-sm font-bold rounded-xl hover:bg-[#25D366] transition-colors">
                    <WhatsAppIcon size={15} /> عرض سعر لهذه السيارة
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Areas */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl md:text-4xl font-bold text-slate-900 mb-10">الاستقبال في {r.from} والتوصيل في {r.to}</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {[{ label: `مناطق الاستقبال في ${r.from}`, items: r.pickupAreas }, { label: `مناطق التوصيل في ${r.to}`, items: r.dropoffAreas }].map(col => (
              <div key={col.label} className="bg-slate-50 rounded-2xl p-8">
                <h3 className="text-xl font-bold mb-5">{col.label}</h3>
                <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {col.items.map(a => <li key={a} className="flex items-start gap-2 text-slate-700"><MapPin size={16} className="text-[#C49A6C] shrink-0 mt-1" />{a}</li>)}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* How to book */}
      <section className="py-20 bg-slate-950 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-2 gap-16">
          <div>
            <h2 className="text-3xl md:text-4xl font-bold mb-10">احجز سائقك الخاص من {r.from} إلى {r.to} في 4 خطوات</h2>
            <ol className="space-y-6">
              {[
                ['أرسل تفاصيل رحلتك', 'عنوان الاستقبال والوجهة والتاريخ والوقت وعدد الركاب والحقائب، عبر واتساب أو نموذج الحجز.'],
                ['استلم عرض السعر', 'نرد عليك بسرعة بعرض السعر والسيارة المناسبة لرحلتك.'],
                ['أكّد الحجز', 'أكّد التفاصيل وشاركنا أسماء الركاب لإجراءات المنفذ.'],
                ['قابل سائقك', `يصل السائق مبكرًا إلى باب منزلك في ${r.from} ويوصلك حتى ${r.to}.`],
              ].map(([t, d], i) => (
                <li key={t} className="flex gap-5">
                  <span className="w-10 h-10 rounded-full bg-[#C49A6C] text-slate-950 font-bold flex items-center justify-center shrink-0">{i + 1}</span>
                  <div><h3 className="font-bold text-lg">{t}</h3><p className="text-slate-400 text-sm leading-relaxed">{d}</p></div>
                </li>
              ))}
            </ol>
          </div>
          <div className="bg-white/5 border border-white/10 rounded-3xl p-10 space-y-6 self-start">
            <div className="flex items-center gap-3"><ClipboardList className="text-[#C49A6C]" size={26} /><h3 className="text-2xl font-bold">ما الذي يحدد السعر؟</h3></div>
            <ul className="space-y-3 text-slate-300">
              {['نوع السيارة وحجمها', 'عناوين الاستقبال والتوصيل بالتحديد', 'تاريخ ووقت السفر، بما في ذلك مواسم العطلات', 'التوقفات الإضافية أو وقت الانتظار', 'ذهاب فقط أو ذهاب وعودة أو رحلة متعددة الأيام'].map(t => (
                <li key={t} className="flex gap-3"><CheckCircle size={18} className="text-[#C49A6C] shrink-0 mt-1" />{t}</li>
              ))}
            </ul>
            <Link href={wa(quoteText)} className="flex items-center justify-center gap-3 w-full py-5 bg-[#25D366] text-[#0c1320] font-bold rounded-xl hover:bg-[#128C7E] transition-colors">
              <WhatsAppIcon size={20} /> احصل على عرض سعر خلال دقيقتين
            </Link>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section id="faq" className="py-20 bg-white">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl md:text-4xl font-bold text-slate-900 mb-10 text-center">أسئلة شائعة: سائق خاص من {r.from} إلى {r.to}</h2>
          <FAQList faqs={faqs} />
        </div>
      </section>

      {/* Related */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
          {reverse && (
            <Link href={`/ar/routes/${reverse.slug}/`} className="flex items-center justify-between gap-4 bg-white rounded-2xl p-6 border border-slate-100 hover:border-[#C49A6C]">
              <span className="flex items-center gap-3 font-bold text-lg"><Repeat size={20} className="text-[#C49A6C]" /> رحلة العودة: سائق خاص من {reverse.from} إلى {reverse.to}</span>
              <ArrowLeft size={18} className="text-[#C49A6C]" />
            </Link>
          )}
          <div>
            <h2 className="text-2xl font-bold text-slate-900 mb-5">مسارات أخرى بين دول الخليج</h2>
            <div className="flex flex-wrap gap-3">
              {related.map(x => (
                <Link key={x.slug} href={`/ar/routes/${x.slug}/`} className="px-4 py-2 bg-white text-slate-700 rounded-full text-sm font-medium border border-slate-200 hover:bg-[#C49A6C] hover:text-white hover:border-[#C49A6C]">
                  توصيل من {x.from} إلى {x.to}
                </Link>
              ))}
            </div>
          </div>
          <p className="text-sm text-slate-500">
            <Link href={`/routes/${slug}/`} hrefLang="en" lang="en" className="underline underline-offset-4">Read this page in English</Link>
          </p>
        </div>
      </section>
    </>
  );
}
