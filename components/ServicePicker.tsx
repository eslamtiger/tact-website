import Link from 'next/link';
import { useTranslations } from 'next-intl';
import type { Locale } from '@/lib/routing';
import { needs, servicesByNeed } from '@/lib/services';
import { ServiceIcon } from './ServiceIcon';

/** "Pick what you need": nine light cards grouped by need.
 *  Card = icon + name + the visitor's problem + "start with this" (preselects the form) + details link.
 *  "What you get" lives on the services page. */
export function ServicePicker({ locale }: { locale: Locale }) {
  const t = useTranslations('pick');
  return (
    <div className="picker">
      {needs.map((need) => (
        <div className="need" id={`need-${need.id}`} key={need.id}>
          <div className="need-head">
            <h3>{need.title[locale]}</h3>
            <p>{need.question[locale]}</p>
          </div>
          <div className="need-cards">
            {servicesByNeed(need.id).map((s) => (
              <article className="pcard pcard-lite" id={`svc-${s.id}`} key={s.id} aria-labelledby={`svc-${s.id}-t`}>
                <div className="pcard-top">
                  <ServiceIcon id={s.id} tile />
                  <h4 id={`svc-${s.id}-t`}>{s.title[locale]}</h4>
                </div>
                <p className="pcard-problem">{s.problem[locale]}</p>
                <div className="pcard-actions">
                  <a className="btn primary sm" href="#contact" data-service={s.id}>
                    {t('start')}
                    <span className="sr-only"> — {s.title[locale]}</span>
                  </a>
                  <Link className="more" href={`/${locale}/services#${s.id}`}>
                    {t('more')}
                    <span className="sr-only"> — {s.title[locale]}</span>
                    <span className="arrow" aria-hidden="true" />
                  </Link>
                </div>
              </article>
            ))}
          </div>
        </div>
      ))}
    </div>
  );
}
