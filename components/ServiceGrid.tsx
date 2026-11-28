import Link from 'next/link';
import { services } from '@/lib/services';
import type { Locale } from '@/lib/routing';

const icons = ['📊', '🔍', '📣', '🤖', '💻', '🎬'];

export function ServiceGrid({ locale }: { locale: Locale }) {
  return (
    <div className="grid3">
      {services.map((s, i) => (
        <article className={`card c${i + 1}`} key={s.id}>
          <div className="ico">{icons[i]}</div>
          <span className="num">{s.index}</span>
          <h3>{s.title[locale]}</h3>
          <p>{s.summary[locale]}</p>
          <Link className="tag" href={`/${locale}/services#${s.id}`}>
            {s.shape[locale]}
          </Link>
        </article>
      ))}
    </div>
  );
}
