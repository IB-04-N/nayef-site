import type { MetadataRoute } from 'next';
import { getSiteUrl } from '@/lib/seo';
import { SERVICES } from '@/content/services';
import { getPublishedProjects } from '@/lib/supabase-data';
import { getAllPosts } from '@/lib/blog';

const STATIC_PATHS = [
  '',
  '/services',
  '/portfolio',
  '/estimate',
  '/blog',
  '/about',
  '/contact',
  '/privacy',
  '/terms',
];

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const siteUrl = getSiteUrl();
  const now = new Date();

  const projects = await getPublishedProjects();
  const servicePaths = SERVICES.map((s) => `/services/${s.slug}`);
  const projectPaths = projects.map((p) => `/work/${p.slug}`);
  const blogPaths = getAllPosts().map((post) => `/blog/${post.slug}`);

  const allPaths = [
    ...STATIC_PATHS,
    ...servicePaths,
    ...projectPaths,
    ...blogPaths,
  ];

  return allPaths.flatMap((routePath) => {
    const arUrl = `${siteUrl}/ar${routePath}`;
    const enUrl = `${siteUrl}/en${routePath}`;
    const priority = routePath === '' ? 1.0 : 0.8;

    return [
      {
        url: arUrl,
        lastModified: now,
        changeFrequency: 'weekly' as const,
        priority,
        alternates: {
          languages: {
            ar: arUrl,
            en: enUrl,
          },
        },
      },
      {
        url: enUrl,
        lastModified: now,
        changeFrequency: 'weekly' as const,
        priority: routePath === '' ? 0.9 : 0.7,
        alternates: {
          languages: {
            ar: arUrl,
            en: enUrl,
          },
        },
      },
    ];
  });
}