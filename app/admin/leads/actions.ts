'use server';

import { revalidatePath } from 'next/cache';
import { createServerSupabaseClient, getAuthenticatedAdmin } from '@/lib/supabase-server';

export async function updateLeadStatusAction(
  id: string,
  status: 'new' | 'contacted' | 'qualified' | 'archived'
): Promise<{ ok: boolean; error?: string }> {
  const admin = await getAuthenticatedAdmin();
  if (!admin) return { ok: false, error: 'غير مصرح' };

  const supabase = await createServerSupabaseClient();
  const { error } = await supabase.from('leads').update({ status }).eq('id', id);

  if (error) return { ok: false, error: error.message };

  revalidatePath('/admin/leads');
  revalidatePath('/admin');
  return { ok: true };
}

export async function deleteLeadAction(id: string): Promise<{ ok: boolean; error?: string }> {
  const admin = await getAuthenticatedAdmin();
  if (!admin) return { ok: false, error: 'غير مصرح' };

  const supabase = await createServerSupabaseClient();
  const { error } = await supabase.from('leads').delete().eq('id', id);

  if (error) return { ok: false, error: error.message };

  revalidatePath('/admin/leads');
  revalidatePath('/admin');
  return { ok: true };
}