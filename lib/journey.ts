import type { Locale } from './routing';

type T = Record<Locale, string>;

export type Stage = {
  n: string;
  title: T;
  /** What the client gets at the end of this stage. */
  get: T;
  /** What we do during it. */
  doing: T;
  /** What we need from the client. */
  you: T;
  /** The client decision that closes the stage. */
  decision: T;
};

export const stages: Stage[] = [
  {
    n: '01',
    title: { ar: 'تشخيص', en: 'Diagnose' },
    get: {
      ar: 'صورة واضحة لمشكلتك الحقيقية، وأولويات مكتوبة: نبدأ بإيه ونأجل إيه.',
      en: 'A clear picture of your real problem, and written priorities: what to fix first and what can wait.'
    },
    doing: {
      ar: 'بنسمعك، وبنبص على أرقامك وقنواتك وطريقة شغلك، وبنفصل العَرَض عن السبب.',
      en: 'We listen, look at your numbers, channels and workflow, and separate symptoms from causes.'
    },
    you: {
      ar: '45 دقيقة من وقتك، وأي بيانات متاحة عندك. من غير أي التزام مالي.',
      en: '45 minutes of your time and whatever data you have. No financial commitment.'
    },
    decision: { ar: 'تكمل معانا ولا لأ. القرار ليك.', en: 'Whether to continue with us. Your call.' }
  },
  {
    n: '02',
    title: { ar: 'خطة', en: 'Plan' },
    get: {
      ar: 'عرض مكتوب: النطاق، اللي داخل واللي خارج، المواعيد، السعر، وإزاي هنقيس النجاح.',
      en: 'A written proposal: scope, what is in and out, dates, price, and how success will be measured.'
    },
    doing: {
      ar: 'بنختار الخدمة أو المزيج المناسب لحالتك بس، ومش بنبيعلك حاجة مش محتاجها.',
      en: 'We pick only the service, or mix, your case needs. Nothing you do not need.'
    },
    you: { ar: 'مراجعة العرض وتعديله معانا.', en: 'Review and shape the proposal with us.' },
    decision: { ar: 'توافق على النطاق والسعر قبل أي تنفيذ.', en: 'You approve scope and price before any work starts.' }
  },
  {
    n: '03',
    title: { ar: 'تنفيذ', en: 'Build and run' },
    get: {
      ar: 'الشغل نفسه: حملات، أنظمة، أتمتة، محتوى، أو منتج، مع تحديث منتظم تعرف منه إحنا فين.',
      en: 'The work itself: campaigns, systems, automations, content or product, with regular updates so you always know where things stand.'
    },
    doing: {
      ar: 'بننفذ مع فريقك أو بدلًا عنه في الجزء المتفق عليه، وكل حاجة بتتوثّق.',
      en: 'We work with your team, or for it, within the agreed scope, and document everything.'
    },
    you: { ar: 'شخص من عندك نرجعله في القرارات.', en: 'One person on your side for decisions.' },
    decision: { ar: 'تعتمد كل مخرج قبل اللي بعده.', en: 'You sign off each output before the next.' }
  },
  {
    n: '04',
    title: { ar: 'قياس', en: 'Measure' },
    get: {
      ar: 'تقرير بسيط: إيه اللي اشتغل، وإيه اللي يتوقف، وإيه الخطوة الجاية.',
      en: 'A plain report: what worked, what to stop, and what comes next.'
    },
    doing: {
      ar: 'بنراجع المؤشرات اللي اتفقنا عليها في الخطة، مش أرقام شكلها حلو وخلاص.',
      en: 'We review the metrics agreed in the plan, not vanity numbers.'
    },
    you: { ar: 'اجتماع مراجعة قصير.', en: 'A short review meeting.' },
    decision: { ar: 'نكمل، نعدّل، أو نوقف.', en: 'Continue, adjust, or stop.' }
  }
];

export type Capability = { title: T; body: T; services: string[] };

/** What the team can do — descriptive, no names, no numbers. */
export const capabilities: Capability[] = [
  {
    title: { ar: 'تفكير إداري واستراتيجي', en: 'Management and strategy' },
    body: {
      ar: 'نقدر نقرا أرقام شركتك، ونبني هيكل ومؤشرات وإجراءات تشغيل، ونحوّل المشكلة لخطة مكتوبة.',
      en: 'We read your numbers, build structure, KPIs and procedures, and turn a problem into a written plan.'
    },
    services: ['management', 'marketing-consulting']
  },
  {
    title: { ar: 'بحث وتحليل', en: 'Research and analysis' },
    body: {
      ar: 'تحليل منافسين وأسعار، مقابلات عملاء، واختبار طلب قبل ما تصرف.',
      en: 'Competitor and pricing analysis, customer interviews, and demand tests before you spend.'
    },
    services: ['research']
  },
  {
    title: { ar: 'تسويق وإعلانات', en: 'Marketing and ads' },
    body: {
      ar: 'رسالة، محتوى، SEO، وحملات ممولة على المنصات الأساسية، مع تتبع لحد البيع.',
      en: 'Messaging, content, SEO and paid campaigns on the major platforms, tracked through to the sale.'
    },
    services: ['marketing', 'ads']
  },
  {
    title: { ar: 'ذكاء اصطناعي وأتمتة', en: 'AI and automation' },
    body: {
      ar: 'وكلاء ومساعدين ذكاء اصطناعي، وأتمتة على n8n، وربط الأنظمة ببعض، مع توثيق وتدريب.',
      en: 'AI agents and assistants, n8n automations and system integrations, with documentation and training.'
    },
    services: ['ai', 'automation']
  },
  {
    title: { ar: 'هندسة منتجات رقمية', en: 'Digital product engineering' },
    body: {
      ar: 'مواقع ومنصات وألعاب تعليمية مبنية بـ Next.js و TypeScript، مع اختبارات آلية وكود ملكك.',
      en: 'Websites, platforms and learning games in Next.js and TypeScript, with automated tests and code you own.'
    },
    services: ['products']
  },
  {
    title: { ar: 'فيديو ومحتوى إبداعي', en: 'Video and creative' },
    body: {
      ar: 'سكربت وإخراج وموشن جرافيك وإنتاج مدعوم بالذكاء الاصطناعي، بهوية بصرية واحدة.',
      en: 'Scripting, direction, motion graphics and AI-assisted production under one visual identity.'
    },
    services: ['video']
  }
];

export const principles: { title: T; body: T }[] = [
  {
    title: { ar: 'عربي وإنجليزي أصلي', en: 'Native Arabic and English' },
    body: { ar: 'بنكتب لسوقك بلغته، مش ترجمة.', en: 'We write for your market in its language, not in translation.' }
  },
  {
    title: { ar: 'الحسابات والكود باسمك', en: 'Your accounts, your code' },
    body: {
      ar: 'الحسابات الإعلانية والأنظمة والكود ملكك من أول يوم.',
      en: 'Ad accounts, systems and code belong to you from day one.'
    }
  },
  {
    title: { ar: 'بنقول «لأ» لما يكون لازم', en: 'We say no when we should' },
    body: {
      ar: 'لو الخدمة مش هتفرق معاك، هنقولك قبل ما تدفع.',
      en: 'If a service will not make a difference for you, we tell you before you pay.'
    }
  }
];
