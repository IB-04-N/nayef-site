import { describe, expect, it } from 'vitest';
import {
  calculateProjectDuration,
  clampPages,
  type EstimatorInput,
} from '../estimator';
import { ESTIMATOR_CONFIG } from '../estimator-config';

const BASE_WEBSITE_INPUT: EstimatorInput = {
  projectType: 'website',
  pages: 5,
  features: [],
  designStatus: 'ready',
  urgency: 'standard',
};

describe('calculateProjectDuration', () => {
  it('returns a valid week range (minWeeks < maxWeeks) with no price field', () => {
    const result = calculateProjectDuration(BASE_WEBSITE_INPUT);

    expect(result.minWeeks).toBeGreaterThanOrEqual(
      ESTIMATOR_CONFIG.minRangeWeeks
    );
    expect(result.maxWeeks).toBeGreaterThan(result.minWeeks);
    expect(result.estimatedDays).toBeGreaterThan(0);
    expect('price' in result).toBe(false);
  });

  it('adds extra days per selected feature and deduplicates repeated features', () => {
    const baseline = calculateProjectDuration(BASE_WEBSITE_INPUT);
    const withFeatures = calculateProjectDuration({
      ...BASE_WEBSITE_INPUT,
      features: ['payments', 'adminDashboard', 'multiLanguage'],
    });
    const withDuplicates = calculateProjectDuration({
      ...BASE_WEBSITE_INPUT,
      features: ['payments', 'payments', 'adminDashboard', 'multiLanguage'],
    });

    const expectedFeatureDays =
      ESTIMATOR_CONFIG.features.payments.extraDays +
      ESTIMATOR_CONFIG.features.adminDashboard.extraDays +
      ESTIMATOR_CONFIG.features.multiLanguage.extraDays;

    expect(withFeatures.breakdown.featuresDays).toBe(expectedFeatureDays);
    expect(withFeatures.estimatedDays).toBeGreaterThan(baseline.estimatedDays);
    expect(withDuplicates).toEqual(withFeatures);
  });

  it('increases duration when pages exceed included pages and clamps extremes', () => {
    const included = calculateProjectDuration({
      ...BASE_WEBSITE_INPUT,
      pages: 5,
    });
    const manyPages = calculateProjectDuration({
      ...BASE_WEBSITE_INPUT,
      pages: 20,
    });

    expect(included.breakdown.pagesDays).toBe(0);
    expect(manyPages.breakdown.pagesDays).toBeGreaterThan(0);
    expect(manyPages.estimatedDays).toBeGreaterThan(included.estimatedDays);

    expect(clampPages(-10)).toBe(ESTIMATOR_CONFIG.minPages);
    expect(clampPages(500)).toBe(ESTIMATOR_CONFIG.maxPages);
  });

  it('increases duration when design is partial or does not exist', () => {
    const ready = calculateProjectDuration({
      ...BASE_WEBSITE_INPUT,
      designStatus: 'ready',
    });
    const partial = calculateProjectDuration({
      ...BASE_WEBSITE_INPUT,
      designStatus: 'partial',
    });
    const none = calculateProjectDuration({
      ...BASE_WEBSITE_INPUT,
      designStatus: 'none',
    });

    expect(partial.estimatedDays).toBeGreaterThan(ready.estimatedDays);
    expect(none.estimatedDays).toBeGreaterThan(partial.estimatedDays);
  });

  it('applies urgency factors correctly (urgent < standard < flexible)', () => {
    const sample: EstimatorInput = {
      projectType: 'web-app',
      pages: 14,
      features: ['payments', 'adminDashboard'],
      designStatus: 'partial',
      urgency: 'standard',
    };

    const urgent = calculateProjectDuration({ ...sample, urgency: 'urgent' });
    const standard = calculateProjectDuration({
      ...sample,
      urgency: 'standard',
    });
    const flexible = calculateProjectDuration({
      ...sample,
      urgency: 'flexible',
    });

    expect(urgent.estimatedDays).toBeLessThan(standard.estimatedDays);
    expect(flexible.estimatedDays).toBeGreaterThan(standard.estimatedDays);
  });

  it('estimates longer duration for complex software systems than simple websites', () => {
    const website = calculateProjectDuration(BASE_WEBSITE_INPUT);
    const system = calculateProjectDuration({
      ...BASE_WEBSITE_INPUT,
      projectType: 'software-system',
    });

    expect(system.estimatedDays).toBeGreaterThan(website.estimatedDays);
    expect(system.maxWeeks).toBeGreaterThan(website.maxWeeks);
  });
});