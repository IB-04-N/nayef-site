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
  { key: 'web', icon: 'globe', href: '/services#web' },
  { key: 'saas', icon: 'layers', href: '/services#saas' },
  { key: 'mobile', icon: 'smartphone', href: '/services#mobile' },
  { key: 'ecommerce', icon: 'shopping-bag', href: '/services#ecommerce' },
  { key: 'uiux', icon: 'layout', href: '/services#uiux' },
  { key: 'optimization', icon: 'gauge', href: '/services#optimization' },
];

export type FeaturedProjectKey = 'clinic' | 'logistics' | 'fintech';

export interface HomeProjectConfig {
  key: FeaturedProjectKey;
  slug: string;
  accentTone: 'primary' | 'accent';
}

export const FEATURED_PROJECTS: HomeProjectConfig[] = [
  { key: 'clinic', slug: '/portfolio/medical-booking-platform', accentTone: 'accent' },
  { key: 'logistics', slug: '/portfolio/b2b-order-dispatch', accentTone: 'primary' },
  { key: 'fintech', slug: '/portfolio/fintech-sme-dashboard', accentTone: 'accent' },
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