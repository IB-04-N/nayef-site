import type { Locale } from '@/lib/i18n/routing';

/**
 * SAMPLE SEED DATA (3 realistic placeholder projects)
 * Replace these entries with your real client projects and screenshots before launch.
 */

export type ProjectType = 'website' | 'app' | 'system';
export type ProjectSector = 'healthcare' | 'logistics' | 'fintech';

export interface ProjectMetric {
  value: string;
  label: string;
}

export interface ProjectGallerySlide {
  id: string;
  layout: 'dashboard' | 'mobile' | 'analytics';
  title: string;
  caption: string;
}

export interface LocalizedProjectContent {
  title: string;
  summary: string;
  market: string;
  timeline: string;
  role: string;
  challenge: string;
  solution: string;
  results: ProjectMetric[];
  quote: {
    text: string;
    author: string;
    role: string;
    location: string;
  };
  gallery: ProjectGallerySlide[];
}

export interface ProjectItem {
  slug: string;
  isSample: true;
  type: ProjectType;
  sector: ProjectSector;
  year: string;
  accentTone: 'primary' | 'accent';
  techStack: string[];
  content: Record<Locale, LocalizedProjectContent>;
}

export const PROJECTS: ProjectItem[] = [
  {
    slug: 'shifa-medical-booking',
    isSample: true,
    type: 'app',
    sector: 'healthcare',
    year: '2025',
    accentTone: 'accent',
    techStack: ['Next.js', 'TypeScript', 'Tailwind CSS', 'Supabase', 'WhatsApp API'],
    content: {
      ar: {
        title: 'منصة وتطبيق شفاء لحجوزات العيادات',
        summary:
          'تطبيق وبوابة مرضى ثنائية اللغة لإدارة المواعيد والتذكير الآلي عبر واتساب في عيادات متعددة الفروع.',
        market: 'الرياض، السعودية',
        timeline: '6 أسابيع',
        role: 'تصميم UI/UX وتطوير Full-Stack',
        challenge:
          'كانت العيادات تعتمد على الحجز الهاتفي اليدوي وجداول متفرقة، مما سبب نسبة غياب مرتفعة عن المواعيد وصعوبة متابعة المرضى باللغتين العربية والإنجليزية.',
        solution:
          'صممت تجربة حجز من ثلاث خطوات سريعة تدعم العربية RTL والإنجليزية LTR، مع لوحة تحكم لحظية للأطباء وموظفي الاستقبال وربط تنبيهات التأكيد عبر واتساب.',
        results: [
          { value: '+64%', label: 'سرعة إتمام الحجز مقارنة بالنظام السابق' },
          { value: '-38%', label: 'انخفاض نسبة التغيب عن المواعيد' },
          { value: '1.4s', label: 'متوسط سرعة تحميل الصفحة (LCP)' },
        ],
        quote: {
          text: 'العمل مع نايف وفّر علينا شهوراً من التخبط؛ استلمنا المنصة باللغتين وبسرعة مذهلة وبتواصل أسبوعي واضح.',
          author: 'خالد السبيعي',
          role: 'مؤسس مشارك، عيادات مدار',
          location: 'الرياض، السعودية',
        },
        gallery: [
          {
            id: 'shifa-1',
            layout: 'mobile',
            title: 'شاشة حجز الموعد السريع',
            caption: 'اختيار التخصص والطبيب والوقت المتاح في 3 خطوات متجاوبة للجوال.',
          },
          {
            id: 'shifa-2',
            layout: 'dashboard',
            title: 'لوحة استقبال العيادة',
            caption: 'متابعة جدول الأطباء اليومي وحالة تأكيد المرضى بشكل لحظي.',
          },
          {
            id: 'shifa-3',
            layout: 'analytics',
            title: 'تقارير الحضور والأداء',
            caption: 'مؤشرات الإشغال اليومية وإحصائيات الحجوزات لكل فرع.',
          },
        ],
      },
      en: {
        title: 'Shifa Medical Booking App & Portal',
        summary:
          'Bilingual patient booking app and clinic scheduling portal with automated WhatsApp appointment reminders.',
        market: 'Riyadh, Saudi Arabia',
        timeline: '6 weeks',
        role: 'UI/UX Design & Full-Stack Build',
        challenge:
          'Multi-branch clinics relied on phone calls and disconnected spreadsheets, leading to high no-show rates and slow bilingual patient onboarding.',
        solution:
          'Designed a 3-step mobile-first booking flow with native RTL/LTR parity, paired with a live reception dashboard and automated WhatsApp confirmations.',
        results: [
          { value: '+64%', label: 'Faster booking completion speed' },
          { value: '-38%', label: 'Reduction in missed appointments' },
          { value: '1.4s', label: 'Average page load time (LCP)' },
        ],
        quote: {
          text: 'Working with Nayef saved us months of trial and error. We launched a fast bilingual platform with clear weekly updates.',
          author: 'Khalid Al-Subaie',
          role: 'Co-Founder, Madar Clinics',
          location: 'Riyadh, Saudi Arabia',
        },
        gallery: [
          {
            id: 'shifa-1',
            layout: 'mobile',
            title: '3-Step Patient Booking Flow',
            caption: 'Select specialty, doctor, and open slot smoothly on mobile.',
          },
          {
            id: 'shifa-2',
            layout: 'dashboard',
            title: 'Clinic Reception Desk',
            caption: 'Real-time doctor schedule and patient confirmation queue.',
          },
          {
            id: 'shifa-3',
            layout: 'analytics',
            title: 'Branch Utilization Metrics',
            caption: 'Daily attendance and booking volume insights per clinic.',
          },
        ],
      },
    },
  },
  {
    slug: 'madar-order-dispatch',
    isSample: true,
    type: 'system',
    sector: 'logistics',
    year: '2025',
    accentTone: 'primary',
    techStack: ['Next.js', 'TypeScript', 'PostgreSQL', 'Supabase', 'Resend'],
    content: {
      ar: {
        title: 'نظام مدار لإدارة الطلبات والتوصيل B2B',
        summary:
          'نظام برمجي متكامل لتتبع الشحنات، توزيع السائقين، وإصدار الفواتير الإلكترونية الفورية لفرق العمليات.',
        market: 'عمّان، الأردن',
        timeline: '8 أسابيع',
        role: 'هندسة النظام وتطوير الواجهات',
        challenge:
          'تأخر تحديث حالات التسليم بين المستودع والسائقين تسبب في أخطاء الفوترة وكثرة استفسارات التجار عبر الهاتف.',
        solution:
          'بنيت نظاماً مركزياً بصلاحيات متعددة للمشرفين والتجار والسائقين، مع تحديث لحظي لحالة الشحنة وإصدار فواتير PDF وإشعارات بريدية تلقائية.',
        results: [
          { value: '12,500+', label: 'طلب يتم معالجته شهرياً بثبات' },
          { value: '52%', label: 'توفير في وقت المراجعة المالية اليومية' },
          { value: '99.9%', label: 'جاهزية واستقرار النظام السحابي' },
        ],
        quote: {
          text: 'الدقة في تجربة المستخدم العربية RTL والاهتمام بأدق التفاصيل جعلت عملاءنا يشعرون بالثقة من الزيارة الأولى.',
          author: 'ليلى حداد',
          role: 'مديرة العمليات، منصة وصول',
          location: 'عمّان، الأردن',
        },
        gallery: [
          {
            id: 'madar-1',
            layout: 'dashboard',
            title: 'مركز متابعة الطلبات والفرز',
            caption: 'تصفية فورية للطلبات حسب المدينة والسائق وحالة التسليم.',
          },
          {
            id: 'madar-2',
            layout: 'analytics',
            title: 'لوحة التسويات والفواتير',
            caption: 'مطابقة تلقائية لتحصيلات الدفع عند الاستلام وإصدار كشوف التجار.',
          },
          {
            id: 'madar-3',
            layout: 'mobile',
            title: 'واجهة السائق الميدانية',
            caption: 'تحديث حالة التسليم وإثبات الاستلام في ثوانٍ من الهاتف.',
          },
        ],
      },
      en: {
        title: 'Madar B2B Order & Dispatch System',
        summary:
          'End-to-end operations software for shipment tracking, driver dispatch, and automated merchant invoicing.',
        market: 'Amman, Jordan',
        timeline: '8 weeks',
        role: 'System Architecture & Full-Stack Build',
        challenge:
          'Delayed handoffs between warehouse staff and drivers caused billing errors and high support call volume from merchants.',
        solution:
          'Engineered a role-based operations suite for admins, merchants, and couriers with live shipment status updates and automated invoicing.',
        results: [
          { value: '12,500+', label: 'Monthly orders processed reliably' },
          { value: '52%', label: 'Time saved on daily finance reconciliation' },
          { value: '99.9%', label: 'Cloud platform uptime reliability' },
        ],
        quote: {
          text: 'The attention to native Arabic RTL UX and subtle micro-details made our customers trust the product from day one.',
          author: 'Layla Haddad',
          role: 'Operations Lead, Wusul Platform',
          location: 'Amman, Jordan',
        },
        gallery: [
          {
            id: 'madar-1',
            layout: 'dashboard',
            title: 'Live Dispatch Control Center',
            caption: 'Instant filtering by zone, courier, and delivery status.',
          },
          {
            id: 'madar-2',
            layout: 'analytics',
            title: 'Automated Merchant Settlements',
            caption: 'COD reconciliation and downloadable invoice statements.',
          },
          {
            id: 'madar-3',
            layout: 'mobile',
            title: 'Courier Field View',
            caption: 'Fast mobile proof-of-delivery updates on the road.',
          },
        ],
      },
    },
  },
  {
    slug: 'bayan-sme-finance',
    isSample: true,
    type: 'website',
    sector: 'fintech',
    year: '2024',
    accentTone: 'accent',
    techStack: ['Next.js', 'TypeScript', 'Tailwind CSS', 'Framer Motion'],
    content: {
      ar: {
        title: 'موقع ومنصة بيان المالية للشركات',
        summary:
          'موقع تسويقي ثنائي اللغة وعرض تفاعلي لحلول التقارير المالية للشركات الصغيرة والمتوسطة في الخليج.',
        market: 'دبي، الإمارات',
        timeline: '4 أسابيع',
        role: 'تصميم الواجهات وتطوير الموقع',
        challenge:
          'كان الموقع القديم بطيئاً ولا يشرح قيمة المنتج المالي بوضوح لصناع القرار، مع ضعف تام في تجربة القراءة العربية.',
        solution:
          'أعدت تصميم وبناء الموقع بـ Next.js مع تسلسل بصري هادئ، مقارنات باقات واضحة، ومعاينة تفاعلية لتقارير التدفق النقدي.',
        results: [
          { value: '+42%', label: 'زيادة في طلبات العرض التجريبي (Demo)' },
          { value: '99/100', label: 'تقييم الأداء والسرعة في Lighthouse' },
          { value: '1.2s', label: 'زمن تحميل الصفحة الرئيسية (LCP)' },
        ],
        quote: {
          text: 'من التصميم الأولي إلى الإطلاق على Vercel كان الالتزام بالوقت والجودة استثنائياً بكل معنى الكلمة.',
          author: 'كريم خوري',
          role: 'المدير التنفيذي، ستوديو أفق',
          location: 'بيروت، لبنان',
        },
        gallery: [
          {
            id: 'bayan-1',
            layout: 'dashboard',
            title: 'الواجهة الرئيسية والهوية الهادئة',
            caption: 'عرض واضح لقيمة المنتج مع تدرج خفيف وتباين عالٍ.',
          },
          {
            id: 'bayan-2',
            layout: 'analytics',
            title: 'معاينة التقارير المالية التفاعلية',
            caption: 'عرض أرقام التدفقات النقدية بخط JetBrains Mono الواضح.',
          },
          {
            id: 'bayan-3',
            layout: 'mobile',
            title: 'تجربة متجاوبة للجوال',
            caption: 'تنقل سلس وسريع لصناع القرار أثناء التنقل.',
          },
        ],
      },
      en: {
        title: 'Bayan SME Finance Website & Showcase',
        summary:
          'High-converting bilingual marketing website and interactive product showcase for Gulf SME finance teams.',
        market: 'Dubai, UAE',
        timeline: '4 weeks',
        role: 'UI/UX Design & Frontend Engineering',
        challenge:
          'The previous site loaded slowly, failed to communicate product value clearly to CFOs, and lacked proper Arabic RTL polish.',
        solution:
          'Redesigned and engineered the site in Next.js with generous whitespace, interactive cashflow previews, and clear bilingual CTAs.',
        results: [
          { value: '+42%', label: 'Increase in qualified demo requests' },
          { value: '99/100', label: 'Lighthouse performance score' },
          { value: '1.2s', label: 'First-load LCP speed' },
        ],
        quote: {
          text: 'From initial wireframes to production launch on Vercel, the speed, code quality, and communication were exceptional.',
          author: 'Karim Khoury',
          role: 'CEO, Ofoq Studio',
          location: 'Beirut, Lebanon',
        },
        gallery: [
          {
            id: 'bayan-1',
            layout: 'dashboard',
            title: 'Calm Executive Hero & Value Prop',
            caption: 'Focused hierarchy with subtle primary-to-accent surface depth.',
          },
          {
            id: 'bayan-2',
            layout: 'analytics',
            title: 'Interactive Financial Preview',
            caption: 'Tabular numeric clarity powered by JetBrains Mono.',
          },
          {
            id: 'bayan-3',
            layout: 'mobile',
            title: 'Mobile Decision-Maker View',
            caption: 'Fast, responsive bilingual browsing on any screen.',
          },
        ],
      },
    },
  },
];

export function getProjectBySlug(slug: string): ProjectItem | undefined {
  return PROJECTS.find((project) => project.slug === slug);
}