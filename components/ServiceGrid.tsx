import Link from 'next/link';
import { services } from '@/lib/services';
import type { Locale } from '@/lib/routing';
import { Icon, type IconName } from './Icon';

export function ServiceGrid({ locale }: { locale: Locale }) {
  return (
    <ul className="svc-grid">
      {services.map((s) => (
        <li key={s.id}>
          <Link className="svc-cell" href={`/${locale}/services#${s.id}`}>
            <span className="svc-ico">
              <Icon name={s.id as IconName} />
            </span>
            <h3>{s.title[locale]}</h3>
            <p>{s.summary[locale]}</p>
            <span className="svc-shape">{s.shape[locale]}</span>
          </Link>
        </li>
      ))}
    </ul>
  );
}
