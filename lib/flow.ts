import type { Locale } from '@/lib/routing';

type L = Record<Locale, string>;
/** The path from first conversation to delivery, in the visitor's order. Only facts already on the site. */
export const flow: { n: string; title: L; text: L; out: L }[] = [
  { n: '01', title: { ar: 'أول تقييم', en: 'First assessment' },
    text: { ar: '45 دقيقة نسمعك فيها ونبص على أرقامك وقنواتك.', en: '45 minutes: we listen and look at your numbers and channels.' },
    out: { ar: 'صورة واضحة لمشكلتك', en: 'A clear picture of your problem' } },
  { n: '02', title: { ar: 'بحث السوق', en: 'Market research' },
    text: { ar: 'نفهم عملاءك ومنافسيك قبل ما نقترح أي حاجة.', en: 'We study your customers and competitors before proposing anything.' },
    out: { ar: 'أولويات مكتوبة', en: 'Written priorities' } },
  { n: '03', title: { ar: 'خطة وعرض', en: 'Plan and proposal' },
    text: { ar: 'النطاق والمواعيد والسعر وطريقة قياس النجاح، مكتوبين.', en: 'Scope, dates, price and how success is measured, in writing.' },
    out: { ar: 'عرض توافق عليه الأول', en: 'A proposal you approve first' } },
  { n: '04', title: { ar: 'تنفيذ', en: 'Execution' },
    text: { ar: 'تسويق وإعلانات وأتمتة ومحتوى حسب خطتك، بتحديث منتظم.', en: 'Marketing, ads, automation and content per your plan, with regular updates.' },
    out: { ar: 'شغل شغال وتعرف حالته', en: 'Work running, with visible status' } },
  { n: '05', title: { ar: 'قياس وتطوير', en: 'Measure and improve' },
    text: { ar: 'نراجع النتيجة معاك ونقرر نكمل إيه ونعدّل إيه.', en: 'We review results together and decide what to continue and adjust.' },
    out: { ar: 'قرار مبني على أرقام', en: 'A decision based on numbers' } }
];
