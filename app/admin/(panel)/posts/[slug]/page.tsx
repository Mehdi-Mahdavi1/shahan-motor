import { notFound } from 'next/navigation';
import PostForm from '@/components/admin/PostForm';
import { getPost } from '@/lib/store';

export default async function Edit({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const p = getPost(slug, true);
  if (!p) notFound();
  return <div className="flex flex-col gap-5"><h1 className="text-2xl font-extrabold">ویرایش: {p.title}</h1><PostForm key={p.slug} post={p} /></div>;
}
