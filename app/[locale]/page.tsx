import {
  ArrowRight,
  Calculator,
  CheckCircle2,
  Gauge,
  Globe,
  Layers,
  LayoutTemplate,
  Quote,
  ShoppingBag,
  Smartphone,
  Sparkles,
  Star,
} from 'lucide-react';
import { getTranslations, setRequestLocale } from 'next-intl/server';
import { Link } from '@/lib/i18n/navigation';
import type { Locale } from '@/lib/i18n/routing';
import {
  getApprovedTestimonials,
  getPublishedProjects,
  getSiteSettings,
} from '@/lib/supabase-data';
import {
  Badge,
  Card,
  Container,
  Section,
  getButtonClasses,
} from '@/components/ui';
import Reveal from '@/components/motion/Reveal';
import {
  HOME_SERVICES,
  HOME_STATS,
  PROCESS_STEPS,
  type ServiceIconName,
} from '@/content/home';

type PageProps = {
  params: Promise<{ locale: string }>;
};

function ServiceIcon({ name }: { name: ServiceIconName }) {
  const props = {
    className: 'h-5 w-5 text-primary',
    strokeWidth: 1.5,
    'aria-hidden': true as const,
  };

  switch (name) {
    case 'globe':
      return <Globe {...props} />;
    case 'layers':
      return <Layers {...props} />;
    case 'smartphone':
      return <Smartphone {...props} />;
    case 'shopping-bag':
      return <ShoppingBag {...props} />;
    case 'layout':
      return <LayoutTemplate {...props} />;
    case 'gauge':
      return <Gauge {...props} />;
  }
}

