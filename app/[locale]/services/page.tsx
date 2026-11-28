import { Header } from '@/components/Header';
import { Footer } from '@/components/Footer';
import { Icon, type IconName } from '@/components/Icon';
import { services } from '@/lib/services';
import { getPosts, getSettings } from '@/lib/content';
import type { Locale } from '@/lib/routing';

export const metadata = { title: 'الخدمات — Services' };

export default async function ServicesPage({ params }: { params: Promise<{ locale: Locale }> }) {
  const { locale } = await params;
  const ar = locale === 'ar';
  const settings = getSettings();
  const email = settings.contact_email || 'hello@tact.example';

  return (
    <>
      <a className="skip" href="#main">{ar ? 'تخطَّ إلى المحتوى' : 'Skip to content'}</a>
      <Header locale={locale} whatsapp={settings.whatsapp} showBlog={getPosts().length > 0} />
      <main id="main">
        <section className="svc-hero">
          <div className="wrap">
            <p className="hero-meta">{ar ? 'الخدمات' : 'Services'}</p>
            <h1>{ar ? 'خدمات تُطلب حسب الحاجة، بنطاق مكتوب' : 'Services, on demand, with a written scope'}</h1>
            <p className="lead">
              {ar
                ? 'ست خدمات أساسية. تقدر تاخد واحدة، أو تجمعهم في برنامج واحد. كل خدمة ليها مخرج واضح وسعر معلن قبل البدء.'
                : 'Six core services. Take one, or combine them into a single programme. Each has a clear output and a price agreed before we start.'}
            </p>
            <nav className="jump" aria-label={ar ? 'انتقل إلى خدمة' : 'Jump to a service'}>
              {services.map((s) => (
                <a key={s.id} href={`#${s.id}`}>
                  <Icon name={s.id as IconName} size={18} />
                  {s.title[locale]}
                </a>
              ))}
            </nav>
          </div>
        </section>

        <section className="svc-body">
          <div className="wrap">
            <div className="svc-list">
              {services.map((s) => (
                <article className="svc" id={s.id} key={s.id}>
                  <span className="svc-ico">
                    <Icon name={s.id as IconName} size={26} />
                  </span>
                  <div className="svc-main">
                    <h2>{s.title[locale]}</h2>
                    <p>{s.summary[locale]}</p>
                    <ul className="ticks">
                      {s.deliverables[locale].map((d) => (
                        <li key={d}>{d}</li>
                      ))}
                    </ul>
                  </div>
                  <dl className="meta">
                    <div>
                      <dt>{ar ? 'الشكل' : 'Shape'}</dt>
                      <dd>{s.shape[locale]}</dd>
                    </div>
                    <div>
                      <dt>{s.extra[locale].label}</dt>
                      <dd>{s.extra[locale].value}</dd>
                    </div>
                  </dl>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="cta" id="contact">
          <div className="wrap">
            <div>
              <h2>{ar ? 'مش عارف تبدأ بأي خدمة؟' : 'Not sure which service to start with?'}</h2>
              <p>{ar ? 'التشخيص هو اللي بيحدد. 45 دقيقة، ومخرج مكتوب، بدون التزام.' : 'The diagnostic decides. 45 minutes, a written output, no commitment.'}</p>
            </div>
            <a className="btn accent" href={`mailto:${email}`}>
              <Icon name="mail" size={20} />
              {ar ? 'اطلب تشخيص' : 'Request a diagnostic'}
            </a>
          </div>
        </section>
      </main>

      <Footer locale={locale} email={email} />
    </>
  );
}
