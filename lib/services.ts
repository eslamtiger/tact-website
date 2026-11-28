import type { Locale } from './routing';

type T = Record<Locale, string>;
type TL = Record<Locale, string[]>;

export type NeedId = 'grow' | 'decide' | 'speed';

export type Need = { id: NeedId; title: T; question: T };

/** The three visitor needs that group the services ("pick what you need"). */
export const needs: Need[] = [
  {
    id: 'grow',
    title: { ar: 'عايز عملاء أكتر', en: 'I need more customers' },
    question: {
      ar: 'بتصرف على تسويق وإعلانات ومش شايف عملاء جايين بانتظام؟',
      en: 'Spending on marketing and ads but customers still arrive at random?'
    }
  },
  {
    id: 'decide',
    title: { ar: 'عايز قرارات أوضح وإدارة أهدى', en: 'I need clearer decisions' },
    question: {
      ar: 'الشغل كبر والقرارات بقت بالإحساس، وكل حاجة واقفة عليك؟',
      en: 'The business grew, decisions run on gut feel, and everything waits for you?'
    }
  },
  {
    id: 'speed',
    title: { ar: 'عايز شغل أسرع وأدوات أذكى', en: 'I need faster work and smarter tools' },
    question: {
      ar: 'فريقك غرقان في شغل يدوي متكرر، أو محتاج منتج رقمي يشتغل؟',
      en: 'Your team is buried in repetitive work, or you need a digital product that works?'
    }
  }
];

export type Service = {
  id: string;
  index: string;
  need: NeedId;
  title: T;
  /** The visitor's problem, in their own words. */
  problem: T;
  /** What they walk away with, in one line. */
  outcome: T;
  deliverables: TL;
  shape: T;
  /** Extra problems we solve under this service (journey page). */
  problems: TL;
};

/**
 * Nine services, grouped by visitor need. Built from the owner's 04:44 voice note
 * (management, research, marketing, automation, digital products, video) plus the owner's
 * v3 request (advertising, AI, marketing consulting). "Marketing" = we execute;
 * "Marketing consulting" = we plan and your team executes.
 */
