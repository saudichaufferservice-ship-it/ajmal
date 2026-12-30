import type { Metadata } from 'next';
import Link from 'next/link';
import './globals.css';

/**
 * 404 for URLs that match no route at all. Needed because the site has two root layouts
 * (English in app/(site), Arabic in app/(ar)), so there is no single layout to wrap a normal not-found page.
 */
export const metadata: Metadata = {
  title: 'Page Not Found | Saudi Chauffeur Service',
  robots: { index: false },
};

export default function GlobalNotFound() {
  return (
    <html lang="en">
      <body className="min-h-screen flex items-center justify-center bg-white text-slate-900 font-sans">
        <main className="max-w-xl mx-auto px-6 text-center space-y-6">
          <p className="text-8xl font-black text-slate-100">404</p>
          <h1 className="text-3xl font-black">Page not found</h1>
          <p className="text-slate-500">The page you are looking for has moved or no longer exists.</p>
          <p className="text-slate-500" dir="rtl" lang="ar">الصفحة التي تبحث عنها غير موجودة.</p>
          <div className="flex flex-wrap justify-center gap-3 pt-2">
            <Link href="/" className="px-6 py-3 bg-slate-900 text-white font-bold rounded-xl">Home</Link>
            <Link href="/ar/" className="px-6 py-3 bg-slate-100 font-bold rounded-xl" lang="ar">الرئيسية</Link>
            <a href="https://wa.me/966549100151" className="px-6 py-3 bg-[#25D366] text-[#0c1320] font-bold rounded-xl">WhatsApp</a>
          </div>
        </main>
      </body>
    </html>
  );
}
