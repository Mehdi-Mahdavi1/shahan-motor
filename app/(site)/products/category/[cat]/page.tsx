import { notFound } from 'next/navigation';
import ProductsView from '@/components/ProductsView';
import { cats } from '@/lib/data';
import { meta } from '@/lib/seo';

type P = { params: Promise<{ cat: string }> };
export const generateStaticParams = () => cats.map((c) => ({ cat: c.slug }));
export async function generateMetadata({ params }: P) {
  const { cat: key } = await params;
  const c = cats.find((x) => x.slug === key);
  return c ? meta(`خرید پمپ شناور ${c.name}`, `خرید انواع پمپ شناور ${c.name} با گارانتی معتبر، مشخصات فنی کامل و مشاوره رایگان.`, `/products/category/${c.slug}`) : {};
}
export default async function Page({ params }: P) {
  const { cat: key } = await params;
  const c = cats.find((x) => x.slug === key);
  if (!c) notFound();
  return <ProductsView cat={c.slug} title={`خرید پمپ شناور ${c.name}`} intro={`[متن یکتا درباره پمپ شناور ${c.name}: کاربرد، مزایا و نکات انتخاب.]`} crumb={[{ name: 'محصولات', href: '/products' }, { name: `پمپ شناور ${c.name}` }]} />;
}
