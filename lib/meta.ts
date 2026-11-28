import type { Metadata } from 'next';
import { getTranslations } from 'next-intl/server';
import type { Locale } from './routing';

type Page = 'home' | 'journey' | 'services';

/** Per-page, per-locale title, description, hreflang alternates and text-only Open Graph tags. */
export async function pageMetadata(locale: Locale, page: Page): Promise<Metadata> {
  const t = await getTranslations({ locale, namespace: 'meta' });
  const title = t(`${page}Title`);
  const description = t(`${page}Desc`);
  const suffix = page === 'home' ? '' : `/${page}`;
  return {
    title: page === 'home' ? { absolute: title } : title,
    description,
    alternates: {
      canonical: `/${locale}${suffix}`,
      languages: { ar: `/ar${suffix}`, en: `/en${suffix}` }
    },
    openGraph: {
      type: 'website',
      siteName: 'TACT',
      title,
      description,
      locale: locale === 'ar' ? 'ar_EG' : 'en_US',
      alternateLocale: locale === 'ar' ? 'en_US' : 'ar_EG',
      url: `/${locale}${suffix}`
    },
    twitter: { card: 'summary', title, description }
  };
}
