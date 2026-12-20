import { redirect } from 'next/navigation';
import {
  Inbox,
  Star,
  HelpCircle,
  FolderGit2,
  ArrowUpRight,
  CheckCircle2,
  Clock,
} from 'lucide-react';
import {
  createServerSupabaseClient,
  getAuthenticatedAdmin,
} from '@/lib/supabase-server';

export const dynamic = 'force-dynamic';

async function getDashboardCounts() {
  const supabase = await createServerSupabaseClient();

  const [
    { count: newLeadsCount },
    { count: pendingReviewsCount },
    { count: pendingQuestionsCount },
    { count: publishedProjectsCount },
  ] = await Promise.all([
    supabase
      .from('leads')
      .select('*', { count: 'exact', head: true })
      .eq('status', 'new'),
    supabase
      .from('testimonials')
      .select('*', { count: 'exact', head: true })
      .eq('status', 'pending'),
    supabase
      .from('questions')
      .select('*', { count: 'exact', head: true })
      .eq('status', 'pending'),
    supabase
      .from('projects')
      .select('*', { count: 'exact', head: true })
      .eq('is_published', true),
  ]);

  return {
    newLeads: newLeadsCount ?? 0,
    pendingReviews: pendingReviewsCount ?? 0,
    pendingQuestions: pendingQuestionsCount ?? 0,
    publishedProjects: publishedProjectsCount ?? 0,
  };
}

export default async function AdminDashboardPage() {
  const admin = await getAuthenticatedAdmin();

  if (!admin) {
    redirect('/admin/login');
  }

  const counts = await getDashboardCounts();

  const STAT_CARDS = [
    {
      id: 'leads',
      title: 'طلبات العملاء الجديدة',
      subtitle: 'طلبات تحتاج مراجعة وتواصلاً',
      count: counts.newLeads,
      href: '/admin/leads',
      icon: Inbox,
      color: 'text-emerald-400',
      bg: 'bg-emerald-400/10 border-emerald-400/30',
    },
    {
      id: 'reviews',
      title: 'تقييمات معلقة للمراجعة',
      subtitle: 'تقييمات بانتظار اعتماد النشر',
      count: counts.pendingReviews,
      href: '/admin/testimonials',
      icon: Star,
      color: 'text-amber-400',
      bg: 'bg-amber-400/10 border-amber-400/30',
    },
    {
      id: 'questions',
      title: 'أسئلة بانتظار الإجابة',
      subtitle: 'استفسارات مرسلة من الزوار',
      count: counts.pendingQuestions,
      href: '/admin/questions',
      icon: HelpCircle,
      color: 'text-indigo-400',
      bg: 'bg-indigo-400/10 border-indigo-400/30',
    },
    {
      id: 'projects',
      title: 'المشاريع المنشورة حالياً',
      subtitle: 'أعمال تظهر في معرض الموقع',
      count: counts.publishedProjects,
      href: '/admin/projects',
      icon: FolderGit2,
      color: 'text-cyan-400',
      bg: 'bg-cyan-400/10 border-cyan-400/30',
    },
  ];

  return (
    <div className="space-y-8 text-start">
      {/* Welcome Banner */}
      <div className="rounded-card border border-[#222B4D] bg-[#121933] p-6 shadow-card sm:p-8">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div>
            <span className="inline-flex items-center gap-1.5 rounded-badge border border-emerald-400/30 bg-emerald-400/10 px-3 py-1 text-xs font-semibold text-emerald-400">
              <CheckCircle2 className="h-3.5 w-3.5" aria-hidden="true" />
              <span>جلسة إدارية نشطة</span>
            </span>
            <h1 className="mt-3 font-heading text-2xl font-bold text-white sm:text-3xl">
              أهلاً بك يا نايف في لوحة التحكم 👋
            </h1>
            <p className="mt-2 text-sm text-[#9AA4C0]">
              نظرة سريعة على آخر المؤشرات وإحصائيات المحتوى في موقعك
            </p>
          </div>

          <div className="flex items-center gap-2 rounded-control border border-[#222B4D] bg-[#0B1020] px-4 py-2 text-xs text-[#9AA4C0]">
            <Clock className="h-4 w-4 text-[#818CF8]" aria-hidden="true" />
            <span>مهلة الجلسة: 60 دقيقة أمان</span>
          </div>
        </div>
      </div>

      {/* 4 Counter Cards */}
      <div>
        <h2 className="font-heading text-lg font-semibold text-white">
          المؤشرات الرئيسية (Overview)
        </h2>

        <div className="mt-4 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {STAT_CARDS.map((card) => {
            const Icon = card.icon;
            return (
              <a
                key={card.id}
                href={card.href}
                className="motion-interactive group rounded-card border border-[#222B4D] bg-[#121933] p-5 shadow-card hover:-translate-y-1 hover:border-[#818CF8]/50"
              >
                <div className="flex items-center justify-between">
                  <span
                    className={`inline-flex h-11 w-11 items-center justify-center rounded-control border ${card.bg} ${card.color}`}
                  >
                    <Icon className="h-5 w-5" aria-hidden="true" />
                  </span>
                  <ArrowUpRight
                    className="h-4 w-4 text-[#5B6478] transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-white"
                    aria-hidden="true"
                  />
                </div>

                <div className="mt-5">
                  <p className="font-numeric text-3xl font-bold text-white sm:text-4xl">
                    {card.count}
                  </p>
                  <p className="mt-1 font-heading text-sm font-semibold text-[#EEF1FA]">
                    {card.title}
                  </p>
                  <p className="mt-0.5 text-xs text-[#9AA4C0]">
                    {card.subtitle}
                  </p>
                </div>
              </a>
            );
          })}
        </div>
      </div>

      {/* Quick Actions Guide */}
      <div className="rounded-card border border-[#222B4D] bg-[#121933] p-6 shadow-card">
        <h3 className="font-heading text-base font-semibold text-white">
          ما يمكنك إدارته من اللوحة:
        </h3>
        <ul className="mt-4 grid gap-3 text-sm text-[#9AA4C0] sm:grid-cols-2 lg:grid-cols-3">
          <li className="flex items-start gap-2 rounded-control border border-[#222B4D] bg-[#0B1020] p-3">
            <span className="font-numeric font-bold text-[#818CF8]">01</span>
            <span>إضافة مشاريع جديدة ورفع صورها وتعديل دراسات الحالة.</span>
          </li>
          <li className="flex items-start gap-2 rounded-control border border-[#222B4D] bg-[#0B1020] p-3">
            <span className="font-numeric font-bold text-[#818CF8]">02</span>
            <span>تعديل رقم الواتساب، الإيميل، والروابط الاجتماعية فوراً.</span>
          </li>
          <li className="flex items-start gap-2 rounded-control border border-[#222B4D] bg-[#0B1020] p-3">
            <span className="font-numeric font-bold text-[#818CF8]">03</span>
            <span>متابعة طلبات العملاء القادمة من نموذج التواصل والحاسبة.</span>
          </li>
        </ul>
      </div>
    </div>
  );
}