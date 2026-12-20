'use server';

import { revalidatePath } from 'next/cache';
import { createServerSupabaseClient, getAuthenticatedAdmin } from '@/lib/supabase-server';
import { projectSchema, type ProjectFormData } from '@/lib/project-schema';

function revalidatePublicPages(slug?: string) {
  revalidatePath('/');
  revalidatePath('/ar');
  revalidatePath('/en');
  revalidatePath('/ar/portfolio');
  revalidatePath('/en/portfolio');
  revalidatePath('/sitemap.xml');
  if (slug) {
    revalidatePath(`/ar/work/${slug}`);
    revalidatePath(`/en/work/${slug}`);
  }
}

export async function saveProjectAction(
  projectId: string | null,
  data: ProjectFormData
): Promise<{ ok: boolean; error?: string; slug?: string }> {
  const admin = await getAuthenticatedAdmin();
  if (!admin) {
    return { ok: false, error: 'غير مصرح لك بتنفيذ هذه العملية' };
  }

  const parsed = projectSchema.safeParse(data);
  if (!parsed.success) {
    const firstIssue = parsed.error.issues[0]?.message || 'بيانات غير صالحة';
    return { ok: false, error: firstIssue };
  }

  const valid = parsed.data;

  let resultsArJson = [];
  let resultsEnJson = [];
  try {
    resultsArJson = JSON.parse(valid.results_ar || '[]');
    resultsEnJson = JSON.parse(valid.results_en || '[]');
  } catch {
    // Keep empty arrays on parse fail
  }

  const supabase = await createServerSupabaseClient();

  const payload = {
    slug: valid.slug,
    type: valid.type,
    sector: valid.sector,
    title_ar: valid.title_ar,
    title_en: valid.title_en,
    summary_ar: valid.summary_ar,
    summary_en: valid.summary_en,
    challenge_ar: valid.challenge_ar,
    challenge_en: valid.challenge_en,
    solution_ar: valid.solution_ar,
    solution_en: valid.solution_en,
    results_ar: resultsArJson,
    results_en: resultsEnJson,
    live_url: valid.live_url || null,
    cover_url: valid.cover_url || null,
    gallery: valid.gallery,
    tech: valid.tech,
    market_ar: valid.market_ar || null,
    market_en: valid.market_en || null,
    timeline_ar: valid.timeline_ar || null,
    timeline_en: valid.timeline_en || null,
    role_ar: valid.role_ar || null,
    role_en: valid.role_en || null,
    year: valid.year || '2025',
    is_published: valid.is_published,
    sort_order: valid.sort_order,
  };

  if (projectId) {
    const { error } = await supabase.from('projects').update(payload).eq('id', projectId);
    if (error) return { ok: false, error: error.message };
  } else {
    const { error } = await supabase.from('projects').insert(payload);
    if (error) return { ok: false, error: error.message };
  }

  revalidatePublicPages(valid.slug);
  return { ok: true, slug: valid.slug };
}

export async function togglePublishAction(
  id: string,
  isPublished: boolean,
  slug: string
): Promise<{ ok: boolean; error?: string }> {
  const admin = await getAuthenticatedAdmin();
  if (!admin) return { ok: false, error: 'غير مصرح' };

  const supabase = await createServerSupabaseClient();
  const { error } = await supabase.from('projects').update({ is_published: isPublished }).eq('id', id);
  if (error) return { ok: false, error: error.message };

  revalidatePublicPages(slug);
  return { ok: true };
}

export async function updateProjectOrderAction(
  id: string,
  newOrder: number,
  slug: string
): Promise<{ ok: boolean; error?: string }> {
  const admin = await getAuthenticatedAdmin();
  if (!admin) return { ok: false, error: 'غير مصرح' };

  const supabase = await createServerSupabaseClient();
  const { error } = await supabase.from('projects').update({ sort_order: newOrder }).eq('id', id);
  if (error) return { ok: false, error: error.message };

  revalidatePublicPages(slug);
  return { ok: true };
}

export async function deleteProjectAction(
  id: string,
  slug: string,
  imageUrls: string[]
): Promise<{ ok: boolean; error?: string }> {
  const admin = await getAuthenticatedAdmin();
  if (!admin) return { ok: false, error: 'غير مصرح' };

  const supabase = await createServerSupabaseClient();

  // 1. حذف الصور المرتبطة من Supabase Storage
  if (imageUrls && imageUrls.length > 0) {
    const pathsToDelete = imageUrls
      .map((url) => {
        const match = url.match(/\/project-images\/(.+)$/);
        return match ? match[1] : null;
      })
      .filter((p): p is string => Boolean(p));

    if (pathsToDelete.length > 0) {
      await supabase.storage.from('project-images').remove(pathsToDelete);
    }
  }

  // 2. حذف صف المشروع من جدول projects
  const { error } = await supabase.from('projects').delete().eq('id', id);
  if (error) return { ok: false, error: error.message };

  revalidatePublicPages(slug);
  return { ok: true };
}