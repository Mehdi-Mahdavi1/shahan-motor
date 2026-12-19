import Link from 'next/link';
import Breadcrumb from '@/components/Breadcrumb';
import { Cta, PageTitle, PostCard, Section, Tabs } from '@/components/ui';
import { faDate } from '@/lib/format';
import { getPosts } from '@/lib/store';
import { meta } from '@/lib/seo';
import { postCats } from '@/lib/types';

export const metadata = meta('مقالات پمپ شناور | راهنمای خرید و سیم‌پیچی', 'مقالات آموزشی درباره‌ی انتخاب، نگهداری، تعمیر و سیم‌پیچی پمپ شناور به قلم کارشناسان شاهان موتور.', '/blog');
export default function Blog() {
  const posts = getPosts();
  const f = posts[0];
  return (
    <>
      <Breadcrumb items={[{ name: 'مقالات' }]} />
      <Section>
        <PageTitle title="مقالات و راهنمای پمپ شناور" text="راهنمای خرید، نگهداری، تعمیر و سیم‌پیچی پمپ شناور." />
        {f && (
          <article className="card overflow-hidden md:flex">
            {f.cover ? <img src={f.cover} alt={f.coverAlt} className="aspect-[16/10] w-full object-cover md:aspect-auto md:min-h-[340px] md:w-[52%]" /> : <div className="grid aspect-[16/10] place-items-center bg-ph text-[13px] text-muted md:aspect-auto md:min-h-[340px] md:w-[52%]">تصویر مقاله‌ی ویژه</div>}
            <div className="flex flex-1 flex-col justify-center gap-2.5 p-[18px] md:p-9">
              <span className="text-[13px] font-semibold text-gold-d">مقاله‌ی ویژه · {f.cat} · {faDate(f.publishedAt)}</span>
              <h2 className="text-xl font-bold leading-9 md:text-[26px] md:leading-[1.8]"><Link href={`/blog/${f.slug}`}>{f.title}</Link></h2>
              <p className="text-[15px] leading-8 text-muted">{f.excerpt}</p>
              <Link href={`/blog/${f.slug}`} className="lk flex min-h-11 items-center">ادامه‌ی مطلب</Link>
            </div>
          </article>
        )}
        <Tabs items={[{ label: 'همه مقالات', href: '/blog' }, ...postCats.map((c) => ({ label: c, href: '/blog' }))]} />
        <div className="grid gap-4 md:grid-cols-3 md:gap-5">{posts.map((p) => <PostCard key={p.slug} post={p} />)}</div>
      </Section>
      <Cta title="سؤالی دارید؟" />
    </>
  );
}
