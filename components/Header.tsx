import Link from 'next/link';
import { useTranslations } from 'next-intl';
import type { Locale } from '@/lib/routing';

export function Header({ locale, whatsapp, showBlog }: { locale: Locale; whatsapp?: string; showBlog?: boolean }) {
  const t = useTranslations('nav');
  const other: Locale = locale === 'ar' ? 'en' : 'ar';

  return (
    <header className="top">
      <div className="wrap">
        <Link className="brand" href={`/${locale}`}>
          <span className="wordmark">TACT<b>.</b></span>
          <small>{locale === 'ar' ? 'شريك النمو التشغيلي' : 'Operational growth partner'}</small>
        </Link>
        <nav className="main">
          <Link href={`/${locale}#services`}>{t('services')}</Link>
          <Link href={`/${locale}#how`}>{t('method')}</Link>
          <Link href={`/${locale}#work`}>{t('work')}</Link>
          <Link href={`/${locale}#why`}>{t('why')}</Link>
          <Link href={`/${locale}/services`}>{t('allServices')}</Link>
          {showBlog ? <Link href={`/${locale}/blog`}>{t('blog')}</Link> : null}
        </nav>
        <Link className="lang" href={`/${other}`}>{t('switch')}</Link>
        <a className="btn wa sm" href={whatsapp ? `https://wa.me/${whatsapp}` : `/${locale}#contact`}>{t('whatsapp')}</a>
        <Link className="btn primary sm" href={`/${locale}#contact`}>{t('cta')}</Link>
        <button className="menubtn" type="button" aria-label={t('menu')}>☰</button>
      </div>
    </header>
  );
}
