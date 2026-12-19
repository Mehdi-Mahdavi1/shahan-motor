import Link from 'next/link';
import { deleteProductAction } from '@/app/admin/actions';
import ListShell from '@/components/admin/ListShell';
import { ConfirmButton } from '@/components/admin/fields';
import { cats } from '@/lib/data';
import { faDate } from '@/lib/format';
import { allProducts } from '@/lib/store';

type SP = { searchParams: Promise<{ q?: string; saved?: string; deleted?: string }> };
export default async function Products({ searchParams }: SP) {
  const { q = '', saved, deleted } = await searchParams;
  const list = allProducts().filter((p) => p.name.includes(q) || p.slug.includes(q));
  return (
    <ListShell title="محصولات" newHref="/admin/products/new" q={q} flash={saved ? 'محصول ذخیره شد.' : deleted ? 'محصول حذف شد.' : undefined}>
      <thead><tr className="bg-soft text-start"><th className="p-3 text-start">نام</th><th className="p-3 text-start">دسته</th><th className="p-3 text-start">وضعیت</th><th className="p-3 text-start">ویرایش</th><th className="p-3" /></tr></thead>
      <tbody>{list.map((p) => (
        <tr key={p.slug} className="border-t border-line">
          <td className="p-3 font-semibold"><Link href={`/admin/products/${p.slug}`} className="hover:text-gold-text">{p.name}</Link></td>
          <td className="p-3">{cats.find((c) => c.slug === p.cat)?.name}</td>
          <td className="p-3"><span className={`rounded-full px-2.5 py-1 text-xs ${p.status === 'published' ? 'bg-green-100 text-green-900' : 'bg-gold-soft text-[#6E4F10]'}`}>{p.status === 'published' ? 'منتشر شده' : 'پیش‌نویس'}</span></td>
          <td className="p-3 text-muted">{faDate(p.updatedAt)}</td>
          <td className="flex gap-2 p-3">
            {p.status === 'published' && <Link href={`/products/${p.slug}`} target="_blank" className="flex min-h-10 items-center px-2 text-gold-text">مشاهده</Link>}
            <form action={deleteProductAction}><input type="hidden" name="slug" value={p.slug} /><ConfirmButton message={`محصول «${p.name}» حذف شود؟`} className="min-h-10 px-2 text-red-700">حذف</ConfirmButton></form>
          </td>
        </tr>))}
        {!list.length && <tr><td colSpan={5} className="p-6 text-center text-muted">موردی یافت نشد.</td></tr>}
      </tbody>
    </ListShell>
  );
}
