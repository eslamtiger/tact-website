import { useTranslations } from 'next-intl';
import type { Locale } from '@/lib/routing';
import { services } from '@/lib/services';
import { LeadForm } from './LeadForm';

export function ContactSection({
  locale,
  email,
  title,
  lead,
  kicker
}: {
  locale: Locale;
  email?: string;
  title?: string;
  lead?: string;
  kicker?: string;
}) {
  const t = useTranslations('form');
  const keys = ['name', 'phone', 'service', 'serviceUnsure', 'problem', 'problemHint', 'submit', 'sending', 'ok', 'err', 'privacy'] as const;
  const labels = Object.fromEntries(keys.map((k) => [k, t(k)])) as Record<(typeof keys)[number], string>;

  return (
    <section className="contact" id="contact" aria-labelledby="contact-title">
      <div className="wrap contact-grid">
        <div>
          <p className="kicker on-dark">{kicker ?? t('kicker')}</p>
          <h2 id="contact-title">{title ?? t('title')}</h2>
          <p className="contact-lead">{lead ?? t('lead')}</p>
          {email ? (
            <p className="contact-alt">
              {t('or')} <a href={`mailto:${email}`} dir="ltr">{email}</a>
            </p>
          ) : null}
        </div>
        <LeadForm locale={locale} labels={labels} options={services.map((s) => ({ id: s.id, label: s.title[locale] }))} />
      </div>
    </section>
  );
}
