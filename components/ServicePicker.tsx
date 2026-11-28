import Link from 'next/link';
import { useTranslations } from 'next-intl';
import type { Locale } from '@/lib/routing';
import { needs, servicesByNeed } from '@/lib/services';
import { ServiceIcon } from './ServiceIcon';

/** "Pick what you need": all nine services grouped by the visitor's need. */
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
              <article className="pcard" key={s.id}>
                <div className="pcard-top">
                  <ServiceIcon id={s.id} />
                  <h4>{s.title[locale]}</h4>
                </div>
                <dl>
                  <dt>{t('problem')}</dt>
                  <dd>{s.problem[locale]}</dd>
                  <dt>{t('get')}</dt>
                  <dd>{s.outcome[locale]}</dd>
                </dl>
                <Link className="more" href={`/${locale}/journey#p-${s.id}`}>
                  {t('link')}
                  <span className="arrow" aria-hidden="true" />
                  <span className="sr-only"> — {s.title[locale]}</span>
                </Link>
              </article>
            ))}
          </div>
        </div>
      ))}
    </div>
  );
}
