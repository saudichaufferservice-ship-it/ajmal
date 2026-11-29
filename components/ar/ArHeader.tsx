import Link from 'next/link';
import Image from 'next/image';
import { PhoneCall } from 'lucide-react';
import WhatsAppIcon from '@/components/WhatsAppIcon';
import LanguageSwitch from '@/components/LanguageSwitch';

const NAV = [
  { name: 'الرياض – دبي', href: '/ar/routes/riyadh-to-dubai/' },
  { name: 'الرياض – قطر', href: '/ar/routes/riyadh-to-doha/' },
  { name: 'الرياض – البحرين', href: '/ar/routes/riyadh-to-bahrain/' },
  { name: 'الرياض – الكويت', href: '/ar/routes/riyadh-to-kuwait/' },
  { name: 'الخبر – البحرين', href: '/ar/routes/khobar-to-bahrain/' },
];

/** Arabic site header (RTL). Kept simple: logo, cross-border routes, language switch, call & WhatsApp. */
export default function ArHeader() {
  return (
    <header className="fixed top-0 inset-x-0 z-50 bg-white/95 backdrop-blur-md shadow-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-20 flex items-center justify-between gap-4">
        <Link href="/ar/" className="relative h-12 w-44 shrink-0" aria-label="الرئيسية">
          <Image src="/logo.svg" alt="Saudi Chauffeur Service – سائق خاص" fill className="object-contain" priority />
        </Link>

        <nav className="hidden xl:flex items-center gap-6" aria-label="المسارات">
          {NAV.map(l => (
            <Link key={l.href} href={l.href} className="text-sm font-bold text-slate-900 hover:text-[#C49A6C] transition-colors whitespace-nowrap">
              {l.name}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-3 shrink-0">
          <LanguageSwitch to="en" className="text-xs font-bold text-slate-600 hover:text-[#701D45] px-3 py-2 border border-slate-200 rounded-lg" />
          <a href="tel:+966549100151" className="hidden md:inline-flex items-center gap-2 px-4 py-2 text-sm font-black text-slate-900 border border-slate-200 rounded-lg hover:text-[#C49A6C]">
            <PhoneCall size={14} className="text-[#C49A6C]" /> اتصل الآن
          </a>
          <a
            href="https://wa.me/966549100151?text=%D9%85%D8%B1%D8%AD%D8%A8%D9%8B%D8%A7%D8%8C%20%D8%A3%D8%B1%D8%BA%D8%A8%20%D9%81%D9%8A%20%D8%AD%D8%AC%D8%B2%20%D8%B3%D8%A7%D8%A6%D9%82%20%D8%AE%D8%A7%D8%B5."
            className="hidden sm:inline-flex items-center gap-2 px-5 py-3 bg-[#0c1320] text-white text-sm font-black rounded-lg hover:bg-black"
          >
            <WhatsAppIcon size={16} className="text-[#25D366]" /> احجز خلال دقيقتين
          </a>
        </div>
      </div>
    </header>
  );
}
