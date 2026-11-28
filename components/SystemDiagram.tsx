import type { Locale } from '@/lib/routing';

const cells = {
  ar: [
    ['01 DIAGNOSE', 'تشخيص', 'أرقام وفرص ومخاطر'],
    ['02 BUILD', 'بناء', 'نظام وSOP ومؤشرات'],
    ['03 RUN', 'تشغيل', 'تنفيذ مع فريقك'],
    ['04 MEASURE', 'قياس', 'تقرير شهري وقرار']
  ],
  en: [
    ['01 DIAGNOSE', 'Diagnose', 'Numbers and gaps'],
    ['02 BUILD', 'Build', 'Systems and KPIs'],
    ['03 RUN', 'Run', 'Execution with your team'],
    ['04 MEASURE', 'Measure', 'Monthly review']
  ]
} as const;

export function SystemDiagram({ locale }: { locale: Locale }) {
  return (
    <div className="diagram">
      <h4>{locale === 'ar' ? 'نظام النمو' : 'The growth system'}</h4>
      <div className="cap">DIAGNOSE → BUILD → RUN → MEASURE</div>
      <div className="sys">
        {cells[locale].map(([idx, title, desc]) => (
          <div className="cell" key={idx}>
            <span className="idx">{idx}</span>
            <h5>{title}</h5>
            <p>{desc}</p>
          </div>
        ))}
        <div className="hub">TACT</div>
      </div>
    </div>
  );
}
