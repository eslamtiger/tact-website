import Link from 'next/link';
import { useTranslations } from 'next-intl';
import { setRequestLocale } from 'next-intl/server';
import { Header } from '@/components/Header';
import { Footer } from '@/components/Footer';
import { ServicePicker } from '@/components/ServicePicker';
import { ServiceIndex } from '@/components/ServiceIndex';
import { Faq } from '@/components/Faq';
import { Stages } from '@/components/Stages';
import { ContactSection } from '@/components/ContactSection';
import { StickyCta } from '@/components/StickyCta';
import { getProjects, getSettings } from '@/lib/content';
import { services } from '@/lib/services';
import { pageMetadata } from '@/lib/meta';
import { notFound } from 'next/navigation';
import { routing, type Locale } from '@/lib/routing';


export async function generateMetadata({ params }: { params: Promise<{ locale: Locale }> }) {
  const { locale } = await params;
  return pageMetadata(locale, 'home');
}

export default async function Home({ params }: { params: Promise<{ locale: Locale }> }) {
  const { locale } = await params;
  if (!routing.locales.includes(locale)) notFound();
  setRequestLocale(locale);
  return <HomeView locale={locale} />;
}

const why = {
  ar: [
    ['مكان واحد بدل خمس وكالات', 'الإدارة والتسويق والإعلانات والتقنية عند فريق واحد، فالتسويق بيتربط بالمبيعات والعمليات بدل ما كل جزء يشتغل لوحده.'],
    ['تنفيذ، مش ورق وخلاص', 'بنفضل معاك لحد ما النظام يشتغل. التقرير بداية الشغل، مش نهايته.'],
    ['تعرف هتدفع في إيه', 'العرض مكتوب: اللي داخل، واللي خارج، والسعر، وإزاي هنقيس. ومفيش مرحلة بتبدأ من غير موافقتك.']
  ],
  en: [
    ['One place instead of five agencies', 'Management, marketing, ads and technology sit with one team, so marketing connects to sales and operations instead of running alone.'],
    ['Execution, not paperwork', 'We stay until the system runs. The report is where the work starts, not where it ends.'],
    ['You know what you pay for', 'A written proposal: what is in, what is out, the price, and how we measure it. No stage starts without your approval.']
  ]
} as const;

/** Which service each current project is evidence for (by project id). Unknown ids show no link. */
const projectService: Record<string, string> = {
  maarej: 'products',
  'math-quest': 'products',
  rawnaq: 'automation',
  'el-deeb': 'marketing'
};

function HomeView({ locale }: { locale: Locale }) {
  const t = useTranslations();
  const settings = getSettings();
  const projects = getProjects().map((p) => ({
    id: p.id,
    title: locale === 'ar' ? p.title_ar : p.title_en,
    summary: locale === 'ar' ? p.summary_ar : p.summary_en,
    service: services.find((sv) => sv.id === projectService[p.id])
  }));
  const waDigits = (settings.whatsapp || '').replace(/\D/g, '');
  const wa = waDigits.length >= 8 && waDigits.length <= 15 ? waDigits : '';

  return (
    <>
      <Header locale={locale} current="home" />
      <main id="main">
        <section className="hero">
          <div className="wrap hero-grid">
            <div className="hero-copy">
              <p className="eyebrow">{t('hero.eyebrow')}</p>
              <h1>
                {t('hero.titleA')} <span className="hl">{t('hero.titleB')}</span>
              </h1>
              <p className="lead">{t('hero.lead')}</p>
              <div className="actions">
                <a className="btn primary lg" href="#contact">{t('hero.primary')}</a>
                {wa ? (
                  <a className="btn wa lg" href={`https://wa.me/${wa}`} target="_blank" rel="noopener noreferrer">
                    {t('hero.wa')}
                  </a>
                ) : (
                  <a className="btn ghost hero-secondary" href="#services">{t('hero.secondary')}</a>
                )}
              </div>
            </div>
            <ServiceIndex locale={locale} />
            <p className="note hero-note">{t('hero.note')}</p>
          </div>
        </section>

        <section id="services" className="band" aria-labelledby="services-title">
          <div className="wrap">
            <div className="sec-head">
              <div>
                <h2 id="services-title">{t('pick.kicker')}</h2>
                <p>{t('pick.lead')}</p>
              </div>
              <Link className="btn ghost sm" href={`/${locale}/services`}>{t('pick.all')}</Link>
            </div>
            <ServicePicker locale={locale} />
          </div>
        </section>

        <section id="how" className="surface-brand" aria-labelledby="how-title">
          <div className="wrap">
            <div className="sec-head">
              <div>
                <p className="kicker">{t('method.kicker')}</p>
                <h2 id="how-title">{t('method.title')}</h2>
                <p>{t('method.lead')}</p>
              </div>
              <Link className="btn ghost sm" href={`/${locale}/journey`}>{t('method.more')}</Link>
            </div>
            <Stages locale={locale} />
          </div>
        </section>

        <section id="work" aria-labelledby="work-title">
          <div className="wrap">
            <div className="sec-head">
              <div>
                <p className="kicker">{t('work.kicker')}</p>
                <h2 id="work-title">{t('work.title')}</h2>
                <p>{t('work.lead')}</p>
              </div>
            </div>
            <div className="work">
              {projects.map((p) => (
                <article key={p.id}>
                  <h3>{p.title}</h3>
                  <p>{p.summary}</p>
                  <div className="work-foot">
                    <span className="badge">{t('work.status')}</span>
                    {p.service ? (
                      <p className="work-svc">
                        <span>{t('work.proves')}</span>{' '}
                        <a href={`#svc-${p.service.id}`}>{p.service.title[locale]}</a>
                      </p>
                    ) : null}
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section id="why" className="band" aria-labelledby="why-title">
          <div className="wrap">
            <div className="sec-head">
              <div>
                <p className="kicker">{t('why.kicker')}</p>
                <h2 id="why-title">{t('why.title')}</h2>
              </div>
            </div>
            <div className="why">
              {why[locale].map(([title, body], i) => (
                <div key={title}>
                  <span className="why-n" aria-hidden="true">{`0${i + 1}`}</span>
                  <h3>{title}</h3>
                  <p>{body}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <Faq locale={locale} />

        <ContactSection locale={locale} email={settings.contact_email} />
      </main>
      <Footer locale={locale} email={settings.contact_email} />
      <StickyCta whatsapp={settings.whatsapp} />
    </>
  );
}