export const services: Service[] = [
  {
    id: 'marketing',
    index: '01',
    need: 'grow',
    title: { ar: 'التسويق والمحتوى', en: 'Marketing and content' },
    problem: {
      ar: 'بتنزل بوستات وبتصرف، بس العملاء اللي بيسألوا مش هم اللي بيشتروا.',
      en: 'You post and you spend, yet the people who enquire are not the ones who buy.'
    },
    outcome: {
      ar: 'رسالة واضحة لسوقك، ومحتوى وقنوات بتجيب عملاء مهتمين فعلًا، ومسار لحد البيع.',
      en: 'A clear message, content and channels that bring genuinely interested buyers, and a path to the sale.'
    },
    deliverables: {
      ar: ['رسالة وتموضع مكتوبين', 'خطة محتوى وقنوات شهرية', 'SEO ومسار بيع لحد الإغلاق', 'تقرير أسبوعي بالعملاء المحتملين'],
      en: ['Written message and positioning', 'Monthly content and channel plan', 'SEO and a sales path to close', 'Weekly lead report']
    },
    shape: { ar: 'اشتراك شهري', en: 'Monthly retainer' },
    problems: {
      ar: ['كل شهر بتجرب قناة جديدة ومفيش حاجة بتكمل.', 'المحتوى شكله حلو بس مش بيبيع.', 'مش عارف العميل جالك منين.'],
      en: ['A new channel every month, and nothing sticks.', 'Content looks good but does not sell.', 'You cannot tell where a customer came from.']
    }
  },
  {
    id: 'ads',
    index: '02',
    need: 'grow',
    title: { ar: 'الإعلانات الممولة والدعاية', en: 'Paid ads and advertising' },
    problem: {
      ar: 'بتدفع على إعلانات فيسبوك وجوجل ومش عارف الفلوس دي رجعت ولا لأ.',
      en: 'You pay for Meta and Google ads and cannot tell whether the money came back.'
    },
    outcome: {
      ar: 'حملات مربوطة بهدف بيع، وتتبع واضح، وقرار أسبوعي: نزوّد إيه ونوقف إيه.',
      en: 'Campaigns tied to a sales goal, clean tracking, and a weekly call on what to scale and what to stop.'
    },
    deliverables: {
      ar: ['إعداد التتبع والحسابات', 'تصميم الحملات والإعلانات', 'اختبار رسائل وجماهير', 'تقرير أداء أسبوعي'],
      en: ['Tracking and account setup', 'Campaign and ad creative', 'Message and audience testing', 'Weekly performance report']
    },
    shape: { ar: 'حملة محددة أو إدارة شهرية', en: 'Fixed campaign or monthly management' },
    problems: {
      ar: ['الحسابات الإعلانية مش باسمك أو مش معاك صلاحياتها.', 'رسائل الإعلان كتير والردود قليلة.', 'الميزانية بتخلص قبل نص الشهر.'],
      en: ['Ad accounts are not in your name, or you lack access.', 'Lots of messages, few real replies.', 'The budget runs out mid-month.']
    }
  },
  {
    id: 'video',
    index: '03',
    need: 'grow',
    title: { ar: 'الفيديو والمحتوى الإبداعي', en: 'Video and creative' },
    problem: {
      ar: 'محتاج فيديوهات وإعلانات بشكل محترم ومتسق، ومش لاقي حد ينتج بانتظام.',
      en: 'You need consistent, professional video and ads, and no one produces them reliably.'
    },
    outcome: {
      ar: 'إعلانات وريلز وموشن جرافيك بهوية واحدة، ونسخ جاهزة لكل منصة.',
      en: 'Ads, short-form video and motion graphics under one identity, cut for every platform.'
    },
    deliverables: {
      ar: ['سكربت وإخراج وتنفيذ', 'نسخ قصيرة للمنصات', 'إنتاج مدعوم بالذكاء الاصطناعي', 'مكتبة أصول للعلامة'],
      en: ['Script, direction and production', 'Short cuts per platform', 'AI-assisted production', 'Brand asset library']
    },
    shape: { ar: 'حسب الحاجة أو باقة شهرية', en: 'As needed or monthly package' },
    problems: {
      ar: ['كل فيديو شكله مختلف عن اللي قبله.', 'الإنتاج بياخد وقت طويل ومكلف.', 'محتاج نسخ لكل منصة ومفيش وقت.'],
      en: ['Every video looks different from the last.', 'Production is slow and costly.', 'You need versions for each platform and lack the time.']
    }
  },
  {
    id: 'management',
    index: '04',
    need: 'decide',
    title: { ar: 'الاستشارات الإدارية', en: 'Management consulting' },
    problem: {
      ar: 'الشركة كبرت، والإدارة لسه بالخبرة والتليفون، وكل قرار مستنيك إنت.',
      en: 'The company grew, management still runs on memory and phone calls, and every decision waits for you.'
    },
    outcome: {
      ar: 'هيكل واضح، ومؤشرات بتتابعها، وإجراءات مكتوبة تخلي الشغل يمشي من غيرك.',
      en: 'A clear structure, KPIs you actually track, and written procedures that let work run without you.'
    },
    deliverables: {
      ar: ['تشخيص تشغيلي 10–15 يوم', 'هيكل وأدوار ومؤشرات', 'إجراءات تشغيل (SOP)', 'خطة 90 يوم قابلة للقياس'],
      en: ['10–15 day operational diagnostic', 'Structure, roles and KPIs', 'Standard operating procedures', 'Measurable 90-day plan']
    },
    shape: { ar: 'تشخيص مدفوع ثم مشروع أو اشتراك', en: 'Paid diagnostic, then project or retainer' },
    problems: {
      ar: ['مفيش حد غيرك يعرف الأرقام الحقيقية.', 'نفس المشكلة بتتكرر كل شهر.', 'التعيين بيزوّد التكلفة مش الإنتاج.'],
      en: ['No one but you knows the real numbers.', 'The same problem repeats every month.', 'Hiring adds cost, not output.']
    }
  },
  {
    id: 'marketing-consulting',
    index: '05',
    need: 'decide',
    title: { ar: 'استشارات التسويق', en: 'Marketing consulting' },
    problem: {
      ar: 'عندك فريق تسويق أو وكالة، بس محتاج حد يقولك الاتجاه صح ولا غلط.',
      en: 'You have a marketing team or agency, but need someone to tell you if the direction is right.'
    },
    outcome: {
      ar: 'مراجعة صريحة لتسويقك، وخطة مكتوبة فريقك ينفذها، ومتابعة دورية.',
      en: 'An honest review of your marketing, a written plan your team runs, and regular check-ins.'
    },
    deliverables: {
      ar: ['مراجعة التسويق الحالي', 'استراتيجية وقنوات وميزانية', 'خطة 90 يوم لفريقك', 'جلسات متابعة'],
      en: ['Audit of current marketing', 'Strategy, channels and budget', 'A 90-day plan for your team', 'Follow-up sessions']
    },
    shape: { ar: 'مراجعة لمرة واحدة أو متابعة شهرية', en: 'One-off review or monthly advisory' },
    problems: {
      ar: ['مش متأكد إن الوكالة بتشتغل صح.', 'فريقك بينفذ من غير خطة واضحة.', 'محتاج رأي من برة قبل ما تزوّد الميزانية.'],
      en: ['Unsure your agency is doing it right.', 'Your team executes without a clear plan.', 'You want an outside view before raising the budget.']
    }
  },
  {
    id: 'research',
    index: '06',
    need: 'decide',
    title: { ar: 'البحوث وتحليل السوق', en: 'Research and market analysis' },
    problem: {
      ar: 'ناوي تفتح فرع أو تنزل منتج أو تغيّر السعر، ومش عايز تراهن بفلوسك.',
      en: 'You plan a new branch, product or price, and do not want to gamble the money.'
    },
    outcome: {
      ar: 'تقرير قرار، مش تقرير معلومات: فيه طلب ولا لأ، مين هيشتري، وبكام.',
      en: 'A decision report, not an information dump: is there demand, who buys, and at what price.'
    },
    deliverables: {
      ar: ['تحليل منافسين وأسعار', 'مقابلات عملاء واختبار طلب', 'توصية تموضع وسعر'],
      en: ['Competitor and pricing analysis', 'Customer interviews and demand test', 'Positioning and pricing recommendation']
    },
    shape: { ar: 'مشروع بحثي 2–4 أسابيع', en: 'Research project, 2–4 weeks' },
    problems: {
      ar: ['مش عارف المنافس بيبيع بكام وليه.', 'فكرة المنتج حلوة بس مش متأكد إن حد هيدفع.', 'بيانات كتير ومفيش قرار.'],
      en: ['You do not know what competitors charge, or why.', 'A good product idea, but no proof anyone will pay.', 'Plenty of data, no decision.']
    }
  },
  {
    id: 'ai',
    index: '07',
    need: 'speed',
    title: { ar: 'الذكاء الاصطناعي', en: 'Artificial intelligence' },
    problem: {
      ar: 'سامع عن الذكاء الاصطناعي كتير، ومش عارف يدخل شغلك فين بشكل يفرق فعلًا.',
      en: 'You hear a lot about AI and cannot see where it fits in your business in a way that matters.'
    },
    outcome: {
      ar: 'استخدامات محددة للذكاء الاصطناعي في شغلك (ردود، تحليل، محتوى، وكلاء)، شغالة ومتجربة وفريقك متدرب عليها.',
      en: 'Specific AI uses in your work (replies, analysis, content, agents), built, tested, and your team trained.'
    },
    deliverables: {
      ar: ['جلسة اكتشاف للفرص', 'مساعدين ووكلاء ذكاء اصطناعي', 'قواعد استخدام وحماية بيانات', 'تدريب الفريق'],
      en: ['Opportunity discovery session', 'AI assistants and agents', 'Usage and data-protection rules', 'Team training']
    },
    shape: { ar: 'تجربة صغيرة ثم تعميم', en: 'Small pilot, then roll-out' },
    problems: {
      ar: ['فريقك بيستخدم أدوات ذكاء اصطناعي بشكل عشوائي ومن غير قواعد.', 'خدمة العملاء بترد متأخر.', 'التقارير والتحليل بياخدوا أيام.'],
      en: ['Your team uses AI tools ad hoc, with no rules.', 'Customer service replies late.', 'Reports and analysis take days.']
    }
  },
  {
    id: 'automation',
    index: '08',
    need: 'speed',
    title: { ar: 'الأتمتة وربط الأنظمة', en: 'Automation and integrations' },
    problem: {
      ar: 'فريقك بيقضي ساعات في نقل بيانات وتقارير ومتابعات بإيده.',
      en: 'Your team spends hours copying data, building reports and chasing follow-ups by hand.'
    },
    outcome: {
      ar: 'عمليات بتشتغل لوحدها: الأنظمة بتكلم بعض، والتقارير والمتابعات بتطلع في ميعادها.',
      en: 'Processes that run themselves: systems talk to each other, reports and follow-ups go out on time.'
    },
    deliverables: {
      ar: ['خريطة عمليات قابلة للأتمتة', 'تنفيذ على n8n وأدوات مفتوحة المصدر', 'ربط الأنظمة ببعض', 'توثيق وتدريب'],
      en: ['Map of automatable processes', 'Builds on n8n and open-source tools', 'System integrations', 'Documentation and training']
    },
    shape: { ar: 'تنفيذ بمشروع + دعم شهري', en: 'Project build + monthly support' },
    problems: {
      ar: ['نفس البيانات بتتكتب في أكتر من مكان.', 'عميل بيتنسي من غير متابعة.', 'التقرير الأسبوعي بياكل يوم كامل.'],
      en: ['The same data is typed in several places.', 'Leads get forgotten without follow-up.', 'The weekly report eats a full day.']
    }
  },
  {
    id: 'products',
    index: '09',
    need: 'speed',
    title: { ar: 'المنتجات الرقمية', en: 'Digital products' },
    problem: {
      ar: 'محتاج موقع أو منصة أو تطبيق يشتغل صح، مش مجرد شكل.',
      en: 'You need a website, platform or app that works properly, not just looks good.'
    },
    outcome: {
      ar: 'منتج من التصور للإطلاق، بكود ملكك واختبارات قبل النشر.',
      en: 'A product from concept to launch, with code you own and testing before release.'
    },
    deliverables: {
      ar: ['موقع أو منصة أو متجر', 'منصات وألعاب تعليمية', 'اختبارات جودة وأداء', 'كود على GitHub وتسليم'],
      en: ['Website, platform or store', 'Learning platforms and games', 'Quality and performance testing', 'Code on GitHub and handover']
    },
    shape: { ar: 'مشروع بمراحل واعتماد', en: 'Staged project with sign-off' },
    problems: {
      ar: ['الموقع الحالي بطيء ومحدش بيعرف يعدّل عليه.', 'المطوّر السابق مشي والكود مش معاك.', 'فكرة منصة ومش عارف تبدأ منين.'],
      en: ['Your current site is slow and no one can edit it.', 'The last developer left and you do not have the code.', 'A platform idea and no idea where to start.']
    }
  }
];

export const servicesByNeed = (id: NeedId) => services.filter((s) => s.need === id);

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
