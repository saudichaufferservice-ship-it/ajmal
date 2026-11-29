import type { RouteFAQ } from '@/data/routes';

/** Accessible FAQ accordion (native <details>); the first answer starts open. */
export default function FAQList({ faqs }: { faqs: RouteFAQ[] }) {
  return (
    <div className="space-y-4">
      {faqs.map((faq, i) => (
        <details key={faq.question} className="group bg-gray-50 rounded-2xl p-6 open:bg-white open:shadow-lg open:border open:border-gold-light transition-all" open={i === 0}>
          <summary className="cursor-pointer list-none flex justify-between items-start gap-4 font-bold text-lg text-slate-900">
            {faq.question}
            <span className="text-gold-accent text-2xl leading-none group-open:rotate-45 transition-transform" aria-hidden="true">+</span>
          </summary>
          <p className="mt-4 text-gray-600 leading-relaxed">{faq.answer}</p>
        </details>
      ))}
    </div>
  );
}
