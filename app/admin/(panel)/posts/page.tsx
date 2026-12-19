import Link from 'next/link';
import { deletePostAction } from '@/app/admin/actions';
import ListShell from '@/components/admin/ListShell';
import { ConfirmButton } from '@/components/admin/fields';
import { faDate } from '@/lib/format';
import { allPosts } from '@/lib/store';

type SP = { searchParams: Promise<{ q?: string; saved?: string; deleted?: string }> };
export default async function Posts({ searchParams }: SP) {
  const { q = '', saved, deleted } = await searchParams;
  const list = allPosts().filter((p) => p.title.includes(q) || p.slug.includes(q));
  return (
    <ListShell title="مقالات" newHref="/admin/posts/new" q={q} flash={saved ? 'مقاله ذخیره شد.' : deleted ? 'مقاله حذف شد.' : undefined}>
      <thead><tr className="bg-soft"><th className="p-3 text-start">عنوان</th><th className="p-3 text-start">دسته</th><th className="p-3 text-start">وضعیت</th><th className="p-3 text-start">انتشار</th><th className="p-3" /></tr></thead>
      <tbody>{list.map((p) => (
        <tr key={p.slug} className="border-t border-line">
          <td className="p-3 font-semibold"><Link href={`/admin/posts/${p.slug}`} className="hover:text-gold-text">{p.title}</Link></td>
          <td className="p-3">{p.cat}</td>
          <td className="p-3"><span className={`rounded-full px-2.5 py-1 text-xs ${p.status === 'published' ? 'bg-green-100 text-green-900' : 'bg-gold-soft text-[#6E4F10]'}`}>{p.status === 'published' ? 'منتشر شده' : 'پیش‌نویس'}</span></td>
          <td className="p-3 text-muted">{faDate(p.publishedAt)}</td>
          <td className="flex gap-2 p-3">
            {p.status === 'published' && <Link href={`/blog/${p.slug}`} target="_blank" className="flex min-h-10 items-center px-2 text-gold-text">مشاهده</Link>}
            <form action={deletePostAction}><input type="hidden" name="slug" value={p.slug} /><ConfirmButton message={`مقاله «${p.title}» حذف شود؟`} className="min-h-10 px-2 text-red-700">حذف</ConfirmButton></form>
          </td>
        </tr>))}
        {!list.length && <tr><td colSpan={5} className="p-6 text-center text-muted">موردی یافت نشد.</td></tr>}
      </tbody>
    </ListShell>
  );
}
