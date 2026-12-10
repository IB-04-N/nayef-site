'use client';

import { useMemo, useState } from 'react';
import { ArrowRight, Calendar, Clock, Tag } from 'lucide-react';
import { useTranslations } from 'next-intl';
import { Link } from '@/lib/i18n/navigation';
import type { BlogPostSummary } from '@/lib/blog-types';
import { Badge, Button, Card } from '@/components/ui';

export interface BlogListClientProps {
  posts: BlogPostSummary[];
}

export default function BlogListClient({ posts }: BlogListClientProps) {
  const t = useTranslations('blogPage');
  const [selectedTag, setSelectedTag] = useState<string>('all');

  const allTags = useMemo(() => {
    const tagSet = new Set<string>();
    for (const post of posts) {
      for (const tag of post.tags) {
        tagSet.add(tag);
      }
    }
    return Array.from(tagSet);
  }, [posts]);

  const filteredPosts = useMemo(() => {
    if (selectedTag === 'all') return posts;
    return posts.filter((post) => post.tags.includes(selectedTag));
  }, [posts, selectedTag]);

  return (
    <div className="space-y-8">
      {/* Tag Filter Row */}
      <div className="flex flex-wrap items-center gap-2 text-start">
        <span className="me-1 inline-flex items-center gap-1.5 text-xs font-semibold text-muted">
          <Tag className="h-3.5 w-3.5" strokeWidth={1.5} aria-hidden="true" />
          <span>{t('filterTagsLabel')}:</span>
        </span>

        <Button
          variant={selectedTag === 'all' ? 'primary' : 'secondary'}
          size="sm"
          aria-pressed={selectedTag === 'all'}
          onClick={() => setSelectedTag('all')}
        >
          {t('allTags')}
        </Button>

        {allTags.map((tag) => {
          const active = selectedTag === tag;
          return (
            <Button
              key={tag}
              variant={active ? 'primary' : 'secondary'}
              size="sm"
              aria-pressed={active}
              onClick={() => setSelectedTag(tag)}
            >
              {tag}
            </Button>
          );
        })}
      </div>

      {/* Posts Grid */}
      <div className="grid gap-6 md:grid-cols-2">
        {filteredPosts.map((post) => (
          <Card
            key={post.slug}
            interactive
            padding="lg"
            className="flex h-full flex-col text-start"
          >
            <div className="flex flex-wrap items-center justify-between gap-2">
              <Badge variant="primary">{post.category}</Badge>
              <div className="font-numeric flex items-center gap-3 text-xs text-muted">
                <span className="inline-flex items-center gap-1">
                  <Calendar className="h-3.5 w-3.5" strokeWidth={1.5} aria-hidden="true" />
                  {post.date}
                </span>
                <span className="inline-flex items-center gap-1">
                  <Clock className="h-3.5 w-3.5" strokeWidth={1.5} aria-hidden="true" />
                  {t('readingTime', { minutes: post.readingTimeMinutes })}
                </span>
              </div>
            </div>

            <h2 className="font-heading mt-5 text-xl font-semibold text-foreground">
              <Link
                href={`/blog/${post.slug}`}
                className="hover:text-primary focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
              >
                {post.title}
              </Link>
            </h2>

            <p className="mt-2.5 flex-1 text-sm text-muted">{post.excerpt}</p>

            <div className="mt-5 flex flex-wrap gap-1.5">
              {post.tags.map((tag) => (
                <Badge key={tag} variant="neutral">
                  #{tag}
                </Badge>
              ))}
            </div>

            <div className="mt-6 border-t border-border pt-4">
              <Link
                href={`/blog/${post.slug}`}
                className="inline-flex items-center gap-1.5 text-sm font-semibold text-primary hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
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
  );
}