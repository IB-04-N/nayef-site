import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import {
  AlertTriangle,
  ArrowRight,
  Calculator,
  Quote,
  Sparkles,
} from 'lucide-react';
import { getTranslations, setRequestLocale } from 'next-intl/server';
import { Link } from '@/lib/i18n/navigation';
import { routing, type Locale } from '@/lib/i18n/routing';
import { buildBreadcrumbJsonLd, buildLocalizedMetadata } from '@/lib/seo';
import { PROJECTS, getProjectBySlug } from '@/content/projects';
import {
  Badge,
  Card,
  Container,
  Section,
  getButtonClasses,
} from '@/components/ui';
import Reveal from '@/components/motion/Reveal';
import ProjectGallery from '@/components/portfolio/ProjectGallery';
import JsonLd from '@/components/seo/JsonLd';

type PageProps = {
  params: Promise<{ locale: string; slug: string }>;
};

export function generateStaticParams() {
  return routing.locales.flatMap((locale) =>
    PROJECTS.map((project) => ({ locale, slug: project.slug }))
  );
}

export async function generateMetadata({
  params,
}: PageProps): Promise<Metadata> {
  const { locale, slug } = await params;
  const project = getProjectBySlug(slug);
  if (!project) return {};

  const currentLocale = (locale === 'en' ? 'en' : 'ar') as Locale;
  const data = project.content[currentLocale];

  return buildLocalizedMetadata({
    locale,
    path: `/work/${slug}`,
    title: data.title,
    description: data.summary,
  });
}

