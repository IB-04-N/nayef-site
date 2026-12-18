'use client';

import { useMemo, useState } from 'react';
import { ArrowRight, FilterX } from 'lucide-react';
import { useLocale, useTranslations } from 'next-intl';
import { Link } from '@/lib/i18n/navigation';
import type { Locale } from '@/lib/i18n/routing';
import type { ProjectRecord } from '@/lib/supabase-data';
import { Badge, Button, Card } from '@/components/ui';
import OptimizedImage from '@/components/ui/OptimizedImage';

const TYPE_OPTIONS: Array<'all' | 'website' | 'app' | 'system'> = [
  'all',
  'website',
  'app',
  'system',
];

export interface PortfolioFilterGridProps {
  projects: ProjectRecord[];
}

export default function PortfolioFilterGrid({
  projects,
}: PortfolioFilterGridProps) {
  const locale = (useLocale() === 'en' ? 'en' : 'ar') as Locale;
  const t = useTranslations('portfolioPage');

  const [selectedType, setSelectedType] = useState<
    'all' | 'website' | 'app' | 'system'
  >('all');
  const [selectedSector, setSelectedSector] = useState<string>('all');

  const sectorOptions = useMemo(() => {
    const unique = Array.from(new Set(projects.map((p) => p.sector)));
    return ['all', ...unique];
  }, [projects]);

  const filteredProjects = useMemo(() => {
    return projects.filter((project) => {
      const matchesType =
        selectedType === 'all' || project.type === selectedType;
      const matchesSector =
        selectedSector === 'all' || project.sector === selectedSector;
      return matchesType && matchesSector;
    });
  }, [projects, selectedType, selectedSector]);

  function formatSectorLabel(sector: string): string {
    if (
      sector === 'healthcare' ||
      sector === 'logistics' ||
      sector === 'fintech'
    ) {
      return t(`sectors.${sector}`);
    }
    return sector;
  }

  return (
    <div className="space-y-8">
      {/* Filters */}
      <Card padding="md" className="space-y-5 text-start">
        <div className="flex flex-col gap-5 lg:flex-row lg:items-center lg:justify-between">
          <div>
            <p className="text-xs font-semibold text-muted">
              {t('filterTypeLabel')}
            </p>
            <div className="mt-2.5 flex flex-wrap gap-2">
              {TYPE_OPTIONS.map((typeOpt) => {
                const active = selectedType === typeOpt;
                return (
                  <Button
                    key={typeOpt}
                    variant={active ? 'primary' : 'secondary'}
                    size="sm"
                    aria-pressed={active}
                    onClick={() => setSelectedType(typeOpt)}
                  >
                    {typeOpt === 'all'
                      ? t('allTypes')
                      : t(`types.${typeOpt}`)}
                  </Button>
                );
              })}
            </div>
          </div>

          <div>
            <p className="text-xs font-semibold text-muted">
              {t('filterSectorLabel')}
            </p>
            <div className="mt-2.5 flex flex-wrap gap-2">
              {sectorOptions.map((sectorOpt) => {
                const active = selectedSector === sectorOpt;
                return (
                  <Button
                    key={sectorOpt}
                    variant={active ? 'primary' : 'secondary'}
                    size="sm"
                    aria-pressed={active}
                    onClick={() => setSelectedSector(sectorOpt)}
                  >
                    {sectorOpt === 'all'
                      ? t('allSectors')
                      : formatSectorLabel(sectorOpt)}
                  </Button>
                );
              })}
            </div>
          </div>
        </div>

        <div className="flex items-center justify-between border-t border-border pt-3 text-xs text-muted">
          <span className="font-numeric">
            {t('resultsCount', { count: filteredProjects.length })}
          </span>
          {(selectedType !== 'all' || selectedSector !== 'all') && (
            <button
              type="button"
              onClick={() => {
                setSelectedType('all');
                setSelectedSector('all');
              }}
              className="inline-flex cursor-pointer items-center gap-1.5 font-medium text-primary hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
            >
              <FilterX className="h-3.5 w-3.5" strokeWidth={1.5} aria-hidden="true" />
              <span>{t('resetFilters')}</span>
            </button>
          )}
        </div>
      </Card>

      {/* Grid */}
      {filteredProjects.length === 0 ? (
        <Card padding="lg" className="text-center">
          <h2 className="font-heading text-lg font-semibold text-foreground">
            {t('emptyTitle')}
          </h2>
          <p className="mt-2 text-sm text-muted">{t('emptyDesc')}</p>
          <div className="mt-6">
            <Button
              variant="secondary"
              onClick={() => {
                setSelectedType('all');
                setSelectedSector('all');
              }}
            >
              {t('resetFilters')}
            </Button>
          </div>
        </Card>
      ) : (
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {filteredProjects.map((project, index) => {
            const title =
              locale === 'en' ? project.title_en : project.title_ar;
            const summary =
              locale === 'en' ? project.summary_en : project.summary_ar;
            const results =
              locale === 'en' ? project.results_en : project.results_ar;
            const leadMetric = results?.[0];

            return (
              <Card
                key={project.id}
                interactive
                padding="lg"
                className="flex h-full flex-col text-start"
              >
                {project.cover_url && (
                  <div className="relative mb-5 aspect-[16/9] w-full overflow-hidden rounded-control border border-border bg-background">
                    <OptimizedImage
                      src={project.cover_url}
                      alt={title}
                      fill
                      roundedClassName="rounded-none"
                    />
                  </div>
                )}

                <div className="flex flex-wrap items-center justify-between gap-2">
                  <Badge variant={index % 2 === 0 ? 'accent' : 'primary'}>
                    {t(`types.${project.type}`)} • {formatSectorLabel(project.sector)}
                  </Badge>
                </div>

                <h2 className="font-heading mt-4 text-xl font-semibold text-foreground">
                  {title}
                </h2>

                <p className="mt-2.5 flex-1 text-sm text-muted">{summary}</p>

                <div className="mt-5 flex flex-wrap gap-1.5">
                  {project.tech.slice(0, 3).map((tech) => (
                    <span
                      key={tech}
                      className="font-numeric rounded-control border border-border bg-background px-2.5 py-1 text-xs text-muted"
                    >
                      {tech}
                    </span>
                  ))}
                </div>

                <div className="mt-6 flex items-center justify-between gap-3 border-t border-border pt-4">
                  {leadMetric && (
                    <span className="font-numeric text-xs font-semibold text-accent">
                      {leadMetric.value}
                    </span>
                  )}

                  <Link
                    href={`/work/${project.slug}`}
                    className="inline-flex items-center gap-1.5 text-sm font-semibold text-primary hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
                  >
                    <span>{t('readCaseStudy')}</span>
                    <ArrowRight
                      className="h-4 w-4 rtl:rotate-180"
                      strokeWidth={1.5}
                      aria-hidden="true"
                    />
                  </Link>
                </div>
              </Card>
            );
          })}
        </div>
      )}
    </div>
  );
}