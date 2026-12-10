import { describe, expect, it } from 'vitest';
import {
  contactFormSchema,
  mapEstimatorTypeToService,
} from '../contact-schema';

const VALID_CONTACT_PAYLOAD = {
  service: 'web-development' as const,
  websiteGoal: 'زيادة طلبات العملاء عبر الموقع',
  existingUrl: 'https://example.com',
  budgetRange: '2k-5k' as const,
  timeline: 'standard-1-2m' as const,
  message: 'نحتاج تطوير موقع سريع ثنائي اللغة للشركة مع لوحة تحكم بسيطة.',
  name: 'طارق المنصور',
  email: 'tariq@example.com',
  phone: '+966501234567',
  country: 'sa' as const,
  preferredChannel: 'whatsapp' as const,
  turnstileToken: '',
  language: 'ar' as const,
};

describe('contactFormSchema', () => {
  it('accepts a valid bilingual contact submission', () => {
    const parsed = contactFormSchema.safeParse(VALID_CONTACT_PAYLOAD);
    expect(parsed.success).toBe(true);
  });

  it('rejects an invalid email address', () => {
    const parsed = contactFormSchema.safeParse({
      ...VALID_CONTACT_PAYLOAD,
      email: 'not-an-email',
    });
    expect(parsed.success).toBe(false);
  });

  it('rejects a project brief shorter than 15 characters', () => {
    const parsed = contactFormSchema.safeParse({
      ...VALID_CONTACT_PAYLOAD,
      message: 'مرحبا',
    });
    expect(parsed.success).toBe(false);
  });

  it('rejects unsupported preferred contact channels', () => {
    const parsed = contactFormSchema.safeParse({
      ...VALID_CONTACT_PAYLOAD,
      preferredChannel: 'telegram',
    });
    expect(parsed.success).toBe(false);
  });
});

describe('mapEstimatorTypeToService', () => {
  it('maps estimator project types to matching contact services', () => {
    expect(mapEstimatorTypeToService('website')).toBe('web-design');
    expect(mapEstimatorTypeToService('ecommerce')).toBe('web-development');
    expect(mapEstimatorTypeToService('mobile-app')).toBe('mobile-apps');
    expect(mapEstimatorTypeToService('web-app')).toBe('software-systems');
    expect(mapEstimatorTypeToService('software-system')).toBe(
      'software-systems'
    );
    expect(mapEstimatorTypeToService(null)).toBe('web-development');
  });
});