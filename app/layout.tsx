import type { Metadata, Viewport } from 'next';
import localFont from 'next/font/local';
import './globals.css';
import { site } from '@/lib/data';

const vazir = localFont({ src: '../public/fonts/Vazirmatn-VF.woff2', variable: '--font-vazir', weight: '100 900', display: 'swap' });

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: { default: 'پمپ شناور | فروش پمپ و سیم‌پیچی – شاهان موتور', template: '%s | شاهان موتور' },
  description: 'فروشگاه تخصصی پمپ شناور خانگی، صنعتی، کشاورزی و فاضلابی به‌همراه خدمات سیم‌پیچی پمپ و الکتروموتور.',
  robots: { index: true, follow: true },
  icons: { icon: '/images/emblem.png' },
};
export const viewport: Viewport = { themeColor: '#0F1B3D', width: 'device-width', initialScale: 1 };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="fa" dir="rtl" className={vazir.variable}>
      <body>
        {children}
      </body>
    </html>
  );
}
