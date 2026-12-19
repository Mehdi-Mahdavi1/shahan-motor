import Breadcrumb from '@/components/Breadcrumb';
import { Band, Cta, Head, Section } from '@/components/ui';
import { meta } from '@/lib/seo';

export const metadata = meta('درباره ما', 'آشنایی با شاهان موتور؛ فروش پمپ شناور و ارائه‌ی خدمات سیم‌پیچی پمپ و الکتروموتور.', '/about');
const vals = [['اصالت و کیفیت', 'عرضه‌ی کالای اصل با ضمانت.'], ['پاسخ‌گویی', 'پشتیبانی و مشاوره در هر مرحله.'], ['تخصص فنی', 'فروش و سیم‌پیچی در یک مجموعه.']];
export default function About() {
  return (
    <>
      <Breadcrumb items={[{ name: 'درباره ما' }]} />
      <Band title="درباره شاهان موتور" text="فروش پمپ شناور و ارائه‌ی خدمات تخصصی سیم‌پیچی" />
      <Section className="lg:!grid lg:grid-cols-[1fr_420px] lg:items-center lg:gap-16">
        <div className="flex flex-col gap-3.5"><h2 className="text-[22px] font-bold md:text-[28px]">داستان ما</h2><p className="text-[15px] leading-[2.1] text-[#3A4358] md:text-base">[تاریخچه و داستان مجموعه: سال تأسیس، مسیر رشد و تخصص‌ها.]</p><p className="text-[15px] leading-[2.1] text-[#3A4358] md:text-base">[توضیح درباره‌ی تعهد به کیفیت، گارانتی و رضایت مشتری.]</p></div>
        <div className="grid aspect-[16/10] place-items-center rounded-md bg-ph text-[13px] text-muted lg:aspect-auto lg:h-[300px]">تصویر مجموعه</div>
      </Section>
      <Section bg="bg-soft"><Head>ارزش‌های ما</Head><div className="grid gap-6 md:grid-cols-3 md:gap-10">{vals.map(([t, d]) => <div key={t} className="border-t-2 border-navy pt-4"><h3 className="text-lg font-bold">{t}</h3><p className="mt-1.5 text-[15px] leading-[2.1] text-muted">{d}</p></div>)}</div></Section>
      <Cta title="نیاز به مشاوره دارید؟" />
    </>
  );
}
