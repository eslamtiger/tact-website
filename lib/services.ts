import type { Locale } from './routing';

export type Service = {
  id: string;
  index: string;
  title: Record<Locale, string>;
  summary: Record<Locale, string>;
  deliverables: Record<Locale, string[]>;
  shape: Record<Locale, string>;
  extra: Record<Locale, { label: string; value: string }>;
  slug: Record<Locale, string>;
};

/**
 * Service list built from the owner's 04:44 voice note as relayed by the main agent:
 * management, research, marketing, automation, digital products, video — offered as a service.
 */
export const services: Service[] = [
  {
    id: 'management',
    index: '01',
    title: { ar: 'الإدارة والنمو', en: 'Management and growth' },
    summary: {
      ar: 'للشركات اللي كبرت وبقت الإدارة بالخبرة مش بنظام. بنشخص ونبني الهيكل والمؤشرات وطريقة القرار.',
      en: 'For companies that outgrew experience-run management: we diagnose and build structure, KPIs and decision routines.'
    },
    deliverables: {
      ar: ['تشخيص تشغيلي 10–15 يوم', 'بناء نظام إدارة وSOP', 'خطة 90 يوم قابلة للقياس'],
      en: ['10–15 day operational diagnostic', 'Management system and SOPs', 'Measurable 90-day plan']
    },
    shape: { ar: 'تشخيص مدفوع ثم مشروع أو اشتراك', en: 'Paid diagnostic, then project or retainer' },
    extra: {
      ar: { label: 'لمين', value: 'شركات 10–50 موظف عندها إيراد ثابت.' },
      en: { label: 'Audience', value: 'Companies with 10–50 staff and steady revenue.' }
    },
    slug: { ar: 'al-edara', en: 'management' }
  },
  {
    id: 'research',
    index: '02',
    title: { ar: 'البحث وتحليل السوق', en: 'Research and market analysis' },
    summary: {
      ar: 'قبل ما تصرف على منتج أو حملة، نتأكد إن فيه طلب وقدرة دفع وسعر مناسب.',
      en: 'Before you spend on a product or campaign, we test demand, willingness to pay and pricing.'
    },
    deliverables: {
      ar: ['تحليل منافسين وأسعار', 'مقابلات عملاء واختبار طلب', 'توصية تموضع وسعر'],
      en: ['Competitor and pricing analysis', 'Customer interviews and demand test', 'Positioning and pricing recommendation']
    },
    shape: { ar: 'مشروع بحثي 2–4 أسابيع', en: 'Research project, 2–4 weeks' },
    extra: {
      ar: { label: 'المخرج', value: 'تقرير قرار، مش تقرير معلومات.' },
      en: { label: 'Outcome', value: 'A decision report, not an information report.' }
    },
    slug: { ar: 'al-bahth', en: 'research' }
  },
  {
    id: 'marketing',
    index: '03',
    title: { ar: 'التسويق والمبيعات', en: 'Marketing and sales' },
    summary: {
      ar: 'من الرسالة للسوق لحد إغلاق الصفقة. بنشتغل على المسار كله، مش على الإعلان بس.',
      en: 'From market message to closed deal. We work the whole path, not just the ad.'
    },
    deliverables: {
      ar: ['استراتيجية وقنوات وميزانية', 'حملات ومحتوى وSEO', 'مسار بيع وتقارير أسبوعية'],
      en: ['Strategy, channels and budget', 'Campaigns, content and SEO', 'Sales path and weekly reporting']
    },
    shape: { ar: 'اشتراك شهري أو حملة محددة', en: 'Monthly retainer or fixed campaign' },
    extra: {
      ar: { label: 'القياس', value: 'عملاء محتملون مؤهلون، مش لايكات.' },
      en: { label: 'Measure', value: 'Qualified leads, not likes.' }
    },
    slug: { ar: 'al-tasweeq', en: 'marketing' }
  },
  {
    id: 'automation',
    index: '04',
    title: { ar: 'الأتمتة والذكاء الاصطناعي', en: 'Automation and AI' },
    summary: {
      ar: 'بنشيل الشغل اليدوي المتكرر: تقارير، متابعة، ردود، وربط الأنظمة ببعضها.',
      en: 'We remove repetitive manual work: reporting, follow-up, replies and connecting systems.'
    },
    deliverables: {
      ar: ['خريطة عمليات قابلة للأتمتة', 'تنفيذ بـn8n ووكلاء', 'توثيق وتدريب الفريق'],
      en: ['Automation opportunity map', 'Build with n8n and agents', 'Documentation and team training']
    },
    shape: { ar: 'تنفيذ بمشروع + دعم شهري', en: 'Project build + monthly support' },
    extra: {
      ar: { label: 'ملاحظة', value: 'بنستخدم أدوات مفتوحة المصدر قدر الإمكان لتقليل التكلفة.' },
      en: { label: 'Note', value: 'We use open-source tools where possible to keep cost down.' }
    },
    slug: { ar: 'al-atmata', en: 'automation' }
  },
  {
    id: 'products',
    index: '05',
    title: { ar: 'المنتجات الرقمية', en: 'Digital products' },
    summary: {
      ar: 'مواقع، منصات تعليمية، تطبيقات، وألعاب تعليمية — من التصور للإطلاق.',
      en: 'Websites, learning platforms, apps and educational games, from concept to launch.'
    },
    deliverables: {
      ar: ['موقع أو منصة أو متجر', 'لعبة تعليمية أو نظام تحفيز', 'اختبارات جودة وأداء قبل النشر'],
      en: ['Website, platform or store', 'Educational game or incentive system', 'QA and performance before launch']
    },
    shape: { ar: 'مشروع بمراحل واعتماد', en: 'Staged project with sign-off' },
    extra: {
      ar: { label: 'المخرج', value: 'كود على GitHub + تسليم ونشر.' },
      en: { label: 'Outcome', value: 'Code on GitHub plus handover and launch.' }
    },
    slug: { ar: 'al-montagat', en: 'products' }
  },
  {
    id: 'video',
    index: '06',
    title: { ar: 'الفيديو والمحتوى الإبداعي', en: 'Video and creative' },
    summary: {
      ar: 'إعلانات، ريلز، موشن جرافيك، وإنتاج مدعوم بالذكاء الاصطناعي، بهوية بصرية واحدة.',
      en: 'Ads, short-form video, motion graphics and AI production under one visual identity.'
    },
    deliverables: {
      ar: ['سكربت وإخراج وتنفيذ', 'نسخ قصيرة للمنصات', 'مكتبة أصول للعلامة'],
      en: ['Script, direction and production', 'Short-form versions per platform', 'Brand asset library']
    },
    shape: { ar: 'حسب الحاجة', en: 'As needed' },
    extra: {
      ar: { label: 'ملاحظة', value: 'أي صورة لنساء تكون محجبة حسب طلبك.' },
      en: { label: 'Note', value: 'Any image of women is veiled, per your instruction.' }
    },
    slug: { ar: 'al-video', en: 'video' }
  }
];

