import Link from 'next/link';
import { useTranslations } from 'next-intl';
import type { Locale } from '@/lib/routing';
import { Icon } from './Icon';

export function Header({ locale, whatsapp, showBlog }: { locale: Locale; whatsapp?: string; showBlog?: boolean }) {
  const t = useTranslations('nav');
  const other: Locale = locale === 'ar' ? 'en' : 'ar';
  const waHref = whatsapp ? `https://wa.me/${whatsapp}` : `/${locale}#contact`;

  const links = (
    <>
      <Link href={`/${locale}#services`}>{t('services')}</Link>
      <Link href={`/${locale}#how`}>{t('method')}</Link>
      <Link href={`/${locale}#work`}>{t('work')}</Link>
      <Link href={`/${locale}#why`}>{t('why')}</Link>
      <Link href={`/${locale}/services`}>{t('allServices')}</Link>
      {showBlog ? <Link href={`/${locale}/blog`}>{t('blog')}</Link> : null}
    </>
  );

  return (
    <header className="top">
      <div className="wrap">
        <Link className="brand" href={`/${locale}`} aria-label="TACT">
          <span className="wordmark">TACT<b>.</b></span>
          <small>{locale === 'ar' ? 'شريك النمو التشغيلي' : 'Operational growth partner'}</small>
        </Link>
        <nav className="main" aria-label={locale === 'ar' ? 'القائمة الرئيسية' : 'Main'}>
          {links}
        </nav>
        <div className="top-actions">
          <Link className="lang" href={`/${other}`} hrefLang={other} lang={other}>
            {t('switch')}
          </Link>
          <a className="btn quiet sm wa" href={waHref}>
            <Icon name="whatsapp" size={18} />
            {t('whatsapp')}
          </a>
          <Link className="btn primary sm" href={`/${locale}#contact`}>
            {t('cta')}
          </Link>
        </div>
        <details className="menu">
          <summary aria-label={t('menu')}>
            <Icon name="menu" size={22} />
          </summary>
          <div className="menu-panel">
            <nav aria-label={t('menu')}>{links}</nav>
            <div className="menu-foot">
              <Link className="lang" href={`/${other}`} hrefLang={other} lang={other}>
                {other === 'en' ? 'English' : 'العربية'}
              </Link>
              <a className="btn quiet sm" href={waHref}>
                <Icon name="whatsapp" size={18} />
                {t('whatsapp')}
              </a>
            </div>
          </div>
        </details>
      </div>
    </header>
  );
}
