export type EstimatorProjectType =
  | 'website'
  | 'ecommerce'
  | 'web-app'
  | 'mobile-app'
  | 'software-system';

export type EstimatorFeatureId =
  | 'payments'
  | 'adminDashboard'
  | 'multiLanguage'
  | 'apiIntegrations'
  | 'notifications'
  | 'reports';

export type EstimatorDesignStatus = 'ready' | 'partial' | 'none';

export type EstimatorUrgency = 'flexible' | 'standard' | 'urgent';

export interface ProjectTypeConfig {
  id: EstimatorProjectType;
  baseWeeks: number;
  complexityFactor: number;
  includedPages: number;
  daysPerExtraPage: number;
}

export interface FeatureConfig {
  id: EstimatorFeatureId;
  extraDays: number;
}

export interface DesignStatusConfig {
  id: EstimatorDesignStatus;
  extraDays: number;
  complexityBonus: number;
}

export interface UrgencyConfig {
  id: EstimatorUrgency;
  factor: number;
}

export const ESTIMATOR_CONFIG = {
  workDaysPerWeek: 5,
  minPages: 1,
  maxPages: 40,
  defaultPages: 6,
  rangeLowMultiplier: 0.88,
  rangeHighMultiplier: 1.22,
  minRangeWeeks: 1,

  projectTypes: {
    website: {
      id: 'website',
      baseWeeks: 2,
      complexityFactor: 1.0,
      includedPages: 5,
      daysPerExtraPage: 0.6,
    },
    ecommerce: {
      id: 'ecommerce',
      baseWeeks: 4,
      complexityFactor: 1.15,
      includedPages: 8,
      daysPerExtraPage: 0.8,
    },
    'web-app': {
      id: 'web-app',
      baseWeeks: 5,
      complexityFactor: 1.25,
      includedPages: 10,
      daysPerExtraPage: 1.0,
    },
    'mobile-app': {
      id: 'mobile-app',
      baseWeeks: 6,
      complexityFactor: 1.3,
      includedPages: 12,
      daysPerExtraPage: 1.0,
    },
    'software-system': {
      id: 'software-system',
      baseWeeks: 6,
      complexityFactor: 1.35,
      includedPages: 12,
      daysPerExtraPage: 1.1,
    },
  } satisfies Record<EstimatorProjectType, ProjectTypeConfig>,

  features: {
    payments: { id: 'payments', extraDays: 4 },
    adminDashboard: { id: 'adminDashboard', extraDays: 5 },
    multiLanguage: { id: 'multiLanguage', extraDays: 3 },
    apiIntegrations: { id: 'apiIntegrations', extraDays: 4 },
    notifications: { id: 'notifications', extraDays: 3 },
    reports: { id: 'reports', extraDays: 4 },
  } satisfies Record<EstimatorFeatureId, FeatureConfig>,

  designStatus: {
    ready: { id: 'ready', extraDays: 0, complexityBonus: 0 },
    partial: { id: 'partial', extraDays: 3, complexityBonus: 0.05 },
    none: { id: 'none', extraDays: 6, complexityBonus: 0.1 },
  } satisfies Record<EstimatorDesignStatus, DesignStatusConfig>,

  urgency: {
    flexible: { id: 'flexible', factor: 1.15 },
    standard: { id: 'standard', factor: 1.0 },
    urgent: { id: 'urgent', factor: 0.85 },
  } satisfies Record<EstimatorUrgency, UrgencyConfig>,
} as const;

export const PROJECT_TYPE_LIST = Object.values(ESTIMATOR_CONFIG.projectTypes);
export const FEATURE_LIST = Object.values(ESTIMATOR_CONFIG.features);
export const DESIGN_STATUS_LIST = Object.values(ESTIMATOR_CONFIG.designStatus);
export const URGENCY_LIST = Object.values(ESTIMATOR_CONFIG.urgency);