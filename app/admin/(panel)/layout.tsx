import Image from 'next/image';
import Link from 'next/link';
import { logoutAction } from '@/app/admin/actions';
import { requireAdmin } from '@/lib/auth';

export const dynamic = 'force-dynamic';
const links = [['/admin', 'داشبورد'], ['/admin/products', 'محصولات'], ['/admin/posts', 'مقالات']];

export default async function Panel({ children }: { children: React.ReactNode }) {
  await requireAdmin();
  return (
    <div className="flex min-h-screen flex-col md:flex-row">
      <aside className="flex shrink-0 flex-col gap-4 bg-navy p-4 text-white md:w-60">
        <div className="flex items-center gap-3"><Image src="/images/emblem.png" alt="" width={40} height={41} /><span className="font-extrabold">پنل شاهان موتور</span></div>
        <nav aria-label="منوی مدیریت" className="flex gap-1 overflow-x-auto md:flex-col">
          {links.map(([h, t]) => <Link key={h} href={h} className="flex min-h-11 items-center whitespace-nowrap rounded-xl px-4 hover:bg-navy-2">{t}</Link>)}
          <Link href="/" target="_blank" className="flex min-h-11 items-center whitespace-nowrap rounded-xl px-4 text-gold-light hover:bg-navy-2">مشاهده سایت ↗</Link>
        </nav>
        <form action={logoutAction} className="md:mt-auto"><button className="min-h-11 w-full rounded-xl border border-[#26396A] px-4 text-start hover:bg-navy-2">خروج</button></form>
      </aside>
      <main className="min-w-0 flex-1 p-4 md:p-8">{children}</main>
    </div>
  );
}