export default async function HomePage({ params }: PageProps) {
  const { locale } = await params;
  setRequestLocale(locale);
  const currentLocale: Locale = locale === 'en' ? 'en' : 'ar';

  const [t, tPort, settings, dbProjects, dbTestimonials] = await Promise.all([
    getTranslations('home'),
    getTranslations('portfolioPage'),
    getSiteSettings(),
    getPublishedProjects(),
    getApprovedTestimonials(currentLocale),
  ]);

  const heroBadge =
    (currentLocale === 'en'
      ? settings.hero_badge_en
      : settings.hero_badge_ar) || t('hero.badge');
  const heroTitle =
    (currentLocale === 'en'
      ? settings.hero_title_en
      : settings.hero_title_ar) || t('hero.title');
  const heroSubtitle =
    (currentLocale === 'en'
      ? settings.hero_subtitle_en
      : settings.hero_subtitle_ar) || t('hero.subtitle');

  const featuredProjects = dbProjects.slice(0, 3);

  return (
    <>
      {/* 1. Hero Section */}
      <Section variant="hero" spacing="lg">
        <Container>
          <div className="max-w-3xl text-start">
            <Badge variant="accent">
              <span
                className="h-2 w-2 rounded-full bg-accent"
                aria-hidden="true"
              />
              <span>{heroBadge}</span>
            </Badge>

            <h1 className="type-h1 mt-6 text-foreground">{heroTitle}</h1>

            <p className="mt-5 max-w-2xl text-muted">{heroSubtitle}</p>

            <div className="mt-9 flex flex-wrap items-center gap-3.5">
              <Link
                href="/estimate"
                className={getButtonClasses({ variant: 'primary', size: 'lg' })}
              >
                <Calculator
                  className="h-4 w-4"
                  strokeWidth={1.5}
                  aria-hidden="true"
                />
                <span>{t('hero.primaryCta')}</span>
                <ArrowRight
                  className="h-4 w-4 rtl:rotate-180"
                  strokeWidth={1.5}
                  aria-hidden="true"
                />
              </Link>

              <Link
                href="/portfolio"
                className={getButtonClasses({ variant: 'secondary', size: 'lg' })}
              >
                <span>{t('hero.secondaryCta')}</span>
              </Link>
            </div>

            <p className="mt-10 flex items-center gap-2 border-s-2 border-primary ps-4 text-sm text-muted">
              <CheckCircle2
                className="h-4 w-4 shrink-0 text-accent"
                strokeWidth={1.5}
                aria-hidden="true"
              />
              <span>{t('hero.trustNote')}</span>
            </p>
          </div>
        </Container>
      </Section>

      {/* 2. Services Overview (6 Cards) */}
      <Section spacing="md" aria-labelledby="services-heading">
        <Container>
          <Reveal>
            <div className="flex flex-wrap items-end justify-between gap-4">
              <div className="max-w-2xl text-start">
                <Badge variant="primary">{t('services.eyebrow')}</Badge>
                <h2 id="services-heading" className="type-h2 mt-4 text-foreground">
                  {t('services.title')}
                </h2>
                <p className="mt-3 text-muted">{t('services.subtitle')}</p>
              </div>

              <Link
                href="/services"
                className={getButtonClasses({ variant: 'ghost', size: 'md' })}
              >
                <span>{t('services.viewAll')}</span>
                <ArrowRight
                  className="h-4 w-4 rtl:rotate-180"
                  strokeWidth={1.5}
                  aria-hidden="true"
                />
              </Link>
            </div>
          </Reveal>

          <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {HOME_SERVICES.map((service, index) => (
              <Reveal key={service.key} delay={index * 0.04}>
                <Card interactive padding="lg" className="flex h-full flex-col text-start">
                  <div className="flex items-center justify-between gap-3">
                    <span className="inline-flex h-11 w-11 items-center justify-center rounded-control border border-primary/20 bg-primary/10">
                      <ServiceIcon name={service.icon} />
                    </span>
                    <Badge variant="neutral">
                      {t(`services.items.${service.key}.tag`)}
                    </Badge>
                  </div>

                  <h3 className="font-heading mt-5 text-lg font-semibold text-foreground">
                    {t(`services.items.${service.key}.title`)}
                  </h3>

                  <p className="mt-2 flex-1 text-sm text-muted">
                    {t(`services.items.${service.key}.description`)}
                  </p>

                  <div className="mt-5 border-t border-border pt-4">
                    <Link
                      href={service.href}
                      className="inline-flex items-center gap-1.5 text-sm font-semibold text-primary hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
                    >
                      <span>{t('services.viewAll')}</span>
                      <ArrowRight
                        className="h-3.5 w-3.5 rtl:rotate-180"
                        strokeWidth={1.5}
                        aria-hidden="true"
                      />
                    </Link>
                  </div>
                </Card>
              </Reveal>
            ))}
          </div>
        </Container>
      </Section>

      {/* 3. Featured Projects (from Supabase) */}
      <Section variant="surface" spacing="md" aria-labelledby="projects-heading">
        <Container>
          <Reveal>
            <div className="flex flex-wrap items-end justify-between gap-4">
              <div className="max-w-2xl text-start">
                <Badge variant="accent">{t('projects.eyebrow')}</Badge>
                <h2 id="projects-heading" className="type-h2 mt-4 text-foreground">
                  {t('projects.title')}
                </h2>
                <p className="mt-3 text-muted">{t('projects.subtitle')}</p>
              </div>

              <Link
                href="/portfolio"
                className={getButtonClasses({ variant: 'secondary', size: 'md' })}
              >
                <span>{t('projects.viewAll')}</span>
                <ArrowRight
                  className="h-4 w-4 rtl:rotate-180"
                  strokeWidth={1.5}
                  aria-hidden="true"
                />
              </Link>
            </div>
          </Reveal>

          <div className="mt-10 grid gap-6 lg:grid-cols-3">
            {featuredProjects.map((project, index) => {
              const title =
                currentLocale === 'en' ? project.title_en : project.title_ar;
              const summary =
                currentLocale === 'en' ? project.summary_en : project.summary_ar;
              const market =
                currentLocale === 'en' ? project.market_en : project.market_ar;
              const results =
                currentLocale === 'en' ? project.results_en : project.results_ar;
              const leadMetric = results?.[0];

              return (
                <Reveal key={project.id} delay={index * 0.05}>
                  <Card interactive padding="lg" className="flex h-full flex-col text-start">
                    <div className="flex items-center justify-between gap-2">
                      <Badge variant={index % 2 === 0 ? 'accent' : 'primary'}>
                        {tPort(`types.${project.type}`)} • {project.sector}
                      </Badge>
                      {market && (
                        <span className="text-xs text-muted">{market}</span>
                      )}
                    </div>

                    <h3 className="font-heading mt-5 text-xl font-semibold text-foreground">
                      {title}
                    </h3>

                    <p className="mt-2.5 flex-1 text-sm text-muted">
                      {summary}
                    </p>

                    <div className="mt-6 flex items-center justify-between gap-3 border-t border-border pt-4">
                      <span
                        className={`font-numeric text-xs font-semibold ${
                          index % 2 === 0 ? 'text-accent' : 'text-primary'
                        }`}
                      >
                        {leadMetric
                          ? `${leadMetric.value} ${leadMetric.label}`
                          : project.year}
                      </span>

                      <Link
                        href={`/work/${project.slug}`}
                        className="inline-flex items-center gap-1 text-sm font-semibold text-foreground hover:text-primary focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
                      >
                        <span>{t('projects.readCase')}</span>
                        <ArrowRight
                          className="h-4 w-4 rtl:rotate-180"
                          strokeWidth={1.5}
                          aria-hidden="true"
                        />
                      </Link>
                    </div>
                  </Card>
                </Reveal>
              );
            })}
          </div>
        </Container>
      </Section>

      {/* 4. How I Work (4 Steps) */}
      <Section spacing="md" aria-labelledby="process-heading">
        <Container>
          <Reveal>
            <div className="max-w-2xl text-start">
              <Badge variant="neutral">{t('process.eyebrow')}</Badge>
              <h2 id="process-heading" className="type-h2 mt-4 text-foreground">
                {t('process.title')}
              </h2>
              <p className="mt-3 text-muted">{t('process.subtitle')}</p>
            </div>
          </Reveal>

          <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {PROCESS_STEPS.map((step, index) => (
              <Reveal key={step.key} delay={index * 0.05}>
                <Card padding="md" className="h-full text-start">
                  <span className="font-numeric inline-flex h-10 w-10 items-center justify-center rounded-control border border-primary/25 bg-primary/10 text-sm font-semibold text-primary">
                    {t(`process.steps.${step.key}.number`)}
                  </span>

                  <h3 className="font-heading mt-5 text-lg font-semibold text-foreground">
                    {t(`process.steps.${step.key}.title`)}
                  </h3>

                  <p className="mt-2 text-sm text-muted">
                    {t(`process.steps.${step.key}.description`)}
                  </p>
                </Card>
              </Reveal>
            ))}
          </div>
        </Container>
      </Section>

      {/* 5. Stats / Trust Strip */}
      <Section variant="surface" spacing="sm" aria-label={t('stats.eyebrow')}>
        <Container>
          <Reveal>
            <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
              {HOME_STATS.map((stat) => (
                <div
                  key={stat.key}
                  className="border-s-2 border-primary/40 ps-4 text-start"
                >
                  <p className="font-numeric text-3xl font-semibold text-foreground sm:text-4xl">
                    {t(`stats.items.${stat.key}.value`)}
                  </p>
                  <p className="mt-1.5 text-sm text-muted">
                    {t(`stats.items.${stat.key}.label`)}
                  </p>
                </div>
              ))}
            </div>
          </Reveal>
        </Container>
      </Section>

      {/* 6. Testimonials (Approved rows from Supabase) */}
      {dbTestimonials.length > 0 && (
        <Section spacing="md" aria-labelledby="testimonials-heading">
          <Container>
            <Reveal>
              <div className="max-w-2xl text-start">
                <Badge variant="primary">{t('testimonials.eyebrow')}</Badge>
                <h2
                  id="testimonials-heading"
                  className="type-h2 mt-4 text-foreground"
                >
                  {t('testimonials.title')}
                </h2>
                <p className="mt-3 text-muted">{t('testimonials.subtitle')}</p>
              </div>
            </Reveal>

            <div className="mt-10 grid gap-6 lg:grid-cols-3">
              {dbTestimonials.map((item, index) => (
                <Reveal key={item.id} delay={index * 0.05}>
                  <Card padding="lg" className="flex h-full flex-col text-start">
                    <div className="flex items-center justify-between gap-3">
                      <Quote
                        className="h-5 w-5 text-primary/70"
                        strokeWidth={1.5}
                        aria-hidden="true"
                      />
                      <div
                        className="flex items-center gap-0.5 text-warning"
                        aria-label={`${item.rating} / 5`}
                      >
                        {Array.from({ length: item.rating }).map((_, i) => (
                          <Star
                            key={i}
                            className="h-4 w-4 fill-current"
                            strokeWidth={1.5}
                            aria-hidden="true"
                          />
                        ))}
                      </div>
                    </div>

                    <blockquote className="mt-4 flex-1 text-sm text-foreground">
                      “{item.content}”
                    </blockquote>

                    <div className="mt-6 border-t border-border pt-4">
                      <p className="font-heading text-sm font-semibold text-foreground">
                        {item.author_name}
                      </p>
                      <p className="mt-0.5 text-xs text-muted">
                        {item.author_role}
                      </p>
                    </div>
                  </Card>
                </Reveal>
              ))}
            </div>
          </Container>
        </Section>
      )}

      {/* 7. Final CTA */}
      <Section spacing="md">
        <Container>
          <Reveal>
            <div className="hero-surface rounded-card border border-border p-8 shadow-card sm:p-12 lg:p-14">
              <div className="max-w-2xl text-start">
                <Badge variant="accent">
                  <Sparkles
                    className="h-3.5 w-3.5"
                    strokeWidth={1.5}
                    aria-hidden="true"
                  />
                  <span>{t('cta.badge')}</span>
                </Badge>

                <h2 className="type-h2 mt-5 text-foreground">
                  {t('cta.title')}
                </h2>

                <p className="mt-3 text-muted">{t('cta.subtitle')}</p>

                <div className="mt-8 flex flex-wrap items-center gap-3.5">
                  <Link
                    href="/estimate"
                    className={getButtonClasses({ variant: 'primary', size: 'lg' })}
                  >
                    <Calculator
                      className="h-4 w-4"
                      strokeWidth={1.5}
                      aria-hidden="true"
                    />
                    <span>{t('cta.primaryCta')}</span>
                    <ArrowRight
                      className="h-4 w-4 rtl:rotate-180"
                      strokeWidth={1.5}
                      aria-hidden="true"
                    />
                  </Link>

                  <Link
                    href="/contact"
                    className={getButtonClasses({
                      variant: 'secondary',
                      size: 'lg',
                    })}
                  >
                    <span>{t('cta.secondaryCta')}</span>
                  </Link>
                </div>
              </div>
            </div>
          </Reveal>
        </Container>
      </Section>
    </>
  );
}