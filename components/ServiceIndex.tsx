import { useTranslations } from 'next-intl';
import type { Locale } from '@/lib/routing';
import { needs, servicesByNeed } from '@/lib/services';
import { ServiceIcon } from './ServiceIcon';

/** Hero index: all nine services, grouped under the three needs. Each tile jumps to that service's card (#svc-<id>)
 *  and appears on its own as it scrolls into view (see ScrollFx). */
export function ServiceIndex({ locale }: { locale: Locale }) {
  const t = useTranslations('hero');
  let n = 0;
  return (
    <nav className="svx" aria-labelledby="svc-index-title">
      <h2 id="svc-index-title" className="svx-title">{t('indexTitle')}</h2>
      <div className="svx-cols">
        {needs.map((need, g) => (
          <section className={`svx-col g${g}`} key={need.id} aria-labelledby={`idx-${need.id}`}>
            <p className="svx-need" id={`idx-${need.id}`}>{need.title[locale]}</p>
            <ul className="svx-list">
              {servicesByNeed(need.id).map((s) => (
                <li key={s.id}>
                  <a className="stile" href={`#svc-${s.id}`}>
                    <span className="stile-n" aria-hidden="true">{String(++n).padStart(2, '0')}</span>
                    <ServiceIcon id={s.id} tile />
                    <span className="stile-body">
                      <b>{s.title[locale]}</b>
                      <small>{s.outcome[locale]}</small>
                    </span>
                    <span className="stile-go" aria-hidden="true">{locale === 'ar' ? '←' : '→'}</span>
                  </a>
                </li>
              ))}
            </ul>
          </section>
        ))}
      </div>
    </nav>
  );
}
