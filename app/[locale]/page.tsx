import { useTranslations } from 'next-intl';
import { Header } from '@/components/Header';
import { Footer } from '@/components/Footer';
import { ServiceGrid } from '@/components/ServiceGrid';
import { SystemLoop } from '@/components/SystemLoop';
import { Icon } from '@/components/Icon';
import { Funnel } from '@/components/Funnel';
import { getProjects, getPosts, getSettings } from '@/lib/content';
import type { Locale } from '@/lib/routing';

export default async function Home({ params }: { params: Promise<{ locale: Locale }> }) {
  const { locale } = await params;
  return <HomeView locale={locale} />;
}

const tags = {
  ar: ['مصر أولًا', 'الخليج بعدها', '6 خدمات', 'عربي + إنجليزي'],
  en: ['Egypt first', 'Then the Gulf', '6 services', 'Arabic + English']
} as const;

const steps = {
  ar: [
    ['01', 'تشخيص', 'أرقام الشركة والفرص والاختناقات. مخرج: تقرير أولويات وخطة 90 يوم.'],
    ['02', 'بناء', 'بناء النظام: خطة، عملية، أدوات، مؤشرات. مخرج: نظام موثق.'],
    ['03', 'تشغيل', 'تنفيذ مع فريقك أو بدلًا عنه في الجزء المتفق عليه.'],
    ['04', 'قياس', 'تقرير شهري: إيه اللي اشتغل، وإيه اللي يتوقف.']
  ],
  en: [
    ['01', 'Diagnose', 'Numbers, opportunities, bottlenecks. Output: priorities and a 90-day plan.'],
    ['02', 'Build', 'The system: plan, process, tools, KPIs. Output: documented system.'],
    ['03', 'Run', 'Execution with your team or for you in the agreed scope.'],
    ['04', 'Measure', 'Monthly report: what worked and what stops.']
  ]
} as const;

const funnelCopy = {
  ar: {
    kicker: 'من زائر لعميل',
    title: 'مسار واحد، مش عشر قنوات متغيرة',
    lead: 'الموقع جزء من مسار بيع واضح، مش بروشور. كل خطوة لها هدف ومخرج وبنقيسها.',
    bullets: [
      'زائر بيفهم إحنا مين في 10 ثواني.',
      'تشخيص 45 دقيقة بيكشف مشكلته وفرصته.',
      'عرض مكتوب بنطاق وسعر وتواريخ.',
      'تنفيذ وقياس، وبعدها قرار: نكمل أو نوقف.'
    ]
  },
  en: {
    kicker: 'Visitor to client',
    title: 'One path, not ten scattered channels',
    lead: 'The site is part of a clear sales path, not a brochure. Every step has a purpose and an output, and we measure it.',
    bullets: [
      'A visitor who understands who we are in ten seconds.',
      'A 45-minute diagnostic that names the problem and the opportunity.',
      'A written proposal with scope, price and dates.',
      'Execution and measurement, then a decision: continue or stop.'
    ]
  }
} as const;

const why = {
  ar: [
    ['إدارة ونمو وتقنية', 'معظم الوكالات بتبيع تسويق. إحنا بنربط التسويق بالمبيعات والعمليات والأنظمة.'],
    ['تنفيذ مش توصيات', 'بنقف معاك لحد ما النظام يشتغل. التقرير هو بداية الشغل، مش نهايته.'],
    ['وضوح في النطاق والسعر', 'العرض مكتوب: إيه اللي داخل، إيه اللي خارج، وإزاي هنقيسه.']
  ],
  en: [
    ['Management, marketing, technology', 'Most agencies sell marketing. We connect marketing to sales, operations and systems.'],
    ['Execution, not recommendations', 'We stay until the system runs. The report is the start of the work, not the end.'],
    ['Clear scope and price', 'A written proposal: what is in, what is out, and how we measure it.']
  ]
} as const;

const whyIcons = ['gears', 'check', 'scope'] as const;

