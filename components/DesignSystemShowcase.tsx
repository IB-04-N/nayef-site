'use client';

import { useEffect, useState } from 'react';
import {
  AlertTriangle,
  ArrowRight,
  CheckCircle2,
  Monitor,
  Moon,
  Sparkles,
  Sun,
} from 'lucide-react';
import { useTranslations } from 'next-intl';
import { Link } from '@/lib/i18n/navigation';
import LanguageSwitcher from '@/components/LanguageSwitcher';
import ThemeSwitcher from '@/components/ThemeSwitcher';

type ThemeChoice = 'system' | 'light' | 'dark';

const COLOR_SWATCHES = [
  {
    key: 'background',
    cssVar: '--color-bg',
    lightHex: '#FAFAF9',
    darkHex: '#0B1020',
    swatchClass: 'bg-background border border-border',
  },
  {
    key: 'surface',
    cssVar: '--color-surface',
    lightHex: '#FFFFFF',
    darkHex: '#121933',
    swatchClass: 'bg-surface border border-border',
  },
  {
    key: 'border',
    cssVar: '--color-border',
    lightHex: '#E5E7EB',
    darkHex: '#222B4D',
    swatchClass: 'bg-border',
  },
  {
    key: 'text',
    cssVar: '--color-text',
    lightHex: '#0B1020',
    darkHex: '#EEF1FA',
    swatchClass: 'bg-foreground',
  },
  {
    key: 'textMuted',
    cssVar: '--color-text-muted',
    lightHex: '#5B6478',
    darkHex: '#9AA4C0',
    swatchClass: 'bg-muted',
  },
  {
    key: 'primary',
    cssVar: '--color-primary',
    lightHex: '#4F46E5',
    darkHex: '#818CF8',
    swatchClass: 'bg-primary',
  },
  {
    key: 'accent',
    cssVar: '--color-accent',
    lightHex: '#0D9488',
    darkHex: '#2DD4BF',
    swatchClass: 'bg-accent',
  },
  {
    key: 'warning',
    cssVar: '--color-warning',
    lightHex: '#D97706',
    darkHex: '#F5B83D',
    swatchClass: 'bg-warning',
  },
] as const;

