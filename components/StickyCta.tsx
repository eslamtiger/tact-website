import { useTranslations } from 'next-intl';

/** Mobile-only bottom action bar. WhatsApp appears only when a real number is set in admin settings. */
export function StickyCta({ whatsapp }: { whatsapp?: string }) {
  const t = useTranslations();
  const wa = (whatsapp || '').replace(/[^\d]/g, '');
  return (
    <div className="sticky-cta">
      <a className="btn primary" href="#contact">{t('sticky.cta')}</a>
      {wa ? (
        <a className="btn wa" href={`https://wa.me/${wa}`} target="_blank" rel="noopener noreferrer">
          {t('nav.whatsapp')}
        </a>
      ) : null}
    </div>
  );
}
