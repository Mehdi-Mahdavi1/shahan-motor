import Link from 'next/link';
import { faDate } from '@/lib/format';
import { allPosts, allProducts } from '@/lib/store';

export default function Dashboard() {
  const products = allProducts(), posts = allPosts();
  const seoGaps = [...products.filter((p) => !p.metaDescription).map((p) => ({ t: p.name, h: `/admin/products/${p.slug}` })), ...posts.filter((p) => !p.metaDescription || (p.cover && !p.coverAlt)).map((p) => ({ t: p.title, h: `/admin/posts/${p.slug}` }))];
  const stat = (n: number, l: string, h: string) => <Link href={h} className="card p-5 hover:border-gold"><p className="text-3xl font-extrabold">{n.toLocaleString('fa-IR')}</p><p className="text-sm text-muted">{l}</p></Link>;
  const recent = [...products.map((p) => ({ t: p.name, d: p.updatedAt, h: `/admin/products/${p.slug}`, k: 'محصول' })), ...posts.map((p) => ({ t: p.title, d: p.updatedAt, h: `/admin/posts/${p.slug}`, k: 'مقاله' }))].sort((a, b) => b.d.localeCompare(a.d)).slice(0, 6);
  return (
    <div className="flex max-w-5xl flex-col gap-6">
      <h1 className="text-2xl font-extrabold">داشبورد</h1>
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {stat(products.filter((p) => p.status === 'published').length, 'محصول منتشر شده', '/admin/products')}
        {stat(products.filter((p) => p.status === 'draft').length, 'محصول پیش‌نویس', '/admin/products')}
        {stat(posts.filter((p) => p.status === 'published').length, 'مقاله منتشر شده', '/admin/posts')}
        {stat(posts.filter((p) => p.status === 'draft').length, 'مقاله پیش‌نویس', '/admin/posts')}
      </div>
      <div className="flex gap-3"><Link href="/admin/posts/new" className="btn-gold">+ مقاله جدید</Link><Link href="/admin/products/new" className="btn-outline">+ محصول جدید</Link></div>
      <div className="grid gap-5 lg:grid-cols-2">
        <section className="card p-5"><h2 className="mb-3 font-bold">آخرین ویرایش‌ها</h2><ul className="flex flex-col">{recent.map((r) => <li key={r.h} className="flex items-center justify-between gap-3 border-t border-line py-2.5 first:border-0"><Link href={r.h} className="min-w-0 truncate hover:text-gold-text"><span className="text-xs text-muted">{r.k}</span> {r.t}</Link><span className="shrink-0 text-xs text-muted">{faDate(r.d)}</span></li>)}</ul></section>
        <section className="card p-5"><h2 className="mb-1 font-bold">نیاز به بهبود سئو</h2><p className="mb-3 text-xs text-muted">موارد بدون توضیحات متا یا بدون متن جایگزین تصویر</p>
          {seoGaps.length ? <ul className="flex flex-col">{seoGaps.slice(0, 8).map((g) => <li key={g.h} className="border-t border-line py-2 first:border-0"><Link href={g.h} className="text-sm hover:text-gold-text">{g.t}</Link></li>)}</ul> : <p className="text-sm text-green-800">همه‌ی موارد کامل است.</p>}
        </section>
      </div>
    </div>
  );
}
