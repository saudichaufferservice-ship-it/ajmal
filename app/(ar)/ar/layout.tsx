import type { Metadata, Viewport } from 'next';
import { IBM_Plex_Sans_Arabic } from 'next/font/google';
import '../../globals.css';
import ArHeader from '@/components/ar/ArHeader';
import ArFooter from '@/components/ar/ArFooter';
import FloatingWhatsApp from '@/components/FloatingWhatsApp';
import MobileCTABar from '@/components/MobileCTABar';
import LeadTracking from '@/components/LeadTracking';
import Schema from '@/components/Schema';

const arabic = IBM_Plex_Sans_Arabic({
  weight: ['300', '400', '500', '700'],
  subsets: ['arabic'],
  variable: '--font-arabic',
  display: 'swap',
});

export const metadata: Metadata = {
  metadataBase: new URL('https://saudichauffeurservice.com'),
  title: {
    default: 'سائق خاص وتوصيل بين دول الخليج | Saudi Chauffeur Service',
    template: '%s | Saudi Chauffeur Service',
  },
  applicationName: 'Saudi Chauffeur Service',
  openGraph: {
    type: 'website',
    locale: 'ar_SA',
    siteName: 'Saudi Chauffeur Service',
    images: [{ url: '/og-image.webp', width: 1200, height: 630, alt: 'سائق خاص – Saudi Chauffeur Service' }],
  },
  twitter: { card: 'summary_large_image', images: ['/og-image.webp'] },
  robots: { index: true, follow: true },
};

export const viewport: Viewport = { width: 'device-width', initialScale: 1, maximumScale: 5 };

/** Root layout for the Arabic (RTL) site under /ar/. */
export default function ArabicLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="ar" dir="rtl" className={`${arabic.variable} scroll-smooth`}>
      <body
        className="antialiased min-h-screen flex flex-col bg-white text-slate-900 pb-16 md:pb-0"
        style={{ fontFamily: 'var(--font-arabic), Tahoma, Arial, sans-serif' }}
      >
        <ArHeader />
        <main className="flex-grow pt-20">{children}</main>
        <ArFooter />
        <FloatingWhatsApp locale="ar" />
        <MobileCTABar locale="ar" />
        <LeadTracking />
        <Schema
          type="LocalBusiness"
          data={{
            '@id': 'https://saudichauffeurservice.com',
            name: 'Saudi Chauffeur Service',
            alternateName: 'خدمة السائق الخاص – سعودي شوفير',
            url: 'https://saudichauffeurservice.com/ar/',
            telephone: '+966549100151',
            image: 'https://saudichauffeurservice.com/og-image.webp',
            logo: 'https://saudichauffeurservice.com/logo.png',
            address: { '@type': 'PostalAddress', addressLocality: 'Riyadh', addressCountry: 'SA' },
            areaServed: ['SA', 'AE', 'QA', 'BH', 'KW'],
            contactPoint: { '@type': 'ContactPoint', telephone: '+966549100151', contactType: 'customer service', availableLanguage: ['Arabic', 'English'] },
          }}
        />
      </body>
    </html>
  );
}
