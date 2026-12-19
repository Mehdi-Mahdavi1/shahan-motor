import { cats, posts as oldPosts, products as oldProducts } from './data';
import type { Post, Product } from './types';

const now = new Date().toISOString();

export const seedProducts = (): Product[] =>
  oldProducts.map((p, n) => ({
    slug: p.slug, name: p.name, cat: p.cat, price: undefined,
    short: '[توضیح کوتاه ۲ تا ۳ خطی درباره کاربرد و مزیت اصلی پمپ.]',
    description: '[متن معرفی یکتا و کامل محصول: کاربرد، ساختار، مزایا و نکات نصب؛ با لینک داخلی به مقالات مرتبط.]',
    power: '[مقدار]', voltage: '[مقدار]', head: '[مقدار]', flow: '[مقدار]', water: '[مقدار]', material: '[مقدار]', warranty: '[مقدار]',
    images: [], featured: n % 2 === 0, status: 'published', seoTitle: '', metaDescription: '', updatedAt: now,
  }));

const table = `| نوع | کاربرد | توان رایج |\n| --- | --- | --- |\n| خانگی | آب‌رسانی چاه و مصارف منزل | [مقدار] |\n| کشاورزی | آبیاری و باغ | [مقدار] |\n| صنعتی | کارگاه و کارخانه | [مقدار] |\n| فاضلابی | فاضلاب و آب آلوده | [مقدار] |`;

export const seedPosts = (): Post[] =>
  oldPosts.map((p, n) => ({
    slug: p.slug, title: p.title, cat: p.cat, excerpt: p.excerpt,
    content: p.sections.map((s) => `## ${s.h}\n\n${s.p}`).join('\n\n') + (n === 0 ? `\n\n## مقایسه انواع پمپ شناور\n\n${table}` : ''),
    cover: '', coverAlt: '', author: '[نام نویسنده]',
    publishedAt: `2026-01-0${n + 1}`, updatedAt: now, status: 'published', seoTitle: '', metaDescription: '',
    faq: n === 0 ? 'بهترین پمپ برای چاه عمیق کدام است؟\nپمپ شناور چاه عمیق با ارتفاع پمپاژ مناسب؛ مدل دقیق به عمق چاه بستگی دارد.\n\nآیا پمپ سوخته قابل سیم‌پیچی است؟\nدر بیشتر موارد بله؛ برای جزئیات به صفحه خدمات سیم‌پیچی مراجعه کنید.' : '',
  }));
void cats;
