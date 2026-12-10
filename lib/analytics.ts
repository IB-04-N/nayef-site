export type AnalyticsEventName =
  | 'calculator_used'
  | 'form_submitted'
  | 'whatsapp_clicked';

declare global {
  interface Window {
    plausible?: (
      eventName: string,
      options?: { props?: Record<string, string | number> }
    ) => void;
    gtag?: (
      command: 'event',
      eventName: string,
      params?: Record<string, string | number>
    ) => void;
  }
}

export function trackEvent(
  eventName: AnalyticsEventName,
  props?: Record<string, string | number>
): void {
  if (typeof window === 'undefined') return;

  try {
    if (typeof window.plausible === 'function') {
      window.plausible(eventName, props ? { props } : undefined);
    }

    if (typeof window.gtag === 'function') {
      window.gtag('event', eventName, props);
    }
  } catch {
    // Never allow blocked analytics scripts to interrupt user interactions
  }
}