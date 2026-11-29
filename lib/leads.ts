/**
 * Lead tracking + WhatsApp helpers (client-side).
 *
 * Every WhatsApp click, call click and booking-form submit is reported as a GA4
 * `generate_lead` event (when NEXT_PUBLIC_GA_ID is set) and pushed to `window.dataLayer`
 * (so Google Tag Manager / Google Ads conversions can use it too).
 */

export const WHATSAPP_NUMBER = '966549100151';

export type LeadMethod = 'whatsapp' | 'phone' | 'booking_form';

type Gtag = (command: 'event', name: string, params: Record<string, unknown>) => void;

declare global {
  interface Window {
    dataLayer?: Record<string, unknown>[];
    gtag?: Gtag;
  }
}

export function trackLead(method: LeadMethod, detail?: string) {
  if (typeof window === 'undefined') return;
  const params = {
    method,
    lead_detail: detail ?? '',
    page_path: window.location.pathname,
    page_title: document.title,
  };
  window.dataLayer = window.dataLayer ?? [];
  window.dataLayer.push({ event: 'generate_lead', ...params });
  window.gtag?.('event', 'generate_lead', params);
}

/** The page's own name, taken from the <title> without the brand suffix. */
export function currentPageName(): string {
  if (typeof document === 'undefined') return '';
  return document.title.split('|')[0].trim();
}

/** WhatsApp link with a message that tells us which page the visitor came from. */
export function whatsappLinkForCurrentPage(): string {
  const page = currentPageName();
  const arabic = document.documentElement.lang === 'ar';
  const text = arabic
    ? (page ? `مرحبًا، أرغب في عرض سعر لـ: ${page}` : 'مرحبًا، أرغب في حجز سائق خاص.')
    : (page ? `Hello! I would like a quote for: ${page}.` : 'Hello! I would like to book a chauffeur service.');
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(text)}`;
}
