import Image from 'next/image';
import Link from 'next/link';
import { cats, site } from '@/lib/data';

const L = 'flex min-h-11 items-center text-sm text-[#B9C1D3] transition-colors hover:text-white md:min-h-10';
export default function Footer() {
  return (
    <footer className="bg-navy-3">
      <div className="container-x grid gap-7 py-9 md:grid-cols-[1.4fr_1fr_1fr_1fr] md:gap-12 md:py-12">
        <div className="flex max-w-xs gap-3.5">
          <Image src="/images/emblem.png" alt="" width={60} height={61} className="h-[60px] w-auto" />
          <div><p className="text-lg font-bold text-white">{site.name}</p><p className="mt-1 text-sm leading-8 text-[#B9C1D3]">فروش پمپ شناور و سیم‌پیچی پمپ و الکتروموتور.</p></div>
        </div>
        <div className="grid grid-cols-2 gap-5 md:contents">
          <nav aria-label="محصولات"><h2 className="mb-1.5 text-[15px] font-bold text-white">محصولات</h2>{cats.map((c) => <Link key={c.slug} href={`/products/category/${c.slug}`} className={L}>پمپ {c.name}</Link>)}</nav>
          <nav aria-label="خدمات و مطالب"><h2 className="mb-1.5 text-[15px] font-bold text-white">خدمات و مطالب</h2>
            <Link href="/services/winding" className={L}>سیم‌پیچی</Link><Link href="/blog" className={L}>مقالات</Link><Link href="/about" className={L}>درباره ما</Link><Link href="/contact" className={L}>تماس با ما</Link></nav>
        </div>
        <div><h2 className="mb-1.5 text-[15px] font-bold text-white">تماس</h2><a href={`tel:${site.tel}`} dir="ltr" className={`${L} justify-end md:justify-start`}>{site.phone}</a><p className="text-sm leading-8 text-[#B9C1D3]">{site.address}</p></div>
      </div>
      <p className="border-t border-[#1E2C52] py-4 text-center text-[13px] text-[#9AA3B8]">© [سال] {site.name}</p>
    </footer>
  );
}
