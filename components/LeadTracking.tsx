"use client";

import { useEffect } from 'react';
import Script from 'next/script';
import { trackLead } from '@/lib/leads';

const GA_ID = process.env.NEXT_PUBLIC_GA_ID;

/**
 * Site-wide lead tracking. Listens for clicks on any WhatsApp (wa.me) or phone (tel:) link,
 * so every CTA on every page is measured without wiring each button individually.
 * Loads Google Analytics 4 only when NEXT_PUBLIC_GA_ID is configured.
 */
export default function LeadTracking() {
  useEffect(() => {
    const onClick = (e: MouseEvent) => {
      const link = (e.target as Element | null)?.closest?.('a[href]') as HTMLAnchorElement | null;
      if (!link) return;
      const href = link.getAttribute('href') ?? '';
      const label = (link.textContent ?? '').trim().slice(0, 80);
      if (href.includes('wa.me/')) trackLead('whatsapp', label);
      else if (href.startsWith('tel:')) trackLead('phone', label);
    };
    document.addEventListener('click', onClick, { capture: true });
    return () => document.removeEventListener('click', onClick, { capture: true });
  }, []);

  if (!GA_ID) return null;
  return (
    <>
      <Script src={`https://www.googletagmanager.com/gtag/js?id=${GA_ID}`} strategy="afterInteractive" />
      <Script id="ga4-init" strategy="afterInteractive">
        {`window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments);}window.gtag=gtag;gtag('js',new Date());gtag('config','${GA_ID}');`}
      </Script>
    </>
  );
}
