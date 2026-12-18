import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import {
  ArrowRight,
  Calculator,
  ExternalLink,
  Sparkles,
} from 'lucide-react';
import { getTranslations, setRequestLocale } from 'next-intl/server';
import { Link } from '@/lib/i18n/navigation';
import type { Locale } from '@/lib/i18n/routing';
import { buildBreadcrumbJsonLd, buildLocalizedMetadata } from '@/lib/seo';
import { getProjectBySlugFromDb } from '@/lib/supabase-data';
import {
  Badge,
  Card,
  Container,
  Section,
  getButtonClasses,
} from '@/components/ui';
import Reveal from '@/components/motion/Reveal';
import ProjectGallery, {
  type GalleryImageSlide,
} from '@/components/portfolio/ProjectGallery';
import JsonLd from '@/components/seo/JsonLd';

export const dynamic = 'force-dynamic';

type PageProps = {
  params: Promise<{ locale: string; slug: string }>;
};

export async function generateMetadata({
  params,
}: PageProps): Promise<Metadata> {
  const { locale, slug } = await params;
  const project = await getProjectBySlugFromDb(slug);
  if (!project) return {};

  const currentLocale: Locale = locale === 'en' ? 'en' : 'ar';
  const title =
    currentLocale === 'en' ? project.title_en : project.title_ar;
  const summary =
    currentLocale === 'en' ? project.summary_en : project.summary_ar;

  return buildLocalizedMetadata({
    locale,
    path: `/work/${slug}`,
    title,
    description: summary,
  });
}

export default async function CaseStudyPage({ params }: PageProps) {
  const { locale, slug } = await params;
  setRequestLocale(locale);

  const project = await getProjectBySlugFromDb(slug);
  if (!project) {
    notFound();
  }

  const currentLocale: Locale = locale === 'en' ? 'en' : 'ar';
  const title =
    currentLocale === 'en' ? project.title_en : project.title_ar;
  const summary =
    currentLocale === 'en' ? project.summary_en : project.summary_ar;
  const challenge =
    currentLocale === 'en' ? project.challenge_en : project.challenge_ar;
  const solution =
    currentLocale === 'en' ? project.solution_en : project.solution_ar;
  const results =
    currentLocale === 'en' ? project.results_en : project.results_ar;
  const market =
    currentLocale === 'en' ? project.market_en : project.market_ar;
  const timeline =
    currentLocale === 'en' ? project.timeline_en : project.timeline_ar;
  const role = currentLocale === 'en' ? project.role_en : project.role_ar;

  const [tWork, tPort, tNav] = await Promise.all([
    getTranslations('workPage'),
    getTranslations('portfolioPage'),
    getTranslations('nav'),
  ]);

  const imageUrls = [
    ...(project.cover_url ? [project.cover_url] : []),
    ...(project.gallery ?? []),
  ];

  const slides: GalleryImageSlide[] =
    imageUrls.length > 0
      ? imageUrls.map((url, idx) => ({
          id: `img-${idx}`,
          imageUrl: url,
          title: `${title} — ${idx + 1}`,
        }))
      : [
          {
            id: 'preview-1',
            layout: 'dashboard',
            title: title,
            caption: summary,
          },
          {
            id: 'preview-2',
            layout: 'analytics',
            title: tWork('resultsTitle'),
          },
          {
            id: 'preview-3',
            layout: 'mobile',
            title: tWork('galleryTitle'),
          },
        ];

  const breadcrumbJsonLd = buildBreadcrumbJsonLd(locale, [
    { name: tNav('home'), path: '' },
    { name: tNav('portfolio'), path: '/portfolio' },
    { name: title, path: `/work/${slug}` },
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

            <div className="mt-6 flex flex-wrap items-center gap-2.5">
              <Badge variant="accent">
                {tPort(`types.${project.type}`)} • {project.sector}
              </Badge>
              {project.live_url && (
                <a
                  href={project.live_url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-badge border border-primary/30 bg-primary/10 px-3 py-1 text-xs font-semibold text-primary hover:opacity-85"
                >
                  <span>Live URL</span>
                  <ExternalLink className="h-3 w-3" strokeWidth={1.5} aria-hidden="true" />
                </a>
              )}
            </div>

            <h1 className="type-h1 mt-5 max-w-3xl text-foreground">{title}</h1>

            <p className="mt-4 max-w-2xl text-muted">{summary}</p>

            {/* Metadata Strip */}
            <div className="mt-8 grid gap-4 border-t border-border pt-6 sm:grid-cols-2 lg:grid-cols-4">
              {market && (
                <div>
                  <p className="text-xs text-muted">{tWork('marketLabel')}</p>
                  <p className="mt-1 text-sm font-semibold text-foreground">
                    {market}
                  </p>
                </div>
              )}
              {timeline && (
                <div>
                  <p className="text-xs text-muted">{tWork('timelineLabel')}</p>
                  <p className="font-numeric mt-1 text-sm font-semibold text-foreground">
                    {timeline}
                  </p>
                </div>
              )}
              {role && (
                <div>
                  <p className="text-xs text-muted">{tWork('roleLabel')}</p>
                  <p className="mt-1 text-sm font-semibold text-foreground">
                    {role}
                  </p>
                </div>
              )}
              {project.year && (
                <div>
                  <p className="text-xs text-muted">{tWork('yearLabel')}</p>
                  <p className="font-numeric mt-1 text-sm font-semibold text-foreground">
                    {project.year}
                  </p>
                </div>
              )}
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
                slides={slides}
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
                <p className="mt-3 text-sm text-muted">{challenge}</p>
              </Card>
            </Reveal>

            <Reveal delay={0.05}>
              <Card padding="lg" className="h-full text-start">
                <h2 className="font-heading text-xl font-semibold text-foreground">
                  {tWork('solutionTitle')}
                </h2>
                <p className="mt-3 text-sm text-muted">{solution}</p>
              </Card>
            </Reveal>
          </div>

          {/* Results */}
          {results && results.length > 0 && (
            <div>
              <h2 className="type-h2 text-start text-foreground">
                {tWork('resultsTitle')}
              </h2>
              <div className="mt-6 grid gap-6 sm:grid-cols-3">
                {results.map((metric, index) => (
                  <Reveal key={`${metric.label}-${index}`} delay={index * 0.04}>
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
          )}

          {/* Tech Stack */}
          {project.tech && project.tech.length > 0 && (
            <Card padding="lg" className="text-start">
              <h2 className="font-heading text-lg font-semibold text-foreground">
                {tWork('techStackTitle')}
              </h2>
              <div className="mt-4 flex flex-wrap gap-2">
                {project.tech.map((tech) => (
                  <Badge key={tech} variant="primary" className="font-numeric">
                    {tech}
                  </Badge>
                ))}
              </div>
            </Card>
          )}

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