export default function DesignSystemShowcase() {
  const t = useTranslations('designSystem');
  const [themeChoice, setThemeChoice] = useState<ThemeChoice>('system');

  useEffect(() => {
    const current = document.documentElement.getAttribute('data-theme');
    if (current === 'light' || current === 'dark') {
      setThemeChoice(current);
    }
  }, []);

  function applyThemeChoice(choice: ThemeChoice) {
    setThemeChoice(choice);
    if (choice === 'system') {
      document.documentElement.removeAttribute('data-theme');
      try {
        localStorage.removeItem('site-theme');
      } catch {
        // ignore
      }
      return;
    }
    document.documentElement.setAttribute('data-theme', choice);
    try {
      localStorage.setItem('site-theme', choice);
    } catch {
      // ignore
    }
  }

  return (
    <div className="min-h-screen bg-background text-foreground">
      {/* Top Navigation Bar */}
      <header className="sticky top-0 z-20 border-b border-border bg-surface/90 backdrop-blur-md">
        <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-3 px-4 py-4 sm:px-6">
          <Link
            href="/"
            className="motion-interactive inline-flex items-center rounded-control px-3 py-2 text-sm font-medium text-muted hover:bg-background hover:text-foreground focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
          >
            <ArrowRight
              className="me-2 h-4 w-4 rotate-180 rtl:rotate-0"
              strokeWidth={1.5}
              aria-hidden="true"
            />
            <span>{t('backHome')}</span>
          </Link>

          <div className="flex items-center gap-2.5">
            <ThemeSwitcher />
            <LanguageSwitcher />
          </div>
        </div>
      </header>

      {/* Hero Preview (Subtle primary -> accent gradient + faint grid) */}
      <section className="hero-surface border-b border-border">
        <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-24">
          <span className="inline-flex items-center rounded-badge border border-accent/30 bg-accent/10 ps-3 pe-3.5 py-1 text-xs font-medium text-accent">
            <Sparkles
              className="me-1.5 h-3.5 w-3.5"
              strokeWidth={1.5}
              aria-hidden="true"
            />
            {t('pageBadge')}
          </span>

          <h1 className="type-h1 mt-5 max-w-3xl text-foreground">
            {t('pageTitle')}
          </h1>

          <p className="mt-4 max-w-2xl text-muted">
            {t('pageSubtitle')}
          </p>

          {/* Quick Theme Switcher Pills */}
          <div className="mt-8 flex flex-wrap items-center gap-2">
            <span className="me-2 text-sm font-medium text-muted">
              {t('modeControlsTitle')}:
            </span>
            {(
              [
                { id: 'system', label: t('modeSystem'), icon: Monitor },
                { id: 'light', label: t('modeLight'), icon: Sun },
                { id: 'dark', label: t('modeDark'), icon: Moon },
              ] as const
            ).map((item) => {
              const Icon = item.icon;
              const active = themeChoice === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => applyThemeChoice(item.id)}
                  aria-pressed={active}
                  className={`motion-interactive inline-flex cursor-pointer items-center rounded-control border ps-3 pe-3.5 py-2 text-sm font-medium focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary active:scale-[0.98] ${
                    active
                      ? 'border-primary bg-primary text-primary-fg shadow-soft'
                      : 'border-border bg-surface text-foreground hover:bg-background'
                  }`}
                >
                  <Icon
                    className="me-2 h-4 w-4"
                    strokeWidth={1.5}
                    aria-hidden="true"
                  />
                  <span>{item.label}</span>
                </button>
              );
            })}
          </div>
        </div>
      </section>

      <main className="mx-auto max-w-6xl space-y-20 px-4 py-16 sm:px-6 sm:py-20">
        {/* 1. Color Palette */}
        <section aria-labelledby="palette-heading">
          <h2 id="palette-heading" className="type-h2 text-foreground">
            {t('paletteTitle')}
          </h2>
          <p className="mt-2 text-muted">{t('paletteSubtitle')}</p>

          <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {COLOR_SWATCHES.map((swatch) => (
              <div
                key={swatch.key}
                className="rounded-card border border-border bg-surface p-4 shadow-card"
              >
                <div className={`h-20 w-full rounded-control ${swatch.swatchClass}`} />
                <h3 className="mt-4 text-base font-semibold text-foreground">
                  {t(`tokens.${swatch.key}.name`)}
                </h3>
                <p className="mt-1 text-sm text-muted">
                  {t(`tokens.${swatch.key}.usage`)}
                </p>
                <div className="font-numeric mt-3 space-y-1 border-t border-border pt-3 text-xs text-muted">
                  <div>Light: {swatch.lightHex}</div>
                  <div>Dark: {swatch.darkHex}</div>
                  <div>{swatch.cssVar}</div>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* 2. Typography Scale */}
        <section aria-labelledby="typography-heading">
          <h2 id="typography-heading" className="type-h2 text-foreground">
            {t('typographyTitle')}
          </h2>
          <p className="mt-2 text-muted">{t('typographySubtitle')}</p>

          <div className="mt-8 space-y-8 rounded-card border border-border bg-surface p-6 shadow-card sm:p-8">
            <div className="border-b border-border pb-6">
              <p className="font-numeric text-xs text-muted">{t('h1Label')}</p>
              <p className="type-h1 mt-2 text-foreground">{t('h1Sample')}</p>
            </div>

            <div className="border-b border-border pb-6">
              <p className="font-numeric text-xs text-muted">{t('h2Label')}</p>
              <p className="type-h2 mt-2 text-foreground">{t('h2Sample')}</p>
            </div>

            <div className="border-b border-border pb-6">
              <p className="font-numeric text-xs text-muted">{t('bodyLabel')}</p>
              <p className="mt-2 max-w-3xl text-foreground">{t('bodySample')}</p>
            </div>

            <div>
              <p className="font-numeric text-xs text-muted">{t('monoLabel')}</p>
              <p className="font-numeric mt-2 text-xl font-semibold text-primary">
                {t('monoSample')}
              </p>
            </div>
          </div>
        </section>

        {/* 3. Buttons */}
        <section aria-labelledby="buttons-heading">
          <h2 id="buttons-heading" className="type-h2 text-foreground">
            {t('buttonsTitle')}
          </h2>
          <p className="mt-2 text-muted">{t('buttonsSubtitle')}</p>

          <div className="mt-8 flex flex-wrap items-center gap-4 rounded-card border border-border bg-surface p-6 shadow-card sm:p-8">
            <button
              type="button"
              className="motion-interactive inline-flex cursor-pointer items-center justify-center rounded-control bg-primary ps-5 pe-5 py-3 text-sm font-semibold text-primary-fg shadow-soft hover:bg-primary-hover focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary active:scale-[0.98]"
            >
              <span>{t('btnPrimary')}</span>
              <ArrowRight
                className="ms-2 h-4 w-4 rtl:rotate-180"
                strokeWidth={1.5}
                aria-hidden="true"
              />
            </button>

            <button
              type="button"
              className="motion-interactive inline-flex cursor-pointer items-center justify-center rounded-control border border-border bg-transparent ps-5 pe-5 py-3 text-sm font-semibold text-foreground hover:border-primary hover:text-primary focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary active:scale-[0.98]"
            >
              {t('btnSecondary')}
            </button>

            <button
              type="button"
              className="motion-interactive inline-flex cursor-pointer items-center justify-center rounded-control bg-transparent ps-4 pe-4 py-3 text-sm font-medium text-muted hover:bg-background hover:text-foreground focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary active:scale-[0.98]"
            >
              {t('btnGhost')}
            </button>

            <button
              type="button"
              disabled
              className="inline-flex cursor-not-allowed items-center justify-center rounded-control bg-border ps-5 pe-5 py-3 text-sm font-medium text-muted opacity-60"
            >
              {t('btnDisabled')}
            </button>
          </div>
        </section>

        {/* 4. Inputs */}
        <section aria-labelledby="inputs-heading">
          <h2 id="inputs-heading" className="type-h2 text-foreground">
            {t('inputsTitle')}
          </h2>
          <p className="mt-2 text-muted">{t('inputsSubtitle')}</p>

          <form
            onSubmit={(e) => e.preventDefault()}
            className="mt-8 grid gap-6 rounded-card border border-border bg-surface p-6 shadow-card sm:grid-cols-2 sm:p-8"
          >
            <div>
              <label
                htmlFor="ds-name"
                className="block text-sm font-medium text-foreground"
              >
                {t('inputNameLabel')}
              </label>
              <input
                id="ds-name"
                type="text"
                placeholder={t('inputNamePlaceholder')}
                className="motion-interactive mt-2 w-full rounded-control border border-border bg-background ps-4 pe-4 py-3 text-sm text-foreground placeholder:text-muted focus:border-primary focus:outline-2 focus:outline-offset-2 focus:outline-primary"
              />
            </div>

            <div>
              <label
                htmlFor="ds-budget"
                className="block text-sm font-medium text-foreground"
              >
                {t('inputBudgetLabel')}
              </label>
              <input
                id="ds-budget"
                type="text"
                defaultValue="14 – 21 days | $2,500"
                placeholder={t('inputBudgetPlaceholder')}
                className="font-numeric motion-interactive mt-2 w-full rounded-control border border-border bg-background ps-4 pe-4 py-3 text-sm text-foreground placeholder:text-muted focus:border-primary focus:outline-2 focus:outline-offset-2 focus:outline-primary"
              />
            </div>

            <div>
              <label
                htmlFor="ds-type"
                className="block text-sm font-medium text-foreground"
              >
                {t('inputSelectLabel')}
              </label>
              <select
                id="ds-type"
                className="motion-interactive mt-2 w-full rounded-control border border-border bg-background ps-4 pe-4 py-3 text-sm text-foreground focus:border-primary focus:outline-2 focus:outline-offset-2 focus:outline-primary"
              >
                <option>{t('inputSelectOpt1')}</option>
                <option>{t('inputSelectOpt2')}</option>
                <option>{t('inputSelectOpt3')}</option>
              </select>
            </div>

            <div className="flex items-end">
              <p className="inline-flex w-full items-center rounded-control border border-warning/40 bg-warning/10 ps-3.5 pe-4 py-3 text-sm text-warning">
                <AlertTriangle
                  className="me-2 h-4 w-4 shrink-0"
                  strokeWidth={1.5}
                  aria-hidden="true"
                />
                <span>{t('inputWarningHint')}</span>
              </p>
            </div>

            <div className="sm:col-span-2">
              <label
                htmlFor="ds-notes"
                className="block text-sm font-medium text-foreground"
              >
                {t('inputNotesLabel')}
              </label>
              <textarea
                id="ds-notes"
                rows={3}
                placeholder={t('inputNotesPlaceholder')}
                className="motion-interactive mt-2 w-full rounded-control border border-border bg-background ps-4 pe-4 py-3 text-sm text-foreground placeholder:text-muted focus:border-primary focus:outline-2 focus:outline-offset-2 focus:outline-primary"
              />
            </div>
          </form>
        </section>

        {/* 5. Cards & Badges */}
        <section aria-labelledby="cards-heading">
          <h2 id="cards-heading" className="type-h2 text-foreground">
            {t('cardsTitle')}
          </h2>
          <p className="mt-2 text-muted">{t('cardsSubtitle')}</p>

          {/* Badges Row */}
          <div className="mt-6 flex flex-wrap items-center gap-3">
            <span className="inline-flex items-center rounded-badge border border-accent/30 bg-accent/10 ps-3 pe-3.5 py-1 text-xs font-medium text-accent">
              <CheckCircle2
                className="me-1.5 h-3.5 w-3.5"
                strokeWidth={1.5}
                aria-hidden="true"
              />
              {t('badgeAccent')}
            </span>

            <span className="inline-flex items-center rounded-badge border border-primary/30 bg-primary/10 ps-3 pe-3.5 py-1 text-xs font-medium text-primary">
              {t('badgePrimary')}
            </span>

            <span className="inline-flex items-center rounded-badge border border-border bg-surface ps-3 pe-3.5 py-1 text-xs font-medium text-muted">
              {t('badgeNeutral')}
            </span>

            <span className="inline-flex items-center rounded-badge border border-warning/35 bg-warning/10 ps-3 pe-3.5 py-1 text-xs font-medium text-warning">
              <AlertTriangle
                className="me-1.5 h-3.5 w-3.5"
                strokeWidth={1.5}
                aria-hidden="true"
              />
              {t('badgeWarning')}
            </span>
          </div>

          {/* Cards Grid */}
          <div className="mt-8 grid gap-6 md:grid-cols-2">
            <article className="motion-interactive rounded-card border border-border bg-surface p-6 shadow-card hover:-translate-y-0.5 sm:p-8">
              <span className="inline-flex items-center rounded-badge border border-accent/30 bg-accent/10 ps-3 pe-3 py-1 text-xs font-medium text-accent">
                {t('badgeAccent')}
              </span>
              <h3 className="mt-4 text-xl font-semibold text-foreground">
                {t('card1Title')}
              </h3>
              <p className="mt-2 text-muted">{t('card1Desc')}</p>
              <div className="mt-6 flex items-center justify-between border-t border-border pt-4">
                <span className="font-numeric text-sm font-medium text-accent">
                  {t('card1Metric')}
                </span>
                <ArrowRight
                  className="h-4 w-4 text-muted rtl:rotate-180"
                  strokeWidth={1.5}
                  aria-hidden="true"
                />
              </div>
            </article>

            <article className="motion-interactive rounded-card border border-border bg-surface p-6 shadow-card hover:-translate-y-0.5 sm:p-8">
              <span className="inline-flex items-center rounded-badge border border-primary/30 bg-primary/10 ps-3 pe-3 py-1 text-xs font-medium text-primary">
                {t('badgePrimary')}
              </span>
              <h3 className="mt-4 text-xl font-semibold text-foreground">
                {t('card2Title')}
              </h3>
              <p className="mt-2 text-muted">{t('card2Desc')}</p>
              <div className="mt-6 flex items-center justify-between border-t border-border pt-4">
                <span className="font-numeric text-sm font-medium text-primary">
                  {t('card2Metric')}
                </span>
                <ArrowRight
                  className="h-4 w-4 text-muted rtl:rotate-180"
                  strokeWidth={1.5}
                  aria-hidden="true"
                />
              </div>
            </article>
          </div>
        </section>
      </main>
    </div>
  );
}