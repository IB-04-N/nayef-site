import type { Metadata } from 'next';
import { getTranslations, setRequestLocale } from 'next-intl/server';
import { Badge, Container, Section } from '@/components/ui';
import ProjectEstimator from '@/components/estimator/ProjectEstimator';

type PageProps = {
  params: Promise<{ locale: string }>;
};

export async function generateMetadata({
  params,
}: PageProps): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: 'estimatorPage' });
  return {
    title: t('title'),
    description: t('subtitle'),
  };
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