import Breadcrumb from '@/components/Breadcrumb';
import Faq from '@/components/Faq';
import JsonLd from '@/components/JsonLd';
import LeadForm from '@/components/LeadForm';
import { Dash, Head, Section } from '@/components/ui';
import { faqs, services, site, steps } from '@/lib/data';
import { abs, meta } from '@/lib/seo';

export const metadata = meta('خدمات سیم‌پیچی پمپ شناور و الکتروموتور', 'سیم‌پیچی تخصصی پمپ شناور و الکتروموتور تک‌فاز و سه‌فاز با عیب‌یابی دقیق، برآورد شفاف و تست نهایی.', '/services/winding');
const wedge = { clipPath: 'polygon(0 0,100% 0,calc(100% - 90px) 100%,0 100%)' };
const why = [['کیفیت قابل اعتماد', 'مواد مناسب و رعایت استاندارد در هر مرحله.'], ['برآورد شفاف', 'هزینه پیش از شروع کار اعلام می‌شود.'], ['فروش و تعمیر، یک‌جا', 'پمپ و سیم‌پیچی در یک مجموعه.']];

export default function Winding() {
  return (
    <>
      <Breadcrumb items={[{ name: 'خدمات', href: '/services/winding' }, { name: 'سیم‌پیچی' }]} />
      <section className="relative overflow-hidden bg-navy">
        <div className="hidden lg:block" aria-hidden="true">
          <div className="absolute inset-y-0 left-0 bg-gold" style={{ width: 'calc(46% + 26px)', ...wedge }} />
          <div className="absolute inset-y-0 left-0 grid w-[46%] place-items-center bg-navy-4 text-[13px] text-[#B9C1D3]" style={wedge}>تصویر کارگاه سیم‌پیچی</div>
        </div>
        <div className="container-x relative flex flex-col gap-3.5 py-8 lg:h-[400px] lg:justify-center lg:py-0">
          <div className="flex flex-col gap-3.5 lg:w-[540px] lg:gap-[18px]">
            <h1 className="text-[26px] font-bold leading-[1.6] text-white lg:text-[40px] lg:leading-[1.55]">سیم‌پیچی پمپ شناور و الکتروموتور</h1>
            <p className="text-[15px] leading-[2.1] text-[#C9CFDC] lg:text-[17px]">عیب‌یابی دقیق، سیم‌پیچی استاندارد و تست نهایی؛ هزینه پیش از شروع کار اعلام می‌شود.</p>
            <div className="mt-1.5 flex flex-col gap-3 lg:flex-row"><a href="#request" className="btn">درخواست برآورد رایگان</a><a href={`tel:${site.tel}`} dir="ltr" className="btn-line-d">{site.phone}</a></div>
          </div>
        </div>
      </section>

      <Section className="lg:!grid lg:grid-cols-[1fr_1.2fr] lg:gap-[72px]">
        <div className="flex flex-col gap-3.5">
          <h2 className="text-[22px] font-bold leading-[1.6] md:text-[28px]">چه زمانی سیم‌پیچی لازم است؟</h2>
          <p className="text-[15px] leading-[2.1] text-[#3A4358] md:text-base">اگر پمپ یکی از این نشانه‌ها را دارد، احتمالاً سیم‌پیچ آسیب دیده است:</p>
          <Dash items={['پمپ روشن نمی‌شود', 'موتور زود داغ می‌کند', 'فشار و قدرت آب کم شده', 'بوی سوختگی می‌دهد']} />
        </div>
        <div><h2 className="border-b border-line pb-3 text-lg font-bold md:text-[22px]">خدمات ما</h2>
          <ul>{services.map((s) => <li key={s.t} className="border-b border-line py-4"><h3 className="text-[17px] font-semibold">{s.t}</h3><p className="mt-0.5 text-sm text-muted">{s.d}</p></li>)}</ul></div>
      </Section>

      <Section bg="bg-soft"><Head>مراحل انجام کار</Head>
        <ol className="flex flex-col gap-[18px] md:flex-row md:gap-0">
          {steps.map((s, i) => <li key={s.t} className="border-r-2 border-gold pr-3.5 md:flex-1 md:border-r-0 md:border-s md:border-line md:px-5"><span className="text-sm font-semibold text-gold-d">مرحله {(i + 1).toLocaleString('fa-IR')}</span><h3 className="text-[17px] font-semibold leading-8">{s.t}</h3><p className="text-sm leading-8 text-muted">{s.d}</p></li>)}
        </ol></Section>
      <Section><Head>چرا شاهان موتور</Head><div className="grid gap-6 md:grid-cols-3 md:gap-10">{why.map(([t, d]) => <div key={t} className="border-t-2 border-navy pt-4"><h3 className="text-lg font-bold">{t}</h3><p className="mt-1.5 text-[15px] leading-[2.1] text-muted">{d}</p></div>)}</div></Section>
      <Section bg="bg-soft"><Head>پرسش‌های متداول سیم‌پیچی</Head><Faq items={faqs.winding} /></Section>
      <section id="request"><div className="container-x sec grid items-start gap-5 md:gap-16 lg:grid-cols-2">
        <div className="flex flex-col gap-3"><h2 className="text-[22px] font-bold md:text-[28px]">درخواست برآورد رایگان</h2><p className="text-[15px] leading-[2.1] text-muted">فرم را پر کنید تا کارشناس ما برای عیب‌یابی و اعلام هزینه تماس بگیرد.</p></div>
        <LeadForm button="ارسال درخواست" fields={[['name', 'نام و نام خانوادگی'], ['phone', 'شماره تماس'], ['model', 'نوع و مدل پمپ یا موتور'], ['message', 'توضیحات خرابی', true]]} />
      </div></section>
      <JsonLd data={{ '@context': 'https://schema.org', '@type': 'Service', name: 'سیم‌پیچی پمپ شناور و الکتروموتور', serviceType: 'سیم‌پیچی', provider: { '@type': 'LocalBusiness', name: site.name, url: site.url }, areaServed: 'IR', url: abs('/services/winding') }} />
    </>
  );
}
