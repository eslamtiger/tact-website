import { useTranslations } from 'next-intl';
import { Header } from '@/components/Header';
import { Footer } from '@/components/Footer';
import { ServiceGrid } from '@/components/ServiceGrid';
import { Collage } from '@/components/Collage';
import { Funnel } from '@/components/Funnel';
import { getProjects, getPosts, getSettings } from '@/lib/content';
import type { Locale } from '@/lib/routing';

export default async function Home({ params }: { params: Promise<{ locale: Locale }> }) {
  const { locale } = await params;
  return <HomeView locale={locale} />;
}

const tags = {
  ar: [
    ['مصر أولًا', 't'],
    ['الخليج بعدها', 'a'],
    ['6 خدمات', 'i'],
    ['عربي + إنجليزي', 'c']
  ],
  en: [
    ['Egypt first', 't'],
    ['Then the Gulf', 'a'],
    ['6 services', 'i'],
    ['Arabic + English', 'c']
  ]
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
    ['⚙️', 'إدارة ونمو وتقنية', 'معظم الوكالات بتبيع تسويق. إحنا بنربط التسويق بالمبيعات والعمليات والأنظمة.'],
    ['✅', 'تنفيذ مش توصيات', 'بنقف معاك لحد ما النظام يشتغل. التقرير هو بداية الشغل، مش نهايته.'],
    ['💬', 'وضوح في النطاق والسعر', 'العرض مكتوب: إيه اللي داخل، إيه اللي خارج، وإزاي هنقيسه.']
  ],
  en: [
    ['⚙️', 'Management, marketing, technology', 'Most agencies sell marketing. We connect marketing to sales, operations and systems.'],
    ['✅', 'Execution, not recommendations', 'We stay until the system runs. The report is the start of the work, not the end.'],
    ['💬', 'Clear scope and price', 'A written proposal: what is in, what is out, and how we measure it.']
  ]
} as const;

const dotOrder = ['t', 'a', 'i', 'c'] as const;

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
      <Header locale={locale} whatsapp={settings.whatsapp} showBlog={hasBlog} />

      <section className="hero">
        <div className="wrap">
          <div>
            <p className="eyebrow">🧭 {t('hero.eyebrow')}</p>
            <h1>{t('hero.title')}</h1>
            <p className="lead">{t('hero.lead')}</p>
            <div className="actions">
              <a className="btn primary" href="#contact">{t('hero.primary')} ⏱</a>
              <a className="btn ghost" href="#services">{t('hero.secondary')}</a>
            </div>
            <p className="note">{t('hero.note')}</p>
            <div className="tags">
              {tags[locale].map(([label, tone]) => (
                <span className="tagpill" key={label}>
                  <i className={`dot ${tone}`} />
                  {label}
                </span>
              ))}
            </div>
          </div>
          <Collage locale={locale} />
        </div>
      </section>

      <div className="proof">
        <div className="wrap">
          <span className="lab">📂 {t('proof.label')}</span>
          <div className="chips">
            {projects.map((p, i) => (
              <span className="chip" key={p.id}>
                <i className={`dot ${dotOrder[i % dotOrder.length]}`} />
                {p.title}
                <span>{t('proof.status')}</span>
              </span>
            ))}
          </div>
        </div>
      </div>

      <section id="services">
        <div className="wrap">
          <div className="sec-head">
            <div>
              <p className="kicker">🛠 {t('services.kicker')}</p>
              <h2>{t('services.title')}</h2>
              <p>{t('services.lead')}</p>
            </div>
            <a className="btn ghost sm" href={`/${locale}/services`}>{t('nav.allServices')}</a>
          </div>
          <ServiceGrid locale={locale} />
        </div>
      </section>

      <section id="how" className="band">
        <div className="wrap">
          <div className="sec-head">
            <div>
              <p className="kicker">🔁 {t('method.kicker')}</p>
              <h2>{t('method.title')}</h2>
              <p>{t('method.lead')}</p>
            </div>
          </div>
          <div className="steps">
            {steps[locale].map(([n, title, body]) => (
              <div className="step" key={n}>
                <b className="b">{n}</b>
                <h4>{title}</h4>
                <p>{body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="funnel">
        <div className="wrap funnel">
          <div className="art">
            <Funnel locale={locale} />
          </div>
          <div>
            <p className="kicker">🎯 {f.kicker}</p>
            <h2>{f.title}</h2>
            <p>{f.lead}</p>
            <ul>
              {f.bullets.map((b) => (
                <li key={b}>{b}</li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <section id="work">
        <div className="wrap">
          <div className="sec-head">
            <div>
              <p className="kicker">🚩 {t('work.kicker')}</p>
              <h2>{t('work.title')}</h2>
              <p>{t('work.lead')}</p>
            </div>
          </div>
          <div className="work">
            {projects.map((p) => (
              <article key={p.id}>
                {p.image ? (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img className="work-img" src={p.image} alt="" />
                ) : null}
                <span className="badge">⏳ {t('proof.status')}</span>
                <h3>{p.title}</h3>
                <p>{p.summary}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section id="why" className="band">
        <div className="wrap">
          <div className="sec-head">
            <div>
              <p className="kicker">✨ {t('why.kicker')}</p>
              <h2>{t('why.title')}</h2>
            </div>
          </div>
          <div className="why">
            {why[locale].map(([icon, title, body]) => (
              <div key={title}>
                <span className="emoji">{icon}</span>
                <h4>{title}</h4>
                <p>{body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <div className="cta" id="contact">
        <span className="shape s1" />
        <span className="shape s2" />
        <span className="shape s3" />
        <div className="wrap">
          <div>
            <h2>{t('cta.title')}</h2>
            <p>{t('cta.lead')}</p>
          </div>
          <a className="btn primary" href={`mailto:${settings.contact_email}`}>{t('cta.button')} ↗</a>
        </div>
      </div>

      <Footer locale={locale} />
    </>
  );
}
