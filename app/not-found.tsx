import Link from 'next/link';

export default function NotFound() {
  return (
    <div className="container-x sec flex flex-col items-center gap-4 text-center">
      <h1 className="text-3xl font-bold">صفحه‌ای که دنبالش بودید پیدا نشد</h1>
      <p className="text-muted">آدرس را بررسی کنید یا از صفحه اصلی ادامه دهید.</p>
      <Link href="/" className="btn">بازگشت به صفحه اصلی</Link>
    </div>
  );
}
