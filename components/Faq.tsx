import { useTranslations } from 'next-intl';
import type { Locale } from '@/lib/routing';

const items = [1, 2, 3, 4, 5] as const;

/** Common questions. Native <details>, answers come only from existing content (faq.* keys). */
export function Faq({ className }: { locale: Locale; className?: string }) {
  const t = useTranslations('faq');
  return (
    <section id="faq" className={className} aria-labelledby="faq-title">
      <div className="wrap faq-grid">
        <div className="sec-head faq-head">
          <div>
            <p className="kicker">{t('kicker')}</p>
            <h2 id="faq-title">{t('title')}</h2>
          </div>
        </div>
        <div className="faq-list">
          {items.map((i) => (
            <details className="faq-item" key={i}>
              <summary>
                <span>{t(`q${i}`)}</span>
                <span className="faq-chev" aria-hidden="true" />
              </summary>
              <p>{t(`a${i}`)}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
