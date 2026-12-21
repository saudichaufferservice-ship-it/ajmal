import Link from 'next/link';
import type { Route } from '@/data/routes';

/** Cross-border trips with distance and time: one card per pair, linking both directions. */
export default function BorderRoutesTable({ routes }: { routes: Route[] }) {
  const pairs = routes.filter((r, i) => !routes.slice(0, i).some(p => p.slug === r.reverseSlug));
  return (
    <section className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <h2 className="text-3xl md:text-4xl font-black text-slate-900 mb-4">Trips, distances and driving times</h2>
        <p className="text-lg text-slate-500 mb-10">Approximate driving times, without the time at the border. Choose your trip for the full route guide.</p>
        <ul className="grid grid-cols-1 md:grid-cols-2 gap-5">
          {pairs.map(r => (
            <li key={r.slug} className="bg-slate-50 rounded-2xl p-6 border border-slate-100">
              <h3 className="text-xl font-black text-slate-900">{r.from} ⇄ {r.to}</h3>
              <p className="text-slate-600 mt-1">{r.distance} · {r.time}{r.border && ` · ${r.border}`}</p>
              <p className="flex flex-wrap gap-x-6 gap-y-3 mt-4 text-sm font-bold text-primary">
                <Link href={`/routes/${r.slug}/`} className="underline underline-offset-4">{r.from} to {r.to}</Link>
                {r.reverseSlug && <Link href={`/routes/${r.reverseSlug}/`} className="underline underline-offset-4">{r.to} to {r.from}</Link>}
              </p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
