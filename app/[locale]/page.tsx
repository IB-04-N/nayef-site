import { ArrowRight, Palette } from 'lucide-react';
import { getTranslations, setRequestLocale } from 'next-intl/server';
import { Link } from '@/lib/i18n/navigation';
import { Badge, Container, Section, getButtonClasses } from '@/components/ui';

type PageProps = {
  params: Promise<{ locale: string }>;
};

export default async function HomePage({ params }: PageProps) {
  const { locale } = await params;
  setRequestLocale(locale);

  const t = await getTranslations('home');

  return (
    <Section variant="hero" spacing="lg">
      <Container>
        <div className="max-w-3xl text-start">
          <Badge variant="accent">
            <span
              className="h-2 w-2 rounded-full bg-accent"
              aria-hidden="true"
            />
            <span>{t('badge')}</span>
          </Badge>

          <h1 className="type-h1 mt-6 text-foreground">{t('title')}</h1>

          <p className="mt-5 max-w-2xl text-muted">{t('subtitle')}</p>

          <div className="mt-9 flex flex-wrap items-center gap-3">
            <Link
              href="/design-system"
              className={getButtonClasses({ variant: 'primary', size: 'lg' })}
            >
              <Palette className="h-4 w-4" strokeWidth={1.5} aria-hidden="true" />
              <span>{t('designSystemCta')}</span>
              <ArrowRight
                className="h-4 w-4 rtl:rotate-180"
                strokeWidth={1.5}
                aria-hidden="true"
              />
            </Link>

            <Link
              href="/portfolio"
              className={getButtonClasses({ variant: 'secondary', size: 'lg' })}
            >
              {t('secondaryCta')}
            </Link>
          </div>

          <p className="mt-10 border-s-4 border-primary ps-4 text-sm text-muted">
            {t('directionNote')}
          </p>
        </div>
      </Container>
    </Section>
  );
}