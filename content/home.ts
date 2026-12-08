export type ServiceKey =
  | 'web'
  | 'saas'
  | 'mobile'
  | 'ecommerce'
  | 'uiux'
  | 'optimization';

export type ServiceIconName =
  | 'globe'
  | 'layers'
  | 'smartphone'
  | 'shopping-bag'
  | 'layout'
  | 'gauge';

export interface HomeServiceConfig {
  key: ServiceKey;
  icon: ServiceIconName;
  href: string;
}

export const HOME_SERVICES: HomeServiceConfig[] = [
  { key: 'web', icon: 'globe', href: '/services/web-design' },
  { key: 'saas', icon: 'layers', href: '/services/software-systems' },
  { key: 'mobile', icon: 'smartphone', href: '/services/mobile-apps' },
  { key: 'ecommerce', icon: 'shopping-bag', href: '/services/web-development' },
  { key: 'uiux', icon: 'layout', href: '/services/ui-ux' },
  { key: 'optimization', icon: 'gauge', href: '/services/maintenance-support' },
];

export type FeaturedProjectKey = 'clinic' | 'logistics' | 'fintech';

export interface HomeProjectConfig {
  key: FeaturedProjectKey;
  slug: string;
  accentTone: 'primary' | 'accent';
}

export const FEATURED_PROJECTS: HomeProjectConfig[] = [
  { key: 'clinic', slug: '/work/shifa-medical-booking', accentTone: 'accent' },
  { key: 'logistics', slug: '/work/madar-order-dispatch', accentTone: 'primary' },
  { key: 'fintech', slug: '/work/bayan-sme-finance', accentTone: 'accent' },
];

export type ProcessStepKey = 'discovery' | 'design' | 'build' | 'launch';

export const PROCESS_STEPS: { key: ProcessStepKey }[] = [
  { key: 'discovery' },
  { key: 'design' },
  { key: 'build' },
  { key: 'launch' },
];

export type StatKey = 'projects' | 'experience' | 'speed' | 'delivery';

export const HOME_STATS: { key: StatKey }[] = [
  { key: 'projects' },
  { key: 'experience' },
  { key: 'speed' },
  { key: 'delivery' },
];

export type TestimonialKey = 't1' | 't2' | 't3';

export const HOME_TESTIMONIALS: { key: TestimonialKey; rating: number }[] = [
  { key: 't1', rating: 5 },
  { key: 't2', rating: 5 },
  { key: 't3', rating: 5 },
];