export const projects = [
  {
    id: 'maarej',
    status: 'in-progress' as const,
    title: { ar: 'معارج — منصة تعليمية', en: 'Maarej — education platform' },
    summary: {
      ar: 'بناء منصة للسنتر التعليمي: صفحات، إدارة محتوى، وتشغيل للمدرسين. المشروع في مرحلة البناء.',
      en: 'Platform for a learning centre: pages, content management and teacher operations. Still in build.'
    }
  },
  {
    id: 'math-quest',
    status: 'in-progress' as const,
    title: { ar: 'Math Quest — لعبة تعليمية للرياضيات', en: 'Math Quest — a maths learning game' },
    summary: {
      ar: 'لعبة تعليمية بمنهج مصري، تصميم لعبة من GPT وتنفيذ هندسي عندنا، مع اختبارات آلية.',
      en: 'Educational game on the Egyptian curriculum: game design by GPT, engineering and automated tests by TACT.'
    }
  },
  {
    id: 'rawnaq',
    status: 'in-progress' as const,
    title: { ar: 'رونق — أنظمة مبيعات', en: 'Rawnaq — sales systems' },
    summary: {
      ar: 'أنظمة مبيعات ومتابعة للعملاء. المشروع قيد التنفيذ.',
      en: 'Sales and customer follow-up systems. Still in progress.'
    }
  },
  {
    id: 'el-deeb',
    status: 'in-progress' as const,
    title: { ar: 'صيدليات الديب — تسويق', en: 'El-Deeb Pharmacies — marketing' },
    summary: {
      ar: 'تسويق ومحتوى لسلسلة صيدليات. المشروع قيد التنفيذ.',
      en: 'Marketing and content for a pharmacy chain. Still in progress.'
    }
  }
];
