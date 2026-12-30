"use client";

import { PhoneCall } from 'lucide-react';
import WhatsAppIcon from '@/components/WhatsAppIcon';
import { WHATSAPP_NUMBER, whatsappLinkForCurrentPage } from '@/lib/leads';

/**
 * Sticky Call + WhatsApp bar on phones (most visitors), always one tap from a lead.
 * The WhatsApp message names the page the visitor is on, so we know what they want.
 */
export default function MobileCTABar({ locale = 'en' }: { locale?: 'en' | 'ar' }) {
  const ar = locale === 'ar';
  const caps = ar ? '' : 'uppercase tracking-wider';
  return (
    <div className="md:hidden fixed bottom-0 inset-x-0 z-[60] grid grid-cols-2 bg-white border-t border-slate-200 shadow-[0_-8px_24px_rgba(0,0,0,0.12)] pb-[env(safe-area-inset-bottom)]">
      <a
        href="tel:+966549100151"
        className={`flex items-center justify-center gap-2 py-4 font-black text-sm text-slate-900 active:bg-slate-100 ${caps}`}
      >
        <PhoneCall size={18} className="text-[#701D45]" /> {ar ? 'اتصل الآن' : 'Call Now'}
      </a>
      <a
        href={`https://wa.me/${WHATSAPP_NUMBER}`}
        onClick={e => { e.currentTarget.href = whatsappLinkForCurrentPage(); }}
        target="_blank"
        rel="noopener"
        className={`flex items-center justify-center gap-2 py-4 font-black text-sm text-[#0c1320] bg-[#25D366] active:bg-[#128C7E] ${caps}`}
      >
        <WhatsAppIcon size={20} /> {ar ? 'عرض سعر واتساب' : 'Get Quote'}
      </a>
    </div>
  );
}
