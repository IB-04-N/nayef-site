'use client';

import { useEffect, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { ArrowRight, Menu, X } from 'lucide-react';
import { useTranslations } from 'next-intl';
import { Link, usePathname } from '@/lib/i18n/navigation';
import Container from '@/components/ui/Container';
import { getButtonClasses } from '@/components/ui/Button';
import BrandLogo from '@/components/layout/BrandLogo';
import LanguageSwitcher from '@/components/LanguageSwitcher';
import ThemeSwitcher from '@/components/ThemeSwitcher';

const NAV_ITEMS = [
  { href: '/', key: 'home' },
  { href: '/services', key: 'services' },
  { href: '/portfolio', key: 'portfolio' },
  { href: '/estimate', key: 'estimator' },
  { href: '/blog', key: 'blog' },
  { href: '/about', key: 'about' },
] as const;

export interface HeaderProps {
  brandName?: string;
}

export default function Header({ brandName }: HeaderProps) {
  const tBrand = useTranslations('brand');
  const tNav = useTranslations('nav');
  const tHeader = useTranslations('header');
  const pathname = usePathname();
  const shouldReduceMotion = useReducedMotion();
  const [openPathname, setOpenPathname] = useState<string | null>(null);
  const mobileOpen = openPathname === pathname;

  const resolvedBrandName = brandName || tBrand('name');

  useEffect(() => {
    if (!mobileOpen) return;

    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === 'Escape') {
        setOpenPathname(null);
      }
    }

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [mobileOpen]);

  function isActive(href: string) {
    if (href === '/') return pathname === '/';
    return pathname === href || pathname.startsWith(`${href}/`);
  }

  return (
    <header className="sticky top-0 z-30 border-b border-border bg-surface/90 backdrop-blur-md">
      <Container>
        <div className="flex h-16 items-center justify-between gap-4 sm:h-[72px]">
          {/* Brand Logo */}
          <Link
            href="/"
            className="inline-flex items-center gap-2.5 rounded-control py-1 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
          >
            <BrandLogo />
            <span className="font-heading text-base font-bold text-foreground">
              {resolvedBrandName}
            </span>
          </Link>

          {/* Desktop Navigation */}
          <nav
            aria-label="Main navigation"
            className="hidden lg:flex lg:items-center lg:gap-1"
          >
            {NAV_ITEMS.map((item) => {
              const active = isActive(item.href);
              return (
                <Link
                  key={item.key}
                  href={item.href}
                  aria-current={active ? 'page' : undefined}
                  className={`motion-interactive rounded-control px-3.5 py-2 text-sm font-medium focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary ${
                    active
                      ? 'bg-primary/10 text-primary'
                      : 'text-muted hover:bg-background hover:text-foreground'
                  }`}
                >
                  {tNav(item.key)}
                </Link>
              );
            })}
          </nav>

          {/* Desktop Actions */}
          <div className="hidden lg:flex lg:items-center lg:gap-2.5">
            <ThemeSwitcher />
            <LanguageSwitcher />
            <Link
              href="/contact"
              className={getButtonClasses({ variant: 'primary', size: 'sm' })}
            >
              <span>{tHeader('cta')}</span>
              <ArrowRight
                className="h-4 w-4 rtl:rotate-180"
                strokeWidth={1.5}
                aria-hidden="true"
              />
            </Link>
          </div>

          {/* Mobile Controls */}
          <div className="flex items-center gap-2 lg:hidden">
            <ThemeSwitcher />
            <button
              type="button"
              onClick={() =>
                setOpenPathname((prev) => (prev === pathname ? null : pathname))
              }
              aria-expanded={mobileOpen}
              aria-controls="mobile-navigation"
              aria-label={mobileOpen ? tHeader('closeMenu') : tHeader('openMenu')}
              className="motion-interactive inline-flex h-10 w-10 cursor-pointer items-center justify-center rounded-control border border-border bg-surface text-foreground shadow-soft hover:bg-background focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary active:scale-[0.98]"
            >
              {mobileOpen ? (
                <X className="h-5 w-5" strokeWidth={1.5} aria-hidden="true" />
              ) : (
                <Menu className="h-5 w-5" strokeWidth={1.5} aria-hidden="true" />
              )}
            </button>
          </div>
        </div>
      </Container>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            id="mobile-navigation"
            initial={
              shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: -8 }
            }
            animate={{ opacity: 1, y: 0 }}
            exit={shouldReduceMotion ? { opacity: 0 } : { opacity: 0, y: -8 }}
            transition={{
              duration: shouldReduceMotion ? 0 : 0.18,
              ease: 'easeOut',
            }}
            className="border-t border-border bg-surface lg:hidden"
          >
            <Container className="py-4">
              <nav
                aria-label={tHeader('mobileNavLabel')}
                className="flex flex-col gap-1"
              >
                {NAV_ITEMS.map((item) => {
                  const active = isActive(item.href);
                  return (
                    <Link
                      key={item.key}
                      href={item.href}
                      aria-current={active ? 'page' : undefined}
                      onClick={() => setOpenPathname(null)}
                      className={`motion-interactive rounded-control px-4 py-3 text-sm font-medium focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary ${
                        active
                          ? 'bg-primary/10 text-primary'
                          : 'text-foreground hover:bg-background'
                      }`}
                    >
                      {tNav(item.key)}
                    </Link>
                  );
                })}
              </nav>

              <div className="mt-4 flex flex-wrap items-center justify-between gap-3 border-t border-border pt-4">
                <LanguageSwitcher />
                <Link
                  href="/contact"
                  onClick={() => setOpenPathname(null)}
                  className={getButtonClasses({
                    variant: 'primary',
                    size: 'md',
                    className: 'flex-1 sm:flex-none',
                  })}
                >
                  <span>{tHeader('cta')}</span>
                  <ArrowRight
                    className="h-4 w-4 rtl:rotate-180"
                    strokeWidth={1.5}
                    aria-hidden="true"
                  />
                </Link>
              </div>
            </Container>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}