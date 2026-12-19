'use client';
import { useActionState } from 'react';
import Link from 'next/link';
import { savePostAction } from '@/app/admin/actions';
import { postCats, type Post } from '@/lib/types';
import { Counted, ImageField, Row } from './fields';

const empty: Post = { slug: '', title: '', cat: postCats[0], excerpt: '', content: '', cover: '', coverAlt: '', author: '', publishedAt: '', updatedAt: '', status: 'draft', seoTitle: '', metaDescription: '', faq: '' };

export default function PostForm({ post }: { post?: Post }) {
  const p = post ?? empty;
  const [state, action, pending] = useActionState(savePostAction.bind(null, post?.slug ?? ''), undefined, post ? `/admin/posts/${post.slug}` : '/admin/posts/new');
  return (
    <form action={action} className="flex max-w-4xl flex-col gap-6">
      {state?.error && <p role="alert" className="rounded-xl bg-red-50 p-4 text-sm text-red-800">{state.error}</p>}
      <fieldset className="card flex flex-col gap-4 p-5"><legend className="px-2 font-bold">محتوای مقاله</legend>
        <Row label="عنوان مقاله (H1)"><input name="title" defaultValue={p.title} required className="field" /></Row>
        <div className="grid gap-4 md:grid-cols-3">
          <Row label="نشانی (slug)" hint="انگلیسی و با خط تیره؛ مثل choosing-submersible-pump"><input name="slug" defaultValue={p.slug} required dir="ltr" className="field" /></Row>
          <Row label="دسته‌بندی"><select name="cat" defaultValue={p.cat} className="field">{postCats.map((c) => <option key={c}>{c}</option>)}</select></Row>
          <Row label="نویسنده"><input name="author" defaultValue={p.author} className="field" /></Row>
        </div>
        <Row label="چکیده" hint="در لیست مقالات و مقدمه‌ی صفحه نمایش داده می‌شود"><textarea name="excerpt" defaultValue={p.excerpt} rows={2} className="field min-h-20 py-3" /></Row>
        <Row label="متن مقاله" hint="«## عنوان بخش» (در فهرست مطالب می‌آید)، «### زیرعنوان»، «- مورد»، [متن](/آدرس) برای لینک داخلی، **پررنگ**، ![توضیح تصویر](/uploads/…)، جدول با | ... |؛ پاراگراف‌ها را با یک خط خالی جدا کنید.">
          <textarea name="content" defaultValue={p.content} rows={22} className="field py-3 leading-8" />
        </Row>
        <Row label="پرسش‌های متداول" hint="هر پرسش در یک بلوک: خط اول پرسش، خط بعد پاسخ؛ بلوک‌ها با خط خالی جدا شوند. برای نتیجه‌ی غنی (FAQ) در گوگل استفاده می‌شود."><textarea name="faq" defaultValue={p.faq} rows={7} className="field py-3 leading-8" /></Row>
      </fieldset>
      <fieldset className="card flex flex-col gap-4 p-5"><legend className="px-2 font-bold">تصویر شاخص</legend>
        <ImageField name="cover" label="تصویر شاخص" initial={p.cover ? [p.cover] : []} />
        <Row label="متن جایگزین تصویر (alt)" hint="تصویر را توصیف کنید؛ برای سئو و دسترسی‌پذیری لازم است"><input name="coverAlt" defaultValue={p.coverAlt} className="field" /></Row>
      </fieldset>
      <fieldset className="card flex flex-col gap-4 p-5"><legend className="px-2 font-bold">سئو</legend>
        <Counted name="seoTitle" label="عنوان سئو (title)" defaultValue={p.seoTitle} max={60} hint="خالی = همان عنوان مقاله" />
        <Counted name="metaDescription" label="توضیحات متا (meta description)" defaultValue={p.metaDescription} max={160} area hint="خالی = چکیده‌ی مقاله" />
      </fieldset>
      <fieldset className="card flex flex-wrap items-end gap-6 p-5"><legend className="px-2 font-bold">انتشار</legend>
        <Row label="وضعیت"><select name="status" defaultValue={p.status} className="field min-w-40"><option value="published">منتشر شده</option><option value="draft">پیش‌نویس</option></select></Row>
        <Row label="تاریخ انتشار"><input type="date" name="publishedAt" defaultValue={p.publishedAt} className="field" /></Row>
      </fieldset>
      <div className="flex gap-3"><button disabled={pending} className="btn-gold disabled:opacity-60">{pending ? 'در حال ذخیره…' : 'ذخیره مقاله'}</button><Link href="/admin/posts" className="btn-outline">انصراف</Link></div>
    </form>
  );
}
