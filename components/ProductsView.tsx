import Link from 'next/link';
import Breadcrumb from './Breadcrumb';
import Faq from './Faq';
import { Cta, Head, PageTitle, ProductCard, Section, Tabs } from './ui';
import { cats, faqs } from '@/lib/data';
import { getProducts } from '@/lib/store';

export default function ProductsView({ title, intro, cat, crumb }: { title: string; intro: string; cat?: string; crumb: { name: string; href?: string }[] }) {
  const list = getProducts(cat);
  const tabs = [{ label: 'همه', href: '/products' }, ...cats.map((c) => ({ label: c.name, href: `/products/category/${c.slug}` }))];
  const link = (on: boolean) => `flex min-h-11 items-center text-[15px] ${on ? 'font-bold' : ''}`;
  return (
    <>
      <Breadcrumb items={crumb} />
      <Section>
        <PageTitle title={title} text={intro} />
        <div className="flex items-start gap-7">
          <aside aria-label="فیلتر محصولات" className="hidden w-[250px] shrink-0 flex-col gap-5 lg:flex">
            <div className="card p-[18px] hover:!border-line"><h2 className="mb-2 text-base font-bold">دسته‌بندی</h2>
              <Link href="/products" className={link(!cat)}>همه محصولات</Link>
              {cats.map((c) => <Link key={c.slug} href={`/products/category/${c.slug}`} className={link(cat === c.slug)}>پمپ شناور {c.name}</Link>)}</div>
            <div className="card p-[18px] hover:!border-line"><h2 className="mb-2 text-base font-bold">توان موتور</h2>
              {[1, 2, 3].map((n) => <label key={n} className="flex min-h-11 items-center gap-2.5 text-[15px]"><input type="checkbox" className="size-5" />[توان {n.toLocaleString('fa-IR')}]</label>)}</div>
            <div className="rounded-lg bg-navy p-[18px]"><h2 className="text-base font-bold text-white">راهنمای انتخاب پمپ</h2><p className="mb-1 mt-1.5 text-sm leading-8 text-[#C9CFDC]">برای انتخاب مدل مناسب مقاله‌ی راهنما را بخوانید.</p><Link href="/blog/choosing-submersible-pump" className="lk flex min-h-11 items-center text-sm text-gold-l">مطالعه مقاله</Link></div>
          </aside>
          <div className="flex min-w-0 flex-1 flex-col gap-[18px] md:gap-6">
            <div className="lg:hidden"><Tabs items={tabs} active={cat ? cats.findIndex((c) => c.slug === cat) + 1 : 0} /></div>
            <p className="text-sm text-muted">نمایش {list.length.toLocaleString('fa-IR')} محصول</p>
            <div className="grid grid-cols-2 gap-3 lg:grid-cols-3 lg:gap-5">{list.map((p) => <ProductCard key={p.slug} p={p} />)}</div>
            <section className="flex max-w-[880px] flex-col gap-2.5">
              <h2 className="text-xl font-bold md:text-2xl">راهنمای خرید پمپ شناور</h2>
              <p className="text-[15px] leading-[2.1] text-[#3A4358] md:text-base">[متن سئوشده و یکتا درباره انواع پمپ شناور، کاربردها و معیارهای خرید.]</p>
              <h3 className="mt-1.5 text-[17px] font-semibold md:text-lg">چگونه پمپ مناسب را انتخاب کنیم؟</h3>
              <p className="text-[15px] leading-[2.1] text-[#3A4358] md:text-base">عمق آب، دبی، ارتفاع پمپاژ و نوع آب مهم‌ترین معیارها هستند. [لینک به مقاله راهنمای خرید.]</p>
            </section>
          </div>
        </div>
      </Section>
      <Section bg="bg-soft"><Head>پرسش‌های متداول خرید</Head><Faq items={faqs.products} /></Section>
      <Cta title="برای انتخاب پمپ یا ثبت سیم‌پیچی تماس بگیرید" />
    </>
  );
}
