"use client";

import WhatsAppIcon from '@/components/WhatsAppIcon';
import { WHATSAPP_NUMBER, whatsappLinkForCurrentPage } from '@/lib/leads';

/** Desktop floating WhatsApp button (phones use the sticky MobileCTABar instead). */
export default function FloatingWhatsApp({ locale = 'en' }: { locale?: 'en' | 'ar' }) {
  const label = locale === 'ar' ? 'احجز عبر واتساب' : 'Book on WhatsApp';
  return (
    <a
      href={`https://wa.me/${WHATSAPP_NUMBER}`}
      onClick={e => { e.currentTarget.href = whatsappLinkForCurrentPage(); }}
      target="_blank"
      rel="noopener nofollow"
      className="hidden md:flex fixed bottom-6 end-6 z-[60] bg-gradient-to-r from-[#25D366] to-[#128C7E] text-white p-4 lg:p-5 rounded-full shadow-[0_10px_30px_rgba(37,211,102,0.4)] hover:scale-110 active:scale-95 transition-all group items-center justify-center backdrop-blur-sm"
      aria-label={label}
    >
      <div className="absolute inset-0 rounded-full animate-ping-slow bg-[#25D366] opacity-20 pointer-events-none" />
      <WhatsAppIcon size={32} className="relative z-10" />
      <span className="max-w-0 group-hover:max-w-xs group-hover:ms-3 overflow-hidden transition-all duration-500 font-bold whitespace-nowrap text-base relative z-10">
        {label}
      </span>
    </a>
  );
}
