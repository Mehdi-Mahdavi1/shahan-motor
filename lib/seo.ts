import type { Metadata } from 'next';
import { site } from './data';

export const abs = (path: string) => new URL(path, site.url).toString();

export function meta(title: string, description: string, path: string, extra: Partial<Metadata> = {}): Metadata {
  return {
    title,
    description,
    alternates: { canonical: path },
    openGraph: { title, description, url: path, type: 'website', locale: 'fa_IR', siteName: site.name, images: ['/images/emblem.png'] },
    ...extra,
  };
}
