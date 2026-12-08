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
import {
  Badge,
  Button,
  Card,
  Container,
  Input,
  Modal,
  Section,
  Select,
  Textarea,
} from '@/components/ui';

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
  const [isModalOpen, setIsModalOpen] = useState(false);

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
    <>
      {/* Hero Preview */}
      <Section variant="hero" spacing="md">
        <Container>
          <Badge variant="accent">
            <Sparkles className="h-3.5 w-3.5" strokeWidth={1.5} aria-hidden="true" />
            <span>{t('pageBadge')}</span>
          </Badge>

          <h1 className="type-h1 mt-5 max-w-3xl text-foreground">
            {t('pageTitle')}
          </h1>

          <p className="mt-4 max-w-2xl text-muted">{t('pageSubtitle')}</p>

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
                <Button
                  key={item.id}
                  variant={active ? 'primary' : 'secondary'}
                  size="sm"
                  onClick={() => applyThemeChoice(item.id)}
                  aria-pressed={active}
                >
                  <Icon className="h-4 w-4" strokeWidth={1.5} aria-hidden="true" />
                  <span>{item.label}</span>
                </Button>
              );
            })}
          </div>
        </Container>
      </Section>

      <Section spacing="md">
        <Container className="space-y-20">
          {/* 1. Color Palette */}
          <div aria-labelledby="palette-heading">
            <h2 id="palette-heading" className="type-h2 text-foreground">
              {t('paletteTitle')}
            </h2>
            <p className="mt-2 text-muted">{t('paletteSubtitle')}</p>

            <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
              {COLOR_SWATCHES.map((swatch) => (
                <Card key={swatch.key} padding="sm">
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
                </Card>
              ))}
            </div>
          </div>

          {/* 2. Typography Scale */}
          <div aria-labelledby="typography-heading">
            <h2 id="typography-heading" className="type-h2 text-foreground">
              {t('typographyTitle')}
            </h2>
            <p className="mt-2 text-muted">{t('typographySubtitle')}</p>

            <Card padding="lg" className="mt-8 space-y-8">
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
            </Card>
          </div>

          {/* 3. Buttons & Modal */}
          <div aria-labelledby="buttons-heading">
            <h2 id="buttons-heading" className="type-h2 text-foreground">
              {t('buttonsTitle')}
            </h2>
            <p className="mt-2 text-muted">{t('buttonsSubtitle')}</p>

            <Card padding="lg" className="mt-8 flex flex-wrap items-center gap-4">
              <Button variant="primary">
                <span>{t('btnPrimary')}</span>
                <ArrowRight
                  className="h-4 w-4 rtl:rotate-180"
                  strokeWidth={1.5}
                  aria-hidden="true"
                />
              </Button>

              <Button variant="secondary">{t('btnSecondary')}</Button>

              <Button variant="ghost">{t('btnGhost')}</Button>

              <Button variant="primary" disabled>
                {t('btnDisabled')}
              </Button>

              <Button variant="secondary" onClick={() => setIsModalOpen(true)}>
                {t('modalTrigger')}
              </Button>
            </Card>
          </div>

          {/* 4. Inputs */}
          <div aria-labelledby="inputs-heading">
            <h2 id="inputs-heading" className="type-h2 text-foreground">
              {t('inputsTitle')}
            </h2>
            <p className="mt-2 text-muted">{t('inputsSubtitle')}</p>

            <Card padding="lg" className="mt-8">
              <form
                onSubmit={(e) => e.preventDefault()}
                className="grid gap-6 sm:grid-cols-2"
              >
                <Input
                  label={t('inputNameLabel')}
                  placeholder={t('inputNamePlaceholder')}
                  required
                />

                <Input
                  label={t('inputBudgetLabel')}
                  defaultValue="14 – 21 days | $2,500"
                  placeholder={t('inputBudgetPlaceholder')}
                  className="font-numeric"
                />

                <Select
                  label={t('inputSelectLabel')}
                  options={[
                    { value: 'marketing', label: t('inputSelectOpt1') },
                    { value: 'ecommerce', label: t('inputSelectOpt2') },
                    { value: 'webapp', label: t('inputSelectOpt3') },
                  ]}
                />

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
                  <Textarea
                    label={t('inputNotesLabel')}
                    rows={3}
                    placeholder={t('inputNotesPlaceholder')}
                  />
                </div>
              </form>
            </Card>
          </div>

          {/* 5. Cards & Badges */}
          <div aria-labelledby="cards-heading">
            <h2 id="cards-heading" className="type-h2 text-foreground">
              {t('cardsTitle')}
            </h2>
            <p className="mt-2 text-muted">{t('cardsSubtitle')}</p>

            <div className="mt-6 flex flex-wrap items-center gap-3">
              <Badge variant="accent">
                <CheckCircle2
                  className="h-3.5 w-3.5"
                  strokeWidth={1.5}
                  aria-hidden="true"
                />
                <span>{t('badgeAccent')}</span>
              </Badge>
              <Badge variant="primary">{t('badgePrimary')}</Badge>
              <Badge variant="neutral">{t('badgeNeutral')}</Badge>
              <Badge variant="warning">
                <AlertTriangle
                  className="h-3.5 w-3.5"
                  strokeWidth={1.5}
                  aria-hidden="true"
                />
                <span>{t('badgeWarning')}</span>
              </Badge>
            </div>

            <div className="mt-8 grid gap-6 md:grid-cols-2">
              <Card interactive padding="lg">
                <Badge variant="accent">{t('badgeAccent')}</Badge>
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
              </Card>

              <Card interactive padding="lg">
                <Badge variant="primary">{t('badgePrimary')}</Badge>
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
              </Card>
            </div>
          </div>
        </Container>
      </Section>

      <Modal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        title={t('modalTitle')}
        description={t('modalDescription')}
        closeLabel={t('modalClose')}
      >
        <p className="text-sm text-muted">{t('modalBody')}</p>
        <div className="mt-6 flex justify-end">
          <Button variant="primary" onClick={() => setIsModalOpen(false)}>
            {t('modalClose')}
          </Button>
        </div>
      </Modal>
    </>
  );
}