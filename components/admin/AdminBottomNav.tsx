'use client';

import { usePathname } from 'next/navigation';
import {
  LayoutDashboard,
  FolderGit2,
  Sliders,
  Star,
  HelpCircle,
  Inbox,
} from 'lucide-react';

export interface BottomNavItem {
  href: string;
  label: string;
  iconKey: 'dashboard' | 'projects' | 'settings' | 'reviews' | 'questions' | 'leads';
  badge?: number;
}

function NavIcon({
  iconKey,
  isActive,
}: {
  iconKey: BottomNavItem['iconKey'];
  isActive: boolean;
}) {
  const commonClass = `h-5 w-5 transition-all duration-300 ${
    isActive
      ? 'text-[#2DD4BF] drop-shadow-[0_0_8px_rgba(45,212,191,0.6)]'
      : 'text-[#9AA4C0] group-hover:text-white group-hover:scale-110'
  }`;

  switch (iconKey) {
    case 'dashboard':
      return <LayoutDashboard className={commonClass} />;
    case 'projects':
      return <FolderGit2 className={commonClass} />;
    case 'settings':
      return <Sliders className={commonClass} />;
    case 'reviews':
      return <Star className={commonClass} />;
    case 'questions':
      return <HelpCircle className={commonClass} />;
    case 'leads':
      return <Inbox className={commonClass} />;
  }
}

export default function AdminBottomNav({
  items,
}: {
  items: BottomNavItem[];
}) {
  const pathname = usePathname();

  return (
    <nav
      dir="rtl"
      aria-label="قائمة التنقل السفلية"
      className="fixed bottom-3 inset-x-3 z-50 flex h-16 items-center justify-around rounded-card border border-[#222B4D]/80 bg-[#121933]/90 px-2 shadow-[0_10px_30px_-5px_rgba(0,0,0,0.8),0_0_15px_rgba(129,140,248,0.15)] backdrop-blur-xl lg:hidden"
    >
      {items.map((item) => {
        const isActive = pathname === item.href;
        return (
          <a
            key={item.href}
            href={item.href}
            className="group relative flex flex-1 flex-col items-center justify-center py-1 transition-transform duration-200 active:scale-90"
          >
            {/* المؤشر الضوئي العلوي عند تفعيل القسم */}
            {isActive && (
              <span className="absolute -top-1.5 h-1 w-6 rounded-full bg-[#2DD4BF] shadow-[0_0_10px_#2DD4BF]" />
            )}

            <div className="relative">
              <NavIcon iconKey={item.iconKey} isActive={isActive} />

              {/* الشارة العددية المتوهجة */}
              {Boolean(item.badge) && (
                <span className="font-numeric absolute -top-1.5 -end-2.5 flex h-4 min-w-[16px] items-center justify-center rounded-full bg-amber-400 px-1 text-[9px] font-black text-black shadow-[0_0_8px_rgba(251,191,36,0.8)]">
                  {item.badge}
                </span>
              )}
            </div>

            <span
              className={`mt-1 font-heading text-[10px] tracking-tight transition-colors duration-200 ${
                isActive
                  ? 'font-bold text-[#2DD4BF]'
                  : 'text-[#9AA4C0] group-hover:text-white'
              }`}
            >
              {item.label}
            </span>
          </a>
        );
      })}
    </nav>
  );
}