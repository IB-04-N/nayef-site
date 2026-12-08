import type { Metadata } from 'next';
import {
  ArrowRight,
  Calculator,
  CheckCircle2,
  Code2,
  Layers,
  LayoutTemplate,
  ShieldCheck,
  Smartphone,
  Sparkles,
} from 'lucide-react';
import { getTranslations, setRequestLocale } from 'next-intl/server';
import { Link } from '@/lib/i18n/navigation';
import type { Locale } from '@/lib/i18n/routing';
import { SERVICES, type ServiceIconKey } from '@/content/services';
import {
  Badge,
  Card,
  Container,
  Section,
  getButtonClasses,
} from '@/components/ui';
import Reveal from '@/components/motion/Reveal';

type PageProps = {
  params: Promise<{ locale: string }>;
};

function ServiceBadgeIcon({ icon }: { icon: ServiceIconKey }) {
  const props = {
    className: 'h-5 w-5 text-primary',
    strokeWidth: 1.5,
    'aria-hidden': true as const,
  };
  switch (icon) {
    case 'layout':
      return <LayoutTemplate {...props} />;
    case 'code':
      return <Code2 {...props} />;
    case 'smartphone':
      return <Smartphone {...props} />;
    case 'layers':
      return <Layers {...props} />;
    case 'sparkles':
      return <Sparkles {...props} />;
    case 'shield':
      return <ShieldCheck {...props} />;
  }
}

export async function generateMetadata({
  params,
}: PageProps): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: 'servicesPage' });
  return {
    title: t('title'),
    description: t('subtitle'),
  };
}

export default async function ServicesIndexPage({ params }: PageProps) {
  const { locale } = await params;
  setRequestLocale(locale);

  const currentLocale = (locale === 'en' ? 'en' : 'ar') as Locale;
  const t = await getTranslations('servicesPage');

  return (
    <>
      <Section variant="hero" spacing="md">
        <Container>
          <div className="max-w-3xl text-start">
            <Badge variant="primary">{t('eyebrow')}</Badge>
            <h1 className="type-h1 mt-5 text-foreground">{t('title')}</h1>
            <p className="mt-4 max-w-2xl text-muted">{t('subtitle')}</p>

            <div className="mt-8 flex flex-wrap items-center gap-3">
              <Link
                href="/estimator"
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

      <Section spacing="md">
        <Container>
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {SERVICES.map((service, index) => {
              const data = service.content[currentLocale];
              return (
                <Reveal key={service.slug} delay={index * 0.04}>
                  <Card
                    interactive
                    padding="lg"
                    className="flex h-full flex-col text-start"
                  >
                    <div className="flex items-center justify-between gap-3">
                      <span className="inline-flex h-11 w-11 items-center justify-center rounded-control border border-primary/20 bg-primary/10">
                        <ServiceBadgeIcon icon={service.icon} />
                      </span>
                      <Badge variant="neutral">{data.tag}</Badge>
                    </div>

                    <h2 className="font-heading mt-5 text-xl font-semibold text-foreground">
                      {data.title}
                    </h2>

                    <p className="mt-2.5 text-sm text-muted">
                      {data.shortDescription}
                    </p>

                    <ul className="mt-5 flex-1 space-y-2 border-t border-border pt-4 text-xs text-muted">
                      {data.deliverables.slice(0, 3).map((item) => (
                        <li key={item} className="flex items-start gap-2">
                          <CheckCircle2
                            className="mt-0.5 h-3.5 w-3.5 shrink-0 text-accent"
                            strokeWidth={1.5}
                            aria-hidden="true"
                          />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>

                    <div className="mt-6 flex items-center justify-between gap-3 border-t border-border pt-4">
                      <span className="font-numeric text-xs font-medium text-muted">
                        {data.deliveryWindow}
                      </span>

                      <Link
                        href={`/services/${service.slug}`}
                        className="inline-flex items-center gap-1.5 text-sm font-semibold text-primary hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
                      >
                        <span>{t('exploreService')}</span>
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
    </>
  );
}