import { redirect } from 'next/navigation';
import { createServerSupabaseClient, getAuthenticatedAdmin } from '@/lib/supabase-server';
import type { SiteSettingsRecord, SocialLinkRecord } from '@/lib/supabase-data';
import SettingsClientForm from './SettingsClientForm';

export const dynamic = 'force-dynamic';

export default async function AdminSettingsPage() {
  const admin = await getAuthenticatedAdmin();
  if (!admin) redirect('/admin/login');

  const supabase = await createServerSupabaseClient();

  const [{ data: settingsData }, { data: socialData }] = await Promise.all([
    supabase.from('site_settings').select('*').eq('id', 1).maybeSingle(),
    supabase.from('social_links').select('*').order('sort_order', { ascending: true }),
  ]);

  const settings: SiteSettingsRecord = (settingsData as SiteSettingsRecord) || {
    id: 1,
    name_ar: 'نايف',
    name_en: 'Nayef',
    email: 'hello@example.com',
    phone: null,
    whatsapp: null,
    hero_badge_ar: null,
    hero_badge_en: null,
    hero_title_ar: null,
    hero_title_en: null,
    hero_subtitle_ar: null,
    hero_subtitle_en: null,
  };

  const socialLinks: SocialLinkRecord[] = (socialData as SocialLinkRecord[]) || [];

  return <SettingsClientForm initialSettings={settings} initialSocialLinks={socialLinks} />;
}