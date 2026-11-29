import { useTranslations } from 'next-intl';
import type { Locale } from '@/lib/routing';
import { needs, servicesByNeed } from '@/lib/services';
import { ServiceIcon } from './ServiceIcon';

/** Hero index: all nine services by name, grouped under the three needs.
 *  Each chip jumps to that service's card on the home page (#svc-<id>). */
export function ServiceIndex({ locale }: { locale: Locale }) {
  const t = useTranslations('hero');
  let k = 0; // running index so chips can appear one after another
  return (
    <nav className="svc-index" aria-labelledby="svc-index-title">
      <h2 id="svc-index-title" className="svc-index-title">{t('indexTitle')}</h2>
      {needs.map((n) => (
        <div className="svc-index-group" key={n.id}>
          <p className="svc-index-need" id={`idx-${n.id}`}>{n.title[locale]}</p>
          <ul className="chip-group" aria-labelledby={`idx-${n.id}`}>
            {servicesByNeed(n.id).map((s) => (
              <li key={s.id} style={{ ['--i' as string]: k++ }}>
                <a className="chip" href={`#svc-${s.id}`}>
                  <ServiceIcon id={s.id} tile />
                  <span>{s.title[locale]}</span>
                </a>
              </li>
            ))}
          </ul>
        </div>
      ))}
    </nav>
  );
}
