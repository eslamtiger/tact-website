import { useTranslations } from 'next-intl';
import type { Locale } from '@/lib/routing';
import { stages } from '@/lib/journey';

/**
 * The four stages.
 * Default (home page): four compact cards, `get` + the client decision. Output unchanged since v3.
 * `detailed` (journey page): a vertical timeline. Number circle on the start edge, a line joining the
 * steps, and get / doing / you / decision for each; the decision is the emphasised row.
 */
export function Stages({ locale, detailed = false }: { locale: Locale; detailed?: boolean }) {
  const t = useTranslations('journey');

  if (detailed) {
    return (
      <ol className="timeline">
        {stages.map((s) => (
          <li className="tl-step" key={s.n}>
            <span className="tl-n" aria-hidden="true">{s.n}</span>
            <div className="tl-body">
              <h3>{s.title[locale]}</h3>
              <dl className="tl-dl">
                <div className="tl-get">
                  <dt>{t('get')}</dt>
                  <dd>{s.get[locale]}</dd>
                </div>
                <div>
                  <dt>{t('doing')}</dt>
                  <dd>{s.doing[locale]}</dd>
                </div>
                <div>
                  <dt>{t('you')}</dt>
                  <dd>{s.you[locale]}</dd>
                </div>
                <div className="tl-dec">
                  <dt>{t('decision')}</dt>
                  <dd>{s.decision[locale]}</dd>
                </div>
              </dl>
            </div>
          </li>
        ))}
      </ol>
    );
  }

  return (
    <ol className="stages">
      {stages.map((s) => (
        <li className="stage" key={s.n}>
          <span className="stage-n" aria-hidden="true">{s.n}</span>
          <h3>{s.title[locale]}</h3>
          <p>{s.get[locale]}</p>
          <p className="stage-dec">
            <b>{t('decision')}:</b> {s.decision[locale]}
          </p>
        </li>
      ))}
    </ol>
  );
}
