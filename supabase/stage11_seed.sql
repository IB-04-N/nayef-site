-- =========================================================
-- Stage 11: One-Time Seed Script for Sample Data
-- =========================================================

-- 1. site_settings (single row id = 1)
insert into public.site_settings (
  id,
  name_ar,
  name_en,
  email,
  phone,
  whatsapp,
  hero_badge_ar,
  hero_badge_en,
  hero_title_ar,
  hero_title_en,
  hero_subtitle_ar,
  hero_subtitle_en
)
values (
  1,
  'نايف',
  'Nayef',
  'hello@example.com',
  '+966501234567',
  '966501234567',
  'متاح لمشاريع جديدة',
  'Available for new projects',
  'أصمّم وأطوّر مواقع وتطبيقات سريعة تحوّل فكرتك إلى منتج رقمي متكامل',
  'I design & build fast websites and apps that turn your idea into a refined digital product',
  'من التصميم إلى الإطلاق، أساعد الشركات ورواد الأعمال في الخليج وسوريا والأردن ولبنان على بناء مواقع وتطبيقات ثنائية اللغة بأداء فائق وجودة هندسية موثوقة.',
  'From UX design to production code, I help founders and businesses in the Gulf, Syria, Jordan, and Lebanon launch bilingual digital products built for speed and growth.'
)
on conflict (id) do nothing;

-- 2. social_links (only insert if table is currently empty)
insert into public.social_links (platform, url, sort_order, is_visible)
select v.platform, v.url, v.sort_order, v.is_visible
from (
  values
    ('github', 'https://github.com/IB-04-N', 1, true),
    ('linkedin', 'https://linkedin.com', 2, true),
    ('x', 'https://x.com', 3, true)
) as v(platform, url, sort_order, is_visible)
where not exists (select 1 from public.social_links);

-- 3. projects (3 sample seed projects)
insert into public.projects (
  slug,
  type,
  sector,
  title_ar,
  title_en,
  summary_ar,
  summary_en,
  challenge_ar,
  challenge_en,
  solution_ar,
  solution_en,
  results_ar,
  results_en,
  live_url,
  cover_url,
  gallery,
  tech,
  market_ar,
  market_en,
  timeline_ar,
  timeline_en,
  role_ar,
  role_en,
  year,
  is_published,
  sort_order
)
values
  (
    'shifa-medical-booking',
    'app',
    'healthcare',
    'منصة وتطبيق شفاء لحجوزات العيادات',
    'Shifa Medical Booking App & Portal',
    'تطبيق وبوابة مرضى ثنائية اللغة لإدارة المواعيد والتذكير الآلي عبر واتساب في عيادات متعددة الفروع.',
    'Bilingual patient booking app and clinic scheduling portal with automated WhatsApp appointment reminders.',
    'كانت العيادات تعتمد على الحجز الهاتفي اليدوي وجداول متفرقة، مما سبب نسبة غياب مرتفعة عن المواعيد وصعوبة متابعة المرضى باللغتين العربية والإنجليزية.',
    'Multi-branch clinics relied on phone calls and disconnected spreadsheets, leading to high no-show rates and slow bilingual patient onboarding.',
    'صممت تجربة حجز من ثلاث خطوات سريعة تدعم العربية RTL والإنجليزية LTR، مع لوحة تحكم لحظية للأطباء وموظفي الاستقبال وربط تنبيهات التأكيد عبر واتساب.',
    'Designed a 3-step mobile-first booking flow with native RTL/LTR parity, paired with a live reception dashboard and automated WhatsApp confirmations.',
    '[{"value":"+64%","label":"سرعة إتمام الحجز مقارنة بالنظام السابق"},{"value":"-38%","label":"انخفاض نسبة التغيب عن المواعيد"},{"value":"1.4s","label":"متوسط سرعة تحميل الصفحة (LCP)"}]'::jsonb,
    '[{"value":"+64%","label":"Faster booking completion speed"},{"value":"-38%","label":"Reduction in missed appointments"},{"value":"1.4s","label":"Average page load time (LCP)"}]'::jsonb,
    null,
    null,
    '{}',
    array['Next.js', 'TypeScript', 'Tailwind CSS', 'Supabase', 'WhatsApp API'],
    'الرياض، السعودية',
    'Riyadh, Saudi Arabia',
    '6 أسابيع',
    '6 weeks',
    'تصميم UI/UX وتطوير Full-Stack',
    'UI/UX Design & Full-Stack Build',
    '2025',
    true,
    1
  ),
  (
    'madar-order-dispatch',
    'system',
    'logistics',
    'نظام مدار لإدارة الطلبات والتوصيل B2B',
    'Madar B2B Order & Dispatch System',
    'نظام برمجي متكامل لتتبع الشحنات، توزيع السائقين، وإصدار الفواتير الإلكترونية الفورية لفرق العمليات.',
    'End-to-end operations software for shipment tracking, driver dispatch, and automated merchant invoicing.',
    'تأخر تحديث حالات التسليم بين المستودع والسائقين تسبب في أخطاء الفوترة وكثرة استفسارات التجار عبر الهاتف.',
    'Delayed handoffs between warehouse staff and drivers caused billing errors and high support call volume from merchants.',
    'بنيت نظاماً مركزياً بصلاحيات متعددة للمشرفين والتجار والسائقين، مع تحديث لحظي لحالة الشحنة وإصدار فواتير PDF وإشعارات بريدية تلقائية.',
    'Engineered a role-based operations suite for admins, merchants, and couriers with live shipment status updates and automated invoicing.',
    '[{"value":"12,500+","label":"طلب يتم معالجته شهرياً بثبات"},{"value":"52%","label":"توفير في وقت المراجعة المالية اليومية"},{"value":"99.9%","label":"جاهزية واستقرار النظام السحابي"}]'::jsonb,
    '[{"value":"12,500+","label":"Monthly orders processed reliably"},{"value":"52%","label":"Time saved on daily finance reconciliation"},{"value":"99.9%","label":"Cloud platform uptime reliability"}]'::jsonb,
    null,
    null,
    '{}',
    array['Next.js', 'TypeScript', 'PostgreSQL', 'Supabase', 'Resend'],
    'عمّان، الأردن',
    'Amman, Jordan',
    '8 أسابيع',
    '8 weeks',
    'هندسة النظام وتطوير الواجهات',
    'System Architecture & Full-Stack Build',
    '2025',
    true,
    2
  ),
  (
    'bayan-sme-finance',
    'website',
    'fintech',
    'موقع ومنصة بيان المالية للشركات',
    'Bayan SME Finance Website & Showcase',
    'موقع تسويقي ثنائي اللغة وعرض تفاعلي لحلول التقارير المالية للشركات الصغيرة والمتوسطة في الخليج.',
    'High-converting bilingual marketing website and interactive product showcase for Gulf SME finance teams.',
    'كان الموقع القديم بطيئاً ولا يشرح قيمة المنتج المالي بوضوح لصناع القرار، مع ضعف تام في تجربة القراءة العربية.',
    'The previous site loaded slowly, failed to communicate product value clearly to CFOs, and lacked proper Arabic RTL polish.',
    'أعدت تصميم وبناء الموقع بـ Next.js مع تسلسل بصري هادئ، مقارنات باقات واضحة، ومعاينة تفاعلية لتقارير التدفق النقدي.',
    'Redesigned and engineered the site in Next.js with generous whitespace, interactive cashflow previews, and clear bilingual CTAs.',
    '[{"value":"+42%","label":"زيادة في طلبات العرض التجريبي (Demo)"},{"value":"99/100","label":"تقييم الأداء والسرعة في Lighthouse"},{"value":"1.2s","label":"زمن تحميل الصفحة الرئيسية (LCP)"}]'::jsonb,
    '[{"value":"+42%","label":"Increase in qualified demo requests"},{"value":"99/100","label":"Lighthouse performance score"},{"value":"1.2s","label":"First-load LCP speed"}]'::jsonb,
    null,
    null,
    '{}',
    array['Next.js', 'TypeScript', 'Tailwind CSS', 'Framer Motion'],
    'دبي، الإمارات',
    'Dubai, UAE',
    '4 أسابيع',
    '4 weeks',
    'تصميم الواجهات وتطوير الموقع',
    'UI/UX Design & Frontend Engineering',
    '2024',
    true,
    3
  )
