import Link from 'next/link';
import WhatsAppIcon from '@/components/WhatsAppIcon';

export default function ArabicNotFound() {
  return (
    <section className="py-32 text-center px-6">
      <p className="text-8xl font-bold text-slate-100">404</p>
      <h1 className="text-3xl font-bold mt-4">الصفحة غير موجودة</h1>
      <p className="text-slate-500 mt-3">ربما تم نقل الصفحة أو حذفها.</p>
      <div className="flex flex-wrap justify-center gap-3 mt-8">
        <Link href="/ar/" className="px-6 py-3 bg-slate-900 text-white font-bold rounded-xl">الرئيسية</Link>
        <a href="https://wa.me/966549100151" className="inline-flex items-center gap-2 px-6 py-3 bg-[#25D366] text-[#0c1320] font-bold rounded-xl"><WhatsAppIcon size={18} /> واتساب</a>
      </div>
    </section>
  );
}
