import type { Metadata } from 'next';
import { AlertTriangle } from 'lucide-react';
import { getTranslations, setRequestLocale } from 'next-intl/server';
import { Badge, Card, Container, Section } from '@/components/ui';

type PageProps = {
  params: Promise<{ locale: string }>;
};

const SECTION_KEYS = ['s1', 's2', 's3', 's4'] as const;

export async function generateMetadata({
  params,
}: PageProps): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: 'privacyPage' });
  return {
    title: t('title'),
  };
}

export default async function PrivacyPage({ params }: PageProps) {
  const { locale } = await params;
  setRequestLocale(locale);

  const t = await getTranslations('privacyPage');

  return (
    <>
      <Section variant="hero" spacing="sm">
        <Container size="narrow">
          <div className="text-start">
            <Badge variant="neutral">{t('eyebrow')}</Badge>
            <h1 className="type-h1 mt-4 text-foreground">{t('title')}</h1>
            <p className="font-numeric mt-2 text-xs text-muted">
              {t('updatedAt')}
            </p>
          </div>
        </Container>
      </Section>

      <Section spacing="md">
        <Container size="narrow" className="space-y-6">
          <div className="flex items-start gap-2.5 rounded-control border border-warning/35 bg-warning/10 p-4 text-start text-sm text-warning">
            <AlertTriangle
              className="mt-0.5 h-4 w-4 shrink-0"
              strokeWidth={1.5}
              aria-hidden="true"
            />
            <p>{t('placeholderNotice')}</p>
          </div>

          <Card padding="lg" className="space-y-6 text-start">
            {SECTION_KEYS.map((key) => (
              <div key={key}>
                <h2 className="font-heading text-lg font-semibold text-foreground">
                  {t(`sections.${key}.title`)}
                </h2>
                <p className="mt-2 text-sm text-muted">
                  {t(`sections.${key}.body`)}
                </p>
              </div>
            ))}
          </Card>
        </Container>
      </Section>
    </>
  );
}