import Link from 'next/link';
import { useTranslations } from 'next-intl';
import type { Locale } from '@/lib/routing';

export function Footer({ locale, email }: { locale: Locale; email?: string }) {
  const t = useTranslations();
  const other = locale === 'ar' ? 'en' : 'ar';
  return (
    <footer className="foot">
      <div className="wrap">
        <div className="foot-brand">
          <span className="wordmark">TACT<b>.</b></span>
          <p>{t('footer.tagline')}</p>
        </div>
        <div className="foot-cols">
          <nav aria-label={t('footer.site')}>
            <h2>{t('footer.site')}</h2>
            <Link href={`/${locale}`}>{t('nav.home')}</Link>
            <Link href={`/${locale}/services`}>{t('nav.services')}</Link>
            <Link href={`/${locale}/journey`}>{t('nav.journey')}</Link>
            <Link href={`/${other}`} lang={other}>{t('nav.switch')}</Link>
          </nav>
          <div>
            <h2>{t('footer.contact')}</h2>
            <a href="#contact">{t('nav.cta')}</a>
            {email ? <a href={`mailto:${email}`} dir="ltr">{email}</a> : null}
          </div>
        </div>
        <p className="fine">{t('footer.rights')}</p>
      </div>
    </footer>
  );
}
