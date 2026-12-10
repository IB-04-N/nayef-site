import type { Metadata } from 'next';
import type { Locale } from '@/lib/i18n/routing';

export function getSiteUrl(): string {
  const raw = process.env.NEXT_PUBLIC_SITE_URL || 'http://localhost:3000';
  return raw.replace(/\/+$/, '');
}

export interface LocalizedMetadataInput {
  locale: string;
  path?: string;
  title: string;
  description: string;
  ogType?: 'website' | 'article';
  noindex?: boolean;
}

export function buildLocalizedMetadata({
  locale,
  path = '',
  title,
  description,
  ogType = 'website',
  noindex = false,
}: LocalizedMetadataInput): Metadata {
  const siteUrl = getSiteUrl();
  const currentLocale: Locale = locale === 'en' ? 'en' : 'ar';
  const normalizedPath = path
    ? path.startsWith('/')
      ? path
      : `/${path}`
    : '';

  const canonicalUrl = `${siteUrl}/${currentLocale}${normalizedPath}`;
  const arUrl = `${siteUrl}/ar${normalizedPath}`;
  const enUrl = `${siteUrl}/en${normalizedPath}`;
  const ogImageUrl = `${siteUrl}/${currentLocale}/opengraph-image`;
  const siteName = currentLocale === 'ar' ? 'نايف' : 'Nayef';

  return {
    metadataBase: new URL(siteUrl),
    title,
    description,
    alternates: {
      canonical: canonicalUrl,
      languages: {
        ar: arUrl,
        en: enUrl,
        'x-default': arUrl,
      },
    },
    openGraph: {
      title,
      description,
      url: canonicalUrl,
      siteName,
      locale: currentLocale === 'ar' ? 'ar_SA' : 'en_US',
      alternateLocale: currentLocale === 'ar' ? ['en_US'] : ['ar_SA'],
      type: ogType,
      images: [
        {
          url: ogImageUrl,
          width: 1200,
          height: 630,
          alt: title,
        },
      ],
    },
    twitter: {
      card: 'summary_large_image',
      title,
      description,
      images: [ogImageUrl],
    },
    robots: noindex
      ? { index: false, follow: false }
      : { index: true, follow: true },
  };
}

export function buildOrganizationJsonLd(locale: string) {
  const siteUrl = getSiteUrl();
  const isAr = locale !== 'en';

  return {
    '@context': 'https://schema.org',
    '@type': 'ProfessionalService',
    name: isAr ? 'نايف — تصميم وتطوير مواقع وتطبيقات' : 'Nayef — Web, App & Software Design-Development',
    url: `${siteUrl}/${isAr ? 'ar' : 'en'}`,
    logo: `${siteUrl}/icon.svg`,
    description: isAr
      ? 'تصميم وتطوير مواقع ويب وتطبيقات وبرمجيات مخصصة في الخليج وسوريا والأردن ولبنان.'
      : 'Custom web, mobile app, and software design & development across the Gulf, Syria, Jordan, and Lebanon.',
    areaServed: ['SA', 'AE', 'KW', 'QA', 'BH', 'OM', 'SY', 'JO', 'LB'],
    availableLanguage: ['ar', 'en'],
  };
}

export function buildBreadcrumbJsonLd(
  locale: string,
  items: Array<{ name: string; path: string }>
) {
  const siteUrl = getSiteUrl();
  const currentLocale = locale === 'en' ? 'en' : 'ar';

  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: items.map((item, index) => {
      const cleanPath = item.path
        ? item.path.startsWith('/')
          ? item.path
          : `/${item.path}`
        : '';
      return {
        '@type': 'ListItem',
        position: index + 1,
        name: item.name,
        item: `${siteUrl}/${currentLocale}${cleanPath}`,
      };
    }),
  };
}

export function buildServiceJsonLd({
  locale,
  slug,
  title,
  description,
}: {
  locale: string;
  slug: string;
  title: string;
  description: string;
}) {
  const siteUrl = getSiteUrl();
  const currentLocale = locale === 'en' ? 'en' : 'ar';

  return {
    '@context': 'https://schema.org',
    '@type': 'Service',
    name: title,
    description,
    url: `${siteUrl}/${currentLocale}/services/${slug}`,
    provider: {
      '@type': 'ProfessionalService',
      name: currentLocale === 'ar' ? 'نايف' : 'Nayef',
      url: `${siteUrl}/${currentLocale}`,
    },
    areaServed: ['SA', 'AE', 'KW', 'QA', 'BH', 'OM', 'SY', 'JO', 'LB'],
  };
}

export function buildArticleJsonLd({
  locale,
  slug,
  title,
  description,
  datePublished,
  tags,
}: {
  locale: string;
  slug: string;
  title: string;
  description: string;
  datePublished: string;
  tags: string[];
}) {
  const siteUrl = getSiteUrl();
  const currentLocale = locale === 'en' ? 'en' : 'ar';

  return {
    '@context': 'https://schema.org',
    '@type': 'Article',
    headline: title,
    description,
    datePublished,
    dateModified: datePublished,
    inLanguage: 'ar',
    keywords: tags.join(', '),
    mainEntityOfPage: `${siteUrl}/${currentLocale}/blog/${slug}`,
    author: {
      '@type': 'Person',
      name: currentLocale === 'ar' ? 'نايف' : 'Nayef',
      url: `${siteUrl}/${currentLocale}/about`,
    },
  };
}