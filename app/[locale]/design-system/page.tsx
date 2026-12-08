import { setRequestLocale } from 'next-intl/server';
import DesignSystemShowcase from '@/components/DesignSystemShowcase';

type PageProps = {
  params: Promise<{ locale: string }>;
};

export default async function DesignSystemPage({ params }: PageProps) {
  const { locale } = await params;
  setRequestLocale(locale);

  return <DesignSystemShowcase />;
}