import type { Locale } from '@/lib/routing';
import { Icon, type IconName } from './Icon';

/**
 * Hero visual: the TACT growth system as a closed loop (Diagnose, Build, Run, Measure).
 * Replaces the pastel collage. Same copy as before; the loop draws itself once on load
 * (CSS only, disabled under prefers-reduced-motion).
 */
const copy = {
  ar: {
    title: 'نظام النمو',
    body: 'تشخيص ← بناء ← تشغيل ← قياس',
    stages: ['تشخيص', 'بناء', 'تشغيل', 'قياس'],
    legend: [
      { icon: 'automation', title: 'أتمتة وربط', body: 'عمليات وأنظمة تتكلم مع بعضها' },
      { icon: 'marketing', title: 'قمع واضح', body: 'من زائر لتشخيص لعرض لعميل' },
      { icon: 'management', title: 'قياس شهري', body: 'إيه اللي اشتغل، وإيه اللي يتوقف' }
    ]
  },
  en: {
    title: 'Growth system',
    body: 'Diagnose → Build → Run → Measure',
    stages: ['Diagnose', 'Build', 'Run', 'Measure'],
    legend: [
      { icon: 'automation', title: 'Automation', body: 'Processes and tools that talk to each other' },
      { icon: 'marketing', title: 'Clear funnel', body: 'Visitor to diagnostic to proposal to client' },
      { icon: 'management', title: 'Monthly measure', body: 'What worked, what stops' }
    ]
  }
} as const;

export function SystemLoop({ locale }: { locale: Locale }) {
  const c = copy[locale];
  const rtl = locale === 'ar';
  // Reading order follows the script: clockwise in LTR, counter-clockwise in RTL.
  const end = rtl ? 44 : 316;
  const start = rtl ? 316 : 44;
  const nodes = [
    { x: 180, y: 44, lx: 180, ly: 92, anchor: 'middle' },
    { x: end, y: 150, lx: rtl ? 56 : 304, ly: 194, anchor: rtl ? 'start' : 'end' },
    { x: 180, y: 256, lx: 180, ly: 222, anchor: 'middle' },
    { x: start, y: 150, lx: rtl ? 304 : 56, ly: 194, anchor: rtl ? 'end' : 'start' }
  ] as const;

  return (
    <figure className="loop">
      <svg viewBox="0 0 360 300" role="img" aria-label={`${c.title}: ${c.body}`}>
        <rect className="loop-track-bg" x="44" y="44" width="272" height="212" rx="76" />
        <rect className="loop-track" x="44" y="44" width="272" height="212" rx="76" pathLength={100} />
        <text className="loop-title" x="180" y="140" textAnchor="middle">{c.title}</text>
        <text className="loop-sub" x="180" y="164" textAnchor="middle">{rtl ? 'كل خطوة لها مخرج مكتوب' : 'Each step has a written output'}</text>
        {nodes.map((n, i) => (
          <g key={i} className="loop-node" style={{ ['--i' as string]: i }}>
            <circle cx={n.x} cy={n.y} r="17" className={i === 0 ? 'n first' : 'n'} />
            <text x={n.x} y={n.y + 5} textAnchor="middle" className="n-num">{i + 1}</text>
            <text x={n.lx} y={n.ly} textAnchor={n.anchor} className="n-label">{c.stages[i]}</text>
          </g>
        ))}
      </svg>
      <ul className="loop-legend">
        {c.legend.map((l) => (
          <li key={l.title}>
            <Icon name={l.icon as IconName} size={20} />
            <div>
              <b>{l.title}</b>
              <span>{l.body}</span>
            </div>
          </li>
        ))}
      </ul>
    </figure>
  );
}
