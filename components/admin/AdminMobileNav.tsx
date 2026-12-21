'use client';

import { useState, useEffect } from 'react';
import { usePathname } from 'next/navigation';
import {
  Menu,
  X,
  ExternalLink,
  LayoutDashboard,
  FolderGit2,
  Sliders,
  Star,
  HelpCircle,
  Inbox,
} from 'lucide-react';
import BrandLogo from '@/components/layout/BrandLogo';

export type AdminIconKey =
  | 'dashboard'
  | 'projects'
  | 'settings'
  | 'reviews'
  | 'questions'
  | 'leads';

export interface AdminNavPlainItem {
  href: string;
  label: string;
  iconKey: AdminIconKey;
  badge?: number;
}

function NavIcon({ iconKey }: { iconKey: AdminIconKey }) {
  const props = { className: 'h-4 w-4 shrink-0 text-[#818CF8]' };
  switch (iconKey) {
    case 'dashboard':
      return <LayoutDashboard {...props} />;
    case 'projects':
      return <FolderGit2 {...props} />;
    case 'settings':
      return <Sliders {...props} />;
    case 'reviews':
      return <Star {...props} />;
    case 'questions':
      return <HelpCircle {...props} />;
    case 'leads':
      return <Inbox {...props} />;
  }
}

export default function AdminMobileNav({
  items,
}: {
  items: AdminNavPlainItem[];
}) {
  const [isOpen, setIsOpen] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    setIsOpen(false);
  }, [pathname]);

  return (
    <div className="lg:hidden">
      {/* زر الهمبرغر */}
      <button
        type="button"
        onClick={() => setIsOpen(true)}
        aria-label="فتح القائمة"
        className="inline-flex h-9 w-9 cursor-pointer items-center justify-center rounded-control border border-[#222B4D] bg-[#0B1020] text-white hover:border-[#818CF8]"
      >
        <Menu className="h-5 w-5" />
      </button>

      {/* الستار والشاشة المنبثقة المنفصلة تماماً */}
      {isOpen && (
        <div
          dir="rtl"
          style={{
            position: 'fixed',
            inset: 0,
            zIndex: 99999,
            display: 'flex',
            backgroundColor: 'rgba(0, 0, 0, 0.75)',
            backdropFilter: 'blur(4px)',
          }}
          onClick={() => setIsOpen(false)}
        >
          {/* محتوى القائمة المنفصل */}
          <div
            style={{
              position: 'fixed',
              top: 0,
              bottom: 0,
              right: 0,
              width: '280px',
              maxWidth: '85vw',
              backgroundColor: '#121933',
              borderLeft: '1px solid #222B4D',
              boxShadow: '0 25px 50px -12px rgba(0, 0, 0, 0.5)',
              padding: '20px',
              display: 'flex',
              flexDirection: 'column',
              zIndex: 100000,
            }}
            onClick={(e) => e.stopPropagation()}
          >
            {/* الترويسة مع زر الإغلاق X */}
            <div className="flex items-center justify-between border-b border-[#222B4D] pb-4">
              <div className="flex items-center gap-2.5">
                <BrandLogo className="h-8 w-8 border-[#222B4D] bg-[#0B1020]" />
                <div>
                  <p className="font-heading text-sm font-bold text-white">لوحة تحكم نايف</p>
                  <p className="font-numeric text-[10px] text-[#2DD4BF]">Admin Portal</p>
                </div>
              </div>

              <button
                type="button"
                onClick={() => setIsOpen(false)}
                aria-label="إغلاق القائمة"
                className="rounded-control border border-[#222B4D] p-1.5 text-[#9AA4C0] hover:text-white"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            {/* روابط الأقسام */}
            <nav className="mt-5 flex-1 space-y-1.5 overflow-y-auto">
              {items.map((item) => {
                const isActive = pathname === item.href;
                return (
                  <a
                    key={item.href}
                    href={item.href}
                    onClick={() => setIsOpen(false)}
                    className={`motion-interactive flex items-center justify-between rounded-control px-3.5 py-2.5 text-xs font-semibold transition-colors ${
                      isActive
                        ? 'bg-[#4F46E5] text-white shadow-soft'
                        : 'text-[#9AA4C0] hover:bg-[#0B1020] hover:text-white'
                    }`}
                  >
                    <div className="flex items-center gap-3">
                      <NavIcon iconKey={item.iconKey} />
                      <span>{item.label}</span>
                    </div>

                    {item.badge && (
                      <span className="font-numeric inline-flex h-4 min-w-[18px] items-center justify-center rounded-full bg-amber-500 px-1 text-[10px] font-bold text-[#0B1020]">
                        {item.badge}
                      </span>
                    )}
                  </a>
                );
              })}
            </nav>

            {/* رابط الموقع الحي */}
            <div className="border-t border-[#222B4D] pt-4">
              <a
                href="/"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-between rounded-control border border-[#222B4D] bg-[#0B1020] px-3.5 py-2 text-xs text-[#9AA4C0] hover:text-white"
              >
                <span>عرض الموقع الحي</span>
                <ExternalLink className="h-3.5 w-3.5 text-[#818CF8]" />
              </a>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}