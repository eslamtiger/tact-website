import { Header } from '@/components/Header';
import { Footer } from '@/components/Footer';
import { services } from '@/lib/services';
import type { Locale } from '@/lib/routing';

export const metadata = { title: 'الخدمات — Services' };

export default async function ServicesPage({ params }: { params: Promise<{ locale: Locale }> }) {
  const { locale } = await params;
  const ar = locale === 'ar';

  return (
    <>
      <Header locale={locale} />
      <section className="svc-hero">
        <div className="wrap">
          <p className="eyebrow"><i />Services</p>
          <h1>{ar ? 'خدمات تُطلب حسب الحاجة، بنطاق مكتوب' : 'Services, on demand, with a written scope'}</h1>
          <p className="lead">
            {ar
              ? 'ست خدمات أساسية. تقدر تاخد واحدة، أو تجمعهم في برنامج واحد. كل خدمة ليها مخرج واضح وسعر معلن قبل البدء.'
              : 'Six core services. Take one, or combine them into a single programme. Each has a clear output and a price agreed before we start.'}
          </p>
        </div>
      </section>

      <section style={{ paddingTop: 20 }}>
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
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <Footer locale={locale} />
    </>
  );
}
