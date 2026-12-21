import {
  LayoutDashboard,
  FolderGit2,
  Sliders,
  Star,
  HelpCircle,
  Inbox,
  LogOut,
  ExternalLink,
} from 'lucide-react';
import { createServerSupabaseClient, getAuthenticatedAdmin } from '@/lib/supabase-server';
import { logoutAction } from './actions';
import BrandLogo from '@/components/layout/BrandLogo';
import AdminBottomNav, { type BottomNavItem } from '@/components/admin/AdminBottomNav';

export const dynamic = 'force-dynamic';

export default async function AdminLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const admin = await getAuthenticatedAdmin();

  let pendingReviewsCount = 0;
  let pendingQuestionsCount = 0;
  let newLeadsCount = 0;

  if (admin) {
    const supabase = await createServerSupabaseClient();
    const [
      { count: rCount },
      { count: qCount },
      { count: lCount },
    ] = await Promise.all([
      supabase.from('testimonials').select('*', { count: 'exact', head: true }).eq('status', 'pending'),
      supabase.from('questions').select('*', { count: 'exact', head: true }).eq('status', 'pending'),
      supabase.from('leads').select('*', { count: 'exact', head: true }).eq('status', 'new'),
    ]);

    pendingReviewsCount = rCount ?? 0;
    pendingQuestionsCount = qCount ?? 0;
    newLeadsCount = lCount ?? 0;
  }

  const DESKTOP_NAV = [
    { href: '/admin', label: 'الرئيسية (Dashboard)', icon: LayoutDashboard },
    { href: '/admin/projects', label: 'المشاريع (Projects)', icon: FolderGit2 },
    { href: '/admin/settings', label: 'بيانات التواصل والحسابات', icon: Sliders },
    {
      href: '/admin/reviews',
      label: 'التقييمات (Reviews)',
      icon: Star,
      badge: pendingReviewsCount > 0 ? pendingReviewsCount : undefined,
    },
    {
      href: '/admin/questions',
      label: 'الأسئلة (Questions)',
      icon: HelpCircle,
      badge: pendingQuestionsCount > 0 ? pendingQuestionsCount : undefined,
    },
    {
      href: '/admin/leads',
      label: 'طلبات العملاء (Leads)',
      icon: Inbox,
      badge: newLeadsCount > 0 ? newLeadsCount : undefined,
    },
  ];

  const MOBILE_NAV_ITEMS: BottomNavItem[] = [
    { href: '/admin', label: 'الرئيسية', iconKey: 'dashboard' },
    { href: '/admin/projects', label: 'المشاريع', iconKey: 'projects' },
    { href: '/admin/settings', label: 'التواصل', iconKey: 'settings' },
    {
      href: '/admin/reviews',
      label: 'التقييمات',
      iconKey: 'reviews',
      badge: pendingReviewsCount > 0 ? pendingReviewsCount : undefined,
    },
    {
      href: '/admin/questions',
      label: 'الأسئلة',
      iconKey: 'questions',
      badge: pendingQuestionsCount > 0 ? pendingQuestionsCount : undefined,
    },
    {
      href: '/admin/leads',
      label: 'الطلبات',
      iconKey: 'leads',
      badge: newLeadsCount > 0 ? newLeadsCount : undefined,
    },
  ];

  if (!admin) {
    return <div className="min-h-screen bg-[#0B1020] text-[#EEF1FA]">{children}</div>;
  }

  return (
    <div className="flex min-h-screen bg-[#0B1020] text-[#EEF1FA]">
      {/* Desktop Sidebar (الشاشات الكبيرة lg فما فوق) */}
      <aside className="sticky top-0 hidden h-screen w-64 shrink-0 flex-col border-e border-[#222B4D] bg-[#121933] p-4 lg:flex">
        <div className="flex items-center gap-3 border-b border-[#222B4D] pb-4">
          <BrandLogo className="h-9 w-9 border-[#222B4D] bg-[#0B1020]" />
          <div>
            <p className="font-heading text-sm font-bold text-white">لوحة تحكم نايف</p>
            <p className="font-numeric text-xs text-[#2DD4BF]">Admin Portal</p>
          </div>
        </div>

        <nav className="mt-5 flex-1 space-y-1">
          {DESKTOP_NAV.map((item) => {
            const Icon = item.icon;
            return (
              <a
                key={item.href}
                href={item.href}
                className="motion-interactive flex items-center justify-between rounded-control px-3.5 py-2.5 text-sm font-medium text-[#9AA4C0] hover:bg-[#0B1020] hover:text-white"
              >
                <div className="flex items-center gap-3">
                  <Icon className="h-4 w-4 shrink-0 text-[#818CF8]" aria-hidden="true" />
                  <span>{item.label}</span>
                </div>

                {item.badge && (
                  <span className="font-numeric inline-flex h-5 min-w-[20px] items-center justify-center rounded-full bg-amber-500 px-1.5 text-[11px] font-bold text-[#0B1020]">
                    {item.badge}
                  </span>
                )}
              </a>
            );
          })}
        </nav>

        <div className="border-t border-[#222B4D] pt-4">
          <a
            href="/"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center justify-between rounded-control px-3 py-2 text-xs text-[#9AA4C0] hover:bg-[#0B1020] hover:text-white"
          >
            <span>عرض الموقع الحي</span>
            <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
          </a>
        </div>
      </aside>

      {/* Main Content Area */}
      <div className="flex flex-1 flex-col bg-[#0B1020]">
        {/* Top Header */}
        <header className="sticky top-0 z-20 flex h-16 items-center justify-between border-b border-[#222B4D] bg-[#121933]/90 px-4 backdrop-blur-md sm:px-6">
          <div className="flex items-center gap-2.5">
            <div className="lg:hidden">
              <BrandLogo className="h-8 w-8 border-[#222B4D] bg-[#0B1020]" />
            </div>
            <div className="flex items-center gap-2">
              <span className="h-2 w-2 rounded-full bg-emerald-400" aria-hidden="true" />
              <span className="font-numeric text-xs text-[#9AA4C0] truncate max-w-[140px] sm:max-w-none">
                {admin.email}
              </span>
            </div>
          </div>

          <form action={logoutAction}>
            <button
              type="submit"
              className="motion-interactive inline-flex cursor-pointer items-center gap-2 rounded-control border border-[#222B4D] bg-[#0B1020] px-3 py-1.5 text-xs font-semibold text-rose-300 hover:border-rose-500/50 hover:bg-rose-500/10 focus-visible:outline-2 focus-visible:outline-rose-400"
            >
              <LogOut className="h-3.5 w-3.5" aria-hidden="true" />
              <span className="hidden sm:inline">تسجيل الخروج</span>
            </button>
          </form>
        </header>

        {/* محتوى الصفحة مع مسافة سفلية pb-24 للهواتف حتى لا يغطيه الشريط الزجاجي */}
        <main className="flex-1 bg-[#0B1020] p-4 pb-24 sm:p-6 sm:pb-24 lg:p-8 lg:pb-8">
          {children}
        </main>

        {/* الشريط السفلي العائم الزجاجي التكنولوجي للهواتف */}
        <AdminBottomNav items={MOBILE_NAV_ITEMS} />
      </div>
    </div>
  );
}