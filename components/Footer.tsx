import Link from 'next/link';
import { useTranslations } from 'next-intl';
import type { Locale } from '@/lib/routing';
import { getSettings } from '@/lib/content';
import { realEmail, waHref, waNumber } from '@/lib/contact';

export function Footer({ locale, email, whatsapp }: { locale: Locale; email?: string; whatsapp?: string }) {
  const t = useTranslations();
  const settings = email === undefined || whatsapp === undefined ? getSettings() : {};
  const mail = realEmail(email ?? settings.contact_email);
  const wa = waNumber(whatsapp ?? settings.whatsapp);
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
            {wa ? <a href={waHref(wa)} target="_blank" rel="noopener noreferrer">{t('nav.whatsapp')}</a> : null}
            {mail ? <a href={`mailto:${mail}`} dir="ltr">{mail}</a> : null}
          </div>
        </div>
        <p className="fine">{t('footer.rights')}</p>
      </div>
    </footer>
  );
}
