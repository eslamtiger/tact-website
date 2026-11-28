import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { NextIntlClientProvider } from 'next-intl';
import { getMessages } from 'next-intl/server';
import { routing, type Locale } from '@/lib/routing';
import localFont from 'next/font/local';
import '../globals.css';

// Cairo, self-hosted (OFL). Latin file first so Western digits and Latin come from it;
// Arabic glyphs fall through to the Arabic subset. One variable file per script, 400–700 used.
const cairoLatin = localFont({
  src: '../fonts/cairo-latin-wght-normal.woff2',
  weight: '200 1000',
  variable: '--font-latin',
  display: 'swap'
});
const cairoArabic = localFont({
  src: '../fonts/cairo-arabic-wght-normal.woff2',
  weight: '200 1000',
  variable: '--font-arabic',
  display: 'swap',
  preload: true
});

export const metadata: Metadata = {
  title: { default: 'TACT — شريك النمو التشغيلي', template: '%s | TACT' },
  description:
    'TACT شريك نمو تشغيلي: إدارة وبحث وتسويق وأتمتة وفيديو، تُطلب حسب الحاجة، مع تنفيذ وقياس.',
  icons: { icon: [{ url: '/icon.svg', type: 'image/svg+xml' }, { url: '/favicon.ico', sizes: 'any' }] }
};

export const viewport = { themeColor: '#0E4A41' };

export function generateStaticParams() {
  return routing.locales.map((locale) => ({ locale }));
}

export default async function LocaleLayout({
  children,
  params
}: {
  children: React.ReactNode;
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  if (!routing.locales.includes(locale as Locale)) notFound();
  const messages = await getMessages();

  return (
    <html lang={locale} dir={locale === 'ar' ? 'rtl' : 'ltr'} className={`${cairoLatin.variable} ${cairoArabic.variable}`}>
      <body>
        <NextIntlClientProvider messages={messages}>{children}</NextIntlClientProvider>
      </body>
    </html>
  );
}
