import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { ArrowRight, Calendar, Clock, List } from 'lucide-react';
import { getTranslations, setRequestLocale } from 'next-intl/server';
import { Link } from '@/lib/i18n/navigation';
import { routing } from '@/lib/i18n/routing';
import {
  buildArticleJsonLd,
  buildBreadcrumbJsonLd,
  buildLocalizedMetadata,
} from '@/lib/seo';
import { getAllPosts, getPostBySlug, getRelatedPosts } from '@/lib/blog';
import { Badge, Card, Container, Section } from '@/components/ui';
import MdxRenderer from '@/components/blog/MdxRenderer';
import JsonLd from '@/components/seo/JsonLd';

type PageProps = {
  params: Promise<{ locale: string; slug: string }>;
};

export function generateStaticParams() {
  const posts = getAllPosts();
  return routing.locales.flatMap((locale) =>
    posts.map((post) => ({ locale, slug: post.slug }))
  );
}

export async function generateMetadata({
  params,
}: PageProps): Promise<Metadata> {
  const { locale, slug } = await params;
  const post = getPostBySlug(slug);
  if (!post) return {};

  return buildLocalizedMetadata({
    locale,
    path: `/blog/${slug}`,
    title: post.title,
    description: post.excerpt,
    ogType: 'article',
  });
}

export default async function BlogArticlePage({ params }: PageProps) {
  const { locale, slug } = await params;
  setRequestLocale(locale);

  const post = getPostBySlug(slug);
  if (!post) {
    notFound();
  }

  const t = await getTranslations('blogPage');
  const tNav = await getTranslations('nav');
  const relatedPosts = getRelatedPosts(post.slug, post.tags, 2);
  const articleDir = post.locale === 'ar' ? 'rtl' : 'ltr';

  const articleJsonLd = buildArticleJsonLd({
    locale,
    slug: post.slug,
    title: post.title,
    description: post.excerpt,
    datePublished: post.date,
    tags: post.tags,
  });

  const breadcrumbJsonLd = buildBreadcrumbJsonLd(locale, [
    { name: tNav('home'), path: '' },
    { name: tNav('blog'), path: '/blog' },
    { name: post.title, path: `/blog/${post.slug}` },
  ]);

  return (
    <>
      <JsonLd data={[articleJsonLd, breadcrumbJsonLd]} />

      <Section variant="hero" spacing="md">
        <Container>
          <div className="max-w-3xl text-start">
            <Link
              href="/blog"
              className="inline-flex items-center gap-1.5 text-sm font-medium text-muted hover:text-primary focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
            >
              <ArrowRight
                className="h-4 w-4 rotate-180 rtl:rotate-0"
                strokeWidth={1.5}
                aria-hidden="true"
              />
              <span>{t('backToBlog')}</span>
            </Link>

            <div className="mt-6 flex flex-wrap items-center gap-2.5">
              <Badge variant="primary">{post.category}</Badge>
              <Badge variant="neutral">
                <Calendar className="h-3.5 w-3.5" strokeWidth={1.5} aria-hidden="true" />
                <span className="font-numeric">{post.date}</span>
              </Badge>
              <Badge variant="accent">
                <Clock className="h-3.5 w-3.5" strokeWidth={1.5} aria-hidden="true" />
                <span className="font-numeric">
                  {t('readingTime', { minutes: post.readingTimeMinutes })}
                </span>
              </Badge>
            </div>

            <h1 dir={articleDir} className="type-h1 mt-5 text-foreground">
              {post.title}
            </h1>

            <p dir={articleDir} className="mt-4 text-muted">
              {post.excerpt}
            </p>

            <div className="mt-6 flex flex-wrap gap-2">
              {post.tags.map((tag) => (
                <Badge key={tag} variant="neutral">
                  #{tag}
                </Badge>
              ))}
            </div>
          </div>
        </Container>
      </Section>

      <Section spacing="md">
        <Container>
          <div className="grid gap-10 lg:grid-cols-12 lg:items-start">
            {/* Article Body */}
            <article
              dir={articleDir}
              className="rounded-card border border-border bg-surface p-6 shadow-card sm:p-10 lg:col-span-8"
            >
              <MdxRenderer
                blocks={post.blocks}
                calloutTitle={t('calloutTitle')}
                calloutDesc={t('calloutDesc')}
                calloutButton={t('calloutButton')}
              />
            </article>

            {/* Sticky Table of Contents */}
            <aside className="lg:sticky lg:top-24 lg:col-span-4">
              <Card padding="md" className="text-start">
                <div className="flex items-center gap-2 text-foreground">
                  <List className="h-4 w-4 text-primary" strokeWidth={1.5} aria-hidden="true" />
                  <h2 className="font-heading text-sm font-semibold">
                    {t('tocTitle')}
                  </h2>
                </div>

                <nav aria-label={t('tocTitle')} className="mt-4">
                  <ul dir={articleDir} className="space-y-2 text-sm">
                    {post.toc.map((item) => (
                      <li
                        key={item.id}
                        className={item.level === 3 ? 'ps-4' : ''}
                      >
                        <a
                          href={`#${item.id}`}
                          className="motion-interactive block rounded-control py-1 text-muted hover:text-primary focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
                        >
                          {item.text}
                        </a>
                      </li>
                    ))}
                  </ul>
                </nav>
              </Card>
            </aside>
          </div>

          {/* Related Posts */}
          {relatedPosts.length > 0 && (
            <div className="mt-16 border-t border-border pt-12 text-start">
              <h2 className="type-h2 text-foreground">{t('relatedTitle')}</h2>
              <div className="mt-6 grid gap-6 md:grid-cols-2">
                {relatedPosts.map((rel) => (
                  <Card key={rel.slug} interactive padding="lg">
                    <Badge variant="neutral">{rel.category}</Badge>
                    <h3 className="font-heading mt-4 text-lg font-semibold text-foreground">
                      <Link
                        href={`/blog/${rel.slug}`}
                        className="hover:text-primary"
                      >
                        {rel.title}
                      </Link>
                    </h3>
                    <p className="mt-2 text-sm text-muted">{rel.excerpt}</p>
                    <div className="mt-4">
                      <Link
                        href={`/blog/${rel.slug}`}
                        className="inline-flex items-center gap-1.5 text-sm font-semibold text-primary hover:underline"
                      >
                        <span>{t('readArticle')}</span>
                        <ArrowRight
                          className="h-4 w-4 rtl:rotate-180"
                          strokeWidth={1.5}
                          aria-hidden="true"
                        />
                      </Link>
                    </div>
                  </Card>
                ))}
              </div>
            </div>
          )}
        </Container>
      </Section>
    </>
  );
}