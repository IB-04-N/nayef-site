'use client';

import { useTransition } from 'react';
import { useLocale, useTranslations } from 'next-intl';
import { Globe } from 'lucide-react';
import { usePathname, useRouter } from '@/lib/i18n/navigation';
import type { Locale } from '@/lib/i18n/routing';

export default function LanguageSwitcher() {
  const locale = useLocale() as Locale;
  const t = useTranslations('languageSwitcher');
  const router = useRouter();
  const pathname = usePathname();
  const [isPending, startTransition] = useTransition();

  const nextLocale: Locale = locale === 'ar' ? 'en' : 'ar';

  function handleSwitch() {
    startTransition(() => {
      router.replace(pathname, { locale: nextLocale });
    });
  }

  return (
    <button
      type="button"
      onClick={handleSwitch}
      disabled={isPending}
      aria-label={t('label')}
      className="motion-interactive inline-flex cursor-pointer items-center rounded-control border border-border bg-surface ps-3 pe-3.5 py-2 text-sm font-medium text-foreground shadow-soft hover:bg-background focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary active:scale-[0.98] disabled:cursor-not-allowed disabled:opacity-60"
    >
      <Globe
        className="me-2 h-4 w-4 shrink-0 text-muted"
        strokeWidth={1.5}
        aria-hidden="true"
      />
      <span>{t('switchTo')}</span>
    </button>
  );
}