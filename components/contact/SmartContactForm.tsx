'use client';

import { useEffect, useRef, useState } from 'react';
import Script from 'next/script';
import { useSearchParams } from 'next/navigation';
import { useForm } from 'react-hook-form';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import {
  AlertCircle,
  ArrowLeft,
  ArrowRight,
  Calculator,
  CheckCircle2,
  Clock,
  Mail,
  MessageCircle,
  PhoneCall,
  Send,
  ShieldCheck,
} from 'lucide-react';
import { useLocale, useTranslations } from 'next-intl';
import { Link } from '@/lib/i18n/navigation';
import {
  BUDGET_RANGES,
  CONTACT_COUNTRIES,
  CONTACT_SERVICES,
  PREFERRED_CHANNELS,
  TIMELINE_OPTIONS,
  contactFormSchema,
  mapEstimatorTypeToService,
  type ContactFormValues,
  type PreferredChannel,
} from '@/lib/contact-schema';
import {
  ESTIMATE_PREFILL_STORAGE_KEY,
  type EstimatePrefillPayload,
} from '@/lib/estimator';
import {
  Badge,
  Button,
  Card,
  Input,
  Select,
  Textarea,
  getButtonClasses,
} from '@/components/ui';

declare global {
  interface Window {
    turnstile?: {
      render: (
        container: HTMLElement,
        options: {
          sitekey: string;
          callback: (token: string) => void;
          'expired-callback'?: () => void;
        }
      ) => string;
    };
  }
}

const TOTAL_STEPS = 3;

function ChannelIcon({ channel }: { channel: PreferredChannel }) {
  const props = {
    className: 'h-4 w-4',
    strokeWidth: 1.5,
    'aria-hidden': true as const,
  };
  switch (channel) {
    case 'whatsapp':
      return <MessageCircle {...props} />;
    case 'email':
      return <Mail {...props} />;
    case 'call':
      return <PhoneCall {...props} />;
  }
}

