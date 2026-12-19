'use client';
import Image from 'next/image';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useState } from 'react';
import { ChevronLeft, Menu, Phone, X } from 'lucide-react';
import { nav, site } from '@/lib/data';

const items = nav.filter((n) => n.href !== '/');

export default function Header() {
  const path = usePathname();
  const [open, setOpen] = useState(false);
  const active = (href: string) => path.startsWith(href);
  return (
    <header className="border-b border-line bg-white">
      <div className="container-x flex h-16 items-center justify-between gap-6 lg:h-[76px] lg:gap-10">
        <Link href="/" aria-label={`${site.name} – صفحه اصلی`} className="flex items-center gap-3">
          <Image src="/images/emblem.png" alt="آرم شاهان موتور" width={48} height={49} priority className="h-11 w-auto lg:h-12" />
          <span className="text-lg font-bold lg:text-xl">{site.name}</span>
        </Link>
        <nav aria-label="منوی اصلی" className="hidden flex-1 items-stretch gap-7 self-stretch lg:flex">
          {items.map((n) => (
            <Link key={n.href} href={n.href} aria-current={active(n.href) ? 'page' : undefined}
              className={`-mb-px flex items-center border-b-2 text-[15px] transition-colors hover:text-gold-d ${active(n.href) ? 'border-gold font-bold' : 'border-transparent font-medium'}`}>{n.label}</Link>
          ))}
        </nav>
        <a href={`tel:${site.tel}`} dir="ltr" className="hidden min-h-11 items-center gap-2 text-[15px] font-medium lg:flex"><Phone className="size-[18px]" aria-hidden="true" />{site.phone}</a>
        <Link href="/services/winding" className="btn-line hidden !min-h-11 !px-[18px] text-sm text-navy lg:inline-flex">درخواست سیم‌پیچی</Link>
        <div className="flex gap-2 lg:hidden">
          <a href={`tel:${site.tel}`} aria-label="تماس تلفنی" className="grid size-11 place-items-center rounded-md border border-line"><Phone className="size-5" /></a>
          <button type="button" onClick={() => setOpen(!open)} aria-expanded={open} aria-controls="mobile-menu" aria-label={open ? 'بستن منو' : 'باز کردن منو'} className="grid size-11 place-items-center rounded-md border border-line">{open ? <X className="size-[22px]" /> : <Menu className="size-[22px]" />}</button>
        </div>
      </div>
      {open && (
        <div id="mobile-menu" className="border-t border-line bg-white lg:hidden">
          <nav aria-label="منوی موبایل" className="container-x flex flex-col py-2">
            {items.map((n, i) => (
              <Link key={n.href} href={n.href} onClick={() => setOpen(false)} aria-current={active(n.href) ? 'page' : undefined}
                className={`flex min-h-14 items-center justify-between border-b border-line text-[17px] ${i === 0 || active(n.href) ? 'font-semibold' : 'font-medium'}`}>{n.label}<ChevronLeft className="size-5 text-muted" /></Link>
            ))}
          </nav>
          <div className="container-x flex flex-col gap-3 pb-5 pt-3">
            <Link href="/services/winding" onClick={() => setOpen(false)} className="btn">درخواست سیم‌پیچی</Link>
            <a href={`tel:${site.tel}`} dir="ltr" className="btn-line text-navy">{site.phone}</a>
          </div>
        </div>
      )}
    </header>
  );
}
