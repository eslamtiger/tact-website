import { useTranslations } from 'next-intl';
import type { Locale } from '@/lib/routing';
import { stages } from '@/lib/journey';

/** The four stages. `detailed` adds what we do, what we need, and the client decision. */
export function Stages({ locale, detailed = false }: { locale: Locale; detailed?: boolean }) {
  const t = useTranslations('journey');
  return (
    <ol className={`stages${detailed ? ' detailed' : ''}`}>
      {stages.map((s) => (
        <li className="stage" key={s.n}>
          <span className="stage-n" aria-hidden="true">{s.n}</span>
          <h3>{s.title[locale]}</h3>
          {detailed ? (
            <dl>
              <dt>{t('get')}</dt>
              <dd>{s.get[locale]}</dd>
              <dt>{t('doing')}</dt>
              <dd>{s.doing[locale]}</dd>
              <dt>{t('you')}</dt>
              <dd>{s.you[locale]}</dd>
              <dt className="dec">{t('decision')}</dt>
              <dd className="dec">{s.decision[locale]}</dd>
            </dl>
          ) : (
            <>
              <p>{s.get[locale]}</p>
              <p className="stage-dec">
                <b>{t('decision')}:</b> {s.decision[locale]}
              </p>
            </>
          )}
        </li>
      ))}
    </ol>
  );
}
