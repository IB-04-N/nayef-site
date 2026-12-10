import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import {
  ArrowRight,
  Calculator,
  CheckCircle2,
  ChevronDown,
  Clock,
} from 'lucide-react';
import { getTranslations, setRequestLocale } from 'next-intl/server';
import { Link } from '@/lib/i18n/navigation';
import { routing, type Locale } from '@/lib/i18n/routing';
import {
  buildBreadcrumbJsonLd,
  buildLocalizedMetadata,
  buildServiceJsonLd,
} from '@/lib/seo';
import { SERVICES, getServiceBySlug } from '@/content/services';
import {
  Badge,
  Card,
  Container,
  Section,
  getButtonClasses,
} from '@/components/ui';
import Reveal from '@/components/motion/Reveal';
import JsonLd from '@/components/seo/JsonLd';

type PageProps = {
  params: Promise<{ locale: string; slug: string }>;
};

export function generateStaticParams() {
  return routing.locales.flatMap((locale) =>
    SERVICES.map((service) => ({ locale, slug: service.slug }))
  );
}

export async function generateMetadata({
  params,
}: PageProps): Promise<Metadata> {
  const { locale, slug } = await params;
  const service = getServiceBySlug(slug);
  if (!service) return {};

  const currentLocale = (locale === 'en' ? 'en' : 'ar') as Locale;
  const data = service.content[currentLocale];

  return buildLocalizedMetadata({
    locale,
    path: `/services/${slug}`,
    title: data.title,
    description: data.shortDescription,
  });
}

