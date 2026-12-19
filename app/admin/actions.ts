'use server';
import { cookies, headers } from 'next/headers';
import { redirect } from 'next/navigation';
import { revalidatePath } from 'next/cache';
import { COOKIE, authConfigured, makeToken, passwordOk, requireAdmin } from '@/lib/auth';
import { cats } from '@/lib/data';
import { toLatinDigits } from '@/lib/format';
import { deletePost, deleteProduct, getPost, getProduct, savePost, saveProduct } from '@/lib/store';
import { postCats, type Post, type Product } from '@/lib/types';

export type FormState = { error?: string } | undefined;
const SLUG = /^[a-z0-9]+(?:-[a-z0-9]+)*$/;
const tries = new Map<string, number[]>();
const refresh = () => revalidatePath('/', 'layout');

export async function loginAction(_: FormState, fd: FormData): Promise<FormState> {
  if (!authConfigured()) return { error: 'متغیرهای ADMIN_PASSWORD و SESSION_SECRET تنظیم نشده‌اند.' };
  const hd = await headers();
  const ip = hd.get('x-forwarded-for')?.split(',')[0] ?? 'local';
  const https = (hd.get('origin') ?? '').startsWith('https://') || hd.get('x-forwarded-proto') === 'https';
  const recent = (tries.get(ip) ?? []).filter((t) => Date.now() - t < 60_000);
  if (recent.length >= 5) return { error: 'تعداد تلاش‌ها زیاد است. یک دقیقه بعد دوباره امتحان کنید.' };
  if (!passwordOk(String(fd.get('password') ?? ''))) { tries.set(ip, [...recent, Date.now()]); return { error: 'رمز عبور نادرست است.' }; }
  (await cookies()).set(COOKIE, makeToken(), { httpOnly: true, sameSite: 'lax', secure: https, path: '/', maxAge: 7 * 86400 });
  redirect('/admin');
}
export async function logoutAction() { (await cookies()).delete(COOKIE); redirect('/admin/login'); }

const s = (fd: FormData, k: string) => String(fd.get(k) ?? '').trim();

export async function saveProductAction(oldSlug: string, _: FormState, fd: FormData): Promise<FormState> {
  await requireAdmin();
  const slug = s(fd, 'slug').toLowerCase();
  if (!s(fd, 'name')) return { error: 'نام محصول را وارد کنید.' };
  if (!SLUG.test(slug)) return { error: 'نشانی (slug) فقط می‌تواند شامل حروف کوچک انگلیسی، عدد و خط تیره باشد.' };
  if (!cats.some((c) => c.slug === s(fd, 'cat'))) return { error: 'دسته‌بندی نامعتبر است.' };
  const price = Number(toLatinDigits(s(fd, 'price')).replace(/[^\d]/g, '')) || undefined;
  const p: Product = {
    slug, name: s(fd, 'name'), cat: s(fd, 'cat'), price, short: s(fd, 'short'), description: s(fd, 'description'),
    power: s(fd, 'power'), voltage: s(fd, 'voltage'), head: s(fd, 'head'), flow: s(fd, 'flow'), water: s(fd, 'water'), material: s(fd, 'material'), warranty: s(fd, 'warranty'),
    images: s(fd, 'images').split('\n').map((x) => x.trim()).filter((x) => x.startsWith('/uploads/')),
    featured: fd.get('featured') === 'on', status: s(fd, 'status') === 'draft' ? 'draft' : 'published',
    seoTitle: s(fd, 'seoTitle'), metaDescription: s(fd, 'metaDescription'), updatedAt: new Date().toISOString(),
  };
  try { saveProduct(p, oldSlug || undefined); } catch (e) { return { error: (e as Error).message }; }
  refresh();
  redirect('/admin/products?saved=1');
}
export async function deleteProductAction(fd: FormData) {
  await requireAdmin();
  const slug = s(fd, 'slug'); if (getProduct(slug, true)) deleteProduct(slug);
  refresh(); redirect('/admin/products?deleted=1');
}

export async function savePostAction(oldSlug: string, _: FormState, fd: FormData): Promise<FormState> {
  await requireAdmin();
  const slug = s(fd, 'slug').toLowerCase();
  if (!s(fd, 'title')) return { error: 'عنوان مقاله را وارد کنید.' };
  if (!SLUG.test(slug)) return { error: 'نشانی (slug) فقط می‌تواند شامل حروف کوچک انگلیسی، عدد و خط تیره باشد.' };
  if (!postCats.includes(s(fd, 'cat'))) return { error: 'دسته‌بندی نامعتبر است.' };
  const cover = s(fd, 'cover');
  const p: Post = {
    slug, title: s(fd, 'title'), cat: s(fd, 'cat'), excerpt: s(fd, 'excerpt'), content: String(fd.get('content') ?? '').replace(/\r/g, '').trim(),
    cover: cover.startsWith('/uploads/') ? cover : '', coverAlt: s(fd, 'coverAlt'), author: s(fd, 'author'),
    publishedAt: s(fd, 'publishedAt') || new Date().toISOString().slice(0, 10), updatedAt: new Date().toISOString(),
    status: s(fd, 'status') === 'draft' ? 'draft' : 'published', seoTitle: s(fd, 'seoTitle'), metaDescription: s(fd, 'metaDescription'),
    faq: String(fd.get('faq') ?? '').replace(/\r/g, '').trim(),
  };
  try { savePost(p, oldSlug || undefined); } catch (e) { return { error: (e as Error).message }; }
  refresh();
  redirect('/admin/posts?saved=1');
}
export async function deletePostAction(fd: FormData) {
  await requireAdmin();
  const slug = s(fd, 'slug'); if (getPost(slug, true)) deletePost(slug);
  refresh(); redirect('/admin/posts?deleted=1');
}
