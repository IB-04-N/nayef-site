import type { Metadata } from 'next';
import {
  ArrowRight,
  Calculator,
  CheckCircle2,
  Code2,
  Database,
  Palette,
  Wrench,
} from 'lucide-react';
import { getTranslations, setRequestLocale } from 'next-intl/server';
import { Link } from '@/lib/i18n/navigation';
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

const TOOLS = [
  'Next.js',
  'TypeScript',
  'Tailwind CSS',
  'Framer Motion',
  'Figma',
  'Supabase',
  'PostgreSQL',
  'Resend',
  'Zod',
  'Vercel',
];

const METHODOLOGY_KEYS = ['m1', 'm2', 'm3', 'm4'] as const;

export async function generateMetadata({
  params,
}: PageProps): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: 'aboutPage' });
  return {
    title: t('title'),
    description: t('subtitle'),
  };
}

export default async function AboutPage({ params }: PageProps) {
  const { locale } = await params;
  setRequestLocale(locale);

  const t = await getTranslations('aboutPage');

  const skillGroups = [
    {
      key: 'design' as const,
      icon: Palette,
      items: t.raw('skillsGroups.design.items') as string[],
    },
    {
      key: 'frontend' as const,
      icon: Code2,
      items: t.raw('skillsGroups.frontend.items') as string[],
    },
    {
      key: 'backend' as const,
      icon: Database,
      items: t.raw('skillsGroups.backend.items') as string[],
    },
  ];

  return (
    <>
      {/* Hero */}
      <Section variant="hero" spacing="md">
        <Container>
          <div className="max-w-3xl text-start">
            <Badge variant="primary">{t('eyebrow')}</Badge>
            <h1 className="type-h1 mt-5 text-foreground">{t('title')}</h1>
            <p className="mt-4 max-w-2xl text-muted">{t('subtitle')}</p>
          </div>
        </Container>
      </Section>

      {/* Story */}
      <Section spacing="md">
        <Container className="space-y-16">
          <Reveal>
            <Card padding="lg" className="text-start">
              <h2 className="type-h2 text-foreground">{t('storyTitle')}</h2>
              <div className="mt-5 max-w-3xl space-y-4 text-muted">
                <p>{t('storyP1')}</p>
                <p>{t('storyP2')}</p>
              </div>
            </Card>
          </Reveal>

          {/* Skills */}
          <div>
            <h2 className="type-h2 text-start text-foreground">
              {t('skillsTitle')}
            </h2>
            <div className="mt-8 grid gap-6 lg:grid-cols-3">
              {skillGroups.map((group, index) => {
                const Icon = group.icon;
                return (
                  <Reveal key={group.key} delay={index * 0.04}>
                    <Card padding="lg" className="h-full text-start">
                      <span className="inline-flex h-11 w-11 items-center justify-center rounded-control border border-primary/20 bg-primary/10 text-primary">
                        <Icon className="h-5 w-5" strokeWidth={1.5} aria-hidden="true" />
                      </span>
                      <h3 className="font-heading mt-5 text-lg font-semibold text-foreground">
                        {t(`skillsGroups.${group.key}.title`)}
                      </h3>
                      <ul className="mt-4 space-y-2.5 text-sm text-muted">
                        {group.items.map((item) => (
                          <li key={item} className="flex items-start gap-2">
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
                );
              })}
            </div>
          </div>

          {/* Methodology */}
          <div>
            <h2 className="type-h2 text-start text-foreground">
              {t('methodologyTitle')}
            </h2>
            <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
              {METHODOLOGY_KEYS.map((key, index) => (
                <Reveal key={key} delay={index * 0.04}>
                  <Card padding="md" className="h-full text-start">
                    <span className="font-numeric inline-flex h-9 w-9 items-center justify-center rounded-control border border-primary/25 bg-primary/10 text-xs font-semibold text-primary">
                      0{index + 1}
                    </span>
                    <h3 className="font-heading mt-4 text-base font-semibold text-foreground">
                      {t(`methodologyItems.${key}.title`)}
                    </h3>
                    <p className="mt-2 text-sm text-muted">
                      {t(`methodologyItems.${key}.desc`)}
                    </p>
                  </Card>
                </Reveal>
              ))}
            </div>
          </div>

          {/* Tools */}
          <Card padding="lg" className="text-start">
            <div className="flex items-center gap-2 text-primary">
              <Wrench className="h-5 w-5" strokeWidth={1.5} aria-hidden="true" />
              <h2 className="font-heading text-xl font-semibold text-foreground">
                {t('toolsTitle')}
              </h2>
            </div>
            <div className="mt-5 flex flex-wrap gap-2.5">
              {TOOLS.map((tool) => (
                <Badge key={tool} variant="neutral" className="font-numeric px-4 py-1.5">
                  {tool}
                </Badge>
              ))}
            </div>
          </Card>

          {/* CTA */}
          <div className="hero-surface rounded-card border border-border p-8 text-start shadow-card sm:p-12">
            <h2 className="type-h2 text-foreground">{t('ctaTitle')}</h2>
            <p className="mt-3 max-w-2xl text-muted">{t('ctaSubtitle')}</p>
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
                <span>{t('ctaEstimate')}</span>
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
                <span>{t('ctaContact')}</span>
              </Link>
            </div>
          </div>
        </Container>
      </Section>
    </>
  );
}