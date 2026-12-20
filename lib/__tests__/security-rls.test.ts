import { describe, expect, it } from 'vitest';
import { getPublicQuestions, getApprovedTestimonials, getPublishedProjects } from '@/lib/supabase-data';
import { getAuthenticatedAdmin } from '@/lib/supabase-server';

describe('Public Security & Anon Boundaries', () => {
  it('returns null when checking admin session without valid auth cookie', async () => {
    // محاكاة زائر بدون كوكيز
    const admin = await getAuthenticatedAdmin();
    expect(admin).toBeNull();
  });

  it('only fetches published projects for public viewers', async () => {
    const projects = await getPublishedProjects();
    const hasUnpublished = projects.some((p) => !p.is_published);
    expect(hasUnpublished).toBe(false);
  });

  it('only fetches approved testimonials for public viewers', async () => {
    const testimonialsAr = await getApprovedTestimonials('ar');
    const testimonialsEn = await getApprovedTestimonials('en');

    const hasPendingOrRejected = [...testimonialsAr, ...testimonialsEn].some(
      (t) => t.status !== 'approved'
    );
    expect(hasPendingOrRejected).toBe(false);
  });

  it('only fetches public and answered questions for public viewers', async () => {
    const questions = await getPublicQuestions();
    const hasPrivateOrUnanswered = questions.some(
      (q) => !q.is_public || q.status !== 'answered' || !q.answer
    );
    expect(hasPrivateOrUnanswered).toBe(false);
  });
});