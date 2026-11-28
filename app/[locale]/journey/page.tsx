import Link from 'next/link';
import { useTranslations } from 'next-intl';
import { setRequestLocale } from 'next-intl/server';
import { Header } from '@/components/Header';
import { Footer } from '@/components/Footer';
import { Stages } from '@/components/Stages';
import { ContactSection } from '@/components/ContactSection';
import { StickyCta } from '@/components/StickyCta';
import { ServiceIcon } from '@/components/ServiceIcon';
import { NeedScope, SituationPicker, FilterBar, type NeedKey } from '@/components/SituationPicker';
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

/** Page order = the visitor's order. Section ids stay keyed to their copy (s1..s5) so old links keep working. */
const ORDER = ['s1', 's3', 's2', 's4', 's5'] as const;

function Check() {
  return (
    <svg className="ck" width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path d="m5 12.5 4.2 4.2L19 7" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

function JourneyView({ locale }: { locale: Locale }) {
  const t = useTranslations();
  const j = (k: string) => t(`journey.${k}`);
  const settings = getSettings();

  const titles = Object.fromEntries(needs.map((n) => [n.id, n.title[locale]])) as Record<NeedKey, string>;
  const options = needs.map((n) => ({
    id: n.id,
    title: n.title[locale],
    question: n.question[locale],
    services: servicesByNeed(n.id).map((s) => s.title[locale])
  }));

  return (
    <>
      <Header locale={locale} current="journey" />
      <main id="main">
        <NeedScope titles={titles}>
          <section className="page-hero">
            <div className="wrap">
              <p className="eyebrow">{j('eyebrow')}</p>
              <h1>{j('title')}</h1>
              <p className="lead">{j('lead')}</p>
              <ol className="jsteps" aria-label={j('eyebrow')}>
                {ORDER.map((k, i) => (
                  <li key={k}>
                    <a href={`#${k}`}>
                      <span aria-hidden="true">{i + 1}</span>
                      {j(`${k}k`)}
                    </a>
                  </li>
                ))}
              </ol>
            </div>
          </section>

          {/* 1. your situation */}
          <section id="s1" className="band jr-sit" aria-labelledby="s1-title">
            <div className="wrap">
              <div className="sec-head">
                <div>
                  <p className="kicker">{j('s1k')}</p>
                  <h2 id="s1-title">{j('s1t')}</h2>
                  <p>{j('pickHint')}</p>
                </div>
              </div>
              <SituationPicker
                options={options}
                label={j('s1t')}
                chosenLabel={j('chosen')}
                ctaLabel={t('hero.primary')}
              />
            </div>
          </section>

          {/* 2. the problems we solve (filtered by the chosen need) */}
          <section id="s3" aria-labelledby="s3-title">
            <div className="wrap">
              <div className="sec-head">
                <div>
                  <p className="kicker">{j('s3k')}</p>
                  <h2 id="s3-title">{j('s3t')}</h2>
                </div>
              </div>
              <FilterBar chosenLabel={j('chosen')} showAllLabel={j('showAll')} />
              <div className="problems jr-probs">
                {services.map((s) => (
                  <article className="prob" id={`p-${s.id}`} data-need={s.need} key={s.id}>
                    <header>
                      <ServiceIcon id={s.id} tile />
                      <h3>{s.title[locale]}</h3>
                    </header>
                    <p className="prob-k">{t('pick.problem')}</p>
                    <ul className="checks">
                      {[s.problem[locale], ...s.problems[locale]].map((p) => (
                        <li key={p}>
                          <Check />
                          <span>{p}</span>
                        </li>
                      ))}
                    </ul>
                    <p className="prob-k">{t('pick.get')}</p>
                    <p className="prob-get">{s.outcome[locale]}</p>
                    <div className="prob-acts">
                      <a className="btn primary sm" href="#contact" data-service={s.id}>
                        {t('pick.start')}
                        <span className="sr-only"> — {s.title[locale]}</span>
                      </a>
                      <Link className="more" href={`/${locale}/services#${s.id}`}>
                        {t('pick.more')}
                        <span className="arrow" aria-hidden="true" />
                        <span className="sr-only"> — {s.title[locale]}</span>
                      </Link>
                    </div>
                  </article>
                ))}
              </div>
            </div>
          </section>

          {/* 3. what you get at each stage: the one brand surface on this page */}
          <section id="s2" className="surface-brand jr-stages" aria-labelledby="s2-title">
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

          {/* 4. the team: one compact list, then how we work */}
          <section id="s4" className="band" aria-labelledby="s4-title">
            <div className="wrap">
              <div className="sec-head">
                <div>
                  <p className="kicker">{j('s4k')}</p>
                  <h2 id="s4-title">{j('s4t')}</h2>
                  <p>{j('s4l')}</p>
                </div>
              </div>
              <ul className="caplist">
                {capabilities.map((c) => (
                  <li key={c.title.en}>
                    <h3>{c.title[locale]}</h3>
                    <p>{c.body[locale]}</p>
                  </li>
                ))}
              </ul>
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

          {/* 5. the form; ContactSection (W5) already carries "after you send" (form.next1..3) */}
          <div id="s5">
            <ContactSection locale={locale} email={settings.contact_email} kicker={j('s5k')} />
          </div>
        </NeedScope>
      </main>
      <Footer locale={locale} email={settings.contact_email} />
      <StickyCta whatsapp={settings.whatsapp} />
    </>
  );
}
