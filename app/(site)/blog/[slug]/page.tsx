import { notFound } from 'next/navigation';
import Link from 'next/link';
import Breadcrumb from '@/components/Breadcrumb';
import Faq from '@/components/Faq';
import JsonLd from '@/components/JsonLd';
import Markdown, { headings } from '@/components/Markdown';
import { Cta, LatestPosts } from '@/components/ui';
import { site } from '@/lib/data';
import { faDate, parseFaq } from '@/lib/format';
import { abs, meta } from '@/lib/seo';
import { getPost, getPosts } from '@/lib/store';

type P = { params: Promise<{ slug: string }> };
export const generateStaticParams = () => getPosts().map((p) => ({ slug: p.slug }));
export async function generateMetadata({ params }: P) {
  const { slug } = await params;
  const p = getPost(slug);
  if (!p) return {};
  const title = p.seoTitle || p.title, description = p.metaDescription || p.excerpt;
  return meta(title, description, `/blog/${p.slug}`, { openGraph: { type: 'article', title, description, url: `/blog/${p.slug}`, locale: 'fa_IR', publishedTime: p.publishedAt, modifiedTime: p.updatedAt, images: p.cover ? [p.cover] : ['/images/emblem.png'] } });
}
export default async function Post({ params }: P) {
  const { slug } = await params;
  const post = getPost(slug);
  if (!post) notFound();
  const faq = parseFaq(post.faq);
  const toc = [...headings(post.content).map((h) => [h.id, h.text]), ...(faq.length ? [['faq', 'پرسش‌های متداول']] : [])];
  return (
    <>
      <Breadcrumb items={[{ name: 'مقالات', href: '/blog' }, { name: post.cat }, { name: post.title }]} />
      <header className="container-x flex flex-col gap-3 pb-2 pt-8 md:pt-9">
        <span className="text-[13px] font-semibold text-gold-d">{post.cat}</span>
        <h1 className="max-w-4xl text-[26px] font-bold leading-[1.7] md:text-[34px]">{post.title}</h1>
        <p className="text-[13px] leading-8 text-[#5A6378] md:text-sm">{post.author && <>نویسنده: {post.author} · </>}انتشار: <time dateTime={post.publishedAt}>{faDate(post.publishedAt)}</time> · به‌روزرسانی: <time dateTime={post.updatedAt}>{faDate(post.updatedAt)}</time></p>
      </header>
      <div className="container-x flex flex-col gap-6 pb-12 pt-4 lg:flex-row lg:items-start lg:gap-9 lg:pb-16">
        <article className="flex min-w-0 flex-1 flex-col gap-5 lg:gap-[22px]">
          {post.cover && <img src={post.cover} alt={post.coverAlt} className="aspect-[16/10] w-full rounded-md object-cover lg:aspect-[16/8]" />}
          {post.excerpt && <p className="text-[15px] leading-[2.1] text-[#3C465C] md:text-base">{post.excerpt}</p>}
          <Markdown content={post.content} />
          <div className="border-r-[3px] border-gold bg-soft px-5 py-4 text-[15px] leading-8 text-[#3A4358]"><strong>نکته:</strong> اگر مطمئن نیستید، مشخصات چاه را برای <Link href="/contact" className="lk">مشاوره رایگان</Link> بفرستید.</div>
          {faq.length > 0 && <section className="flex flex-col gap-2.5"><h2 id="faq" className="scroll-mt-24 text-xl font-bold md:text-2xl">پرسش‌های متداول</h2><Faq items={faq} /></section>}
        </article>
        <aside className="flex flex-col gap-5 lg:sticky lg:top-28 lg:w-[300px] lg:shrink-0">
          {toc.length > 0 && <nav aria-label="فهرست مطالب" className="rounded-lg border border-line bg-soft p-4 lg:bg-white lg:p-5"><h2 className="mb-1 text-base font-bold">فهرست مطالب</h2>
            <ol className="flex flex-col">{toc.map(([id, h]) => <li key={id}><a href={`#${id}`} className="flex min-h-11 items-center text-sm text-[#3A4358] hover:text-gold-d">{h}</a></li>)}</ol>
          </nav>}
          <div className="flex flex-col gap-2.5 rounded-lg bg-navy p-5"><h2 className="text-[17px] font-bold text-white">مشاوره رایگان انتخاب پمپ</h2><p className="text-sm leading-8 text-[#C9CFDC]">مشخصات چاه را بگویید تا مدل مناسب را پیشنهاد دهیم.</p><Link href="/contact" className="btn">تماس با کارشناس</Link></div>
        </aside>
      </div>
      <LatestPosts />
      <Cta title="پمپ مناسب خود را پیدا کنید" text="مشاهده انواع پمپ شناور با گارانتی معتبر." label="مشاهده محصولات" href="/products" />
      <JsonLd data={{ '@context': 'https://schema.org', '@type': 'BlogPosting', headline: post.title, description: post.metaDescription || post.excerpt, mainEntityOfPage: abs(`/blog/${post.slug}`), datePublished: post.publishedAt, dateModified: post.updatedAt, inLanguage: 'fa-IR', image: post.cover ? [abs(post.cover)] : undefined, author: { '@type': 'Organization', name: post.author || site.name }, publisher: { '@type': 'Organization', name: site.name, logo: { '@type': 'ImageObject', url: abs('/images/emblem.png') } } }} />
    </>
  );
}
