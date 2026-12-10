'use client';

import { useMemo, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import {
  AlertCircle,
  ArrowLeft,
  ArrowRight,
  BarChart3,
  Bell,
  Calculator,
  Check,
  CheckCircle2,
  CreditCard,
  Globe,
  Languages,
  Layers,
  LayoutDashboard,
  Plug,
  RotateCcw,
  Send,
  ShoppingBag,
  Smartphone,
} from 'lucide-react';
import { useLocale, useTranslations } from 'next-intl';
import { useRouter } from '@/lib/i18n/navigation';
import { trackEvent } from '@/lib/analytics';
import {
  DESIGN_STATUS_LIST,
  ESTIMATOR_CONFIG,
  FEATURE_LIST,
  PROJECT_TYPE_LIST,
  URGENCY_LIST,
  type EstimatorDesignStatus,
  type EstimatorFeatureId,
  type EstimatorProjectType,
  type EstimatorUrgency,
} from '@/lib/estimator-config';
import {
  ESTIMATE_PREFILL_STORAGE_KEY,
  buildContactEstimateQuery,
  calculateProjectDuration,
  type EstimatePrefillPayload,
  type EstimatorInput,
} from '@/lib/estimator';
import { Badge, Button, Card, Input } from '@/components/ui';

const TOTAL_STEPS = 4;
const PAGE_PRESETS = [4, 8, 15, 25];

function ProjectTypeIcon({ id }: { id: EstimatorProjectType }) {
  const props = {
    className: 'h-5 w-5 text-primary',
    strokeWidth: 1.5,
    'aria-hidden': true as const,
  };
  switch (id) {
    case 'website':
      return <Globe {...props} />;
    case 'ecommerce':
      return <ShoppingBag {...props} />;
    case 'web-app':
      return <LayoutDashboard {...props} />;
    case 'mobile-app':
      return <Smartphone {...props} />;
    case 'software-system':
      return <Layers {...props} />;
  }
}

function FeatureIcon({ id }: { id: EstimatorFeatureId }) {
  const props = {
    className: 'h-4 w-4 text-primary',
    strokeWidth: 1.5,
    'aria-hidden': true as const,
  };
  switch (id) {
    case 'payments':
      return <CreditCard {...props} />;
    case 'adminDashboard':
      return <LayoutDashboard {...props} />;
    case 'multiLanguage':
      return <Languages {...props} />;
    case 'apiIntegrations':
      return <Plug {...props} />;
    case 'notifications':
      return <Bell {...props} />;
    case 'reports':
      return <BarChart3 {...props} />;
  }
}

const INITIAL_INPUT: EstimatorInput = {
  projectType: 'website',
  pages: ESTIMATOR_CONFIG.defaultPages,
  features: [],
  designStatus: 'partial',
  urgency: 'standard',
};

export default function ProjectEstimator() {
  const locale = useLocale() === 'en' ? 'en' : 'ar';
  const t = useTranslations('estimatorPage');
  const router = useRouter();
  const shouldReduceMotion = useReducedMotion();

  const [step, setStep] = useState<number>(1);
  const [showResult, setShowResult] = useState<boolean>(false);
  const [input, setInput] = useState<EstimatorInput>(INITIAL_INPUT);

  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [leadError, setLeadError] = useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [leadSaved, setLeadSaved] = useState(false);

  const result = useMemo(() => calculateProjectDuration(input), [input]);
  const selectedProjectConfig = ESTIMATOR_CONFIG.projectTypes[input.projectType];

  const progressPercent = showResult ? 100 : (step / TOTAL_STEPS) * 100;

  function toggleFeature(featureId: EstimatorFeatureId) {
    setInput((prev) => {
      const exists = prev.features.includes(featureId);
      return {
        ...prev,
        features: exists
          ? prev.features.filter((item) => item !== featureId)
          : [...prev.features, featureId],
      };
    });
  }

  function handleNext() {
    if (step < TOTAL_STEPS) {
      setStep((prev) => prev + 1);
    } else {
      setShowResult(true);
      trackEvent('calculator_used', {
        projectType: input.projectType,
        minWeeks: result.minWeeks,
        maxWeeks: result.maxWeeks,
      });
    }
  }

  function handleBack() {
    if (showResult) {
      setShowResult(false);
      setStep(TOTAL_STEPS);
      return;
    }
    if (step > 1) {
      setStep((prev) => prev - 1);
    }
  }

  function handleReset() {
    setInput(INITIAL_INPUT);
    setStep(1);
    setShowResult(false);
    setEmail('');
    setPhone('');
    setLeadError(null);
    setLeadSaved(false);
  }

  function persistAndNavigateToContact(prefillEmail?: string, prefillPhone?: string) {
    const payload: EstimatePrefillPayload = {
      input,
      result,
      email: prefillEmail || undefined,
      phone: prefillPhone || undefined,
      createdAt: new Date().toISOString(),
    };

    try {
      sessionStorage.setItem(
        ESTIMATE_PREFILL_STORAGE_KEY,
        JSON.stringify(payload)
      );
    } catch {
      // Ignore storage restrictions
    }

    const query = buildContactEstimateQuery(payload);
    router.push(`/contact?${query}`);
  }

  async function handleSendLead(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setLeadError(null);

    const trimmedEmail = email.trim();
    const trimmedPhone = phone.trim();

    const hasValidEmail =
      trimmedEmail.length > 0 && /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmedEmail);
    const hasValidPhone = trimmedPhone.replace(/\D/g, '').length >= 7;

    if (!hasValidEmail && !hasValidPhone) {
      setLeadError(t('sendLead.validationError'));
      return;
    }

    setIsSubmitting(true);
    try {
      const response = await fetch('/api/estimate-lead', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          locale,
          email: trimmedEmail || undefined,
          phone: trimmedPhone || undefined,
          estimate: {
            ...input,
            minWeeks: result.minWeeks,
            maxWeeks: result.maxWeeks,
            estimatedDays: result.estimatedDays,
          },
        }),
      });

      if (!response.ok) {
        setLeadError(t('sendLead.serverError'));
        setIsSubmitting(false);
        return;
      }

      setLeadSaved(true);
      window.setTimeout(() => {
        persistAndNavigateToContact(trimmedEmail, trimmedPhone);
      }, 700);
    } catch {
      setLeadError(t('sendLead.serverError'));
      setIsSubmitting(false);
    }
  }

  return (
    <div className="space-y-8">
      {/* Progress Bar */}
      <div className="rounded-card border border-border bg-surface p-4 shadow-soft sm:p-5">
        <div className="flex items-center justify-between gap-4 text-sm">
          <span className="font-heading font-semibold text-foreground">
            {showResult
              ? t('resultStepLabel')
              : t('stepCounter', { current: step, total: TOTAL_STEPS })}
          </span>
          <span className="font-numeric text-xs font-semibold text-primary">
            {Math.round(progressPercent)}%
          </span>
        </div>

        <div
          role="progressbar"
          aria-valuenow={Math.round(progressPercent)}
          aria-valuemin={0}
          aria-valuemax={100}
          className="mt-3 h-2 w-full overflow-hidden rounded-badge bg-background"
        >
          <div
            className="motion-interactive h-full rounded-badge bg-primary"
            style={{ width: `${progressPercent}%` }}
          />
        </div>
      </div>

      {/* Main 2-Column Layout: Steps/Result + Live Summary Side Panel */}
      <div className="grid gap-8 lg:grid-cols-12 lg:items-start">
        <div className="lg:col-span-8">
          <AnimatePresence mode="wait">
            {!showResult ? (
              <motion.div
                key={`step-${step}`}
                initial={
                  shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: 8 }
                }
                animate={{ opacity: 1, y: 0 }}
                exit={
                  shouldReduceMotion ? { opacity: 0 } : { opacity: 0, y: -6 }
                }
                transition={{
                  duration: shouldReduceMotion ? 0 : 0.18,
                  ease: 'easeOut',
                }}
              >
                <Card padding="lg" className="text-start">
                  {/* STEP 1: Project Type */}
                  {step === 1 && (
                    <div>
                      <h2 className="font-heading text-2xl font-semibold text-foreground">
                        {t('steps.type.title')}
                      </h2>
                      <p className="mt-2 text-sm text-muted">
                        {t('steps.type.desc')}
                      </p>

                      <div className="mt-6 grid gap-3.5 sm:grid-cols-2">
                        {PROJECT_TYPE_LIST.map((item) => {
                          const selected = input.projectType === item.id;
                          return (
                            <button
                              key={item.id}
                              type="button"
                              onClick={() =>
                                setInput((prev) => ({
                                  ...prev,
                                  projectType: item.id,
                                }))
                              }
                              aria-pressed={selected}
                              className={`motion-interactive flex cursor-pointer flex-col rounded-card border p-5 text-start focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary active:scale-[0.99] ${
                                selected
                                  ? 'border-primary bg-primary/10 shadow-soft'
                                  : 'border-border bg-background hover:border-primary/40'
                              }`}
                            >
                              <div className="flex items-center justify-between gap-2">
                                <span className="inline-flex h-10 w-10 items-center justify-center rounded-control border border-border bg-surface">
                                  <ProjectTypeIcon id={item.id} />
                                </span>
                                <span className="font-numeric text-xs font-medium text-muted">
                                  ~{item.baseWeeks} {t('weeksUnit')}
                                </span>
                              </div>
                              <h3 className="font-heading mt-4 text-base font-semibold text-foreground">
                                {t(`projectTypes.${item.id}.title`)}
                              </h3>
                              <p className="mt-1 text-xs text-muted">
                                {t(`projectTypes.${item.id}.desc`)}
                              </p>
                            </button>
                          );
                        })}
                      </div>
                    </div>
                  )}

                  {/* STEP 2: Pages / Screens */}
                  {step === 2 && (
                    <div>
                      <h2 className="font-heading text-2xl font-semibold text-foreground">
                        {t('steps.pages.title')}
                      </h2>
                      <p className="mt-2 text-sm text-muted">
                        {t('steps.pages.desc')}
                      </p>

                      <div className="mt-8 rounded-card border border-border bg-background p-6">
                        <div className="flex items-baseline justify-between gap-4">
                          <span className="font-numeric text-4xl font-semibold text-primary">
                            {input.pages}
                          </span>
                          <span className="text-sm font-medium text-muted">
                            {t('pagesUnit')}
                          </span>
                        </div>

                        <input
                          type="range"
                          min={ESTIMATOR_CONFIG.minPages}
                          max={ESTIMATOR_CONFIG.maxPages}
                          value={input.pages}
                          onChange={(e) =>
                            setInput((prev) => ({
                              ...prev,
                              pages: Number(e.target.value),
                            }))
                          }
                          aria-label={t('steps.pages.title')}
                          className="mt-6 h-2 w-full cursor-pointer accent-primary"
                        />

                        <div className="font-numeric mt-2 flex justify-between text-xs text-muted">
                          <span>{ESTIMATOR_CONFIG.minPages}</span>
                          <span>{ESTIMATOR_CONFIG.maxPages}</span>
                        </div>

                        <div className="mt-6 flex flex-wrap gap-2">
                          {PAGE_PRESETS.map((preset) => {
                            const active = input.pages === preset;
                            return (
                              <Button
                                key={preset}
                                variant={active ? 'primary' : 'secondary'}
                                size="sm"
                                onClick={() =>
                                  setInput((prev) => ({ ...prev, pages: preset }))
                                }
                                className="font-numeric"
                              >
                                {preset} {t('pagesUnit')}
                              </Button>
                            );
                          })}
                        </div>

                        <p className="mt-5 text-xs text-muted">
                          {t('steps.pages.includedHint', {
                            count: selectedProjectConfig.includedPages,
                          })}
                        </p>
                      </div>
                    </div>
                  )}

                  {/* STEP 3: Extra Features */}
                  {step === 3 && (
                    <div>
                      <h2 className="font-heading text-2xl font-semibold text-foreground">
                        {t('steps.features.title')}
                      </h2>
                      <p className="mt-2 text-sm text-muted">
                        {t('steps.features.desc')}
                      </p>

                      <div className="mt-6 grid gap-3.5 sm:grid-cols-2">
                        {FEATURE_LIST.map((feature) => {
                          const selected = input.features.includes(feature.id);
                          return (
                            <button
                              key={feature.id}
                              type="button"
                              onClick={() => toggleFeature(feature.id)}
                              aria-pressed={selected}
                              className={`motion-interactive flex cursor-pointer items-start gap-3.5 rounded-card border p-4 text-start focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary active:scale-[0.99] ${
                                selected
                                  ? 'border-primary bg-primary/10 shadow-soft'
                                  : 'border-border bg-background hover:border-primary/40'
                              }`}
                            >
                              <span
                                className={`mt-0.5 inline-flex h-5 w-5 shrink-0 items-center justify-center rounded-md border ${
                                  selected
                                    ? 'border-primary bg-primary text-primary-fg'
                                    : 'border-border bg-surface'
                                }`}
                                aria-hidden="true"
                              >
                                {selected && (
                                  <Check className="h-3.5 w-3.5" strokeWidth={2} />
                                )}
                              </span>

                              <div className="flex-1">
                                <div className="flex items-center justify-between gap-2">
                                  <span className="inline-flex items-center gap-2 font-heading text-sm font-semibold text-foreground">
                                    <FeatureIcon id={feature.id} />
                                    <span>{t(`features.${feature.id}.title`)}</span>
                                  </span>
                                  <span className="font-numeric text-xs font-medium text-accent">
                                    +{feature.extraDays}d
                                  </span>
                                </div>
                                <p className="mt-1 text-xs text-muted">
                                  {t(`features.${feature.id}.desc`)}
                                </p>
                              </div>
                            </button>
                          );
                        })}
                      </div>
                    </div>
                  )}

                  {/* STEP 4: Design Status & Urgency */}
                  {step === 4 && (
                    <div className="space-y-8">
                      <div>
                        <h2 className="font-heading text-2xl font-semibold text-foreground">
                          {t('steps.readiness.title')}
                        </h2>
                        <p className="mt-2 text-sm text-muted">
                          {t('steps.readiness.desc')}
                        </p>
                      </div>

                      <div>
                        <h3 className="font-heading text-base font-semibold text-foreground">
                          {t('steps.readiness.designTitle')}
                        </h3>
                        <div className="mt-3 grid gap-3 sm:grid-cols-3">
                          {DESIGN_STATUS_LIST.map((item) => {
                            const selected = input.designStatus === item.id;
                            return (
                              <button
                                key={item.id}
                                type="button"
                                onClick={() =>
                                  setInput((prev) => ({
                                    ...prev,
                                    designStatus: item.id as EstimatorDesignStatus,
                                  }))
                                }
                                aria-pressed={selected}
                                className={`motion-interactive cursor-pointer rounded-card border p-4 text-start focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary ${
                                  selected
                                    ? 'border-primary bg-primary/10 shadow-soft'
                                    : 'border-border bg-background hover:border-primary/40'
                                }`}
                              >
                                <p className="font-heading text-sm font-semibold text-foreground">
                                  {t(`designStatuses.${item.id}.title`)}
                                </p>
                                <p className="mt-1 text-xs text-muted">
                                  {t(`designStatuses.${item.id}.desc`)}
                                </p>
                              </button>
                            );
                          })}
                        </div>
                      </div>

                      <div>
                        <h3 className="font-heading text-base font-semibold text-foreground">
                          {t('steps.readiness.urgencyTitle')}
                        </h3>
                        <div className="mt-3 grid gap-3 sm:grid-cols-3">
                          {URGENCY_LIST.map((item) => {
                            const selected = input.urgency === item.id;
                            return (
                              <button
                                key={item.id}
                                type="button"
                                onClick={() =>
                                  setInput((prev) => ({
                                    ...prev,
                                    urgency: item.id as EstimatorUrgency,
                                  }))
                                }
                                aria-pressed={selected}
                                className={`motion-interactive cursor-pointer rounded-card border p-4 text-start focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary ${
                                  selected
                                    ? 'border-primary bg-primary/10 shadow-soft'
                                    : 'border-border bg-background hover:border-primary/40'
                                }`}
                              >
                                <p className="font-heading text-sm font-semibold text-foreground">
                                  {t(`urgencies.${item.id}.title`)}
                                </p>
                                <p className="mt-1 text-xs text-muted">
                                  {t(`urgencies.${item.id}.desc`)}
                                </p>
                              </button>
                            );
                          })}
                        </div>
                      </div>
                    </div>
                  )}

                  {/* Navigation Buttons */}
                  <div className="mt-8 flex flex-wrap items-center justify-between gap-3 border-t border-border pt-6">
                    <Button
                      variant="secondary"
                      onClick={handleBack}
                      disabled={step === 1}
                    >
                      <ArrowLeft
                        className="h-4 w-4 rtl:rotate-180"
                        strokeWidth={1.5}
                        aria-hidden="true"
                      />
                      <span>{t('back')}</span>
                    </Button>

                    <Button variant="primary" onClick={handleNext}>
                      {step === TOTAL_STEPS ? (
                        <>
                          <Calculator
                            className="h-4 w-4"
                            strokeWidth={1.5}
                            aria-hidden="true"
                          />
                          <span>{t('calculate')}</span>
                        </>
                      ) : (
                        <>
                          <span>{t('next')}</span>
                          <ArrowRight
                            className="h-4 w-4 rtl:rotate-180"
                            strokeWidth={1.5}
                            aria-hidden="true"
                          />
                        </>
                      )}
                    </Button>
                  </div>
                </Card>
              </motion.div>
            ) : (
              /* STEP 5: RESULT FIRST, THEN OPTIONAL SEND ESTIMATE */
              <motion.div
                key="result-view"
                initial={
                  shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: 10 }
                }
                animate={{ opacity: 1, y: 0 }}
                transition={{
                  duration: shouldReduceMotion ? 0 : 0.22,
                  ease: 'easeOut',
                }}
                className="space-y-6"
              >
                {/* 1. Primary Result Card (Shown First) */}
                <Card padding="lg" className="hero-surface text-start">
                  <Badge variant="accent">{t('result.badge')}</Badge>

                  <p className="mt-5 text-sm font-medium text-muted">
                    {t('result.rangeTitle')}
                  </p>

                  <p className="font-numeric mt-2 text-4xl font-semibold text-foreground sm:text-5xl">
                    {t('result.rangeValue', {
                      min: result.minWeeks,
                      max: result.maxWeeks,
                    })}
                  </p>

                  <p className="font-numeric mt-2 text-sm text-primary">
                    {t('result.approxDays', { days: result.estimatedDays })}
                  </p>

                  {/* Visible Preliminary Notice (No Price) */}
                  <div className="mt-6 flex items-start gap-2.5 rounded-control border border-border bg-surface/90 p-4 text-xs text-muted">
                    <AlertCircle
                      className="mt-0.5 h-4 w-4 shrink-0 text-accent"
                      strokeWidth={1.5}
                      aria-hidden="true"
                    />
                    <p>{t('result.preliminaryNote')}</p>
                  </div>

                  {/* Breakdown */}
                  <div className="mt-6 rounded-card border border-border bg-surface p-5">
                    <h3 className="font-heading text-sm font-semibold text-foreground">
                      {t('result.breakdownTitle')}
                    </h3>
                    <dl className="mt-4 space-y-2.5 text-sm">
                      <div className="flex items-center justify-between gap-4">
                        <dt className="text-muted">{t('result.baseDays')}</dt>
                        <dd className="font-numeric font-medium text-foreground">
                          {result.breakdown.baseDays} {t('daysUnit')}
                        </dd>
                      </div>
                      <div className="flex items-center justify-between gap-4">
                        <dt className="text-muted">{t('result.pagesDays')}</dt>
                        <dd className="font-numeric font-medium text-foreground">
                          +{result.breakdown.pagesDays} {t('daysUnit')}
                        </dd>
                      </div>
                      <div className="flex items-center justify-between gap-4">
                        <dt className="text-muted">{t('result.featuresDays')}</dt>
                        <dd className="font-numeric font-medium text-foreground">
                          +{result.breakdown.featuresDays} {t('daysUnit')}
                        </dd>
                      </div>
                      <div className="flex items-center justify-between gap-4">
                        <dt className="text-muted">{t('result.designDays')}</dt>
                        <dd className="font-numeric font-medium text-foreground">
                          +{result.breakdown.designDays} {t('daysUnit')}
                        </dd>
                      </div>
                    </dl>
                    <p className="font-numeric mt-4 border-t border-border pt-3 text-xs text-muted">
                      {t('result.factorsNote', {
                        complexity: result.complexityMultiplier,
                        urgency: result.urgencyMultiplier,
                      })}
                    </p>
                  </div>

                  <div className="mt-6 flex flex-wrap gap-3">
                    <Button variant="secondary" size="sm" onClick={handleBack}>
                      <ArrowLeft
                        className="h-4 w-4 rtl:rotate-180"
                        strokeWidth={1.5}
                        aria-hidden="true"
                      />
                      <span>{t('editAnswers')}</span>
                    </Button>
                    <Button variant="ghost" size="sm" onClick={handleReset}>
                      <RotateCcw
                        className="h-4 w-4"
                        strokeWidth={1.5}
                        aria-hidden="true"
                      />
                      <span>{t('reset')}</span>
                    </Button>
                  </div>
                </Card>

                {/* 2. Optional "Send this estimate to me" Lead Capture */}
                <Card padding="lg" className="text-start">
                  <h2 className="font-heading text-xl font-semibold text-foreground">
                    {t('sendLead.title')}
                  </h2>
                  <p className="mt-1.5 text-sm text-muted">
                    {t('sendLead.subtitle')}
                  </p>

                  {leadSaved ? (
                    <div className="mt-5 flex items-start gap-3 rounded-control border border-accent/35 bg-accent/10 p-4 text-sm text-accent">
                      <CheckCircle2
                        className="mt-0.5 h-5 w-5 shrink-0"
                        strokeWidth={1.5}
                        aria-hidden="true"
                      />
                      <div>
                        <p className="font-semibold">{t('sendLead.successTitle')}</p>
                        <p className="mt-0.5 text-xs text-foreground">
                          {t('sendLead.successRedirect')}
                        </p>
                      </div>
                    </div>
                  ) : (
                    <form onSubmit={handleSendLead} className="mt-5 space-y-4">
                      <div className="grid gap-4 sm:grid-cols-2">
                        <Input
                          type="email"
                          label={t('sendLead.emailLabel')}
                          placeholder={t('sendLead.emailPlaceholder')}
                          value={email}
                          onChange={(e) => setEmail(e.target.value)}
                          autoComplete="email"
                        />
                        <Input
                          type="tel"
                          label={t('sendLead.phoneLabel')}
                          placeholder={t('sendLead.phonePlaceholder')}
                          value={phone}
                          onChange={(e) => setPhone(e.target.value)}
                          autoComplete="tel"
                          className="font-numeric"
                        />
                      </div>

                      {leadError && (
                        <p
                          role="alert"
                          className="text-xs font-medium text-warning"
                        >
                          {leadError}
                        </p>
                      )}

                      <div className="flex flex-wrap items-center gap-3 pt-2">
                        <Button
                          type="submit"
                          variant="primary"
                          isLoading={isSubmitting}
                        >
                          <Send
                            className="h-4 w-4"
                            strokeWidth={1.5}
                            aria-hidden="true"
                          />
                          <span>{t('sendLead.submit')}</span>
                        </Button>

                        <Button
                          type="button"
                          variant="ghost"
                          onClick={() => persistAndNavigateToContact()}
                        >
                          <span>{t('sendLead.skipToContact')}</span>
                          <ArrowRight
                            className="h-4 w-4 rtl:rotate-180"
                            strokeWidth={1.5}
                            aria-hidden="true"
                          />
                        </Button>
                      </div>
                    </form>
                  )}
                </Card>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {/* Live Summary Side Panel */}
        <aside className="lg:sticky lg:top-24 lg:col-span-4">
          <Card padding="lg" className="text-start">
            <div className="flex items-center justify-between gap-2">
              <h2 className="font-heading text-base font-semibold text-foreground">
                {t('summary.title')}
              </h2>
              <Badge variant="primary" className="font-numeric">
                {result.minWeeks}–{result.maxWeeks}w
              </Badge>
            </div>

            <dl className="mt-5 space-y-4 border-t border-border pt-4 text-sm">
              <div>
                <dt className="text-xs text-muted">{t('summary.projectType')}</dt>
                <dd className="mt-1 font-medium text-foreground">
                  {t(`projectTypes.${input.projectType}.title`)}
                </dd>
              </div>

              <div>
                <dt className="text-xs text-muted">{t('summary.pages')}</dt>
                <dd className="font-numeric mt-1 font-medium text-foreground">
                  {input.pages} {t('pagesUnit')}
                </dd>
              </div>

              <div>
                <dt className="text-xs text-muted">{t('summary.features')}</dt>
                <dd className="mt-1.5 flex flex-wrap gap-1.5">
                  {input.features.length === 0 ? (
                    <span className="text-xs text-muted">
                      {t('steps.features.noneSelected')}
                    </span>
                  ) : (
                    input.features.map((featureId) => (
                      <Badge key={featureId} variant="neutral">
                        {t(`features.${featureId}.title`)}
                      </Badge>
                    ))
                  )}
                </dd>
              </div>

              <div>
                <dt className="text-xs text-muted">{t('summary.design')}</dt>
                <dd className="mt-1 font-medium text-foreground">
                  {t(`designStatuses.${input.designStatus}.title`)}
                </dd>
              </div>

              <div>
                <dt className="text-xs text-muted">{t('summary.urgency')}</dt>
                <dd className="mt-1 font-medium text-foreground">
                  {t(`urgencies.${input.urgency}.title`)}
                </dd>
              </div>
            </dl>

            <p className="mt-5 border-t border-border pt-4 text-xs text-muted">
              {t('summary.liveHint')}
            </p>
          </Card>
        </aside>
      </div>
    </div>
  );
}