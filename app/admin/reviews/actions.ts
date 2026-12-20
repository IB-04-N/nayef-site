'use server';

import { revalidatePath } from 'next/cache';
import { createServerSupabaseClient, getAuthenticatedAdmin } from '@/lib/supabase-server';
import { adminReviewCreateSchema, type AdminReviewCreateInput } from '@/lib/reviews-questions-schema';

export async function setReviewStatusAction(id: string, status: 'approved' | 'rejected' | 'pending') {
  const admin = await getAuthenticatedAdmin();
  if (!admin) return { ok: false, error: 'غير مصرح' };

  const supabase = await createServerSupabaseClient();
  const { error } = await supabase.from('testimonials').update({ status }).eq('id', id);
  if (error) return { ok: false, error: error.message };

  revalidatePath('/');
  revalidatePath('/ar');
  revalidatePath('/en');
  return { ok: true };
}

export async function updateReviewAction(id: string, author_name: string, author_role: string, content: string) {
  const admin = await getAuthenticatedAdmin();
  if (!admin) return { ok: false, error: 'غير مصرح' };

  const supabase = await createServerSupabaseClient();
  const { error } = await supabase
    .from('testimonials')
    .update({ author_name, author_role, content })
    .eq('id', id);

  if (error) return { ok: false, error: error.message };

  revalidatePath('/');
  revalidatePath('/ar');
  revalidatePath('/en');
  return { ok: true };
}

export async function deleteReviewAction(id: string) {
  const admin = await getAuthenticatedAdmin();
  if (!admin) return { ok: false, error: 'غير مصرح' };

  const supabase = await createServerSupabaseClient();
  const { error } = await supabase.from('testimonials').delete().eq('id', id);
  if (error) return { ok: false, error: error.message };

  revalidatePath('/');
  revalidatePath('/ar');
  revalidatePath('/en');
  return { ok: true };
}

export async function createManualReviewAction(input: AdminReviewCreateInput) {
  const admin = await getAuthenticatedAdmin();
  if (!admin) return { ok: false, error: 'غير مصرح' };

  const parsed = adminReviewCreateSchema.safeParse(input);
  if (!parsed.success) return { ok: false, error: parsed.error.issues[0]?.message };

  const supabase = await createServerSupabaseClient();
  const { error } = await supabase.from('testimonials').insert({
    author_name: parsed.data.author_name,
    author_role: parsed.data.author_role || 'عميل موثّق',
    content: parsed.data.content,
    rating: parsed.data.rating,
    language: parsed.data.language,
    status: parsed.data.status,
  });

  if (error) return { ok: false, error: error.message };

  revalidatePath('/');
  revalidatePath('/ar');
  revalidatePath('/en');
  return { ok: true };
}