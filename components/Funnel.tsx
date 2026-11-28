import type { Locale } from '@/lib/routing';

const labels = {
  ar: ['زائر', 'تشخيص', 'عرض', 'عميل'],
  en: ['Visitor', 'Diagnostic', 'Proposal', 'Client']
} as const;

const rows = [
  { w: 330, fill: '#DDEDE6', stroke: '#7FBBA6', text: '#0E3B33' },
  { w: 240, fill: '#FBEBC9', stroke: '#E5C27A', text: '#4A3B08' },
  { w: 165, fill: '#F8D8CC', stroke: '#DEA48E', text: '#5A2A18' },
  { w: 110, fill: '#12695F', stroke: '#0E5249', text: '#EAF6F2' }
];

export function Funnel({ locale }: { locale: Locale }) {
  return (
    <svg viewBox="0 0 360 300" role="img" aria-label={locale === 'ar' ? 'مسار من الزائر للعميل' : 'Visitor to client path'} style={{ width: '100%', height: 'auto' }}>
      {rows.map((row, i) => {
        const y = i * 72;
        const x = (360 - row.w) / 2;
        const nextW = rows[i + 1] ? rows[i + 1].w : row.w - 24;
        const nx = (360 - nextW) / 2;
        return (
          <g key={row.w}>
            <polygon points={`${x},${y} ${x + row.w},${y} ${nx + nextW},${y + 64} ${nx},${y + 64}`} fill={row.fill} stroke={row.stroke} strokeWidth="1.2" />
            <text x="180" y={y + 39} textAnchor="middle" fontSize="15" fontWeight="600" fill={row.text}>
              {labels[locale][i]}
            </text>
          </g>
        );
      })}
    </svg>
  );
}
