import { ArrowRight, Code2, Palette } from 'lucide-react';
import { getTranslations, setRequestLocale } from 'next-intl/server';
import { Link } from '@/lib/i18n/navigation';
import LanguageSwitcher from '@/components/LanguageSwitcher';
import ThemeSwitcher from '@/components/ThemeSwitcher';

type PageProps = {
  params: Promise<{ locale: string }>;
};

export default async function HomePage({ params }: PageProps) {
  const { locale } = await params;
  setRequestLocale(locale);

  const t = await getTranslations('home');
  const tNav = await getTranslations('nav');

  return (
    <div className="min-h-screen bg-background text-foreground">
      <header className="border-b border-border bg-surface/90 backdrop-blur-md">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-4 sm:px-6">
          <div className="flex items-center">
            <span className="me-2.5 inline-flex h-9 w-9 items-center justify-center rounded-control bg-primary text-primary-fg shadow-soft">
              <Code2 className="h-5 w-5" strokeWidth={1.5} aria-hidden="true" />
            </span>
            <span className="text-base font-bold text-foreground">
              {tNav('home')}
            </span>
          </div>

          <div className="flex items-center gap-2.5">
            <ThemeSwitcher />
            <LanguageSwitcher />
          </div>
        </div>
      </header>

      <main className="hero-surface">
        <div className="mx-auto max-w-6xl px-4 py-20 sm:px-6 sm:py-28">
          <div className="max-w-3xl text-start">
            <p className="inline-flex items-center rounded-badge border border-accent/30 bg-accent/10 ps-3 pe-3.5 py-1 text-sm font-medium text-accent">
              <span
                className="me-2 h-2 w-2 rounded-full bg-accent"
                aria-hidden="true"
              />
              {t('badge')}
            </p>

            <h1 className="type-h1 mt-6 text-foreground">{t('title')}</h1>

            <p className="mt-5 max-w-2xl text-muted">{t('subtitle')}</p>

            <div className="mt-9 flex flex-wrap items-center gap-3">
              <Link
                href="/design-system"
                className="motion-interactive inline-flex items-center justify-center rounded-control bg-primary ps-5 pe-5 py-3 text-sm font-semibold text-primary-fg shadow-soft hover:bg-primary-hover focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary active:scale-[0.98]"
              >
                <Palette
                  className="me-2 h-4 w-4"
                  strokeWidth={1.5}
                  aria-hidden="true"
                />
                <span>{t('designSystemCta')}</span>
                <ArrowRight
                  className="ms-2 h-4 w-4 rtl:rotate-180"
                  strokeWidth={1.5}
                  aria-hidden="true"
                />
              </Link>

              <a
                href="#portfolio"
                className="motion-interactive inline-flex items-center justify-center rounded-control border border-border bg-surface ps-5 pe-5 py-3 text-sm font-semibold text-foreground shadow-soft hover:border-primary hover:text-primary focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary active:scale-[0.98]"
              >
                {t('secondaryCta')}
              </a>
            </div>

            <p className="mt-10 border-s-4 border-primary ps-4 text-sm text-muted">
              {t('directionNote')}
            </p>
          </div>
        </div>
      </main>
    </div>
  );
}