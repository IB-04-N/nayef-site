import type { MetadataRoute } from 'next';
import { getSiteUrl } from '@/lib/seo';
import { SERVICES } from '@/content/services';
import { PROJECTS } from '@/content/projects';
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

export default function sitemap(): MetadataRoute.Sitemap {
  const siteUrl = getSiteUrl();
  const now = new Date();

  const servicePaths = SERVICES.map((s) => `/services/${s.slug}`);
  const projectPaths = PROJECTS.map((p) => `/work/${p.slug}`);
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