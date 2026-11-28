import { useTranslations } from 'next-intl';
import { getSettings } from '@/lib/content';
import { waHref, waNumber } from '@/lib/contact';
import { StickyCtaBar } from './StickyCtaBar';
import { WhatsAppIcon } from './WhatsAppIcon';

/** Mobile-only bottom action bar. WhatsApp appears only when a real number is set in admin settings. */
export function StickyCta({ whatsapp }: { whatsapp?: string }) {
  const t = useTranslations();
  const wa = waNumber(whatsapp ?? getSettings().whatsapp);
  return (
    <StickyCtaBar>
      <a className="btn primary" href="#contact">{t('sticky.cta')}</a>
      {wa ? (
        <a className="btn wa" href={waHref(wa)} target="_blank" rel="noopener noreferrer">
          <WhatsAppIcon />
          {t('nav.whatsapp')}
        </a>
      ) : null}
    </StickyCtaBar>
  );
}
