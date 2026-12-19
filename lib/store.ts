import fs from 'node:fs';
import path from 'node:path';
import { seedPosts, seedProducts } from './seed';
import type { Post, Product } from './types';

export const DATA_DIR = process.env.DATA_DIR ?? path.join(process.cwd(), 'data');

function write(file: string, data: unknown) {
  fs.mkdirSync(DATA_DIR, { recursive: true });
  const f = path.join(DATA_DIR, file);
  fs.writeFileSync(f + '.tmp', JSON.stringify(data, null, 2));
  fs.renameSync(f + '.tmp', f);
}
function read<T>(file: string, seed: () => T[]): T[] {
  try { return JSON.parse(fs.readFileSync(path.join(DATA_DIR, file), 'utf8')); }
  catch { const s = seed(); write(file, s); return s; }
}

// ---- products
export const allProducts = () => read<Product>('products.json', seedProducts);
export const getProducts = (cat?: string) => allProducts().filter((p) => p.status === 'published' && (!cat || p.cat === cat));
export const getProduct = (slug: string, draft = false) => allProducts().find((p) => p.slug === slug && (draft || p.status === 'published'));
export function saveProduct(p: Product, oldSlug?: string) {
  const base = allProducts();
  const taken = base.some((x) => x.slug === p.slug && x.slug !== oldSlug);
  if (taken) throw new Error('این نشانی (slug) قبلاً استفاده شده است.');
  const list = base.filter((x) => x.slug !== (oldSlug ?? p.slug));
  write('products.json', [...list, p].sort((a, b) => b.updatedAt.localeCompare(a.updatedAt)));
}
export const deleteProduct = (slug: string) => write('products.json', allProducts().filter((p) => p.slug !== slug));

// ---- posts
export const allPosts = () => read<Post>('posts.json', seedPosts);
export const getPosts = (n?: number) => allPosts().filter((p) => p.status === 'published').sort((a, b) => b.publishedAt.localeCompare(a.publishedAt)).slice(0, n);
export const getPost = (slug: string, draft = false) => allPosts().find((p) => p.slug === slug && (draft || p.status === 'published'));
export function savePost(p: Post, oldSlug?: string) {
  const base = allPosts();
  const taken = base.some((x) => x.slug === p.slug && x.slug !== oldSlug);
  if (taken) throw new Error('این نشانی (slug) قبلاً استفاده شده است.');
  const list = base.filter((x) => x.slug !== (oldSlug ?? p.slug));
  write('posts.json', [...list, p].sort((a, b) => b.publishedAt.localeCompare(a.publishedAt)));
}
export const deletePost = (slug: string) => write('posts.json', allPosts().filter((p) => p.slug !== slug));
