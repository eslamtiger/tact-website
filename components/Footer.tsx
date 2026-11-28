import Link from 'next/link';
import { useTranslations } from 'next-intl';
import type { Locale } from '@/lib/routing';

export function Footer({ locale }: { locale: Locale }) {
  const t = useTranslations('footer');
  return (
    <footer>
      <div className="wrap">
        <div>
          <span className="wordmark">TACT<b>.</b></span>
          <p style={{ margin: '10px 0 0', maxWidth: '30ch' }}>{t('tagline')}</p>
        </div>
        <div className="cols">
          <div>
            <h5>COMPANY</h5>
            <Link href={`/${locale}`}>{locale === 'ar' ? 'الرئيسية' : 'Home'}</Link>
            <Link href={`/${locale}/services`}>{locale === 'ar' ? 'الخدمات' : 'Services'}</Link>
            <Link href={`/${locale === 'ar' ? 'en' : 'ar'}`}>{locale === 'ar' ? 'English' : 'العربية'}</Link>
          </div>
          <div>
            <h5>CONTACT</h5>
            <a href="mailto:hello@tact.example">hello@tact.example</a>
          </div>
        </div>
        <div className="fine">{t('rights')}</div>
      </div>
    </footer>
  );
}
