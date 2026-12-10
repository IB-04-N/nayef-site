import {
  ESTIMATOR_CONFIG,
  type EstimatorDesignStatus,
  type EstimatorFeatureId,
  type EstimatorProjectType,
  type EstimatorUrgency,
} from './estimator-config';

export interface EstimatorInput {
  projectType: EstimatorProjectType;
  pages: number;
  features: EstimatorFeatureId[];
  designStatus: EstimatorDesignStatus;
  urgency: EstimatorUrgency;
}

export interface EstimatorBreakdown {
  baseDays: number;
  pagesDays: number;
  featuresDays: number;
  designDays: number;
  rawDays: number;
}

export interface EstimatorResult {
  minWeeks: number;
  maxWeeks: number;
  estimatedDays: number;
  complexityMultiplier: number;
  urgencyMultiplier: number;
  breakdown: EstimatorBreakdown;
}

export const ESTIMATE_PREFILL_STORAGE_KEY = 'nayef-estimate-prefill';

export interface EstimatePrefillPayload {
  input: EstimatorInput;
  result: EstimatorResult;
  email?: string;
  phone?: string;
  createdAt: string;
}

export function clampPages(pages: number): number {
  if (!Number.isFinite(pages)) return ESTIMATOR_CONFIG.defaultPages;
  return Math.min(
    ESTIMATOR_CONFIG.maxPages,
    Math.max(ESTIMATOR_CONFIG.minPages, Math.round(pages))
  );
}

export function calculateProjectDuration(
  input: EstimatorInput
): EstimatorResult {
  const projectConfig = ESTIMATOR_CONFIG.projectTypes[input.projectType];
  const designConfig = ESTIMATOR_CONFIG.designStatus[input.designStatus];
  const urgencyConfig = ESTIMATOR_CONFIG.urgency[input.urgency];

  const safePages = clampPages(input.pages);
  const uniqueFeatures = Array.from(new Set(input.features));

  const baseDays =
    projectConfig.baseWeeks * ESTIMATOR_CONFIG.workDaysPerWeek;

  const extraPages = Math.max(0, safePages - projectConfig.includedPages);
  const pagesDays = extraPages * projectConfig.daysPerExtraPage;

  const featuresDays = uniqueFeatures.reduce((total, featureId) => {
    const feature = ESTIMATOR_CONFIG.features[featureId];
    return total + (feature ? feature.extraDays : 0);
  }, 0);

  const designDays = designConfig.extraDays;
  const rawDays = baseDays + pagesDays + featuresDays + designDays;

  const complexityMultiplier = Number(
    (projectConfig.complexityFactor + designConfig.complexityBonus).toFixed(2)
  );
  const urgencyMultiplier = urgencyConfig.factor;

  const adjustedDays = rawDays * complexityMultiplier * urgencyMultiplier;
  const adjustedWeeks = adjustedDays / ESTIMATOR_CONFIG.workDaysPerWeek;

  const minWeeks = Math.max(
    ESTIMATOR_CONFIG.minRangeWeeks,
    Math.floor(adjustedWeeks * ESTIMATOR_CONFIG.rangeLowMultiplier)
  );
  const maxWeeks = Math.max(
    minWeeks + 1,
    Math.ceil(adjustedWeeks * ESTIMATOR_CONFIG.rangeHighMultiplier)
  );

  return {
    minWeeks,
    maxWeeks,
    estimatedDays: Math.max(
      ESTIMATOR_CONFIG.workDaysPerWeek,
      Math.round(adjustedDays)
    ),
    complexityMultiplier,
    urgencyMultiplier,
    breakdown: {
      baseDays: Math.round(baseDays),
      pagesDays: Math.round(pagesDays),
      featuresDays: Math.round(featuresDays),
      designDays: Math.round(designDays),
      rawDays: Math.round(rawDays),
    },
  };
}

export function buildContactEstimateQuery(payload: EstimatePrefillPayload): string {
  const params = new URLSearchParams();
  params.set('source', 'estimate');
  params.set('projectType', payload.input.projectType);
  params.set('pages', String(clampPages(payload.input.pages)));
  if (payload.input.features.length > 0) {
    params.set('features', payload.input.features.join(','));
  }
  params.set('designStatus', payload.input.designStatus);
  params.set('urgency', payload.input.urgency);
  params.set('minWeeks', String(payload.result.minWeeks));
  params.set('maxWeeks', String(payload.result.maxWeeks));
  if (payload.email) params.set('email', payload.email);
  if (payload.phone) params.set('phone', payload.phone);
  return params.toString();
}