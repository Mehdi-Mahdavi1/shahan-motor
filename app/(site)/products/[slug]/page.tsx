import { notFound } from 'next/navigation';
import Link from 'next/link';
import Breadcrumb from '@/components/Breadcrumb';
import Faq from '@/components/Faq';
import JsonLd from '@/components/JsonLd';
import Markdown from '@/components/Markdown';
import Pump from '@/components/Pump';
import { Dash, Head, ProductCard, Section } from '@/components/ui';
import { cats, faqs, site } from '@/lib/data';
import { getProduct, getProducts } from '@/lib/store';
import { abs, meta } from '@/lib/seo';
import { specFields } from '@/lib/types';

type P = { params: Promise<{ slug: string }> };
export const generateStaticParams = () => getProducts().map((p) => ({ slug: p.slug }));
export async function generateMetadata({ params }: P) {
  const { slug } = await params;
  const p = getProduct(slug);
  if (!p) return {};
  return meta(p.seoTitle || `${p.name} | قیمت و خرید`, p.metaDescription || p.short || `خرید ${p.name} با مشخصات فنی کامل، گارانتی و مشاوره رایگان.`, `/products/${p.slug}`, p.images[0] ? { openGraph: { images: [p.images[0]] } } : {});
}
export default async function Page({ params }: P) {
  const { slug } = await params;
  const p = getProduct(slug);
  if (!p) notFound();
  const cat = cats.find((c) => c.slug === p.cat) ?? cats[0];
  const related = getProducts(p.cat).filter((x) => x.slug !== p.slug).concat(getProducts().filter((x) => x.cat !== p.cat)).slice(0, 4);
  return (
    <>
      <Breadcrumb items={[{ name: 'محصولات', href: '/products' }, { name: `پمپ شناور ${cat.name}`, href: `/products/category/${cat.slug}` }, { name: p.name }]} />
      <Section className="!pb-8 md:!pb-12 lg:!flex-row lg:items-start lg:!gap-14">
        <div className="flex flex-col gap-2.5 lg:w-[480px] lg:shrink-0">
          <div className="grid aspect-square place-items-center overflow-hidden rounded-lg bg-stage">{p.images[0] ? <img src={p.images[0]} alt={p.name} className="size-full object-contain" /> : <Pump i={cat.i} s={1.7} label={p.name} />}</div>
          {p.images.length > 1 && <div className="grid grid-cols-4 gap-2">{p.images.slice(1, 5).map((u) => <img key={u} src={u} alt={p.name} loading="lazy" className="aspect-square rounded bg-ph object-cover" />)}</div>}
        </div>
        <div className="flex flex-1 flex-col gap-4">
          <h1 className="text-2xl font-bold leading-[1.6] md:text-[32px]">{p.name}</h1>
          {p.short && <p className="text-[15px] leading-[2.1] text-[#3A4358] md:text-base">{p.short}</p>}
          <Dash items={['بدنه مقاوم در برابر خوردگی', 'مناسب آب تمیز و نیمه‌آلوده', 'گارانتی و خدمات پس از فروش']} />
          <p className="border-t border-line pt-4 text-2xl font-bold md:text-[28px]">{p.price ? <>{p.price.toLocaleString('fa-IR')} <span className="text-[15px] font-medium">تومان</span></> : <span className="text-xl">برای قیمت تماس بگیرید</span>}</p>
          <div className="flex flex-col gap-3 md:flex-row"><a href={`tel:${site.tel}`} className="btn">استعلام قیمت و خرید</a><Link href="/contact" className="btn-line text-navy">مشاوره رایگان</Link></div>
        </div>
      </Section>
      <Section className="!pt-4">
        <section className="flex flex-col gap-3"><Head>معرفی {p.name}</Head><Markdown content={p.description} /></section>
        <section className="flex flex-col gap-3"><Head>مشخصات فنی</Head>
          <div className="overflow-x-auto rounded-lg border border-line"><table className="w-full min-w-[300px] border-collapse text-sm">
            <thead><tr className="bg-soft"><th className="p-3 text-start">مشخصه</th><th className="p-3 text-start">مقدار</th></tr></thead>
            <tbody>{specFields.filter(([k]) => p[k]).map(([k, l]) => <tr key={k} className="border-t border-line"><td className="p-3">{l}</td><td className="p-3 text-[#3A4358]">{String(p[k])}</td></tr>)}</tbody>
          </table></div>
        </section>
      </Section>
      <Section bg="bg-soft"><Head>پرسش‌های متداول این محصول</Head><Faq items={faqs.products} /></Section>
      <Section><Head>محصولات مرتبط</Head><div className="grid grid-cols-2 gap-3 lg:grid-cols-4 lg:gap-5">{related.map((r) => <ProductCard key={r.slug} p={r} />)}</div></Section>
      <JsonLd data={{ '@context': 'https://schema.org', '@type': 'Product', name: p.name, description: p.short || undefined, category: `پمپ شناور ${cat.name}`, url: abs(`/products/${p.slug}`), image: p.images.length ? p.images.map(abs) : [abs('/images/pumps.png')], brand: { '@type': 'Brand', name: site.name }, ...(p.price ? { offers: { '@type': 'Offer', priceCurrency: 'IRR', price: p.price * 10, availability: 'https://schema.org/InStock', url: abs(`/products/${p.slug}`) } } : {}) }} />
    </>
  );
}
