import Link from 'next/link';
import { useTranslations } from 'next-intl';
import { setRequestLocale } from 'next-intl/server';
import { Header } from '@/components/Header';
import { Footer } from '@/components/Footer';
import { ContactSection } from '@/components/ContactSection';
import { StickyCta } from '@/components/StickyCta';
import { ServiceIcon } from '@/components/ServiceIcon';
import { getSettings } from '@/lib/content';
import { needs, servicesByNeed } from '@/lib/services';
import { pageMetadata } from '@/lib/meta';
import { notFound } from 'next/navigation';
import { routing, type Locale } from '@/lib/routing';

export async function generateMetadata({ params }: { params: Promise<{ locale: Locale }> }) {
  const { locale } = await params;
  return pageMetadata(locale, 'services');
}

export default async function ServicesPage({ params }: { params: Promise<{ locale: Locale }> }) {
  const { locale } = await params;
  if (!routing.locales.includes(locale)) notFound();
  setRequestLocale(locale);
  return <ServicesView locale={locale} />;
}

function ServicesView({ locale }: { locale: Locale }) {
  const t = useTranslations();
  const s = (k: string) => t(`svcPage.${k}`);
  const settings = getSettings();

  return (
    <>
      <Header locale={locale} current="services" />
      <main id="main">
        <section className="page-hero">
          <div className="wrap">
            <p className="eyebrow">{s('eyebrow')}</p>
            <h1>{s('title')}</h1>
            <p className="lead">{s('lead')}</p>
          </div>
        </section>

        {needs.map((n, gi) => (
          <section className={gi % 2 === 0 ? 'band svc-group' : 'svc-group'} key={n.id} aria-labelledby={`g-${n.id}`}>
            <div className="wrap">
              <div className="sec-head">
                <div>
                  <p className="kicker">{n.title[locale]}</p>
                  <h2 id={`g-${n.id}`}>{n.question[locale]}</h2>
                </div>
              </div>
              <div className="svc-list">
                {servicesByNeed(n.id).map((sv) => (
                  <article className="svc" id={sv.id} key={sv.id}>
                    <div className="svc-main">
                      <div className="svc-title">
                        <ServiceIcon id={sv.id} />
                        <h3>{sv.title[locale]}</h3>
                      </div>
                      <dl>
                        <dt>{t('pick.problem')}</dt>
                        <dd>{sv.problem[locale]}</dd>
                        <dt>{t('pick.get')}</dt>
                        <dd>{sv.outcome[locale]}</dd>
                      </dl>
                    </div>
                    <div className="svc-side">
                      <h4>{s('deliverables')}</h4>
                      <ul>
                        {sv.deliverables[locale].map((d) => (
                          <li key={d}>{d}</li>
                        ))}
                      </ul>
                      <h4>{s('shape')}</h4>
                      <p>{sv.shape[locale]}</p>
                      <Link className="more" href={`/${locale}/journey#p-${sv.id}`}>
                        {s('journey')}
                        <span className="arrow" aria-hidden="true" />
                      </Link>
                    </div>
                  </article>
                ))}
              </div>
            </div>
          </section>
        ))}

        <ContactSection locale={locale} email={settings.contact_email} title={s('ctaTitle')} lead={s('ctaLead')} />
      </main>
      <Footer locale={locale} email={settings.contact_email} />
      <StickyCta whatsapp={settings.whatsapp} />
    </>
  );
}