function HomeView({ locale }: { locale: Locale }) {
  const t = useTranslations();
  const f = funnelCopy[locale];
  const settings = getSettings();
  const projects = getProjects().map((p) => ({
    id: p.id,
    title: locale === 'ar' ? p.title_ar : p.title_en,
    summary: locale === 'ar' ? p.summary_ar : p.summary_en,
    image: p.image
  }));
  const hasBlog = getPosts().length > 0;

  return (
    <>
      <a className="skip" href="#main">{locale === 'ar' ? 'تخطَّ إلى المحتوى' : 'Skip to content'}</a>
      <Header locale={locale} whatsapp={settings.whatsapp} showBlog={hasBlog} />

      <main id="main">
        <section className="hero">
          <div className="wrap">
            <div className="hero-copy">
              <p className="hero-meta">{t('hero.eyebrow')}</p>
              <h1>{t('hero.title')}</h1>
              <p className="lead">{t('hero.lead')}</p>
              <div className="actions">
                <a className="btn primary" href="#contact">{t('hero.primary')}</a>
                <a className="btn quiet" href="#services">{t('hero.secondary')}</a>
              </div>
              <p className="note">{t('hero.note')}</p>
              <ul className="facts">
                {tags[locale].map((label) => (
                  <li key={label}>{label}</li>
                ))}
              </ul>
            </div>
            <SystemLoop locale={locale} />
          </div>
        </section>

        <div className="proof">
          <div className="wrap">
            <h2 className="proof-lab">{t('proof.label')}</h2>
            <ul className="chips">
              {projects.map((p) => (
                <li className="chip" key={p.id}>
                  <bdi>{p.title}</bdi>
                  <span>{t('proof.status')}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <section id="services" className="sec">
          <div className="wrap">
            <div className="sec-head">
              <div>
                <h2>{t('services.title')}</h2>
                <p>{t('services.lead')}</p>
              </div>
              <a className="btn quiet sm" href={`/${locale}/services`}>{t('nav.allServices')}</a>
            </div>
            <ServiceGrid locale={locale} />
          </div>
        </section>

        <section id="how" className="sec band">
          <div className="wrap">
            <div className="sec-head">
              <div>
                <h2>{t('method.title')}</h2>
                <p>{t('method.lead')}</p>
              </div>
            </div>
            <ol className="steps">
              {steps[locale].map(([n, title, body]) => (
                <li className="step" key={n}>
                  <span className="step-n">{n}</span>
                  <h3>{title}</h3>
                  <p>{body}</p>
                </li>
              ))}
            </ol>
          </div>
        </section>

        <section id="funnel" className="sec">
          <div className="wrap funnel">
            <div className="funnel-art">
              <Funnel locale={locale} />
            </div>
            <div>
              <h2>{f.title}</h2>
              <p className="funnel-lead">{f.lead}</p>
              <ul className="ticks">
                {f.bullets.map((b) => (
                  <li key={b}>{b}</li>
                ))}
              </ul>
            </div>
          </div>
        </section>

        <section id="work" className="sec band">
          <div className="wrap">
            <div className="sec-head">
              <div>
                <h2>{t('work.title')}</h2>
                <p>{t('work.lead')}</p>
              </div>
            </div>
            <ul className="work">
              {projects.map((p) => (
                <li key={p.id}>
                  {p.image ? (
                    // eslint-disable-next-line @next/next/no-img-element
                    <img className="work-img" src={p.image} alt="" />
                  ) : null}
                  <h3><bdi>{p.title}</bdi></h3>
                  <p>{p.summary}</p>
                  <span className="status">{t('proof.status')}</span>
                </li>
              ))}
            </ul>
          </div>
        </section>

        <section id="why" className="sec">
          <div className="wrap">
            <div className="sec-head">
              <div>
                <h2>{t('why.title')}</h2>
              </div>
            </div>
            <ul className="why">
              {why[locale].map(([title, body], i) => (
                <li key={title}>
                  <Icon name={whyIcons[i]} size={28} />
                  <h3>{title}</h3>
                  <p>{body}</p>
                </li>
              ))}
            </ul>
          </div>
        </section>

        <section className="cta" id="contact">
          <div className="wrap">
            <div>
              <h2>{t('cta.title')}</h2>
              <p>{t('cta.lead')}</p>
            </div>
            <a className="btn accent" href={`mailto:${settings.contact_email}`}>
              <Icon name="mail" size={20} />
              {t('cta.button')}
            </a>
          </div>
        </section>
      </main>

      <Footer locale={locale} email={settings.contact_email} />
    </>
  );
}
