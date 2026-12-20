import type { Metadata } from 'next';
import type { Locale } from '@/lib/i18n/routing';

export const SEO_KEYWORDS: Record<Locale, string[]> = {
  ar: [
    'نايف',
    'نايف لتصميم وتطوير المواقع',
    'برمجة',
    'تطوير ويب',
    'تطوير',
    'ويب',
    'موقع',
    'مواقع',
    'مصمم',
    'مصمم مواقع',
    'تصميم مواقع',
    'تصميم وتطوير مواقع',
    'برمجة مواقع',
    'إنشاء موقع إلكتروني',
    'انشاء موقع الكتروني',
    'متجر إلكتروني',
    'متجر الكتروني',
    'تصميم متجر إلكتروني',
    'برمجة متجر الكتروني',
    'نظام',
    'أنظمة برمجية',
    'تطوير أنظمة',
    'نظام إدارة',
    'لوحة تحكم',
    'تطبيق',
    'تطبيقات',
    'برمجة تطبيقات',
    'تطوير تطبيقات جوال',
    'تطبيقات iOS و Android',
    'تصميم واجهات المستخدم',
    'تصميم UI/UX',
    'مطور مواقع مستقل',
    'مبرمج فريلانس',
    'تطوير Next.js',
    'تحسين محركات البحث SEO',
    'تحسين سرعة المواقع',
    'منصة SaaS',
    'تصميم مواقع السعودية',
    'تصميم مواقع الرياض',
    'تصميم مواقع الإمارات',
    'تصميم مواقع دبي',
    'تصميم مواقع الكويت',
    'تصميم مواقع قطر',
    'تصميم مواقع الأردن',
    'تصميم مواقع سوريا',
    'تصميم مواقع لبنان',
  ],
  en: [
    'Nayef',
    'Nayef web developer',
    'web design',
    'web development',
    'website design',
    'custom website',
    'e-commerce store',
    'online store development',
    'software systems',
    'custom software',
    'mobile app development',
    'iOS and Android apps',
    'UI/UX designer',
    'design system',
    'freelance full-stack developer',
    'Next.js developer',
    'TypeScript developer',
    'Tailwind CSS',
    'SaaS platform development',
    'Arabic RTL website design',
    'bilingual website Arabic English',
    'web developer Saudi Arabia',
    'web developer Riyadh',
    'web developer UAE Dubai',
    'web developer Jordan Amman',
    'web developer Syria',
    'web developer Lebanon Beirut',
    'Middle East freelance developer',
  ],
};

export function getSiteUrl(): string {
  const raw = process.env.NEXT_PUBLIC_SITE_URL || 'http://localhost:3000';
  return raw.replace(/\/+$/, '');
}

export interface LocalizedMetadataInput {
  locale: string;
  path?: string;
  title: string;
  description: string;
  keywords?: string[];
  ogType?: 'website' | 'article';
  noindex?: boolean;
}

export function buildLocalizedMetadata({
  locale,
  path = '',
  title,
  description,
  keywords = [],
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
  const mergedKeywords = Array.from(
    new Set([...keywords, ...SEO_KEYWORDS[currentLocale]])
  );

  return {
    metadataBase: new URL(siteUrl),
    title,
    description,
    keywords: mergedKeywords,
    authors: [{ name: siteName, url: `${siteUrl}/${currentLocale}` }],
    creator: siteName,
    publisher: siteName,
    category: 'technology',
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
      : {
          index: true,
          follow: true,
          googleBot: {
            index: true,
            follow: true,
            'max-image-preview': 'large',
            'max-snippet': -1,
            'max-video-preview': -1,
          },
        },
  };
}

export function buildOrganizationJsonLd(locale: string, socialUrls: string[] = []) {
  const siteUrl = getSiteUrl();
  const isAr = locale !== 'en';

  return {
    '@context': 'https://schema.org',
    '@type': 'ProfessionalService',
    name: isAr
      ? 'نايف — تصميم وتطوير مواقع ومتاجر إلكترونية وتطبيقات وأنظمة برمجية'
      : 'Nayef — Web Design, Web Development, E-Commerce, Mobile Apps & Software Systems',
    alternateName: ['نايف', 'Nayef', 'نايف برمجة وتطوير ويب'],
    url: `${siteUrl}/${isAr ? 'ar' : 'en'}`,
    logo: `${siteUrl}/icon.svg`,
    image: `${siteUrl}/${isAr ? 'ar' : 'en'}/opengraph-image`,
    sameAs: socialUrls,
    description: isAr
      ? 'نايف: مصمم ومطور مواقع ويب ومتاجر إلكترونية وتطبيقات جوال وأنظمة برمجية مخصصة للشركات ورواد الأعمال في الخليج، السعودية، الإمارات، سوريا، الأردن، ولبنان.'
      : 'Nayef: Freelance web designer and full-stack software developer building fast websites, e-commerce stores, mobile apps, and custom systems across the Gulf, Syria, Jordan, and Lebanon.',
    knowsAbout: isAr
      ? [
          'برمجة وتطوير ويب',
          'تصميم مواقع إلكترونية',
          'تطوير متاجر إلكترونية',
          'تطوير تطبيقات الجوال',
          'بناء أنظمة برمجية و SaaS',
          'تصميم واجهات المستخدم UI/UX',
          'تحسين محركات البحث SEO',
        ]
      : [
          'Web Design',
          'Web Development',
          'E-Commerce Development',
          'Mobile App Development',
          'Custom Software Systems & SaaS',
          'UI/UX Design',
          'SEO & Web Performance',
        ],
    areaServed: [
      { '@type': 'Country', name: 'Saudi Arabia' },
      { '@type': 'Country', name: 'United Arab Emirates' },
      { '@type': 'Country', name: 'Kuwait' },
      { '@type': 'Country', name: 'Qatar' },
      { '@type': 'Country', name: 'Bahrain' },
      { '@type': 'Country', name: 'Oman' },
      { '@type': 'Country', name: 'Syria' },
      { '@type': 'Country', name: 'Jordan' },
      { '@type': 'Country', name: 'Lebanon' },
    ],
    availableLanguage: ['Arabic', 'English'],
    hasOfferCatalog: {
      '@type': 'OfferCatalog',
      name: isAr ? 'خدمات التصميم والبرمجة' : 'Design & Development Services',
      itemListElement: [
        {
          '@type': 'Offer',
          itemOffered: {
            '@type': 'Service',
            name: isAr ? 'تصميم مواقع إلكترونية' : 'Web Design',
          },
        },
        {
          '@type': 'Offer',
          itemOffered: {
            '@type': 'Service',
            name: isAr ? 'تطوير ويب ومتاجر إلكترونية' : 'Web & E-Commerce Development',
          },
        },
        {
          '@type': 'Offer',
          itemOffered: {
            '@type': 'Service',
            name: isAr ? 'برمجة تطبيقات الجوال' : 'Mobile Apps Development',
          },
        },
        {
          '@type': 'Offer',
          itemOffered: {
            '@type': 'Service',
            name: isAr ? 'تطوير أنظمة برمجية و SaaS' : 'Software Systems & SaaS',
          },
        },
        {
          '@type': 'Offer',
          itemOffered: {
            '@type': 'Service',
            name: isAr ? 'تصميم UI/UX وأنظمة التصميم' : 'UI/UX & Design Systems',
          },
        },
        {
          '@type': 'Offer',
          itemOffered: {
            '@type': 'Service',
            name: isAr ? 'صيانة وتحسين سرعة المواقع' : 'Maintenance & Speed Optimization',
          },
        },
      ],
    },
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
    serviceType: title,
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