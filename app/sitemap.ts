import type { MetadataRoute } from 'next';
import { cats, site } from '@/lib/data';
import { getPosts, getProducts } from '@/lib/store';

export const dynamic = 'force-dynamic';
export default function sitemap(): MetadataRoute.Sitemap {
  const u = (p: string, priority = 0.7, d?: string) => ({ url: `${site.url}${p}`, lastModified: d ? new Date(d) : new Date(), priority });
  return [
    u('/', 1), u('/products', 0.9), u('/services/winding', 0.9), u('/blog', 0.8), u('/about', 0.5), u('/contact', 0.6),
    ...cats.map((c) => u(`/products/category/${c.slug}`, 0.8)),
    ...getProducts().map((p) => u(`/products/${p.slug}`, 0.7, p.updatedAt)),
    ...getPosts().map((p) => u(`/blog/${p.slug}`, 0.7, p.updatedAt)),
  ];
}
