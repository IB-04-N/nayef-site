import type { Metadata } from 'next';
import dynamic from 'next/dynamic';
import { getTranslations, setRequestLocale } from 'next-intl/server';
import { buildLocalizedMetadata } from '@/lib/seo';
import { Badge, Container, Section } from '@/components/ui';

const ProjectEstimator = dynamic(
  () => import('@/components/estimator/ProjectEstimator'),
  {
    loading: () => (
      <div
        aria-busy="true"
        className="h-96 w-full animate-pulse rounded-card border border-border bg-surface p-8"
      />
    ),
  }
);

type PageProps = {
  params: Promise<{ locale: string }>;
};

export async function generateMetadata({
  params,
}: PageProps): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: 'estimatorPage' });
  return buildLocalizedMetadata({
    locale,
    path: '/estimate',
    title: t('title'),
    description: t('subtitle'),
  });
}

export default async function EstimatePage({ params }: PageProps) {
  const { locale } = await params;
  setRequestLocale(locale);

  const t = await getTranslations('estimatorPage');

  return (
    <>
      <Section variant="hero" spacing="md">
        <Container>
          <div className="max-w-3xl text-start">
            <Badge variant="primary">{t('eyebrow')}</Badge>
            <h1 className="type-h1 mt-5 text-foreground">{t('title')}</h1>
            <p className="mt-4 max-w-2xl text-muted">{t('subtitle')}</p>
          </div>
        </Container>
      </Section>

      <Section spacing="md">
        <Container>
          <ProjectEstimator />
        </Container>
      </Section>
    </>
  );
}