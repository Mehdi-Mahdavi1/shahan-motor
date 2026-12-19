import Header from '@/components/Header';
import Footer from '@/components/Footer';
import JsonLd from '@/components/JsonLd';
import { site } from '@/lib/data';
import { abs } from '@/lib/seo';

export default function SiteLayout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:right-4 focus:top-4 focus:z-50 focus:rounded-lg focus:bg-white focus:p-3">پرش به محتوای اصلی</a>
      <Header />
      <main id="main">{children}</main>
      <Footer />
      <JsonLd data={{ '@context': 'https://schema.org', '@type': 'LocalBusiness', name: site.name, url: site.url, logo: abs('/images/emblem.png'), telephone: site.tel, address: { '@type': 'PostalAddress', streetAddress: site.address, addressCountry: 'IR' } }} />
    </>
  );
}