export default async function CaseStudyPage({ params }: PageProps) {
  const { locale, slug } = await params;
  setRequestLocale(locale);

  const project = getProjectBySlug(slug);
  if (!project) {
    notFound();
  }

  const currentLocale = (locale === 'en' ? 'en' : 'ar') as Locale;
  const data = project.content[currentLocale];
  const tWork = await getTranslations('workPage');
  const tPort = await getTranslations('portfolioPage');
  const tNav = await getTranslations('nav');

  const breadcrumbJsonLd = buildBreadcrumbJsonLd(locale, [
    { name: tNav('home'), path: '' },
    { name: tNav('portfolio'), path: '/portfolio' },
    { name: data.title, path: `/work/${slug}` },
  ]);

  return (
    <>
      <JsonLd data={breadcrumbJsonLd} />

      {/* Hero */}
      <Section variant="hero" spacing="md">
        <Container>
          <div className="text-start">
            <Link
              href="/portfolio"
              className="inline-flex items-center gap-1.5 text-sm font-medium text-muted hover:text-primary focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
            >
              <ArrowRight
                className="h-4 w-4 rotate-180 rtl:rotate-0"
                strokeWidth={1.5}
                aria-hidden="true"
              />
              <span>{tWork('backToPortfolio')}</span>
            </Link>

            {project.isSample && (
              <div className="mt-5 flex items-start gap-2.5 rounded-control border border-warning/35 bg-warning/10 p-3.5 text-xs text-warning">
                <AlertTriangle
                  className="mt-0.5 h-4 w-4 shrink-0"
                  strokeWidth={1.5}
                  aria-hidden="true"
                />
                <span>{tWork('sampleNotice')}</span>
              </div>
            )}

            <div className="mt-6 flex flex-wrap items-center gap-2.5">
              <Badge variant={project.accentTone}>
                {tPort(`types.${project.type}`)} • {tPort(`sectors.${project.sector}`)}
              </Badge>
              {project.isSample && (
                <Badge variant="warning">{tPort('sampleBadge')}</Badge>
              )}
            </div>

            <h1 className="type-h1 mt-5 max-w-3xl text-foreground">
              {data.title}
            </h1>

            <p className="mt-4 max-w-2xl text-muted">{data.summary}</p>

            {/* Metadata Strip */}
            <div className="mt-8 grid gap-4 border-t border-border pt-6 sm:grid-cols-2 lg:grid-cols-4">
              <div>
                <p className="text-xs text-muted">{tWork('marketLabel')}</p>
                <p className="mt-1 text-sm font-semibold text-foreground">
                  {data.market}
                </p>
              </div>
              <div>
                <p className="text-xs text-muted">{tWork('timelineLabel')}</p>
                <p className="font-numeric mt-1 text-sm font-semibold text-foreground">
                  {data.timeline}
                </p>
              </div>
              <div>
                <p className="text-xs text-muted">{tWork('roleLabel')}</p>
                <p className="mt-1 text-sm font-semibold text-foreground">
                  {data.role}
                </p>
              </div>
              <div>
                <p className="text-xs text-muted">{tWork('yearLabel')}</p>
                <p className="font-numeric mt-1 text-sm font-semibold text-foreground">
                  {project.year}
                </p>
              </div>
            </div>
          </div>
        </Container>
      </Section>

      <Section spacing="md">
        <Container className="space-y-16">
          {/* Gallery */}
          <div>
            <h2 className="type-h2 text-start text-foreground">
              {tWork('galleryTitle')}
            </h2>
            <div className="mt-6">
              <ProjectGallery
                slides={data.gallery}
                prevLabel={tWork('prevSlide')}
                nextLabel={tWork('nextSlide')}
              />
            </div>
          </div>

          {/* Challenge & Solution */}
          <div className="grid gap-6 lg:grid-cols-2">
            <Reveal>
              <Card padding="lg" className="h-full text-start">
                <h2 className="font-heading text-xl font-semibold text-foreground">
                  {tWork('challengeTitle')}
                </h2>
                <p className="mt-3 text-sm text-muted">{data.challenge}</p>
              </Card>
            </Reveal>

            <Reveal delay={0.05}>
              <Card padding="lg" className="h-full text-start">
                <h2 className="font-heading text-xl font-semibold text-foreground">
                  {tWork('solutionTitle')}
                </h2>
                <p className="mt-3 text-sm text-muted">{data.solution}</p>
              </Card>
            </Reveal>
          </div>

          {/* Results with numbers */}
          <div>
            <h2 className="type-h2 text-start text-foreground">
              {tWork('resultsTitle')}
            </h2>
            <div className="mt-6 grid gap-6 sm:grid-cols-3">
              {data.results.map((metric, index) => (
                <Reveal key={metric.label} delay={index * 0.04}>
                  <Card padding="lg" className="h-full text-start">
                    <p className="font-numeric text-3xl font-semibold text-accent sm:text-4xl">
                      {metric.value}
                    </p>
                    <p className="mt-2 text-sm text-muted">{metric.label}</p>
                  </Card>
                </Reveal>
              ))}
            </div>
          </div>

          {/* Tech Stack & Client Quote */}
          <div className="grid gap-6 lg:grid-cols-5">
            <Card padding="lg" className="text-start lg:col-span-2">
              <h2 className="font-heading text-lg font-semibold text-foreground">
                {tWork('techStackTitle')}
              </h2>
              <div className="mt-4 flex flex-wrap gap-2">
                {project.techStack.map((tech) => (
                  <Badge key={tech} variant="primary" className="font-numeric">
                    {tech}
                  </Badge>
                ))}
              </div>
            </Card>

            <Card padding="lg" className="text-start lg:col-span-3">
              <div className="flex items-center gap-2 text-primary">
                <Quote className="h-5 w-5" strokeWidth={1.5} aria-hidden="true" />
                <h2 className="font-heading text-lg font-semibold text-foreground">
                  {tWork('quoteTitle')}
                </h2>
              </div>
              <blockquote className="mt-4 text-base text-foreground">
                “{data.quote.text}”
              </blockquote>
              <div className="mt-5 border-t border-border pt-4">
                <p className="font-heading text-sm font-semibold text-foreground">
                  {data.quote.author}
                </p>
                <p className="text-xs text-muted">
                  {data.quote.role} • {data.quote.location}
                </p>
              </div>
            </Card>
          </div>

          {/* CTA to Calculator */}
          <div className="hero-surface rounded-card border border-border p-8 text-start shadow-card sm:p-12">
            <Badge variant="accent">
              <Sparkles className="h-3.5 w-3.5" strokeWidth={1.5} aria-hidden="true" />
              <span>{tWork('ctaBadge')}</span>
            </Badge>
            <h2 className="type-h2 mt-5 text-foreground">
              {tWork('ctaTitle')}
            </h2>
            <p className="mt-3 max-w-2xl text-muted">{tWork('ctaSubtitle')}</p>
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
                <span>{tWork('ctaCalculator')}</span>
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
                <span>{tWork('ctaContact')}</span>
              </Link>
            </div>
          </div>
        </Container>
      </Section>
    </>
  );
}