import Image from 'next/image';
import Link from 'next/link';
import Faq from '@/components/Faq';
import Pump from '@/components/Pump';
import { Cta, Dash, Head, LatestPosts, ProductCard, Section, Tabs } from '@/components/ui';
import { cats, faqs } from '@/lib/data';
import { getProducts } from '@/lib/store';
import { meta } from '@/lib/seo';

export const metadata = { ...meta('پمپ شناور | فروش پمپ و سیم‌پیچی – شاهان موتور', 'فروشگاه پمپ شناور خانگی، کشاورزی، صنعتی و فاضلابی به‌همراه خدمات سیم‌پیچی پمپ و الکتروموتور با گارانتی و پشتیبانی.', '/'), title: { absolute: 'پمپ شناور | فروش پمپ و سیم‌پیچی – شاهان موتور' } };

const wedge = { clipPath: 'polygon(0 0,100% 0,calc(100% - 100px) 100%,0 100%)' };
const steps = [['۱', 'ثبت و ارسال پمپ', 'تماس بگیرید یا فرم را پر کنید.'], ['۲', 'عیب‌یابی و برآورد', 'علت خرابی و هزینه، پیش از شروع کار اعلام می‌شود.'], ['۳', 'سیم‌پیچی و تحویل', 'تست زیر بار و تحویل با ضمانت.']];
const why = [['گارانتی و اصالت کالا', 'همه‌ی پمپ‌ها با ضمانت اصالت و خدمات گارانتی فروخته می‌شوند.'], ['فروش و تعمیر، یک‌جا', 'اگر پمپ خراب شد، لازم نیست دنبال تعمیرکار بگردید؛ سیم‌پیچی در همین مجموعه انجام می‌شود.'], ['مشاوره پیش از خرید', 'عمق چاه و مصرف آب را بگویید تا مدل مناسب را رایگان پیشنهاد کنیم.']];

function Sel({ id, label, opts }: { id: string; label: string; opts: string[] }) {
  return <div className="flex flex-1 flex-col gap-1.5"><label htmlFor={id} className="text-[13px] font-medium text-muted">{label}</label><select id={id} name={id} className="field"><option value="">{opts[0]}</option>{opts.slice(1).map((o) => <option key={o}>{o}</option>)}</select></div>;
}

