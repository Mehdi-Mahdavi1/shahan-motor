import { notFound } from 'next/navigation';
import ProductForm from '@/components/admin/ProductForm';
import { getProduct } from '@/lib/store';

export default async function Edit({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const p = getProduct(slug, true);
  if (!p) notFound();
  return <div className="flex flex-col gap-5"><h1 className="text-2xl font-extrabold">ویرایش: {p.name}</h1><ProductForm key={p.slug} product={p} /></div>;
}