export default async function ServiceDetailPage({ params }: PageProps) {
  const { locale, slug } = await params;
  setRequestLocale(locale);

  const service = getServiceBySlug(slug);
  if (!service) {
    notFound();
  }

  const currentLocale = (locale === 'en' ? 'en' : 'ar') as Locale;
  const data = service.content[currentLocale];
  const t = await getTranslations('servicesPage');
  const tNav = await getTranslations('nav');

  const serviceJsonLd = buildServiceJsonLd({
    locale,
    slug,
    title: data.title,
    description: data.description,
  });

  const breadcrumbJsonLd = buildBreadcrumbJsonLd(locale, [
    { name: tNav('home'), path: '' },
    { name: tNav('services'), path: '/services' },
    { name: data.title, path: `/services/${slug}` },
  ]);

  return (
    <>
      <JsonLd data={[serviceJsonLd, breadcrumbJsonLd]} />

      {/* Hero */}
      <Section variant="hero" spacing="md">
        <Container>
          <div className="text-start">
            <Link
              href="/services"
              className="inline-flex items-center gap-1.5 text-sm font-medium text-muted hover:text-primary focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
            >
              <ArrowRight
                className="h-4 w-4 rotate-180 rtl:rotate-0"
                strokeWidth={1.5}
                aria-hidden="true"
              />
              <span>{t('backToServices')}</span>
            </Link>

            <div className="mt-6 flex flex-wrap items-center gap-3">
              <Badge variant="primary">{data.tag}</Badge>
              <Badge variant="accent">
                <Clock className="h-3.5 w-3.5" strokeWidth={1.5} aria-hidden="true" />
                <span className="font-numeric">{data.deliveryWindow}</span>
              </Badge>
            </div>

            <h1 className="type-h1 mt-5 max-w-3xl text-foreground">
              {data.title}
            </h1>

            <p className="mt-4 max-w-2xl text-muted">{data.description}</p>

            <div className="mt-8 flex flex-wrap items-center gap-3">
              <Link
                href="/estimate"
                className={getButtonClasses({ variant: 'primary', size: 'lg' })}
              >
                <Calculator
                  className="h-4 w-4"
                  strokeWidth={1.5}
                  aria-hidden="true"
                />
                <span>{t('estimatorCta')}</span>
              </Link>

              <Link
                href="/contact"
                className={getButtonClasses({ variant: 'secondary', size: 'lg' })}
              >
                <span>{t('contactCta')}</span>
              </Link>
            </div>
          </div>
        </Container>
      </Section>

      {/* Ideal For & Deliverables */}
      <Section spacing="md">
        <Container className="space-y-16">
          <div className="grid gap-6 lg:grid-cols-2">
            <Reveal>
              <Card padding="lg" className="h-full text-start">
                <h2 className="font-heading text-xl font-semibold text-foreground">
                  {t('idealForTitle')}
                </h2>
                <ul className="mt-5 space-y-3 text-sm text-muted">
                  {data.idealFor.map((item) => (
                    <li key={item} className="flex items-start gap-2.5">
                      <CheckCircle2
                        className="mt-0.5 h-4 w-4 shrink-0 text-primary"
                        strokeWidth={1.5}
                        aria-hidden="true"
                      />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </Card>
            </Reveal>

            <Reveal delay={0.05}>
              <Card padding="lg" className="h-full text-start">
                <h2 className="font-heading text-xl font-semibold text-foreground">
                  {t('deliverablesTitle')}
                </h2>
                <ul className="mt-5 space-y-3 text-sm text-muted">
                  {data.deliverables.map((item) => (
                    <li key={item} className="flex items-start gap-2.5">
                      <CheckCircle2
                        className="mt-0.5 h-4 w-4 shrink-0 text-accent"
                        strokeWidth={1.5}
                        aria-hidden="true"
                      />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </Card>
            </Reveal>
          </div>

          {/* Process */}
          <div>
            <h2 className="type-h2 text-start text-foreground">
              {t('processTitle')}
            </h2>
            <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
              {data.process.map((step, index) => (
                <Reveal key={step.step} delay={index * 0.04}>
                  <Card padding="md" className="h-full text-start">
                    <span className="font-numeric inline-flex h-10 w-10 items-center justify-center rounded-control border border-primary/25 bg-primary/10 text-sm font-semibold text-primary">
                      {step.step}
                    </span>
                    <h3 className="font-heading mt-4 text-base font-semibold text-foreground">
                      {step.title}
                    </h3>
                    <p className="mt-2 text-sm text-muted">{step.detail}</p>
                  </Card>
                </Reveal>
              ))}
            </div>
          </div>

          {/* FAQ */}
          <div>
            <h2 className="type-h2 text-start text-foreground">
              {t('faqTitle')}
            </h2>
            <div className="mt-8 space-y-4">
              {data.faq.map((faq) => (
                <details
                  key={faq.question}
                  className="group rounded-card border border-border bg-surface p-5 text-start shadow-soft open:border-primary/40 sm:p-6"
                >
                  <summary className="flex cursor-pointer list-none items-center justify-between gap-4 font-heading text-base font-semibold text-foreground focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary">
                    <span>{faq.question}</span>
                    <ChevronDown
                      className="h-4 w-4 shrink-0 text-muted transition-transform duration-200 group-open:rotate-180"
                      strokeWidth={1.5}
                      aria-hidden="true"
                    />
                  </summary>
                  <p className="mt-3 border-t border-border pt-3 text-sm text-muted">
                    {faq.answer}
                  </p>
                </details>
              ))}
            </div>
          </div>

          {/* Bottom CTA */}
          <div className="hero-surface rounded-card border border-border p-8 text-start shadow-card sm:p-10">
            <h2 className="type-h2 text-foreground">{t('ctaTitle')}</h2>
            <p className="mt-3 max-w-2xl text-muted">{t('ctaSubtitle')}</p>
            <div className="mt-7 flex flex-wrap items-center gap-3">
              <Link
                href="/estimate"
                className={getButtonClasses({ variant: 'primary', size: 'lg' })}
              >
                <Calculator
                  className="h-4 w-4"
                  strokeWidth={1.5}
                  aria-hidden="true"
                />
                <span>{t('estimatorCta')}</span>
                <ArrowRight
                  className="h-4 w-4 rtl:rotate-180"
                  strokeWidth={1.5}
                  aria-hidden="true"
                />
              </Link>
              <Link
                href="/contact"
                className={getButtonClasses({ variant: 'secondary', size: 'lg' })}
              >
                <span>{t('contactCta')}</span>
              </Link>
            </div>
          </div>
        </Container>
      </Section>
    </>
  );
}