import { ArrowRight, Code2 } from 'lucide-react';
import { getTranslations, setRequestLocale } from 'next-intl/server';
import LanguageSwitcher from '@/components/LanguageSwitcher';

type PageProps = {
  params: Promise<{ locale: string }>;
};

export default async function HomePage({ params }: PageProps) {
  const { locale } = await params;
  setRequestLocale(locale);

  const t = await getTranslations('home');
  const tNav = await getTranslations('nav');

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900">
      <header className="border-b border-slate-200 bg-white">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-4 sm:px-6">
          <div className="flex items-center">
            <span className="me-2.5 inline-flex h-9 w-9 items-center justify-center rounded-lg bg-slate-900 text-white">
              <Code2 className="h-5 w-5" aria-hidden="true" />
            </span>
            <span className="text-base font-bold tracking-tight text-slate-900">
              {tNav('home')}
            </span>
          </div>

          <LanguageSwitcher />
        </div>
      </header>

      <main className="mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-24">
        <div className="max-w-2xl text-start">
          <p className="inline-flex items-center rounded-full border border-emerald-200 bg-emerald-50 ps-3 pe-3.5 py-1 text-sm font-medium text-emerald-800">
            <span
              className="me-2 h-2 w-2 rounded-full bg-emerald-600"
              aria-hidden="true"
            />
            {t('badge')}
          </p>

          <h1 className="mt-6 text-3xl font-bold leading-tight text-slate-900 sm:text-5xl">
            {t('title')}
          </h1>

          <p className="mt-4 text-base leading-relaxed text-slate-600 sm:text-lg">
            {t('subtitle')}
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-3">
            <a
              href="#estimator"
              className="inline-flex items-center justify-center rounded-lg bg-slate-900 ps-5 pe-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-slate-800 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-slate-900"
            >
              <span>{t('primaryCta')}</span>
              <ArrowRight
                className="ms-2 h-4 w-4 rtl:rotate-180"
                aria-hidden="true"
              />
            </a>

            <a
              href="#portfolio"
              className="inline-flex items-center justify-center rounded-lg border border-slate-300 bg-white ps-5 pe-5 py-3 text-sm font-semibold text-slate-900 transition-colors hover:bg-slate-100 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-slate-900"
            >
              {t('secondaryCta')}
            </a>
          </div>

          <p className="mt-8 border-s-4 border-slate-900 ps-4 text-sm text-slate-600">
            {t('directionNote')}
          </p>
        </div>
      </main>
    </div>
  );
}