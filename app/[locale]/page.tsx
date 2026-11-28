import { useTranslations } from 'next-intl';
import { Header } from '@/components/Header';
import { Footer } from '@/components/Footer';
import { ServiceGrid } from '@/components/ServiceGrid';
import { SystemDiagram } from '@/components/SystemDiagram';
import { projects } from '@/lib/services';
import type { Locale } from '@/lib/routing';

export default async function Home({ params }: { params: Promise<{ locale: Locale }> }) {
  const { locale } = await params;
  return <HomeView locale={locale} />;
}

function HomeView({ locale }: { locale: Locale }) {
  const t = useTranslations();
  const steps = [
    { n: '01', ar: ['تشخيص', 'أرقام الشركة والفرص والاختناقات. مخرج: تقرير أولويات وخطة 90 يوم.'], en: ['Diagnose', 'Numbers, opportunities, bottlenecks. Output: priorities and a 90-day plan.'] },
    { n: '02', ar: ['بناء', 'بناء النظام: خطة، عملية، أدوات، مؤشرات. مخرج: نظام موثق.'], en: ['Build', 'The system: plan, process, tools, KPIs. Output: documented system.'] },
    { n: '03', ar: ['تشغيل', 'تنفيذ مع فريقك أو بدلًا عنه في الجزء المتفق عليه.'], en: ['Run', 'Execution with your team or for you in the agreed scope.'] },
    { n: '04', ar: ['قياس', 'تقرير شهري: إيه اللي اشتغل، وإيه اللي يتوقف.'], en: ['Measure', 'Monthly report: what worked and what stops.'] }
  ];

  return (
    <>
      <Header locale={locale} />
      <section className="hero">
        <div className="wrap">
          <div>
            <p className="eyebrow"><i />{t('hero.eyebrow')}</p>
            <h1>{t('hero.title')}</h1>
            <p className="lead">{t('hero.lead')}</p>
            <div className="actions">
              <a className="btn" href="#contact">{t('hero.primary')}</a>
              <a className="btn ghost" href="#services">{t('hero.secondary')}</a>
            </div>
            <p className="note">{t('hero.note')}</p>
          </div>
          <SystemDiagram locale={locale} />
        </div>
      </section>

      <div className="proof">
        <div className="wrap">
          <span className="lab">{t('proof.label')}</span>
          <div className="chips">
            {projects.map((p) => (
              <span className="chip" key={p.id}>{p.title[locale]}<span>{t('proof.status')}</span></span>
            ))}
          </div>
        </div>
      </div>

      <section id="services">
        <div className="wrap">
          <div className="sec-head">
            <div>
              <p className="kicker">{t('services.kicker')}</p>
              <h2>{t('services.title')}</h2>
              <p>{t('services.lead')}</p>
            </div>
          </div>
          <ServiceGrid locale={locale} />
        </div>
      </section>

      <section id="how" style={{ background: 'var(--paper-2)', borderTop: '1px solid var(--line)', borderBottom: '1px solid var(--line)' }}>
        <div className="wrap">
          <div className="sec-head">
            <div>
              <p className="kicker">{t('method.kicker')}</p>
              <h2>{t('method.title')}</h2>
              <p>{t('method.lead')}</p>
            </div>
          </div>
          <div className="steps">
            {steps.map((s) => (
              <div className="step" key={s.n}>
                <b>{s.n}</b>
                <h4>{s[locale][0]}</h4>
                <p>{s[locale][1]}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="work">
        <div className="wrap">
          <div className="sec-head">
            <div>
              <p className="kicker">{t('work.kicker')}</p>
              <h2>{t('work.title')}</h2>
              <p>{t('work.lead')}</p>
            </div>
          </div>
          <div className="work">
            {projects.map((p) => (
              <article key={p.id}>
                <span className="badge">{t('proof.status')}</span>
                <h3>{p.title[locale]}</h3>
                <p>{p.summary[locale]}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <div className="cta" id="contact">
        <div className="wrap">
          <div>
            <h2>{t('cta.title')}</h2>
            <p>{t('cta.lead')}</p>
          </div>
          <a className="btn" href="mailto:hello@tact.example">{t('cta.button')}</a>
        </div>
      </div>

      <Footer locale={locale} />
    </>
  );
}
