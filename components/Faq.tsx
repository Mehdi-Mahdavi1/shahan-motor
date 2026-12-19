import { Minus, Plus } from 'lucide-react';
import JsonLd from './JsonLd';

/** Native <details> accordion: works without JS and keeps all answers in the HTML for SEO. */
export default function Faq({ items }: { items: { q: string; a: string }[] }) {
  return (
    <div className="max-w-[860px]">
      {items.map((f, i) => (
        <details key={f.q} open={i === 0} className="group border-b border-line py-3.5 md:py-[18px]">
          <summary className="flex min-h-11 cursor-pointer list-none items-center justify-between gap-4 text-base font-semibold leading-8 md:text-[17px]">
            {f.q}
            <Plus className="size-5 shrink-0 text-muted group-open:hidden" aria-hidden="true" />
            <Minus className="hidden size-5 shrink-0 text-muted group-open:block" aria-hidden="true" />
          </summary>
          <p className="mt-2 max-w-[640px] text-[15px] leading-[2.1] text-muted">{f.a}</p>
        </details>
      ))}
      <JsonLd data={{ '@context': 'https://schema.org', '@type': 'FAQPage', mainEntity: items.map((f) => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: f.a } })) }} />
    </div>
  );
}
