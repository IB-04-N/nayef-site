'use client';

import { useEffect, useState } from 'react';
import { Moon, Sun } from 'lucide-react';
import { useTranslations } from 'next-intl';

type ThemeMode = 'light' | 'dark';

function getCurrentTheme(): ThemeMode {
  if (typeof document === 'undefined') return 'light';
  const attr = document.documentElement.getAttribute('data-theme');
  if (attr === 'dark' || attr === 'light') return attr;
  return window.matchMedia('(prefers-color-scheme: dark)').matches
    ? 'dark'
    : 'light';
}

export default function ThemeSwitcher() {
  const t = useTranslations('themeSwitcher');
  const [theme, setTheme] = useState<ThemeMode>('light');
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setTheme(getCurrentTheme());
    setMounted(true);
  }, []);

  function toggleTheme() {
    const nextTheme: ThemeMode = theme === 'dark' ? 'light' : 'dark';
    setTheme(nextTheme);
    document.documentElement.setAttribute('data-theme', nextTheme);
    try {
      localStorage.setItem('site-theme', nextTheme);
    } catch {
      // Ignore storage errors in restricted environments
    }
  }

  const isDark = mounted && theme === 'dark';

  return (
    <button
      type="button"
      onClick={toggleTheme}
      aria-label={isDark ? t('toLight') : t('toDark')}
      title={isDark ? t('toLight') : t('toDark')}
      className="motion-interactive inline-flex cursor-pointer items-center rounded-control border border-border bg-surface ps-3 pe-3.5 py-2 text-sm font-medium text-foreground shadow-soft hover:bg-background focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary active:scale-[0.98]"
    >
      {isDark ? (
        <>
          <Sun
            className="me-2 h-4 w-4 shrink-0 text-warning"
            strokeWidth={1.5}
            aria-hidden="true"
          />
          <span>{t('light')}</span>
        </>
      ) : (
        <>
          <Moon
            className="me-2 h-4 w-4 shrink-0 text-primary"
            strokeWidth={1.5}
            aria-hidden="true"
          />
          <span>{t('dark')}</span>
        </>
      )}
    </button>
  );
}