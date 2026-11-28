import Link from 'next/link';
import { useTranslations } from 'next-intl';
import type { Locale } from '@/lib/routing';
import { getSettings } from '@/lib/content';
import { waHref, waNumber } from '@/lib/contact';
import { MobileNav } from './MobileNav';
import { WhatsAppIcon } from './WhatsAppIcon';

export type NavKey = 'home' | 'services' | 'journey';

export function Header({ locale, current, whatsapp }: { locale: Locale; current?: NavKey; whatsapp?: string }) {
  const t = useTranslations('nav');
  const wa = waNumber(whatsapp ?? getSettings().whatsapp);
  const other: Locale = locale === 'ar' ? 'en' : 'ar';
  const otherPath = current && current !== 'home' ? `/${other}/${current}` : `/${other}`;

  const items = [
    { key: 'services', href: `/${locale}/services`, label: t('services') },
    { key: 'journey', href: `/${locale}/journey`, label: t('journey') },
    { key: 'work', href: `/${locale}#work`, label: t('work') }
  ];

  return (
    <header className="top">
      <a className="skip" href="#main">{t('skip')}</a>
      <div className="wrap">
        <Link className="brand" href={`/${locale}`} aria-label="TACT">
          <span className="wordmark">TACT<b>.</b></span>
          <small>{locale === 'ar' ? 'شريك النمو التشغيلي' : 'Operational growth partner'}</small>
        </Link>
        <nav className="main" aria-label={locale === 'ar' ? 'التنقل الرئيسي' : 'Main navigation'}>
          {items.map((it) => (
            <Link key={it.key} href={it.href} aria-current={current === it.key ? 'page' : undefined}>
              {it.label}
            </Link>
          ))}
        </nav>
        <Link className="lang" href={otherPath} lang={other} hrefLang={other}>
          {t('switchShort')}
        </Link>
        <a className="btn primary sm head-cta" href="#contact">{t('cta')}</a>
        {wa ? (
          <a className="head-wa" href={waHref(wa)} target="_blank" rel="noopener noreferrer" aria-label={t('whatsapp')}>
            <WhatsAppIcon size={22} />
          </a>
        ) : null}
        <MobileNav
          items={[{ href: `/${locale}`, label: t('home') }, ...items.map(({ href, label }) => ({ href, label }))]}
          langHref={otherPath}
          langLabel={t('switch')}
          cta={{ href: '#contact', label: t('cta') }}
          openLabel={t('menu')}
          closeLabel={t('close')}
          whatsapp={wa ? { href: waHref(wa), label: t('whatsapp') } : undefined}
        />
      </div>
    </header>
  );
}