on conflict (slug) do nothing;

-- 4. testimonials (approved rows in AR and EN)
insert into public.testimonials (author_name, author_role, content, rating, language, status)
select v.author_name, v.author_role, v.content, v.rating, v.language, v.status
from (
  values
    ('خالد السبيعي', 'مؤسس مشارك، عيادات مدار — الرياض', 'العمل مع نايف وفّر علينا شهوراً من التخبط؛ استلمنا المنصة باللغتين وبسرعة مذهلة وبتواصل أسبوعي واضح.', 5, 'ar', 'approved'),
    ('ليلى حداد', 'مديرة العمليات، منصة وصول — عمّان', 'الدقة في تجربة المستخدم العربية RTL والاهتمام بأدق التفاصيل جعلت عملاءنا يشعرون بالثقة من الزيارة الأولى.', 5, 'ar', 'approved'),
    ('كريم خوري', 'المدير التنفيذي، ستوديو أفق — بيروت', 'من التصميم الأولي إلى الإطلاق على Vercel كان الالتزام بالوقت والجودة استثنائياً بكل معنى الكلمة.', 5, 'ar', 'approved'),
    ('Khalid Al-Subaie', 'Co-Founder, Madar Clinics — Riyadh', 'Working with Nayef saved us months of trial and error. We launched a fast bilingual platform with clear weekly updates.', 5, 'en', 'approved'),
    ('Layla Haddad', 'Operations Lead, Wusul Platform — Amman', 'The attention to native Arabic RTL UX and subtle micro-details made our customers trust the product from day one.', 5, 'en', 'approved'),
    ('Karim Khoury', 'CEO, Ofoq Studio — Beirut', 'From initial wireframes to production launch on Vercel, the speed, code quality, and communication were exceptional.', 5, 'en', 'approved')
) as v(author_name, author_role, content, rating, language, status)
where not exists (select 1 from public.testimonials);

-- 5. questions (2 public answered sample questions)
insert into public.questions (asker_name, asker_email, question, answer, status, is_public, answered_at)
select v.asker_name, v.asker_email, v.question, v.answer, v.status, v.is_public, now()
from (
  values
    ('سامي العتيبي', 'sami@example.com', 'هل تشمل المشاريع لوحة تحكم لإدارة المحتوى والصور بنفسي؟', 'نعم، يتم بناء لوحة تحكم مخصصة تتيح لك تعديل المشاريع والتقييمات وإعدادات الموقع بسهولة بدون كتابة كود.', 'answered', true),
    ('دينا منصور', 'dina@example.com', 'كم المدة المعتادة لإطلاق موقع شركة ثنائي اللغة؟', 'عادة ما يستغرق الموقع التعريفي المتقن من أسبوعين إلى أربعة أسابيع حسب عدد الصفحات والميزات المطلوبة.', 'answered', true)
) as v(asker_name, asker_email, question, answer, status, is_public)
where not exists (select 1 from public.questions);