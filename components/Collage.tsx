import type { Locale } from '@/lib/routing';

const copy = {
  ar: [
    { tone: 'teal arch', title: 'نظام النمو', body: 'تشخيص ← بناء ← تشغيل ← قياس', glyph: 'growth' },
    { tone: 'lemon', title: 'أتمتة وربط', body: 'عمليات وأنظمة تتكلم مع بعضها', glyph: 'network' },
    { tone: 'mint', title: 'قمع واضح', body: 'من زائر لتشخيص لعرض لعميل', glyph: 'funnel' },
    { tone: 'sky', title: 'قياس شهري', body: 'إيه اللي اشتغل، وإيه اللي يتوقف', glyph: 'dial' }
  ],
  en: [
    { tone: 'teal arch', title: 'Growth system', body: 'Diagnose → Build → Run → Measure', glyph: 'growth' },
    { tone: 'lemon', title: 'Automation', body: 'Processes and tools that talk to each other', glyph: 'network' },
    { tone: 'mint', title: 'Clear funnel', body: 'Visitor to diagnostic to proposal to client', glyph: 'funnel' },
    { tone: 'sky', title: 'Monthly measure', body: 'What worked, what stops', glyph: 'dial' }
  ]
} as const;

function Glyph({ name }: { name: string }) {
  if (name === 'growth')
    return (
      <svg className="glyph" width="34" height="34" viewBox="0 0 34 34" fill="none" aria-hidden="true">
        <path d="M3 27 L11 18 L18 22 L31 7" stroke="#A9DCC6" strokeWidth="2.2" strokeLinecap="round" />
        <circle cx="31" cy="7" r="3.2" fill="#EFAF3C" />
      </svg>
    );
  if (name === 'network')
    return (
      <svg className="glyph" width="34" height="34" viewBox="0 0 34 34" fill="none" aria-hidden="true">
        <circle cx="17" cy="7" r="4" stroke="#7A5B06" strokeWidth="2" />
        <circle cx="7" cy="26" r="4" stroke="#7A5B06" strokeWidth="2" />
        <circle cx="27" cy="26" r="4" stroke="#7A5B06" strokeWidth="2" />
        <path d="M17 11 V17 M17 17 L8 23 M17 17 L26 23" stroke="#7A5B06" strokeWidth="1.8" />
      </svg>
    );
  if (name === 'funnel')
    return (
      <svg className="glyph" width="34" height="34" viewBox="0 0 34 34" fill="none" aria-hidden="true">
        <path d="M4 6 H30 L22 16 V27 L12 30 V16 Z" stroke="#0E3B33" strokeWidth="2" strokeLinejoin="round" />
      </svg>
    );
  return (
    <svg className="glyph" width="34" height="34" viewBox="0 0 34 34" fill="none" aria-hidden="true">
      <circle cx="17" cy="17" r="12" stroke="#1C3E5C" strokeWidth="2.4" strokeDasharray="52 24" strokeLinecap="round" />
      <circle cx="17" cy="17" r="4" fill="#1C3E5C" />
    </svg>
  );
}

export function Collage({ locale }: { locale: Locale }) {
  return (
    <div className="collage">
      {copy[locale].map((tile) => (
        <div className={`tile ${tile.tone}`} key={tile.title}>
          <Glyph name={tile.glyph} />
          <div>
            <h5>{tile.title}</h5>
            <p>{tile.body}</p>
          </div>
        </div>
      ))}
      <div className="stamp">TACT · GROWTH SYSTEM</div>
    </div>
  );
}
