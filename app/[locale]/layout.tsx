import type { Metadata } from 'next';
import {
  IBM_Plex_Sans_Arabic,
  Inter,
  JetBrains_Mono,
  Plus_Jakarta_Sans,
  Readex_Pro,
} from 'next/font/google';
import { notFound } from 'next/navigation';
import { NextIntlClientProvider, hasLocale } from 'next-intl';
import { getTranslations, setRequestLocale } from 'next-intl/server';
import { routing } from '@/lib/i18n/routing';
import { buildLocalizedMetadata, buildOrganizationJsonLd } from '@/lib/seo';
import { getSiteSettings } from '@/lib/supabase-data';
import Header from '@/components/layout/Header';
import Footer from '@/components/layout/Footer';
import WhatsAppFloat from '@/components/layout/WhatsAppFloat';
import JsonLd from '@/components/seo/JsonLd';
import AnalyticsScript from '@/components/analytics/AnalyticsScript';
import '../globals.css';

const readexPro = Readex_Pro({
  subsets: ['arabic', 'latin'],
  weight: ['600', '700'],
  variable: '--font-readex-pro',
  display: 'swap',
});

const ibmPlexArabic = IBM_Plex_Sans_Arabic({
  subsets: ['arabic', 'latin'],
  weight: ['400', '500'],
  variable: '--font-ibm-plex-arabic',
  display: 'swap',
});

const plusJakartaSans = Plus_Jakarta_Sans({
  subsets: ['latin'],
  weight: ['600', '700'],
  variable: '--font-plus-jakarta',
  display: 'swap',
});

const inter = Inter({
  subsets: ['latin'],
  weight: ['400', '500'],
  variable: '--font-inter',
  display: 'swap',
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ['latin'],
  weight: ['400', '500', '600'],
  variable: '--font-jetbrains-mono',
  display: 'swap',
});

type LayoutProps = {
  children: React.ReactNode;
  params: Promise<{ locale: string }>;
};

export function generateStaticParams() {
  return routing.locales.map((locale) => ({ locale }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;

  if (!hasLocale(routing.locales, locale)) {
    return {};
  }

  const isAr = locale !== 'en';
  const defaultTitle = isAr
    ? 'نايف — مصمم ومطور مواقع ويب ومتاجر إلكترونية وتطبيقات وأنظمة برمجية'
    : 'Nayef — Freelance Web Designer, Developer, E-Commerce, Apps & Software Systems';
  const defaultDescription = isAr
    ? 'نايف: برمجة وتطوير ويب، تصميم مواقع ومتاجر إلكترونية سريعة، تطبيقات جوال، وأنظمة برمجية مخصصة لرواد الأعمال والشركات في الخليج والسعودية والإمارات وسوريا والأردن ولبنان.'
    : 'Nayef: Custom web design, fast Next.js web development, e-commerce stores, mobile apps, and software systems for businesses in the Gulf, Syria, Jordan, and Lebanon.';

  const baseMeta = buildLocalizedMetadata({
    locale,
    path: '',
    title: defaultTitle,
    description: defaultDescription,
  });

  return {
    ...baseMeta,
    title: {
      default: defaultTitle,
      template: isAr ? '%s | نايف — تطوير ويب وتطبيقات' : '%s | Nayef — Web & Software',
    },
    verification: {
      google: 'xLI0P9Eq9qZifuGtT34gx_j9RhE7HOXQj6RuY2oHBnw',
    },
  };
}

const themeInitScript = `
  (function () {
    try {
      var saved = localStorage.getItem('site-theme');
      if (saved === 'light' || saved === 'dark') {
        document.documentElement.setAttribute('data-theme', saved);
      }
    } catch (e) {}
  })();
`;

export default async function LocaleLayout({ children, params }: LayoutProps) {
  const { locale } = await params;

  if (!hasLocale(routing.locales, locale)) {
    notFound();
  }

  setRequestLocale(locale);
  const [tAccess, settings] = await Promise.all([
    getTranslations('accessibility'),
    getSiteSettings(),
  ]);

  const dir = locale === 'ar' ? 'rtl' : 'ltr';
  const brandName = locale === 'en' ? settings.name_en : settings.name_ar;
  const fontVariables = [
    readexPro.variable,
    ibmPlexArabic.variable,
    plusJakartaSans.variable,
    inter.variable,
    jetbrainsMono.variable,
  ].join(' ');

  return (
    <html
      lang={locale}
      dir={dir}
      suppressHydrationWarning
      className={fontVariables}
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeInitScript }} />
        <JsonLd data={buildOrganizationJsonLd(locale)} />
      </head>
      <body className="min-h-screen bg-background text-foreground antialiased">
        <NextIntlClientProvider>
          <a
            href="#main-content"
            className="sr-only focus:not-sr-only focus:fixed focus:start-4 focus:top-4 focus:z-50 focus:rounded-control focus:bg-primary focus:px-4 focus:py-2.5 focus:text-sm focus:font-semibold focus:text-primary-fg focus:shadow-card"
          >
            {tAccess('skipToContent')}
          </a>

          <div className="flex min-h-screen flex-col">
            <Header brandName={brandName} />
            <main id="main-content" className="flex-1">
              {children}
            </main>
            <Footer />
          </div>

          <WhatsAppFloat whatsappNumber={settings.whatsapp} />
          <AnalyticsScript />
        </NextIntlClientProvider>
      </body>
    </html>
  );
}