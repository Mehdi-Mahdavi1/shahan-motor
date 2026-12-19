import Breadcrumb from '@/components/Breadcrumb';
import Faq from '@/components/Faq';
import LeadForm from '@/components/LeadForm';
import { Head, PageTitle, Section } from '@/components/ui';
import { site } from '@/lib/data';
import { meta } from '@/lib/seo';

export const metadata = meta('تماس با ما', 'راه‌های ارتباط با شاهان موتور: تلفن، آدرس و فرم تماس برای مشاوره خرید پمپ شناور و سیم‌پیچی.', '/contact');
const info = [['تلفن تماس', site.phone, true], ['ساعات پاسخ‌گویی', site.hours], ['آدرس', site.address]] as const;
export default function Contact() {
  return (
    <>
      <Breadcrumb items={[{ name: 'تماس با ما' }]} />
      <Section>
        <PageTitle title="تماس با شاهان موتور" text="برای مشاوره‌ی خرید پمپ شناور یا ثبت درخواست سیم‌پیچی با ما در ارتباط باشید." />
        <div className="grid gap-4 md:grid-cols-3">{info.map(([t, v, ltr]) => <div key={t} className="rounded-lg border border-line px-5 py-[18px]"><h2 className="text-sm font-semibold text-muted">{t}</h2><p dir={ltr ? 'ltr' : undefined} className={`mt-1 text-[17px] font-semibold ${ltr ? 'text-right' : ''}`}>{v}</p></div>)}</div>
        <div className="grid gap-5 md:grid-cols-2 md:gap-8">
          <LeadForm title="ارسال پیام" button="ارسال پیام" fields={[['name', 'نام و نام خانوادگی'], ['phone', 'شماره تماس'], ['message', 'پیام شما', true]]} />
          <div className="grid aspect-[16/10] place-items-center rounded-md bg-ph text-[13px] text-muted md:aspect-auto md:min-h-[420px]">نقشه‌ی موقعیت مجموعه</div>
        </div>
      </Section>
      <Section bg="bg-soft"><Head>پرسش‌های پرتکرار</Head><Faq items={[{ q: 'چگونه سفارش ثبت کنم؟', a: 'از طریق تماس تلفنی یا فرم سایت.' }, { q: 'برای سیم‌پیچی چطور اقدام کنم؟', a: 'فرم برآورد رایگان صفحه‌ی خدمات را پر کنید یا تماس بگیرید.' }]} /></Section>
    </>
  );
}
