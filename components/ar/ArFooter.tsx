import Link from 'next/link';
import WhatsAppIcon from '@/components/WhatsAppIcon';
import LanguageSwitch from '@/components/LanguageSwitch';
import { arRoutes } from '@/data/ar/routes';

/** Arabic site footer: every Arabic route (internal links), contact, language switch. */
export default function ArFooter() {
  return (
    <footer className="bg-[#0c1320] text-white pt-20 pb-28 md:pb-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 mb-16">
          <div className="space-y-4">
            <p className="text-2xl font-black">سائق خاص بين دول الخليج</p>
            <p className="text-slate-400 text-sm leading-relaxed">
              خدمة سائق خاص وسيارة مع سائق من الرياض والمنطقة الشرقية إلى الإمارات وقطر والبحرين والكويت، من الباب إلى الباب وبنفس السائق عبر الحدود.
            </p>
            <LanguageSwitch to="en" className="text-sm text-slate-300 hover:text-white" />
          </div>
          <div className="md:col-span-1">
            <p className="text-xs font-bold tracking-widest text-[#C49A6C] mb-5">مسارات التوصيل</p>
            <ul className="grid grid-cols-2 gap-x-4 gap-y-3">
              {arRoutes.map(r => (
                <li key={r.slug}>
                  <Link href={`/ar/routes/${r.slug}/`} className="text-sm text-slate-400 hover:text-white">
                    {r.from} – {r.to}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
          <div className="space-y-4">
            <p className="text-xs font-bold tracking-widest text-[#C49A6C]">تواصل معنا على مدار الساعة</p>
            <a href="tel:+966549100151" className="block text-xl font-black hover:text-[#C49A6C]" dir="ltr">+966 54 910 0151</a>
            <a href="https://wa.me/966549100151" className="flex items-center justify-center gap-3 w-full py-4 bg-[#25D366] text-[#0c1320] rounded-2xl font-black text-sm hover:bg-[#128C7E]">
              <WhatsAppIcon size={18} /> تواصل عبر واتساب الآن
            </a>
          </div>
        </div>
        <div className="pt-8 border-t border-white/10 flex flex-col md:flex-row justify-between gap-4 text-xs text-slate-400">
          <p>© {new Date().getFullYear()} Saudi Chauffeur Service. جميع الحقوق محفوظة.</p>
          <div className="flex gap-6">
            <Link href="/privacy-policy/" className="hover:text-white">سياسة الخصوصية</Link>
            <Link href="/terms-and-conditions/" className="hover:text-white">الشروط والأحكام</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
