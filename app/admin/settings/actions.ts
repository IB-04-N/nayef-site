'use server';

import { revalidatePath } from 'next/cache';
import { createServerSupabaseClient, getAuthenticatedAdmin } from '@/lib/supabase-server';
import {
  siteSettingsSchema,
  socialLinkSchema,
  type SiteSettingsFormData,
  type SocialLinkFormData,
} from '@/lib/settings-schema';

function revalidatePublicLayout() {
  revalidatePath('/');
  revalidatePath('/ar');
  revalidatePath('/en');
  revalidatePath('/ar/contact');
  revalidatePath('/en/contact');
  revalidatePath('/ar/about');
  revalidatePath('/en/about');
  revalidatePath('/sitemap.xml');
}

export async function updateSiteSettingsAction(
  data: SiteSettingsFormData
): Promise<{ ok: boolean; error?: string }> {
  const admin = await getAuthenticatedAdmin();
  if (!admin) return { ok: false, error: 'غير مصرح لك بتنفيذ هذه العملية' };

  const parsed = siteSettingsSchema.safeParse(data);
  if (!parsed.success) {
    return { ok: false, error: parsed.error.issues[0]?.message || 'بيانات غير صالحة' };
  }

  const valid = parsed.data;
  const supabase = await createServerSupabaseClient();

  const { error } = await supabase
    .from('site_settings')
    .upsert(
      {
        id: 1,
        name_ar: valid.name_ar,
        name_en: valid.name_en,
        email: valid.email,
        phone: valid.phone || null,
        whatsapp: valid.whatsapp || null,
      },
      { onConflict: 'id' }
    );

  if (error) return { ok: false, error: error.message };

  revalidatePublicLayout();
  return { ok: true };
}

export async function addSocialLinkAction(
  data: SocialLinkFormData
): Promise<{ ok: boolean; error?: string }> {
  const admin = await getAuthenticatedAdmin();
  if (!admin) return { ok: false, error: 'غير مصرح لك بتنفيذ هذه العملية' };

  const parsed = socialLinkSchema.safeParse(data);
  if (!parsed.success) {
    return { ok: false, error: parsed.error.issues[0]?.message || 'بيانات غير صالحة' };
  }

  const valid = parsed.data;
  const supabase = await createServerSupabaseClient();

  // احصل على أعلى ترتيب حالي لوضعه في النهاية
  const { data: latest } = await supabase
    .from('social_links')
    .select('sort_order')
    .order('sort_order', { ascending: false })
    .limit(1)
    .maybeSingle();

  const nextOrder = (latest?.sort_order ?? 0) + 1;

  const { error } = await supabase.from('social_links').insert({
    platform: valid.platform,
    url: valid.url,
    sort_order: nextOrder,
    is_visible: true,
  });

  if (error) return { ok: false, error: error.message };

  revalidatePublicLayout();
  return { ok: true };
}

export async function updateSocialLinkUrlAction(
  id: string,
  platform: any,
  url: string
): Promise<{ ok: boolean; error?: string }> {
  const admin = await getAuthenticatedAdmin();
  if (!admin) return { ok: false, error: 'غير مصرح' };

  const parsed = socialLinkSchema.safeParse({ platform, url });
  if (!parsed.success) {
    return { ok: false, error: parsed.error.issues[0]?.message || 'رابط غير صالح' };
  }

  const supabase = await createServerSupabaseClient();
  const { error } = await supabase
    .from('social_links')
    .update({ url: parsed.data.url })
    .eq('id', id);

  if (error) return { ok: false, error: error.message };

  revalidatePublicLayout();
  return { ok: true };
}

export async function toggleSocialLinkVisibilityAction(
  id: string,
  isVisible: boolean
): Promise<{ ok: boolean; error?: string }> {
  const admin = await getAuthenticatedAdmin();
  if (!admin) return { ok: false, error: 'غير مصرح' };

  const supabase = await createServerSupabaseClient();
  const { error } = await supabase
    .from('social_links')
    .update({ is_visible: isVisible })
    .eq('id', id);

  if (error) return { ok: false, error: error.message };

  revalidatePublicLayout();
  return { ok: true };
}

export async function moveSocialLinkOrderAction(
  id: string,
  newOrder: number
): Promise<{ ok: boolean; error?: string }> {
  const admin = await getAuthenticatedAdmin();
  if (!admin) return { ok: false, error: 'غير مصرح' };

  const supabase = await createServerSupabaseClient();
  const { error } = await supabase
    .from('social_links')
    .update({ sort_order: newOrder })
    .eq('id', id);

  if (error) return { ok: false, error: error.message };

  revalidatePublicLayout();
  return { ok: true };
}

export async function deleteSocialLinkAction(
  id: string
): Promise<{ ok: boolean; error?: string }> {
  const admin = await getAuthenticatedAdmin();
  if (!admin) return { ok: false, error: 'غير مصرح' };

  const supabase = await createServerSupabaseClient();
  const { error } = await supabase.from('social_links').delete().eq('id', id);

  if (error) return { ok: false, error: error.message };

  revalidatePublicLayout();
  return { ok: true };
}