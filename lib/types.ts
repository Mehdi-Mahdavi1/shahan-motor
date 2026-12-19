export type Status = 'published' | 'draft';

export type Product = {
  slug: string; name: string; cat: string; price?: number;
  short: string; description: string;
  power: string; voltage: string; head: string; flow: string; water: string; material: string; warranty: string;
  images: string[]; featured: boolean; status: Status;
  seoTitle: string; metaDescription: string; updatedAt: string;
};

export type Post = {
  slug: string; title: string; cat: string; excerpt: string; content: string;
  cover: string; coverAlt: string; author: string;
  publishedAt: string; updatedAt: string; status: Status;
  seoTitle: string; metaDescription: string; faq: string;
};

export const specFields: [keyof Product, string][] = [
  ['power', 'توان موتور'], ['voltage', 'ولتاژ و فاز'], ['head', 'حداکثر ارتفاع پمپاژ'], ['flow', 'حداکثر دبی'],
  ['water', 'نوع آب'], ['material', 'جنس بدنه'], ['warranty', 'گارانتی'],
];
export const postCats = ['راهنمای خرید', 'تعمیر و سیم‌پیچی', 'آموزشی'];
