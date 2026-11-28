import Link from 'next/link';
import { useTranslations } from 'next-intl';
import type { Locale } from '@/lib/routing';

export function Footer({ locale, email = 'hello@tact.example' }: { locale: Locale; email?: string }) {
  const t = useTranslations('footer');
  const ar = locale === 'ar';
  return (
    <footer className="site-foot">
      <div className="wrap">
        <div className="foot-brand">
          <span className="wordmark">TACT<b>.</b></span>
          <p>{t('tagline')}</p>
        </div>
        <div className="cols">
          <div>
            <h2>{ar ? 'الموقع' : 'Site'}</h2>
            <Link href={`/${locale}`}>{ar ? 'الرئيسية' : 'Home'}</Link>
            <Link href={`/${locale}/services`}>{ar ? 'الخدمات' : 'Services'}</Link>
            <Link href={`/${ar ? 'en' : 'ar'}`} lang={ar ? 'en' : 'ar'}>{ar ? 'English' : 'العربية'}</Link>
          </div>
          <div>
            <h2>{ar ? 'تواصل' : 'Contact'}</h2>
            <a href={`mailto:${email}`} dir="ltr" className="ltr">{email}</a>
          </div>
        </div>
        <div className="fine">{t('rights')}</div>
      </div>
    </footer>
  );
}
