import { z } from 'zod';

export const CONTACT_SERVICES = [
  'web-design',
  'web-development',
  'mobile-apps',
  'software-systems',
  'ui-ux',
  'maintenance-support',
] as const;

export type ContactServiceType = (typeof CONTACT_SERVICES)[number];

export const CONTACT_COUNTRIES = [
  'sa',
  'ae',
  'kw',
  'qa',
  'bh',
  'om',
  'sy',
  'jo',
  'lb',
  'other',
] as const;

export type ContactCountry = (typeof CONTACT_COUNTRIES)[number];

export const BUDGET_RANGES = [
  'under-2k',
  '2k-5k',
  '5k-10k',
  '10k-plus',
  'not-sure',
] as const;

export const TIMELINE_OPTIONS = [
  'urgent-2-4w',
  'standard-1-2m',
  'flexible-2-3m',
  'from-estimator',
] as const;

export const PREFERRED_CHANNELS = ['whatsapp', 'email', 'call'] as const;
export type PreferredChannel = (typeof PREFERRED_CHANNELS)[number];

export const contactFormSchema = z.object({
  // Step 1: Service + conditional fields per service
  service: z.enum(CONTACT_SERVICES),
  websiteGoal: z.string().trim().max(120).optional().or(z.literal('')),
  mobilePlatforms: z
    .enum(['ios-android', 'ios', 'android'])
    .optional()
    .or(z.literal('')),
  systemUsersScale: z
    .enum(['1-10', '11-50', '50+'])
    .optional()
    .or(z.literal('')),
  uiuxScope: z
    .enum(['new-product', 'redesign', 'design-system'])
    .optional()
    .or(z.literal('')),
  existingUrl: z.string().trim().max(200).optional().or(z.literal('')),

  // Step 2: Scope, budget, timeline, message, and optional calculator JSON
  budgetRange: z.enum(BUDGET_RANGES),
  timeline: z.enum(TIMELINE_OPTIONS),
  message: z.string().trim().min(15).max(2000),
  estimateJson: z.record(z.string(), z.unknown()).nullable().optional(),

  // Step 3: Contact info, preferred channel, Turnstile, language
  name: z.string().trim().min(2).max(100),
  email: z.string().trim().email().max(150),
  phone: z.string().trim().min(7).max(30),
  country: z.enum(CONTACT_COUNTRIES),
  preferredChannel: z.enum(PREFERRED_CHANNELS),
  turnstileToken: z.string().optional().or(z.literal('')),
  language: z.enum(['ar', 'en']).default('ar'),
});

export type ContactFormValues = z.infer<typeof contactFormSchema>;

export function mapEstimatorTypeToService(
  estimatorType: string | null
): ContactServiceType {
  switch (estimatorType) {
    case 'website':
      return 'web-design';
    case 'ecommerce':
      return 'web-development';
    case 'mobile-app':
      return 'mobile-apps';
    case 'web-app':
    case 'software-system':
      return 'software-systems';
    default:
      return 'web-development';
  }
}