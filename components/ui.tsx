import Link from 'next/link';
import { cats } from '@/lib/data';
import { faDate } from '@/lib/format';
import { getPosts } from '@/lib/store';
import type { Post, Product } from '@/lib/types';
import Pump from './Pump';

export const Section = ({ children, bg = '', className = '' }: { children: React.ReactNode; bg?: string; className?: string }) => (
  <section className={bg}><div className={`container-x sec flex flex-col gap-5 md:gap-7 ${className}`}>{children}</div></section>
);

/** Section heading with a hairline underneath and an optional text link. */
export const Head = ({ children, link, href = '#', tag: T = 'h2' }: { children: React.ReactNode; link?: string; href?: string; tag?: 'h1' | 'h2' }) => (
  <div className="flex items-baseline justify-between gap-3 border-b border-line pb-3">
    <T className="text-[22px] font-bold leading-[1.6] md:text-[28px]">{children}</T>
    {link && <Link href={href} className="lk flex min-h-11 items-center whitespace-nowrap text-sm">{link}</Link>}
  </div>
);

export const PageTitle = ({ title, text }: { title: string; text?: string }) => (
  <div className="flex max-w-[820px] flex-col gap-3"><h1 className="text-[26px] font-bold leading-[1.6] md:text-4xl">{title}</h1>{text && <p className="text-[15px] leading-[2.1] text-muted md:text-[17px]">{text}</p>}</div>
);

/** Navy title band for inner pages. */
export function Band({ title, text, children }: { title: string; text: string; children?: React.ReactNode }) {
  return (
    <section className="bg-navy"><div className="container-x flex flex-col gap-3.5 py-8 md:gap-4 md:py-[52px]">
      <h1 className="max-w-[720px] text-[26px] font-bold leading-[1.6] text-white md:text-4xl">{title}</h1>
      <p className="max-w-[640px] text-[15px] leading-[2.1] text-[#C9CFDC] md:text-[17px]">{text}</p>{children}
    </div></section>
  );
}

export const Dash = ({ items, dark }: { items: string[]; dark?: boolean }) => (
  <ul className="grid gap-x-6 gap-y-1.5 sm:grid-cols-2">{items.map((t) => <li key={t} className={`flex gap-2.5 text-base leading-[1.9] ${dark ? 'text-white' : ''}`}><span className="text-gold-d">—</span>{t}</li>)}</ul>
);

export const Tabs = ({ items, active = 0 }: { items: { label: string; href: string }[]; active?: number }) => (
  <div className="overflow-x-auto"><div role="tablist" className="flex gap-6 whitespace-nowrap border-b border-line">
    {items.map((t, i) => <Link key={t.label} href={t.href} role="tab" aria-selected={i === active} className={`-mb-px flex min-h-11 items-center border-b-2 text-[15px] ${i === active ? 'border-navy font-semibold' : 'border-transparent font-medium text-muted'}`}>{t.label}</Link>)}
  </div></div>
);

export function ProductCard({ p }: { p: Product }) {
  const cat = cats.find((c) => c.slug === p.cat) ?? cats[0];
  const spec = [p.power, p.head].filter((x) => x && x !== '[مقدار]').join(' · ') || `پمپ شناور ${cat.name}`;
  return (
    <article className="card flex flex-col gap-1.5 p-2.5 md:gap-2.5 md:p-3.5">
      <Link href={`/products/${p.slug}`} aria-label={p.name} className="grid h-[150px] place-items-center rounded bg-stage md:h-[200px]">
        {p.images[0] ? <img src={p.images[0]} alt={p.name} loading="lazy" className="size-full rounded object-contain p-2" /> : <Pump i={cat.i} s={0.9} label={p.name} />}
      </Link>
      <span className="text-xs font-semibold text-gold-d">{p.featured ? 'پرفروش' : '\u00a0'}</span>
      <h3 className="text-sm font-semibold leading-7 md:text-base"><Link href={`/products/${p.slug}`}>{p.name}</Link></h3>
      <p className="text-xs text-muted md:text-sm">{spec}</p>
      <div className="mt-1 flex flex-col gap-2 border-t border-line pt-2.5 md:flex-row md:items-center md:justify-between">
        <strong className="text-[15px] font-bold md:text-[17px]">{p.price ? <>{p.price.toLocaleString('fa-IR')} <span className="text-xs font-medium">تومان</span></> : <>[قیمت] <span className="text-xs font-medium">تومان</span></>}</strong>
        <Link href={`/products/${p.slug}`} className="btn-line !min-h-11 !px-4 text-sm text-navy md:!min-h-10">مشاهده</Link>
      </div>
    </article>
  );
}

export function PostCard({ post }: { post: Post }) {
  return (
    <article className="card overflow-hidden">
      {post.cover ? <img src={post.cover} alt={post.coverAlt} loading="lazy" className="aspect-[16/10] w-full object-cover" /> : <div className="grid aspect-[16/10] place-items-center bg-ph text-xs text-muted">تصویر شاخص مقاله</div>}
      <div className="flex flex-col gap-1.5 p-3.5 md:p-[18px]">
        <span className="text-[13px] text-muted">{post.cat} · {faDate(post.publishedAt)}</span>
        <h3 className="text-base font-semibold leading-8 md:text-lg"><Link href={`/blog/${post.slug}`}>{post.title}</Link></h3>
      </div>
    </article>
  );
}

/** Compact row list used on the home page. */
export function LatestPosts({ n = 3 }: { n?: number }) {
  const posts = getPosts(n);
  if (!posts.length) return null;
  return (
    <Section bg="bg-soft">
      <Head link="همه مقالات" href="/blog">مقالات</Head>
      <div>{posts.map((p) => (
        <Link key={p.slug} href={`/blog/${p.slug}`} className="flex items-center gap-3.5 border-b border-line py-3.5 md:gap-5 md:py-[18px]">
          {p.cover ? <img src={p.cover} alt={p.coverAlt} loading="lazy" className="h-[72px] w-24 shrink-0 rounded object-cover md:h-[90px] md:w-[132px]" /> : <div className="grid h-[72px] w-24 shrink-0 place-items-center rounded bg-ph text-[10px] text-muted md:h-[90px] md:w-[132px] md:text-[11px]">تصویر</div>}
          <div><span className="text-xs text-muted md:text-[13px]">{p.cat} · {faDate(p.publishedAt)}</span><h3 className="text-[15px] font-semibold leading-8 md:text-lg">{p.title}</h3></div>
        </Link>
      ))}</div>
    </Section>
  );
}

export function Cta({ title, text = 'مشاوره رایگان است.', label = 'درخواست مشاوره', href = '/contact' }: { title: string; text?: string; label?: string; href?: string }) {
  return (
    <section className="border-t border-line bg-soft">
      <div className="container-x flex flex-col gap-3.5 py-8 md:flex-row md:items-center md:justify-between md:gap-8 md:py-11">
        <div><h2 className="text-xl font-bold leading-9 md:text-2xl">{title}</h2><p className="mt-1 text-sm text-muted md:text-[15px]">{text}</p></div>
        <div className="flex flex-col gap-3 md:flex-row md:items-center md:gap-6">
          <a href="tel:+982112345678" dir="ltr" className="btn md:min-h-11 md:!bg-transparent md:!px-0 md:text-2xl md:font-bold md:hover:!bg-transparent md:hover:text-gold-d">021-12345678</a>
          <Link href={href} className="btn-line text-navy md:btn md:!border-0">{label}</Link>
        </div>
      </div>
    </section>
  );
}
