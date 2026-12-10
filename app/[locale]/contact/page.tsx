import { Suspense } from 'react';
import type { Metadata } from 'next';
import dynamic from 'next/dynamic';
import { getTranslations, setRequestLocale } from 'next-intl/server';
import { buildLocalizedMetadata } from '@/lib/seo';
import { Badge, Container, Section } from '@/components/ui';

const SmartContactForm = dynamic(
  () => import('@/components/contact/SmartContactForm'),
  {
    loading: () => (
      <div
        aria-busy="true"
        className="mx-auto h-96 max-w-3xl animate-pulse rounded-card border border-border bg-surface p-8"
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
  const t = await getTranslations({ locale, namespace: 'contactPage' });
  return buildLocalizedMetadata({
    locale,
    path: '/contact',
    title: t('title'),
    description: t('subtitle'),
  });
}

export default async function ContactPage({ params }: PageProps) {
  const { locale } = await params;
  setRequestLocale(locale);

  const t = await getTranslations('contactPage');

  return (
    <>
      <Section variant="hero" spacing="md">
        <Container>
          <div className="mx-auto max-w-3xl text-start">
            <Badge variant="primary">{t('eyebrow')}</Badge>
            <h1 className="type-h1 mt-5 text-foreground">{t('title')}</h1>
            <p className="mt-4 max-w-2xl text-muted">{t('subtitle')}</p>
          </div>
        </Container>
      </Section>

      <Section spacing="md">
        <Container>
          <Suspense fallback={null}>
            <SmartContactForm />
          </Suspense>
        </Container>
      </Section>
    </>
  );
}