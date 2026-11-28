import { Header } from '@/components/Header';
import { Footer } from '@/components/Footer';
import { services } from '@/lib/services';
import { getPosts } from '@/lib/content';
import type { Locale } from '@/lib/routing';

export const metadata = { title: 'الخدمات — Services' };

export default async function ServicesPage({ params }: { params: Promise<{ locale: Locale }> }) {
  const { locale } = await params;
  const ar = locale === 'ar';

  return (
    <>
      <Header locale={locale} showBlog={getPosts().length > 0} />
      <section className="svc-hero">
        <div className="wrap">
          <p className="eyebrow">🛠 {ar ? 'الخدمات' : 'Services'}</p>
          <h1>{ar ? 'خدمات تُطلب حسب الحاجة، بنطاق مكتوب' : 'Services, on demand, with a written scope'}</h1>
          <p className="lead">
            {ar
              ? 'ست خدمات أساسية. تقدر تاخد واحدة، أو تجمعهم في برنامج واحد. كل خدمة ليها مخرج واضح وسعر معلن قبل البدء.'
              : 'Six core services. Take one, or combine them into a single programme. Each has a clear output and a price agreed before we start.'}
          </p>
        </div>
      </section>

      <section style={{ paddingTop: 14 }}>
        <div className="wrap">
          <div className="svc-list">
            {services.map((s) => (
              <article className="svc" id={s.id} key={s.id}>
                <div className="n">{s.index}</div>
                <div>
                  <h3>{s.title[locale]}</h3>
                  <p>{s.summary[locale]}</p>
                  <ul>
                    {s.deliverables[locale].map((d) => (
                      <li key={d}>{d}</li>
                    ))}
                  </ul>
                </div>
                <div className="meta">
                  <b>{ar ? 'الشكل' : 'Shape'}</b>
                  {s.shape[locale]}
                  <b style={{ marginTop: 10 }}>{s.extra[locale].label}</b>
                  {s.extra[locale].value}
                </div>
              </article>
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
            <h2>{ar ? 'مش عارف تبدأ بأي خدمة؟' : 'Not sure which service to start with?'}</h2>
            <p>{ar ? 'التشخيص هو اللي بيحدد. 45 دقيقة، ومخرج مكتوب، بدون التزام.' : 'The diagnostic decides. 45 minutes, a written output, no commitment.'}</p>
          </div>
          <a className="btn primary" href="mailto:hello@tact.example">{ar ? 'اطلب تشخيص' : 'Request a diagnostic'} ↗</a>
        </div>
      </div>

      <Footer locale={locale} />
    </>
  );
}
