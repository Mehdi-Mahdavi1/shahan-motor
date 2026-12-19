import Link from 'next/link';
import JsonLd from './JsonLd';
import { abs } from '@/lib/seo';

export default function Breadcrumb({ items }: { items: { name: string; href?: string }[] }) {
  const all = [{ name: 'صفحه اصلی', href: '/' }, ...items];
  return (
    <nav aria-label="مسیر صفحه" className="overflow-x-auto bg-soft">
      <ol className="container-x flex items-center gap-2 whitespace-nowrap text-[13px] text-muted">
        {all.map((it, i) => (
          <li key={it.name} className="flex items-center gap-2">
            {i > 0 && <span aria-hidden="true">‹</span>}
            {it.href ? <Link href={it.href} className="flex min-h-11 items-center hover:text-ink">{it.name}</Link> : <span aria-current="page" className="font-semibold text-ink">{it.name}</span>}
          </li>
        ))}
      </ol>
      <JsonLd data={{ '@context': 'https://schema.org', '@type': 'BreadcrumbList', itemListElement: all.map((it, i) => ({ '@type': 'ListItem', position: i + 1, name: it.name, ...(it.href ? { item: abs(it.href) } : {}) })) }} />
    </nav>
  );
}
