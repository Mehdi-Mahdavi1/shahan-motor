'use client';
import { useActionState } from 'react';
import Link from 'next/link';
import { saveProductAction } from '@/app/admin/actions';
import { cats } from '@/lib/data';
import { specFields, type Product } from '@/lib/types';
import { Counted, ImageField, Row } from './fields';

const empty: Product = { slug: '', name: '', cat: 'home', short: '', description: '', power: '', voltage: '', head: '', flow: '', water: '', material: '', warranty: '', images: [], featured: false, status: 'published', seoTitle: '', metaDescription: '', updatedAt: '' };

export default function ProductForm({ product }: { product?: Product }) {
  const p = product ?? empty;
  const [state, action, pending] = useActionState(saveProductAction.bind(null, product?.slug ?? ''), undefined, product ? `/admin/products/${product.slug}` : '/admin/products/new');
  return (
    <form action={action} className="flex max-w-4xl flex-col gap-6">
      {state?.error && <p role="alert" className="rounded-xl bg-red-50 p-4 text-sm text-red-800">{state.error}</p>}
      <fieldset className="card flex flex-col gap-4 p-5"><legend className="px-2 font-bold">اطلاعات اصلی</legend>
        <Row label="نام محصول"><input name="name" defaultValue={p.name} required className="field" /></Row>
        <div className="grid gap-4 md:grid-cols-3">
          <Row label="نشانی (slug)" hint="انگلیسی و با خط تیره؛ مثل home-pump-750"><input name="slug" defaultValue={p.slug} required dir="ltr" className="field" /></Row>
          <Row label="دسته‌بندی"><select name="cat" defaultValue={p.cat} className="field">{cats.map((c) => <option key={c.slug} value={c.slug}>پمپ شناور {c.name}</option>)}</select></Row>
          <Row label="قیمت (تومان)" hint="خالی = «تماس بگیرید»"><input name="price" defaultValue={p.price ?? ''} inputMode="numeric" dir="ltr" className="field" /></Row>
        </div>
        <Row label="توضیح کوتاه"><textarea name="short" defaultValue={p.short} rows={2} className="field min-h-20 py-3" /></Row>
        <Row label="معرفی کامل" hint="قالب‌بندی: «## عنوان»، «### زیرعنوان»، «- مورد»، [متن](/آدرس)، **پررنگ**، جدول با |"><textarea name="description" defaultValue={p.description} rows={10} className="field py-3 leading-8" /></Row>
      </fieldset>
      <fieldset className="card flex flex-col gap-4 p-5"><legend className="px-2 font-bold">مشخصات فنی</legend>
        <div className="grid gap-4 md:grid-cols-2">{specFields.map(([k, l]) => <Row key={k} label={l}><input name={k} defaultValue={String(p[k] ?? '')} className="field" /></Row>)}</div>
      </fieldset>
      <fieldset className="card flex flex-col gap-4 p-5"><legend className="px-2 font-bold">تصاویر</legend>
        <ImageField name="images" label="تصاویر محصول (اولی تصویر اصلی است)" initial={p.images} multiple />
      </fieldset>
      <fieldset className="card flex flex-col gap-4 p-5"><legend className="px-2 font-bold">سئو</legend>
        <Counted name="seoTitle" label="عنوان سئو (title)" defaultValue={p.seoTitle} max={60} hint="خالی = «نام محصول | قیمت و خرید»" />
        <Counted name="metaDescription" label="توضیحات متا (meta description)" defaultValue={p.metaDescription} max={160} area hint="خلاصه‌ی جذاب و یکتا، حداکثر ۱۶۰ نویسه" />
      </fieldset>
      <fieldset className="card flex flex-wrap items-center gap-6 p-5"><legend className="px-2 font-bold">انتشار</legend>
        <Row label="وضعیت"><select name="status" defaultValue={p.status} className="field min-w-40"><option value="published">منتشر شده</option><option value="draft">پیش‌نویس</option></select></Row>
        <label className="flex min-h-11 items-center gap-2"><input type="checkbox" name="featured" defaultChecked={p.featured} className="size-5" />نمایش در «محصولات پرفروش» صفحه اصلی</label>
      </fieldset>
      <div className="flex gap-3"><button disabled={pending} className="btn-gold disabled:opacity-60">{pending ? 'در حال ذخیره…' : 'ذخیره محصول'}</button><Link href="/admin/products" className="btn-outline">انصراف</Link></div>
    </form>
  );
}
