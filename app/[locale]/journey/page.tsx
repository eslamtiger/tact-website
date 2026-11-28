import Link from 'next/link';
import { useTranslations } from 'next-intl';
import { setRequestLocale } from 'next-intl/server';
import { Header } from '@/components/Header';
import { Footer } from '@/components/Footer';
import { Stages } from '@/components/Stages';
import { ContactSection } from '@/components/ContactSection';
import { StickyCta } from '@/components/StickyCta';
import { ServiceIcon } from '@/components/ServiceIcon';
import { getSettings } from '@/lib/content';
import { needs, services, servicesByNeed } from '@/lib/services';
import { capabilities, principles } from '@/lib/journey';
import { pageMetadata } from '@/lib/meta';
import { notFound } from 'next/navigation';
import { routing, type Locale } from '@/lib/routing';

export async function generateMetadata({ params }: { params: Promise<{ locale: Locale }> }) {
  const { locale } = await params;
  return pageMetadata(locale, 'journey');
}

export default async function JourneyPage({ params }: { params: Promise<{ locale: Locale }> }) {
  const { locale } = await params;
  if (!routing.locales.includes(locale)) notFound();
  setRequestLocale(locale);
  return <JourneyView locale={locale} />;
}

function JourneyView({ locale }: { locale: Locale }) {
  const t = useTranslations();
  const j = (k: string) => t(`journey.${k}`);
  const settings = getSettings();
  const ar = locale === 'ar';

  return (
    <>
      <Header locale={locale} current="journey" />
      <main id="main">
        <section className="page-hero">
          <div className="wrap">
            <p className="eyebrow">{j('eyebrow')}</p>
            <h1>{j('title')}</h1>
            <p className="lead">{j('lead')}</p>
            <ol className="jsteps" aria-label={j('eyebrow')}>
              {(['s1', 's2', 's3', 's4', 's5'] as const).map((k, i) => (
                <li key={k}>
                  <a href={`#${k}`}>
                    <span aria-hidden="true">{i + 1}</span>
                    {j(`${k}k`).replace(/^[\d١-٥]+ · /, '')}
                  </a>
                </li>
              ))}
            </ol>
          </div>
        </section>

        <section id="s1" className="band" aria-labelledby="s1-title">
          <div className="wrap">
            <div className="sec-head">
              <div>
                <p className="kicker">{j('s1k')}</p>
                <h2 id="s1-title">{j('s1t')}</h2>
                <p>{j('s1l')}</p>
              </div>
            </div>
            <div className="situations">
              {needs.map((n) => (
                <div className="situation" key={n.id}>
                  <h3>{n.title[locale]}</h3>
                  <p>{n.question[locale]}</p>
                  <ul>
                    {servicesByNeed(n.id).map((s) => (
                      <li key={s.id}>
                        <a href={`#p-${s.id}`}>
                          <ServiceIcon id={s.id} size={20} />
                          {s.title[locale]}
                        </a>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section id="s2" aria-labelledby="s2-title">
          <div className="wrap">
            <div className="sec-head">
              <div>
                <p className="kicker">{j('s2k')}</p>
                <h2 id="s2-title">{j('s2t')}</h2>
                <p>{t('method.lead')}</p>
              </div>
            </div>
            <Stages locale={locale} detailed />
          </div>
        </section>

        <section id="s3" className="band" aria-labelledby="s3-title">
          <div className="wrap">
            <div className="sec-head">
              <div>
                <p className="kicker">{j('s3k')}</p>
                <h2 id="s3-title">{j('s3t')}</h2>
                <p>{j('s3l')}</p>
              </div>
            </div>
            <div className="problems">
              {services.map((s) => (
                <article className="prob" id={`p-${s.id}`} key={s.id}>
                  <header>
                    <ServiceIcon id={s.id} />
                    <h3>{s.title[locale]}</h3>
                  </header>
                  <p className="prob-k">{ar ? 'لو عندك:' : 'If you have:'}</p>
                  <ul>
                    <li>{s.problem[locale]}</li>
                    {s.problems[locale].map((p) => (
                      <li key={p}>{p}</li>
                    ))}
                  </ul>
                  <p className="prob-k">{t('pick.get')}:</p>
                  <p className="prob-get">{s.outcome[locale]}</p>
                  <Link className="more" href={`/${locale}/services#${s.id}`}>
                    {ar ? 'تفاصيل الخدمة' : 'Service details'}
                    <span className="arrow" aria-hidden="true" />
                    <span className="sr-only"> — {s.title[locale]}</span>
                  </Link>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section id="s4" aria-labelledby="s4-title">
          <div className="wrap">
            <div className="sec-head">
              <div>
                <p className="kicker">{j('s4k')}</p>
                <h2 id="s4-title">{j('s4t')}</h2>
                <p>{j('s4l')}</p>
              </div>
            </div>
            <div className="caps">
              {capabilities.map((c) => (
                <div className="cap" key={c.title.en}>
                  <h3>{c.title[locale]}</h3>
                  <p>{c.body[locale]}</p>
                </div>
              ))}
            </div>
            <h3 className="sub-h">{j('how')}</h3>
            <div className="why">
              {principles.map((p, i) => (
                <div key={p.title.en}>
                  <span className="why-n" aria-hidden="true">{`0${i + 1}`}</span>
                  <h3>{p.title[locale]}</h3>
                  <p>{p.body[locale]}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <div id="s5">
          <ContactSection locale={locale} email={settings.contact_email} kicker={j('s5k')} />
        </div>
      </main>
      <Footer locale={locale} email={settings.contact_email} />
      <StickyCta whatsapp={settings.whatsapp} />
    </>
  );
}
