import { Suspense } from 'react';
import type { Metadata } from 'next';
import dynamic from 'next/dynamic';
import { Mail, MessageCircle, Phone } from 'lucide-react';
import { getTranslations, setRequestLocale } from 'next-intl/server';
import { buildLocalizedMetadata } from '@/lib/seo';
import {
  getSiteSettings,
  getVisibleSocialLinks,
} from '@/lib/supabase-data';
import { Badge, Card, Container, Section } from '@/components/ui';
import SocialIcon from '@/components/layout/SocialIcon';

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

  const [t, tFooter, settings, socialLinks] = await Promise.all([
    getTranslations('contactPage'),
    getTranslations('footer'),
    getSiteSettings(),
    getVisibleSocialLinks(),
  ]);

  const cleanWhatsapp = (
    settings.whatsapp ||
    process.env.NEXT_PUBLIC_WHATSAPP_NUMBER ||
    ''
  ).replace(/\D/g, '');

  return (
    <>
      <Section variant="hero" spacing="md">
        <Container>
          <div className="mx-auto max-w-3xl text-start">
            <Badge variant="primary">{t('eyebrow')}</Badge>
            <h1 className="type-h1 mt-5 text-foreground">{t('title')}</h1>
            <p className="mt-4 max-w-2xl text-muted">{t('subtitle')}</p>

            {/* Direct Contact Info from Supabase */}
            <div className="mt-8 flex flex-wrap items-center gap-3">
              {settings.email && (
                <a
                  href={`mailto:${settings.email}`}
                  className="motion-interactive inline-flex items-center gap-2 rounded-control border border-border bg-surface px-3.5 py-2 text-xs font-medium text-foreground shadow-soft hover:border-primary"
                >
                  <Mail className="h-4 w-4 text-primary" strokeWidth={1.5} aria-hidden="true" />
                  <span className="font-numeric">{settings.email}</span>
                </a>
              )}

              {settings.phone && (
                <a
                  href={`tel:${settings.phone}`}
                  className="motion-interactive inline-flex items-center gap-2 rounded-control border border-border bg-surface px-3.5 py-2 text-xs font-medium text-foreground shadow-soft hover:border-primary"
                >
                  <Phone className="h-4 w-4 text-primary" strokeWidth={1.5} aria-hidden="true" />
                  <span className="font-numeric" dir="ltr">
                    {settings.phone}
                  </span>
                </a>
              )}

              {cleanWhatsapp && (
                <a
                  href={`https://wa.me/${cleanWhatsapp}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="motion-interactive inline-flex items-center gap-2 rounded-control border border-accent/35 bg-accent/10 px-3.5 py-2 text-xs font-medium text-accent hover:opacity-90"
                >
                  <MessageCircle className="h-4 w-4" strokeWidth={1.5} aria-hidden="true" />
                  <span>{tFooter('whatsappLabel')}</span>
                </a>
              )}

              {socialLinks.map((item) => (
                <a
                  key={item.id}
                  href={item.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={item.platform}
                  title={item.platform}
                  className="motion-interactive inline-flex h-9 w-9 items-center justify-center rounded-control border border-border bg-surface text-muted shadow-soft hover:border-primary hover:text-primary"
                >
                  <SocialIcon platform={item.platform} />
                </a>
              ))}
            </div>
          </div>
        </Container>
      </Section>

      <Section spacing="md">
        <Container>
          <Suspense
            fallback={
              <Card padding="lg" className="mx-auto h-72 max-w-3xl animate-pulse" />
            }
          >
            <SmartContactForm />
          </Suspense>
        </Container>
      </Section>
    </>
  );
}