export default function SmartContactForm() {
  const locale = (useLocale() === 'en' ? 'en' : 'ar') as 'ar' | 'en';
  const t = useTranslations('contactPage');
  const searchParams = useSearchParams();
  const shouldReduceMotion = useReducedMotion();

  const [step, setStep] = useState<number>(1);
  const [attachedRange, setAttachedRange] = useState<string | null>(null);
  const [serverError, setServerError] = useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submittedData, setSubmittedData] = useState<ContactFormValues | null>(
    null
  );

  const turnstileContainerRef = useRef<HTMLDivElement | null>(null);
  const turnstileSiteKey = process.env.NEXT_PUBLIC_TURNSTILE_SITE_KEY ?? '';

  const {
    register,
    watch,
    setValue,
    getValues,
    setError,
    clearErrors,
    reset,
    formState: { errors },
  } = useForm<ContactFormValues>({
    defaultValues: {
      service: 'web-development',
      websiteGoal: '',
      mobilePlatforms: 'ios-android',
      systemUsersScale: '11-50',
      uiuxScope: 'new-product',
      existingUrl: '',
      budgetRange: '2k-5k',
      timeline: 'standard-1-2m',
      message: '',
      estimateJson: null,
      name: '',
      email: '',
      phone: '',
      country: 'sa',
      preferredChannel: 'whatsapp',
      turnstileToken: '',
      language: locale,
    },
  });

  const selectedService = watch('service');
  const selectedChannel = watch('preferredChannel');

  // Pre-fill from /estimate query parameters or sessionStorage
  useEffect(() => {
    setValue('language', locale);

    const source = searchParams.get('source');
    const queryType = searchParams.get('projectType');
    const minWeeks = searchParams.get('minWeeks');
    const maxWeeks = searchParams.get('maxWeeks');
    const queryEmail = searchParams.get('email');
    const queryPhone = searchParams.get('phone');

    if (source === 'estimate' && queryType) {
      setValue('service', mapEstimatorTypeToService(queryType));
      setValue('timeline', 'from-estimator');
      if (queryEmail) setValue('email', queryEmail);
      if (queryPhone) setValue('phone', queryPhone);
      if (minWeeks && maxWeeks) {
        setAttachedRange(`${minWeeks}–${maxWeeks}`);
      }
    }

    try {
      const rawStored = sessionStorage.getItem(ESTIMATE_PREFILL_STORAGE_KEY);
      if (rawStored) {
        const parsed = JSON.parse(rawStored) as EstimatePrefillPayload;
        setValue('estimateJson', {
          input: parsed.input,
          result: parsed.result,
        });

        if (!queryType && parsed.input?.projectType) {
          setValue(
            'service',
            mapEstimatorTypeToService(parsed.input.projectType)
          );
          setValue('timeline', 'from-estimator');
        }
        if (!queryEmail && parsed.email) setValue('email', parsed.email);
        if (!queryPhone && parsed.phone) setValue('phone', parsed.phone);
        if (parsed.result?.minWeeks && parsed.result?.maxWeeks) {
          setAttachedRange(
            `${parsed.result.minWeeks}–${parsed.result.maxWeeks}`
          );
        }
      }
    } catch {
      // Ignore sessionStorage parse errors
    }
  }, [locale, searchParams, setValue]);

  function renderTurnstileWidget() {
    if (
      !turnstileSiteKey ||
      !turnstileContainerRef.current ||
      !window.turnstile
    ) {
      return;
    }
    turnstileContainerRef.current.innerHTML = '';
    window.turnstile.render(turnstileContainerRef.current, {
      sitekey: turnstileSiteKey,
      callback: (token: string) => {
        setValue('turnstileToken', token);
        clearErrors('turnstileToken');
      },
      'expired-callback': () => {
        setValue('turnstileToken', '');
      },
    });
  }

  useEffect(() => {
    if (step === 3 && turnstileSiteKey) {
      renderTurnstileWidget();
    }
  });

  function validateCurrentStep(currentStep: number): boolean {
    clearErrors();
    const values = getValues();

    if (currentStep === 1) {
      if (!values.service) {
        setError('service', { message: t('errors.required') });
        return false;
      }
      return true;
    }

    if (currentStep === 2) {
      if (!values.message || values.message.trim().length < 15) {
        setError('message', { message: t('errors.messageMin') });
        return false;
      }
      return true;
    }

    // Step 3 full validation via Zod
    const parsed = contactFormSchema.safeParse({
      ...values,
      language: locale,
    });

    if (!parsed.success) {
      for (const issue of parsed.error.issues) {
        const field = issue.path[0] as keyof ContactFormValues | undefined;
        if (!field) continue;

        if (field === 'email') {
          setError('email', { message: t('errors.invalidEmail') });
        } else if (field === 'phone') {
          setError('phone', { message: t('errors.invalidPhone') });
        } else if (field === 'message') {
          setError('message', { message: t('errors.messageMin') });
        } else {
          setError(field, { message: t('errors.required') });
        }
      }
      return false;
    }

    if (turnstileSiteKey && !values.turnstileToken) {
      setError('turnstileToken', { message: t('errors.turnstileRequired') });
      return false;
    }

    return true;
  }

  function handleNext() {
    if (!validateCurrentStep(step)) return;
    setStep((prev) => Math.min(TOTAL_STEPS, prev + 1));
  }

  function handleBack() {
    setServerError(null);
    setStep((prev) => Math.max(1, prev - 1));
  }

  async function handleFinalSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setServerError(null);

    if (!validateCurrentStep(3)) return;

    const values = {
      ...getValues(),
      language: locale,
    };

    setIsSubmitting(true);
    try {
      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(values),
      });

      const payload = (await response.json()) as {
        ok?: boolean;
        error?: string;
      };

      if (!response.ok || !payload.ok) {
        if (response.status === 429 || payload.error === 'RATE_LIMITED') {
          setServerError(t('errors.rateLimited'));
        } else if (payload.error === 'TURNSTILE_FAILED') {
          setServerError(t('errors.turnstileRequired'));
        } else {
          setServerError(t('errors.serverError'));
        }
        setIsSubmitting(false);
        return;
      }

      try {
        sessionStorage.removeItem(ESTIMATE_PREFILL_STORAGE_KEY);
      } catch {
        // ignore
      }

      setSubmittedData(values);
      setIsSubmitting(false);
    } catch {
      setServerError(t('errors.serverError'));
      setIsSubmitting(false);
    }
  }

  // Thank-You Screen on Success
  if (submittedData) {
    return (
      <Card padding="lg" className="hero-surface mx-auto max-w-2xl text-start">
        <Badge variant="accent">
          <CheckCircle2
            className="h-3.5 w-3.5"
            strokeWidth={1.5}
            aria-hidden="true"
          />
          <span>{t('thankYou.badge')}</span>
        </Badge>

        <h2 className="type-h2 mt-5 text-foreground">
          {t('thankYou.title', { name: submittedData.name })}
        </h2>

        <p className="mt-3 text-muted">{t('thankYou.subtitle')}</p>

        <div className="mt-6 rounded-card border border-border bg-surface p-5">
          <div className="flex items-center gap-2.5 text-accent">
            <Clock className="h-5 w-5" strokeWidth={1.5} aria-hidden="true" />
            <span className="text-xs font-semibold">
              {t('thankYou.responseTimeLabel')}
            </span>
          </div>
          <p className="font-heading mt-1.5 text-lg font-semibold text-foreground">
            {t('thankYou.responseTimeValue')}
          </p>
          <p className="mt-1 text-xs text-muted">
            {t('thankYou.channelNote', {
              channel: t(`fields.channels.${submittedData.preferredChannel}`),
            })}
          </p>
        </div>

        <div className="mt-8 flex flex-wrap items-center gap-3">
          <Link
            href="/"
            className={getButtonClasses({ variant: 'primary', size: 'md' })}
          >
            <span>{t('thankYou.backHome')}</span>
          </Link>

          <Button
            variant="secondary"
            size="md"
            onClick={() => {
              reset();
              setSubmittedData(null);
              setStep(1);
            }}
          >
            {t('thankYou.sendAnother')}
          </Button>
        </div>
      </Card>
    );
  }

  const progressPercent = (step / TOTAL_STEPS) * 100;

  return (
    <div className="mx-auto max-w-3xl space-y-6">
      {turnstileSiteKey && (
        <Script
          src="https://challenges.cloudflare.com/turnstile/v0/api.js?render=explicit"
          strategy="afterInteractive"
          onLoad={renderTurnstileWidget}
        />
      )}

      {/* Attached Estimate Notice */}
      {attachedRange && (
        <div className="flex items-center gap-2.5 rounded-control border border-accent/35 bg-accent/10 p-3.5 text-start text-sm text-accent">
          <Calculator
            className="h-4 w-4 shrink-0"
            strokeWidth={1.5}
            aria-hidden="true"
          />
          <span>{t('prefillBanner', { range: attachedRange })}</span>
        </div>
      )}

      {/* Progress Bar */}
      <div className="rounded-card border border-border bg-surface p-4 shadow-soft sm:p-5">
        <div className="flex items-center justify-between text-sm">
          <span className="font-heading font-semibold text-foreground">
            {t('stepCounter', { current: step, total: TOTAL_STEPS })}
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

      {/* Form Card */}
      <Card padding="lg" className="text-start">
        <form onSubmit={handleFinalSubmit} noValidate>
          <AnimatePresence mode="wait">
            <motion.div
              key={`contact-step-${step}`}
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
              {/* STEP 1: Service & Conditional Fields */}
              {step === 1 && (
                <div className="space-y-6">
                  <div>
                    <h2 className="font-heading text-xl font-semibold text-foreground">
                      {t('steps.step1Title')}
                    </h2>
                    <p className="mt-1 text-sm text-muted">
                      {t('steps.step1Desc')}
                    </p>
                  </div>

                  <Select
                    label={t('fields.serviceLabel')}
                    required
                    error={errors.service?.message}
                    options={CONTACT_SERVICES.map((svc) => ({
                      value: svc,
                      label: t(`fields.services.${svc}`),
                    }))}
                    {...register('service')}
                  />

                  {/* Conditional fields per service */}
                  {(selectedService === 'web-design' ||
                    selectedService === 'web-development') && (
                    <div className="space-y-4 rounded-card border border-border bg-background p-4">
                      <Input
                        label={t('fields.websiteGoalLabel')}
                        placeholder={t('fields.websiteGoalPlaceholder')}
                        {...register('websiteGoal')}
                      />
                      <Input
                        label={t('fields.existingUrlLabel')}
                        placeholder={t('fields.existingUrlPlaceholder')}
                        {...register('existingUrl')}
                      />
                    </div>
                  )}

                  {selectedService === 'mobile-apps' && (
                    <div className="rounded-card border border-border bg-background p-4">
                      <Select
                        label={t('fields.mobilePlatformsLabel')}
                        options={[
                          {
                            value: 'ios-android',
                            label: t('fields.mobilePlatforms.ios-android'),
                          },
                          {
                            value: 'ios',
                            label: t('fields.mobilePlatforms.ios'),
                          },
                          {
                            value: 'android',
                            label: t('fields.mobilePlatforms.android'),
                          },
                        ]}
                        {...register('mobilePlatforms')}
                      />
                    </div>
                  )}

                  {selectedService === 'software-systems' && (
                    <div className="rounded-card border border-border bg-background p-4">
                      <Select
                        label={t('fields.systemUsersScaleLabel')}
                        options={[
                          {
                            value: '1-10',
                            label: t('fields.systemUsersScale.1-10'),
                          },
                          {
                            value: '11-50',
                            label: t('fields.systemUsersScale.11-50'),
                          },
                          {
                            value: '50+',
                            label: t('fields.systemUsersScale.50+'),
                          },
                        ]}
                        {...register('systemUsersScale')}
                      />
                    </div>
                  )}

                  {selectedService === 'ui-ux' && (
                    <div className="rounded-card border border-border bg-background p-4">
                      <Select
                        label={t('fields.uiuxScopeLabel')}
                        options={[
                          {
                            value: 'new-product',
                            label: t('fields.uiuxScope.new-product'),
                          },
                          {
                            value: 'redesign',
                            label: t('fields.uiuxScope.redesign'),
                          },
                          {
                            value: 'design-system',
                            label: t('fields.uiuxScope.design-system'),
                          },
                        ]}
                        {...register('uiuxScope')}
                      />
                    </div>
                  )}

                  {selectedService === 'maintenance-support' && (
                    <div className="rounded-card border border-border bg-background p-4">
                      <Input
                        label={t('fields.existingUrlLabel')}
                        placeholder={t('fields.existingUrlPlaceholder')}
                        {...register('existingUrl')}
                      />
                    </div>
                  )}
                </div>
              )}

              {/* STEP 2: Budget, Timeline & Message */}
              {step === 2 && (
                <div className="space-y-6">
                  <div>
                    <h2 className="font-heading text-xl font-semibold text-foreground">
                      {t('steps.step2Title')}
                    </h2>
                    <p className="mt-1 text-sm text-muted">
                      {t('steps.step2Desc')}
                    </p>
                  </div>

                  <div className="grid gap-5 sm:grid-cols-2">
                    <Select
                      label={t('fields.budgetLabel')}
                      options={BUDGET_RANGES.map((b) => ({
                        value: b,
                        label: t(`fields.budgets.${b}`),
                      }))}
                      {...register('budgetRange')}
                    />

                    <Select
                      label={t('fields.timelineLabel')}
                      options={TIMELINE_OPTIONS.map((tl) => ({
                        value: tl,
                        label: t(`fields.timelines.${tl}`),
                      }))}
                      {...register('timeline')}
                    />
                  </div>

                  <Textarea
                    label={t('fields.messageLabel')}
                    placeholder={t('fields.messagePlaceholder')}
                    hint={t('fields.messageHint')}
                    rows={5}
                    required
                    error={errors.message?.message}
                    {...register('message')}
                  />
                </div>
              )}

              {/* STEP 3: Contact Info, Preferred Channel & Turnstile */}
              {step === 3 && (
                <div className="space-y-6">
                  <div>
                    <h2 className="font-heading text-xl font-semibold text-foreground">
                      {t('steps.step3Title')}
                    </h2>
                    <p className="mt-1 text-sm text-muted">
                      {t('steps.step3Desc')}
                    </p>
                  </div>

                  <div className="grid gap-5 sm:grid-cols-2">
                    <Input
                      label={t('fields.nameLabel')}
                      placeholder={t('fields.namePlaceholder')}
                      required
                      autoComplete="name"
                      error={errors.name?.message}
                      {...register('name')}
                    />

                    <Input
                      type="email"
                      label={t('fields.emailLabel')}
                      placeholder={t('fields.emailPlaceholder')}
                      required
                      autoComplete="email"
                      error={errors.email?.message}
                      {...register('email')}
                    />

                    <Input
                      type="tel"
                      label={t('fields.phoneLabel')}
                      placeholder={t('fields.phonePlaceholder')}
                      required
                      autoComplete="tel"
                      className="font-numeric"
                      error={errors.phone?.message}
                      {...register('phone')}
                    />

                    <Select
                      label={t('fields.countryLabel')}
                      options={CONTACT_COUNTRIES.map((c) => ({
                        value: c,
                        label: t(`fields.countries.${c}`),
                      }))}
                      {...register('country')}
                    />
                  </div>

                  {/* Preferred Channel Radio Cards */}
                  <div>
                    <p className="block text-sm font-medium text-foreground">
                      {t('fields.preferredChannelLabel')}
                    </p>
                    <div className="mt-2.5 grid gap-3 sm:grid-cols-3">
                      {PREFERRED_CHANNELS.map((channel) => {
                        const active = selectedChannel === channel;
                        return (
                          <button
                            key={channel}
                            type="button"
                            onClick={() => setValue('preferredChannel', channel)}
                            aria-pressed={active}
                            className={`motion-interactive flex cursor-pointer items-center justify-center gap-2 rounded-control border py-3 px-4 text-sm font-medium focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary ${
                              active
                                ? 'border-primary bg-primary text-primary-fg shadow-soft'
                                : 'border-border bg-background text-foreground hover:border-primary/40'
                            }`}
                          >
                            <ChannelIcon channel={channel} />
                            <span>{t(`fields.channels.${channel}`)}</span>
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  {/* Cloudflare Turnstile Widget */}
                  <div className="rounded-control border border-border bg-background p-4">
                    {turnstileSiteKey ? (
                      <div>
                        <div ref={turnstileContainerRef} />
                        {errors.turnstileToken?.message && (
                          <p
                            role="alert"
                            className="mt-2 text-xs text-warning"
                          >
                            {errors.turnstileToken.message}
                          </p>
                        )}
                      </div>
                    ) : (
                      <div className="flex items-start gap-2.5 text-xs text-muted">
                        <ShieldCheck
                          className="mt-0.5 h-4 w-4 shrink-0 text-accent"
                          strokeWidth={1.5}
                          aria-hidden="true"
                        />
                        <span>{t('fields.turnstileDevNote')}</span>
                      </div>
                    )}
                  </div>
                </div>
              )}
            </motion.div>
          </AnimatePresence>

          {/* Server Error Banner */}
          {serverError && (
            <div
              role="alert"
              className="mt-6 flex items-start gap-2.5 rounded-control border border-warning/40 bg-warning/10 p-4 text-sm text-warning"
            >
              <AlertCircle
                className="mt-0.5 h-4 w-4 shrink-0"
                strokeWidth={1.5}
                aria-hidden="true"
              />
              <span>{serverError}</span>
            </div>
          )}

          {/* Navigation Footer */}
          <div className="mt-8 flex flex-wrap items-center justify-between gap-3 border-t border-border pt-6">
            <Button
              type="button"
              variant="secondary"
              onClick={handleBack}
              disabled={step === 1 || isSubmitting}
            >
              <ArrowLeft
                className="h-4 w-4 rtl:rotate-180"
                strokeWidth={1.5}
                aria-hidden="true"
              />
              <span>{t('back')}</span>
            </Button>

            {step < TOTAL_STEPS ? (
              <Button type="button" variant="primary" onClick={handleNext}>
                <span>{t('next')}</span>
                <ArrowRight
                  className="h-4 w-4 rtl:rotate-180"
                  strokeWidth={1.5}
                  aria-hidden="true"
                />
              </Button>
            ) : (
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
                <span>
                  {isSubmitting ? t('submitting') : t('submit')}
                </span>
              </Button>
            )}
          </div>
        </form>
      </Card>
    </div>
  );
}