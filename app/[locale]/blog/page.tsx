import type { Metadata } from 'next';
import { getTranslations, setRequestLocale } from 'next-intl/server';
import { getAllPosts } from '@/lib/blog';
import { Badge, Container, Section } from '@/components/ui';
import BlogListClient from '@/components/blog/BlogListClient';

type PageProps = {
  params: Promise<{ locale: string }>;
};

export async function generateMetadata({
  params,
}: PageProps): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: 'blogPage' });
  return {
    title: t('title'),
    description: t('subtitle'),
  };
}

export default async function BlogIndexPage({ params }: PageProps) {
  const { locale } = await params;
  setRequestLocale(locale);

  const t = await getTranslations('blogPage');
  const posts = getAllPosts();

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
          <BlogListClient posts={posts} />
        </Container>
      </Section>
    </>
  );
}