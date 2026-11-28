import { useTranslations } from 'next-intl';
import type { Locale } from '@/lib/routing';
import { needs, services } from '@/lib/services';
import { getSettings } from '@/lib/content';
import { realEmail, waHref, waNumber } from '@/lib/contact';
import { LeadForm } from './LeadForm';
import { WhatsAppIcon } from './WhatsAppIcon';

export function ContactSection({
  locale,
  email,
  whatsapp,
  title,
  lead,
  kicker,
  preselect
}: {
  locale: Locale;
  email?: string;
  /** Raw WhatsApp setting; when omitted it is read from the settings table. */
  whatsapp?: string;
  title?: string;
  lead?: string;
  kicker?: string;
  preselect?: string;
}) {
  const t = useTranslations('form');
  const tn = useTranslations('nav');
  const keys = [
    'name', 'phone', 'service', 'serviceUnsure', 'problem', 'problemHint', 'submit', 'sending', 'ok', 'err', 'privacy',
    'phoneHint', 'nextTitle', 'next1', 'next2', 'next3', 'okNext', 'okWa'
  ] as const;
  const labels = Object.fromEntries(keys.map((k) => [k, t(k)])) as Record<(typeof keys)[number], string>;

  const settings = email === undefined || whatsapp === undefined ? getSettings() : {};
  const mail = realEmail(email ?? settings.contact_email);
  const wa = waNumber(whatsapp ?? settings.whatsapp);

  return (
    <section className="contact" id="contact" aria-labelledby="contact-title">
      <div className="wrap contact-grid">
        <div className="contact-side">
          <p className="kicker on-dark">{kicker ?? t('kicker')}</p>
          <h2 id="contact-title">{title ?? t('title')}</h2>
          <p className="contact-lead">{lead ?? t('lead')}</p>
          <div className="contact-next">
            <h3>{t('nextTitle')}</h3>
            <ol className="step-list">
              {(['next1', 'next2', 'next3'] as const).map((k) => (
                <li key={k}>
                  <p>{t(k)}</p>
                </li>
              ))}
            </ol>
          </div>
          {wa ? (
            <p className="contact-wa">
              <a className="btn wa lg" href={waHref(wa)} target="_blank" rel="noopener noreferrer">
                <WhatsAppIcon />
                {tn('whatsapp')}
              </a>
            </p>
          ) : null}
          {mail ? (
            <p className="contact-alt">
              {t('or')} <a href={`mailto:${mail}`} dir="ltr">{mail}</a>
            </p>
          ) : null}
        </div>
        <LeadForm
          locale={locale}
          labels={labels}
          options={services.map((s) => ({ id: s.id, label: s.title[locale] }))}
          needs={needs.map((n) => ({ id: n.id, label: n.title[locale] }))}
          whatsapp={wa}
          preselect={preselect}
        />
      </div>
    </section>
  );
}
