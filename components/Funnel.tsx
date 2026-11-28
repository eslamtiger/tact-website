import type { Locale } from '@/lib/routing';

const labels = {
  ar: ['زائر', 'تشخيص', 'عرض', 'عميل'],
  en: ['Visitor', 'Diagnostic', 'Proposal', 'Client']
} as const;

// One hue (pine) stepping darker toward the client; the last stage carries the saffron mark.
const rows = [
  { w: 330, fill: '#E3ECE8', text: '#123B34' },
  { w: 250, fill: '#B9D3CA', text: '#123B34' },
  { w: 176, fill: '#2F7A6D', text: '#FFFFFF' },
  { w: 112, fill: '#0E4A41', text: '#FFFFFF' }
];

export function Funnel({ locale }: { locale: Locale }) {
  return (
    <svg
      className="funnel-svg"
      viewBox="0 0 360 300"
      role="img"
      aria-label={locale === 'ar' ? 'مسار من الزائر للعميل: زائر، تشخيص، عرض، عميل' : 'Visitor to client path: visitor, diagnostic, proposal, client'}
    >
      {rows.map((row, i) => {
        const y = i * 74;
        const x = (360 - row.w) / 2;
        const nextW = rows[i + 1] ? rows[i + 1].w : row.w - 20;
        const nx = (360 - nextW) / 2;
        return (
          <g key={row.w}>
            <polygon points={`${x},${y} ${x + row.w},${y} ${nx + nextW},${y + 66} ${nx},${y + 66}`} fill={row.fill} />
            <text x="180" y={y + 40} textAnchor="middle" fontSize="16" fontWeight="700" fill={row.text}>
              {labels[locale][i]}
            </text>
          </g>
        );
      })}
      <rect x="168" y="288" width="24" height="5" rx="2.5" fill="#F0B23A" />
    </svg>
  );
}
