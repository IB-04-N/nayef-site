'use client';

import { MessageCircle } from 'lucide-react';
import { useLocale, useTranslations } from 'next-intl';
import { trackEvent } from '@/lib/analytics';

export interface WhatsAppFloatProps {
  whatsappNumber?: string | null;
}

export default function WhatsAppFloat({ whatsappNumber }: WhatsAppFloatProps) {
  const locale = useLocale();
  const t = useTranslations('whatsapp');
  const rawNumber =
    whatsappNumber || process.env.NEXT_PUBLIC_WHATSAPP_NUMBER || '';
  const cleanNumber = rawNumber.replace(/\D/g, '');

  if (!cleanNumber) {
    return null;
  }

  const href = `https://wa.me/${cleanNumber}?text=${encodeURIComponent(
    t('prefill')
  )}`;

  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={t('label')}
      title={t('tooltip')}
      onClick={() => trackEvent('whatsapp_clicked', { locale })}
      className="motion-interactive fixed end-5 bottom-5 z-40 inline-flex h-13 w-13 items-center justify-center rounded-badge bg-accent text-accent-fg shadow-card hover:-translate-y-0.5 hover:opacity-95 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary active:scale-[0.98] motion-reduce:hover:translate-y-0 sm:end-6 sm:bottom-6 sm:h-14 sm:w-14"
    >
      <MessageCircle className="h-6 w-6" strokeWidth={1.5} aria-hidden="true" />
    </a>
  );
}