export default function Home() {
  const all = getProducts();
  const best = (all.filter((p) => p.featured).length ? all.filter((p) => p.featured) : all).slice(0, 4);
  return (
    <>
      <section aria-labelledby="h1" className="relative overflow-hidden bg-navy">
        {/* mobile: photo on top with a diagonal edge */}
        <div className="relative h-[230px] lg:hidden" aria-hidden="false">
          <div className="absolute inset-0 bg-gold [clip-path:polygon(0_0,100%_0,100%_94%,0_100%)]" aria-hidden="true" />
          <div className="absolute inset-0 [clip-path:polygon(0_0,100%_0,100%_88%,0_100%)]"><Image src="/images/hero.png" alt="پمپ شناور استیل با شناور زرد در کنار آب" fill priority sizes="100vw" className="object-cover [object-position:42%_50%]" /></div>
        </div>
        {/* desktop: photo bleeds off the left edge with a gold stripe on its diagonal */}
        <div className="hidden lg:block" aria-hidden="true">
          <div className="absolute inset-y-0 left-0 bg-gold" style={{ width: 'calc(54% + 26px)', ...wedge }} />
          <div className="absolute inset-y-0 left-0 w-[54%]" style={wedge}><Image src="/images/hero.png" alt="" fill priority sizes="55vw" className="object-cover [object-position:40%_50%]" /></div>
        </div>
        <div className="container-x relative flex flex-col pb-7 pt-5 lg:h-[520px] lg:justify-center lg:gap-5 lg:py-0">
          <div className="flex flex-col gap-2.5 lg:w-[470px] lg:gap-5">
            <p className="hidden text-sm font-medium text-gold-l lg:block">فروشگاه پمپ شناور و سیم‌پیچی</p>
            <h1 id="h1" className="text-2xl font-bold leading-[1.7] text-white lg:text-[44px] lg:leading-[1.55]">پمپ شناور خانگی، کشاورزی، صنعتی و فاضلابی</h1>
            <p className="text-sm leading-8 text-[#C9CFDC] lg:hidden">گارانتی اصالت کالا · ارسال به سراسر کشور</p>
            <p className="hidden text-[17px] leading-[2.1] text-[#C9CFDC] lg:block">با گارانتی اصالت کالا و ارسال به سراسر کشور. اگر پمپ‌تان خراب شده، سیم‌پیچی هم انجام می‌دهیم.</p>
            <div className="mt-3 flex flex-col items-stretch gap-1 lg:mt-1 lg:flex-row lg:gap-3"><Link href="/products" className="btn">مشاهده محصولات</Link><Link href="/services/winding" className="btn-line-d max-lg:!min-h-11 max-lg:!border-0 max-lg:underline max-lg:decoration-1 max-lg:underline-offset-[5px] max-lg:hover:!bg-transparent max-lg:hover:!text-gold-l">سیم‌پیچی پمپ</Link></div>
          </div>
        </div>
      </section>

      <section aria-label="انتخاب پمپ" className="hidden border-b border-line bg-soft lg:block">
        <form action="/products" className="container-x flex flex-col gap-3 py-5 lg:flex-row lg:items-end lg:gap-4">
          <strong className="text-[17px] font-bold lg:w-[190px] lg:shrink-0 lg:self-center lg:text-base lg:leading-8">پمپ مناسب چاه خود را پیدا کنید</strong>
          <Sel id="use" label="کاربرد" opts={['انتخاب کنید', 'آب‌رسانی خانگی', 'کشاورزی و آبیاری', 'صنعتی', 'فاضلاب و کف‌کش']} />
          <Sel id="depth" label="عمق آب" opts={['انتخاب کنید', 'تا ۲۰ متر', '۲۰ تا ۶۰ متر', 'بیش از ۶۰ متر']} />
          <Sel id="power" label="نوع برق" opts={['انتخاب کنید', 'تک‌فاز', 'سه‌فاز']} />
          <button type="submit" className="btn lg:shrink-0">نمایش پمپ‌ها</button>
        </form>
      </section>

      <Section>
        <Head link="همه محصولات" href="/products">دسته‌بندی محصولات</Head>
        <div className="grid grid-cols-2 gap-3 lg:grid-cols-4 lg:gap-5">
          {cats.map((c) => (
            <Link key={c.slug} href={`/products/category/${c.slug}`} className="card flex flex-col">
              <div className="grid h-40 place-items-center rounded-t-[7px] bg-stage lg:h-[210px]"><Pump i={c.i} s={0.9} label={`پمپ شناور ${c.name}`} /></div>
              <div className="flex flex-col gap-1 px-3.5 pb-4 pt-3 lg:px-[18px] lg:pb-5 lg:pt-4"><h3 className="text-[15px] font-semibold lg:text-[17px]">پمپ شناور {c.name}</h3><span className="text-[13px] text-muted lg:text-sm">مشاهده محصولات</span></div>
            </Link>
          ))}
        </div>
      </Section>

      <Section bg="bg-soft">
        <h2 className="text-[22px] font-bold md:text-[28px]">پرفروش‌ترین‌ها</h2>
        <Tabs items={[{ label: 'همه', href: '/products' }, ...cats.map((c) => ({ label: c.name, href: `/products/category/${c.slug}` }))]} />
        <div className="grid grid-cols-2 gap-3 lg:grid-cols-4 lg:gap-5">{best.map((p) => <ProductCard key={p.slug} p={p} />)}</div>
      </Section>

      <section className="bg-navy">
        <div className="container-x flex flex-col gap-8 py-10 md:gap-10 md:py-16">
          <div className="grid items-center gap-5 lg:grid-cols-[1fr_440px] lg:gap-16">
            <div className="flex flex-col gap-4 md:gap-[18px]">
              <h2 className="text-[22px] font-bold leading-[1.7] text-white md:text-[28px]">سیم‌پیچی پمپ شناور و الکتروموتور</h2>
              <p className="max-w-[560px] text-[15px] leading-[2.1] text-[#C9CFDC] md:text-base">اگر پمپ شما یکی از این نشانه‌ها را دارد، احتمالاً سیم‌پیچ آسیب دیده است. پمپ تک‌فاز و سه‌فاز را بررسی می‌کنیم و پیش از هر کاری هزینه را اعلام می‌کنیم.</p>
              <Dash dark items={['پمپ روشن نمی‌شود', 'موتور زود داغ می‌کند', 'فشار و قدرت آب کم شده', 'بوی سوختگی می‌دهد']} />
              <div className="mt-1.5 flex flex-col gap-3 md:flex-row md:items-center md:gap-6"><Link href="/services/winding" className="btn">درخواست برآورد رایگان</Link><a href="tel:+982112345678" dir="ltr" className="btn-line-d md:!border-0 md:!px-0 md:underline md:underline-offset-[5px] md:hover:!bg-transparent md:hover:!text-gold-l">021-12345678</a></div>
            </div>
            <div className="grid aspect-[16/10] place-items-center rounded-md bg-navy-4 text-[13px] text-[#B9C1D3] lg:aspect-auto lg:h-80">تصویر کارگاه سیم‌پیچی</div>
          </div>
          <ol className="flex flex-col gap-4 border-t border-[#34456B] pt-6 md:flex-row md:gap-0">
            {steps.map(([n, t, d]) => <li key={n} className="border-r-2 border-gold-l pr-3.5 md:flex-1 md:border-r-0 md:border-s md:border-[#34456B] md:px-5"><span className="text-[13px] font-semibold text-gold-l md:text-sm">مرحله {n}</span><h3 className="text-base font-semibold text-white md:text-[17px]">{t}</h3><p className="text-sm leading-8 text-[#B9C1D3]">{d}</p></li>)}
          </ol>
        </div>
      </section>

      <Section>
        <Head>چرا شاهان موتور</Head>
        <div className="grid gap-6 md:grid-cols-3 md:gap-10">{why.map(([t, d]) => <div key={t} className="border-t-2 border-navy pt-4"><h3 className="text-[17px] font-bold md:text-lg">{t}</h3><p className="mt-1.5 text-[15px] leading-[2.1] text-muted">{d}</p></div>)}</div>
      </Section>
      <LatestPosts />
      <Section><Head>پرسش‌های متداول</Head><Faq items={faqs.home} /></Section>
      <Cta title="برای انتخاب پمپ یا ثبت سیم‌پیچی تماس بگیرید" />
    </>
  );
}
