import type { Locale } from '@/lib/i18n/routing';

export type ServiceSlug =
  | 'web-design'
  | 'web-development'
  | 'mobile-apps'
  | 'software-systems'
  | 'ui-ux'
  | 'maintenance-support';

export type ServiceIconKey =
  | 'layout'
  | 'code'
  | 'smartphone'
  | 'layers'
  | 'sparkles'
  | 'shield';

export interface LocalizedServiceContent {
  title: string;
  tag: string;
  shortDescription: string;
  description: string;
  deliveryWindow: string;
  idealFor: string[];
  deliverables: string[];
  process: {
    step: string;
    title: string;
    detail: string;
  }[];
  faq: {
    question: string;
    answer: string;
  }[];
}

export interface ServiceItem {
  slug: ServiceSlug;
  icon: ServiceIconKey;
  content: Record<Locale, LocalizedServiceContent>;
}

export const SERVICES: ServiceItem[] = [
  {
    slug: 'web-design',
    icon: 'layout',
    content: {
      ar: {
        title: 'تصميم المواقع التعريفية والتجارية',
        tag: 'Web Design',
        shortDescription:
          'تصميم مواقع حديثة متجاوبة باللغتين العربية والإنجليزية تعكس هوية شركتك وتزيد ثقة العملاء.',
        description:
          'أصمّم مواقع ويب مخصصة تنطلق من أهداف عملك وجمهورك في الخليج وبلاد الشام، مع تركيز كامل على وضوح الرسالة، تناسق الألوان والخطوط العربية، وتجربة التصفح السلسة على الجوال وسطح المكتب.',
        deliveryWindow: '2 – 3 أسابيع',
        idealFor: [
          'الشركات الناشئة والمؤسسات الباحثة عن واجهة رقمية احترافية',
          'العيادات، المكاتب الاستشارية، والشركات العقارية',
          'حملات الإطلاق والصفحات التعريفية عالية التحويل',
        ],
        deliverables: [
          'تصميم كامل متجاوب لقياسات الجوال والتابلت وسطح المكتب',
          'دعم أصيل لاتجاه العربية RTL والإنجليزية LTR',
          'مكتبة مكونات بصرية موحّدة (Design Tokens & UI Kit)',
          'تهيئة أولية لبنية الصفحات لمحركات البحث SEO',
        ],
        process: [
          {
            step: '01',
            title: 'فهم العلامة والجمهور',
            detail: 'تحليل المنافسين، تحديد نبرة الخطاب، وهيكلة الصفحات والأقسام.',
          },
          {
            step: '02',
            title: 'التخطيط الأولي (Wireframes)',
            detail: 'رسم تدفق الصفحات وأماكن أزرار التحويل قبل البدء بالتصميم البصري.',
          },
          {
            step: '03',
            title: 'التصميم البصري الكامل',
            detail: 'تطبيق الألوان والخطوط والوضعين الفاتح والداكن مع مراجعة تفاعلية.',
          },
          {
            step: '04',
            title: 'التسليم والربط البرمجي',
            detail: 'تجهيز الأصول والمكونات للانتقال السلس إلى مرحلة التطوير.',
          },
        ],
        faq: [
          {
            question: 'هل يشمل التصميم النسختين العربية والإنجليزية؟',
            answer:
              'نعم، يتم تصميم الواجهات مع مراعاة قواعد RTL و LTR والخطوط المناسبة لكل لغة من البداية.',
          },
          {
            question: 'كم جولة تعديلات متاحة أثناء التصميم؟',
            answer:
              'تتضمن كل مرحلة جولتي تعديل منظمتين لضمان الوصول للنتيجة المطلوبة بدون تأخير.',
          },
        ],
      },
      en: {
        title: 'Web Design & Brand Websites',
        tag: 'Web Design',
        shortDescription:
          'Modern, responsive bilingual websites crafted to elevate trust and convert visitors into leads.',
        description:
          'I design custom business websites tailored for founders and companies across the Gulf and Levant—prioritizing clear messaging, crisp Arabic and English typography, and effortless mobile usability.',
        deliveryWindow: '2 – 3 weeks',
        idealFor: [
          'Growing companies needing a credible flagship digital presence',
          'Clinics, agencies, real-estate, and B2B service firms',
          'High-converting product launch and marketing landing pages',
        ],
        deliverables: [
          'Responsive layouts across mobile, tablet, and desktop',
          'Native Arabic RTL and English LTR layout parity',
          'Consistent UI kit and reusable visual tokens',
          'SEO-friendly information hierarchy and clear CTAs',
        ],
        process: [
          {
            step: '01',
            title: 'Brand & Audience Alignment',
            detail: 'Review positioning, competitors, and key conversion goals.',
          },
          {
            step: '02',
            title: 'Information Architecture',
            detail: 'Map page flow and wireframes before visual styling.',
          },
          {
            step: '03',
            title: 'Visual Design & Review',
            detail: 'Craft high-craft screens with interactive prototype feedback.',
          },
          {
            step: '04',
            title: 'Developer-Ready Handoff',
            detail: 'Deliver clean design tokens and assets ready for Next.js.',
          },
        ],
        faq: [
          {
            question: 'Does the design cover both Arabic and English?',
            answer:
              'Yes, every screen is designed natively for both RTL Arabic and LTR English layouts.',
          },
          {
            question: 'How many revision rounds are included?',
            answer:
              'Each milestone includes two structured feedback rounds so timelines stay predictable.',
          },
        ],
      },
    },
  },
  {
    slug: 'web-development',
    icon: 'code',
    content: {
      ar: {
        title: 'تطوير مواقع الويب السريعة',
        tag: 'Web Development',
        shortDescription:
          'برمجة مواقع حديثة بـ Next.js و TypeScript بأداء فائق وسرعة تحميل أقل من 2.5 ثانية.',
        description:
          'أحوّل التصاميم والأفكار إلى مواقع ويب سريعة وآمنة مبنية بأحدث تقنيات الويب (Next.js App Router, Tailwind CSS, TypeScript) مع تهيئة شاملة للـ SEO وسهولة إدارة المحتوى.',
        deliveryWindow: '3 – 5 أسابيع',
        idealFor: [
          'الشركات التي تريد استبدال موقع بطيء بموقع فائق السرعة',
          'المواقع ثنائية اللغة التي تحتاج ترتيباً قوياً في Google',
          'الفرق التي تبحث عن كود نظيف قابل للتطوير المستقبلي',
        ],
        deliverables: [
          'كود TypeScript نظيف مبني على Next.js App Router',
          'دعم كامل للغتين /ar و /en مع بيانات SEO مخصصة',
          'ربط نماذج التواصل وقواعد البيانات ورسائل البريد',
          'اختبار السرعة Core Web Vitals والنشر على Vercel',
        ],
        process: [
          {
            step: '01',
            title: 'إعداد البنية التقنية',
            detail: 'تجهيز المشروع، اللغات، قاعدة البيانات، ونظام النشر.',
          },
          {
            step: '02',
            title: 'تطوير الصفحات والمكونات',
            detail: 'بناء الواجهات المتجاوبة مع حركات خفيفة مدروسة.',
          },
          {
            step: '03',
            title: 'ربط النماذج والبيانات',
            detail: 'إعداد مسارات API والتحقق من المدخلات وإشعارات البريد.',
          },
          {
            step: '04',
            title: 'الاختبار والإطلاق',
            detail: 'فحص الأداء، إمكانية الوصول، والروابط ثم الإطلاق الرسمي.',
          },
        ],
        faq: [
          {
            question: 'لماذا تستخدم Next.js بدلاً من القوالب الجاهزة؟',
            answer:
              'Next.js يمنحك سرعة تحميل أعلى بكثير، أماناً أفضل، وترتيباً أقوى في محركات البحث دون قيود القوالب الثقيلة.',
          },
          {
            question: 'هل أستلم كامل الكود المصدري؟',
            answer:
              'نعم، يتم تسليم المستودع الكامل على GitHub مع توثيق واضح لتشغيله وتعديله.',
          },
        ],
      },
      en: {
        title: 'Fast Web Development',
        tag: 'Web Development',
        shortDescription:
          'Production-grade Next.js & TypeScript websites engineered for LCP < 2.5s and strong SEO.',
        description:
          'I build fast, secure, and accessible websites using Next.js App Router, TypeScript, and Tailwind CSS—paired with clean bilingual routing, form integrations, and automated deployment.',
        deliveryWindow: '3 – 5 weeks',
        idealFor: [
          'Businesses replacing sluggish legacy sites with modern speed',
          'Bilingual brands targeting top organic rankings in Google',
          'Teams wanting clean, maintainable TypeScript architecture',
        ],
        deliverables: [
          'Clean Next.js App Router & TypeScript codebase',
          'Full /ar and /en localization with metadata and sitemaps',
          'Contact forms connected to Supabase & Resend email alerts',
          'Core Web Vitals optimization and Vercel production setup',
        ],
        process: [
          {
            step: '01',
            title: 'Technical Foundation',
            detail: 'Configure routing, i18n, database schemas, and CI/CD.',
          },
          {
            step: '02',
            title: 'Component Engineering',
            detail: 'Build responsive, RTL-safe UI primitives and pages.',
          },
          {
            step: '03',
            title: 'Integrations & Validation',
            detail: 'Wire forms, Zod validation, and email notifications.',
          },
          {
            step: '04',
            title: 'QA & Production Launch',
            detail: 'Audit accessibility, Lighthouse scores, and DNS go-live.',
          },
        ],
        faq: [
          {
            question: 'Why Next.js instead of heavy page builders?',
            answer:
              'Custom Next.js builds load significantly faster, stay secure without plugin bloat, and scale cleanly as your business grows.',
          },
          {
            question: 'Do I own 100% of the source code?',
            answer:
              'Yes, you receive full Git repository ownership and clear documentation.',
          },
        ],
      },
    },
  },
  {
    slug: 'mobile-apps',
    icon: 'smartphone',
    content: {
      ar: {
        title: 'تصميم وتطوير تطبيقات الجوال',
        tag: 'Mobile Apps',
        shortDescription:
          'تطبيقات iOS و Android عملية وسلسة بواجهات ثنائية اللغة وتجربة مستخدم سريعة.',
        description:
          'أساعدك في إطلاق تطبيق جوال متكامل لنظامي iOS و Android بدءاً من رسم رحلة المستخدم وتصميم الشاشات، وصولاً إلى الربط مع الخادم والإشعارات الفورية والنشر في المتاجر.',
        deliveryWindow: '6 – 10 أسابيع',
        idealFor: [
          'المشاريع الناشئة التي تحتاج إطلاق نسخة أولى MVP بسرعة',
          'تطبيقات الحجوزات، التوصيل، والخدمات عند الطلب',
          'الشركات التي تريد تطبيقاً مرافقاً لمنصتها على الويب',
        ],
        deliverables: [
          'تطبيق متوافق مع iOS و Android من قاعدة كود موحّدة',
          'واجهات عربية RTL وإنجليزية LTR متناسقة',
          'ربط المصادقة، الإشعارات الفورية، وبوابات الدفع',
          'تجهيز ملفات الرفع لمتجري App Store و Google Play',
        ],
        process: [
          {
            step: '01',
            title: 'تحديد نطاق النسخة الأولى',
            detail: 'ترتيب الميزات الأساسية لإطلاق سريع بدون تضخم في التكلفة.',
          },
          {
            step: '02',
            title: 'تصميم الشاشات التفاعلية',
            detail: 'بناء نموذج تفاعلي لتجربة التدفق الكامل على الهاتف.',
          },
          {
            step: '03',
            title: 'تطوير التطبيق والـ API',
            detail: 'برمجة الشاشات والربط مع قاعدة البيانات والإشعارات.',
          },
          {
            step: '04',
            title: 'الاختبار والنشر في المتاجر',
            detail: 'اختبارات TestFlight واختبارات الأداء ثم النشر الرسمي.',
          },
        ],
        faq: [
          {
            question: 'هل يعمل التطبيق على الآيفون والأندرويد معاً؟',
            answer:
              'نعم، أعتمد تقنيات عابرة للمنصات لتقليل الوقت والتكلفة مع الحفاظ على سلاسة الأداء.',
          },
          {
            question: 'هل تساعد في رفع التطبيق على المتاجر؟',
            answer:
              'نعم، أرافقك في تجهيز حسابات المطورين والصور والوصف حتى الموافقة والنشر.',
          },
        ],
      },
      en: {
        title: 'Mobile App Design & Development',
        tag: 'Mobile Apps',
        shortDescription:
          'Smooth, bilingual iOS and Android apps built for everyday usability and reliable scale.',
        description:
          'From user flows and interactive prototypes to backend APIs and store submission, I build practical mobile apps tailored for regional users across iOS and Android.',
        deliveryWindow: '6 – 10 weeks',
        idealFor: [
          'Founders launching a focused mobile MVP to validate traction',
          'Booking, delivery, clinic, and on-demand service platforms',
          'Businesses extending their web product to mobile users',
        ],
        deliverables: [
          'Cross-platform iOS & Android app from a unified codebase',
          'Native RTL Arabic and LTR English navigation flows',
          'Authentication, push notifications, and payment integration',
          'App Store & Google Play release preparation',
        ],
        process: [
          {
            step: '01',
            title: 'MVP Scope & Flows',
            detail: 'Prioritize essential features for a focused, timely launch.',
          },
          {
            step: '02',
            title: 'Interactive UI Prototype',
            detail: 'Test real screen transitions on mobile before coding.',
          },
          {
            step: '03',
            title: 'App & Backend Build',
            detail: 'Implement screens, state management, and secure APIs.',
          },
          {
            step: '04',
            title: 'Beta Testing & Store Launch',
            detail: 'Run QA builds and guide App Store / Play Store approval.',
          },
        ],
        faq: [
          {
            question: 'Do you build for both iOS and Android?',
            answer:
              'Yes, using modern cross-platform tooling so both platforms launch together efficiently.',
          },
          {
            question: 'Do you assist with store submission?',
            answer:
              'Yes, I prepare store assets, build configurations, and submission checklists.',
          },
        ],
      },
    },
  },
  {
    slug: 'software-systems',
    icon: 'layers',
    content: {
      ar: {
        title: 'الأنظمة البرمجية ومنصات SaaS',
        tag: 'Software Systems',
        shortDescription:
          'لوحات تحكم، أنظمة إدارة عمليات B2B، ومنصات اشتراكات مصممة حسب سير عملك.',
        description:
          'أطوّر أنظمة برمجية مخصصة تحل محل الجداول اليدوية وتوحد عمليات فريقك في منصة سحابية واحدة، مع صلاحيات متعددة، تقارير لحظية، وتكامل مع الأنظمة الخارجية.',
        deliveryWindow: '5 – 10 أسابيع',
        idealFor: [
          'الشركات التي تحتاج نظاماً مخصصاً للطلبات أو المخزون أو الفوترة',
          'مؤسسي منصات الـ SaaS والخدمات الرقمية القائمة على الاشتراكات',
          'الفرق الميدانية والإدارية التي تحتاج لوحات تحكم سريعة وواضحة',
        ],
        deliverables: [
          'هندسة قاعدة بيانات PostgreSQL آمنة وقابلة للتوسع',
          'نظام صلاحيات وأدوار للمستخدمين (Admin / Staff / Client)',
          'لوحات تقارير وإحصائيات وتصدير الفواتير والبيانات',
          'تكامل مع واجهات برمجية خارجية (دفع، واتساب، بريد)',
        ],
        process: [
          {
            step: '01',
            title: 'تحليل سير العمل',
            detail: 'فهم العمليات الحالية وتصميم نموذج البيانات والصلاحيات.',
          },
          {
            step: '02',
            title: 'بناء النواة البرمجية',
            detail: 'تطوير قاعدة البيانات وواجهات API المؤمّنة.',
          },
          {
            step: '03',
            title: 'تطوير لوحات التحكم',
            detail: 'بناء شاشات إدارة سريعة وسهلة الاستخدام للفرق.',
          },
          {
            step: '04',
            title: 'التشغيل والتدريب',
            detail: 'إطلاق النظام ونقل البيانات وتدريب الفريق على الاستخدام.',
          },
        ],
        faq: [
          {
            question: 'هل يمكن ربط النظام مع خدمات واتساب أو بوابات الدفع؟',
            answer:
              'نعم، يمكن التكامل مع مزودي الرسائل وبوابات الدفع في الخليج والعالم عبر APIs.',
          },
          {
            question: 'هل البيانات مؤمّنة ومحمية بصلاحيات؟',
            answer:
              'بالتأكيد، يتم تطبيق قواعد أمان صارمة وفصل الصلاحيات في قاعدة البيانات والسيرفر.',
          },
        ],
      },
      en: {
        title: 'Custom Software Systems & SaaS',
        tag: 'Software Systems',
        shortDescription:
          'Tailored B2B dashboards, operations suites, and SaaS platforms built around your workflow.',
        description:
          'I engineer custom web software that replaces scattered spreadsheets with a unified, reliable cloud platform—complete with role-based permissions, real-time analytics, and third-party API integrations.',
        deliveryWindow: '5 – 10 weeks',
        idealFor: [
          'Businesses needing custom order, dispatch, or billing workflows',
          'SaaS founders building subscription-based digital products',
          'Operations teams requiring fast, bilingual admin dashboards',
        ],
        deliverables: [
          'Scalable PostgreSQL database architecture & row-level security',
          'Role-based access control (Admin, Team, Customer)',
          'Reporting dashboards, invoicing, and data export flows',
          'API integrations (payments, WhatsApp alerts, email, webhooks)',
        ],
        process: [
          {
            step: '01',
            title: 'Workflow & Schema Mapping',
            detail: 'Model entities, roles, and edge cases cleanly.',
          },
          {
            step: '02',
            title: 'Core API & Auth Layer',
            detail: 'Build secure endpoints, validation, and data rules.',
          },
          {
            step: '03',
            title: 'Dashboard & UX Build',
            detail: 'Implement responsive tables, filters, and workflows.',
          },
          {
            step: '04',
            title: 'Rollout & Team Onboarding',
            detail: 'Deploy safely with monitoring and team walkthroughs.',
          },
        ],
        faq: [
          {
            question: 'Can you integrate regional payment gateways or WhatsApp?',
            answer:
              'Yes, systems can connect to payment providers, WhatsApp APIs, and webhooks.',
          },
          {
            question: 'How is user data protected?',
            answer:
              'Through strict schema validation, authenticated sessions, and database-level access policies.',
          },
        ],
      },
    },
  },
  {
    slug: 'ui-ux',
    icon: 'sparkles',
    content: {
      ar: {
        title: 'تصميم UI/UX وأنظمة التصميم',
        tag: 'UI/UX Design',
        shortDescription:
          'تجربة مستخدم مدروسة، نماذج أولية تفاعلية، وأنظمة تصميم تقلل تعقيد منتجك وتزيد التحويل.',
        description:
          'أساعدك على حل مشاكل سهولة الاستخدام في منتجك الرقمي أو تصميم واجهاته من الصفر عبر أبحاث عملية، تنظيم تدفق الشاشات، وبناء نظام تصميم متكامل يسرّع عمل المطورين.',
        deliveryWindow: '2 – 4 أسابيع',
        idealFor: [
          'المنتجات القائمة التي تعاني من تشتت المستخدمين أو ضعف التحويل',
          'المشاريع التي تحتاج نموذجاً أولياً واضحاً لعرضه على المستثمرين',
          'الفرق البرمجية التي تحتاج نظام تصميم موحّد لمنتجاتها',
        ],
        deliverables: [
          'تدفق المستخدم (User Flows) وخريطة الشاشات الكاملة',
          'نماذج أولية تفاعلية قابلة للنقر والاختبار',
          'نظام تصميم (Colors, Typography, Spacing, Components)',
          'مراجعة إمكانية الوصول وتوافق العربية RTL والإنجليزية LTR',
        ],
        process: [
          {
            step: '01',
            title: 'تدقيق التجربة الحالية',
            detail: 'اكتشاف نقاط الاحتكاك التي تعيق إتمام المستخدم لهدفه.',
          },
          {
            step: '02',
            title: 'إعادة هيكلة التدفق',
            detail: 'تبسيط الخطوات وتقليل الحقول والقرارات الزائدة.',
          },
          {
            step: '03',
            title: 'بناء نظام التصميم',
            detail: 'توحيد المكونات والحالات (Hover, Focus, Error, Empty).',
          },
          {
            step: '04',
            title: 'الاختبار والتسليم',
            detail: 'مراجعة النموذج التفاعلي وتجهيزه للتطوير المباشر.',
          },
        ],
        faq: [
          {
            question: 'هل يمكنني طلب تصميم UI/UX فقط بدون برمجة؟',
            answer:
              'نعم، يمكنك استلام ملفات التصميم والنماذج التفاعلية ونظام التصميم جاهزة لفريقك البرمجي.',
          },
          {
            question: 'ما الفارق الذي يصنعه نظام التصميم في المشروع؟',
            answer:
              'يمنع تضارب الواجهات، يسرّع إضافة الميزات الجديدة، ويرفع انطباع الجودة لدى المستخدم.',
          },
        ],
      },
      en: {
        title: 'UI/UX & Design Systems',
        tag: 'UI/UX Design',
        shortDescription:
          'Research-backed user flows, clickable prototypes, and scalable design systems.',
        description:
          'I simplify complex digital products through structured UX architecture, interactive prototypes, and cohesive design systems that accelerate engineering and improve user retention.',
        deliveryWindow: '2 – 4 weeks',
        idealFor: [
          'Existing products facing drop-offs or cluttered navigation',
          'Founders needing a polished prototype for stakeholder or investor demos',
          'Engineering teams seeking reusable UI tokens and component specs',
        ],
        deliverables: [
          'Complete user flows and information architecture',
          'Interactive clickable prototype for usability validation',
          'Design system tokens (palette, type scale, states, spacing)',
          'WCAG AA contrast and bilingual RTL/LTR layout verification',
        ],
        process: [
          {
            step: '01',
            title: 'UX Audit & Friction Mapping',
            detail: 'Identify where users hesitate or abandon key tasks.',
          },
          {
            step: '02',
            title: 'Flow Simplification',
            detail: 'Streamline multi-step forms and core user journeys.',
          },
          {
            step: '03',
            title: 'Design System Creation',
            detail: 'Define tokens, states, and responsive component rules.',
          },
          {
            step: '04',
            title: 'Prototype & Handoff',
            detail: 'Validate interactions and deliver crisp specs for build.',
          },
        ],
        faq: [
          {
            question: 'Can I hire you for UI/UX design only?',
            answer:
              'Yes, you can commission UX, prototyping, and a design system for your internal engineering team.',
          },
          {
            question: 'Why invest in a design system early?',
            answer:
              'It keeps every screen consistent, reduces development guesswork, and scales effortlessly.',
          },
        ],
      },
    },
  },
  {
    slug: 'maintenance-support',
    icon: 'shield',
    content: {
      ar: {
        title: 'الصيانة، التحسين، والدعم الفني',
        tag: 'Support & Speed',
        shortDescription:
          'تحسين سرعة المواقع القائمة، تحديث الاعتماديات، وإصلاح الأعطال بأسلوب استباقي.',
        description:
          'أقدّم دعماً تقنياً مستمراً وتحسيناً شاملاً للمواقع والتطبيقات المبنية بـ React و Next.js لرفع السرعة، معالجة مشاكل الـ SEO وإمكانية الوصول، وضمان استقرار المنصة على مدار الشهر.',
        deliveryWindow: 'اشتراك شهري أو باقة تدقيق',
        idealFor: [
          'المواقع التي تعاني من بطء التحميل أو انخفاض نقاط Lighthouse',
          'الشركات التي تحتاج شريكاً تقنياً موثوقاً للتطويرات المستمرة',
          'الأنظمة التي تحتاج تحديثات أمنية وإصلاحات سريعة',
        ],
        deliverables: [
          'تقرير تدقيق تقني شامل للأداء والـ SEO والأمان',
          'تحسين Core Web Vitals للوصول إلى LCP أقل من 2.5 ثانية',
          'تحديث الحزم البرمجية ومعالجة الأخطاء الدورية',
          'ساعات تطوير مرنة لإضافة تحسينات وميزات شهرية',
        ],
        process: [
          {
            step: '01',
            title: 'الفحص والتدقيق',
            detail: 'تحليل الكود، السرعة، وسجلات الأخطاء لتحديد الأولويات.',
          },
          {
            step: '02',
            title: 'معالجة الاختناقات',
            detail: 'تحسين الصور، تقليل حجم الجافاسكربت، وإصلاح الأعطال.',
          },
          {
            step: '03',
            title: 'التحديث والمراقبة',
            detail: 'تحديث الاعتماديات ومراقبة استقرار الموقع بعد كل تعديل.',
          },
          {
            step: '04',
            title: 'تطوير مستمر',
            detail: 'تخصيص ساعات شهرية لتحسين التجربة وإضافة ما يحتاجه عملك.',
          },
        ],
        faq: [
          {
            question: 'هل تعمل على مشاريع لم تقم ببنائها من البداية؟',
            answer:
              'نعم، بعد مراجعة سريعة للكود المصدري أقدم لك خطة واضحة للإصلاح والتحسين.',
          },
          {
            question: 'هل توجد باقة تدقيق لمرة واحدة بدون اشتراك شهري؟',
            answer:
              'نعم، يمكنك طلب تدقيق وتحسين شامل لمرة واحدة أو اختيار باقة دعم شهري.',
          },
        ],
      },
      en: {
        title: 'Maintenance, Optimization & Support',
        tag: 'Support & Speed',
        shortDescription:
          'Core Web Vitals tuning, dependency updates, bug fixes, and reliable ongoing support.',
        description:
          'Keep your Next.js or React product fast, secure, and dependable. I audit performance bottlenecks, fix UI/RTL edge cases, and provide predictable monthly engineering support.',
        deliveryWindow: 'One-time audit or monthly retainer',
        idealFor: [
          'Websites struggling with slow LCP or declining search rankings',
          'Companies needing a reliable senior engineer on retainer',
          'Live products requiring safe upgrades and proactive bug fixes',
        ],
        deliverables: [
          'Detailed technical audit (performance, SEO, accessibility)',
          'Core Web Vitals optimization targeting LCP < 2.5s',
          'Safe dependency updates and error monitoring',
          'Dedicated monthly hours for iterative enhancements',
        ],
        process: [
          {
            step: '01',
            title: 'Technical Audit',
            detail: 'Profile bundle size, queries, and error logs.',
          },
          {
            step: '02',
            title: 'Performance Fixes',
            detail: 'Optimize assets, caching, and render bottlenecks.',
          },
          {
            step: '03',
            title: 'Updates & Hardening',
            detail: 'Upgrade packages safely and verify regressions.',
          },
          {
            step: '04',
            title: 'Continuous Iteration',
            detail: 'Ship monthly improvements based on user feedback.',
          },
        ],
        faq: [
          {
            question: 'Do you maintain codebases built by other developers?',
            answer:
              'Yes, after a brief codebase review I provide a clear remediation and support plan.',
          },
          {
            question: 'Can I book a one-off speed audit without a retainer?',
            answer:
              'Yes, both one-time optimization sprints and ongoing retainers are available.',
          },
        ],
      },
    },
  },
];

export function getServiceBySlug(slug: string): ServiceItem | undefined {
  return SERVICES.find((service) => service.slug === slug);
}