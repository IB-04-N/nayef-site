import { createClient } from '@supabase/supabase-js';
import type { Locale } from '@/lib/i18n/routing';

export type SocialPlatform =
  | 'linkedin'
  | 'instagram'
  | 'x'
  | 'behance'
  | 'github'
  | 'telegram'
  | 'tiktok'
  | 'youtube'
  | 'facebook';

export interface SiteSettingsRecord {
  id: number;
  name_ar: string;
  name_en: string;
  email: string;
  phone: string | null;
  whatsapp: string | null;
  hero_badge_ar: string | null;
  hero_badge_en: string | null;
  hero_title_ar: string | null;
  hero_title_en: string | null;
  hero_subtitle_ar: string | null;
  hero_subtitle_en: string | null;
}

export interface SocialLinkRecord {
  id: string;
  platform: SocialPlatform;
  url: string;
  sort_order: number;
  is_visible: boolean;
}

export interface ProjectResultMetric {
  value: string;
  label: string;
}

export interface ProjectRecord {
  id: string;
  slug: string;
  type: 'website' | 'app' | 'system';
  sector: string;
  title_ar: string;
  title_en: string;
  summary_ar: string;
  summary_en: string;
  challenge_ar: string;
  challenge_en: string;
  solution_ar: string;
  solution_en: string;
  results_ar: ProjectResultMetric[];
  results_en: ProjectResultMetric[];
  live_url: string | null;
  cover_url: string | null;
  gallery: string[];
  tech: string[];
  market_ar: string | null;
  market_en: string | null;
  timeline_ar: string | null;
  timeline_en: string | null;
  role_ar: string | null;
  role_en: string | null;
  year: string | null;
  is_published: boolean;
  sort_order: number;
}

export interface TestimonialRecord {
  id: string;
  author_name: string;
  author_role: string;
  content: string;
  rating: number;
  language: Locale;
  status: 'pending' | 'approved' | 'rejected';
  created_at: string;
}

export interface QuestionRecord {
  id: string;
  asker_name: string;
  asker_email: string | null;
  question: string;
  answer: string | null;
  status: 'pending' | 'answered' | 'hidden';
  is_public: boolean;
  created_at: string;
  answered_at: string | null;
}

const DEFAULT_SITE_SETTINGS: SiteSettingsRecord = {
  id: 1,
  name_ar: 'نايف',
  name_en: 'Nayef',
  email: 'hello@example.com',
  phone: null,
  whatsapp: process.env.NEXT_PUBLIC_WHATSAPP_NUMBER || null,
  hero_badge_ar: null,
  hero_badge_en: null,
  hero_title_ar: null,
  hero_title_en: null,
  hero_subtitle_ar: null,
  hero_subtitle_en: null,
};

function getPublicClient() {
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const anonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;
  if (!url || !anonKey) return null;

  return createClient(url, anonKey, {
    auth: { persistSession: false },
    global: {
      fetch: (input, init) => fetch(input, { ...init, cache: 'no-store' }),
    },
  });
}

export async function getSiteSettings(): Promise<SiteSettingsRecord> {
  const supabase = getPublicClient();
  if (!supabase) return DEFAULT_SITE_SETTINGS;

  try {
    const { data, error } = await supabase
      .from('site_settings')
      .select('*')
      .eq('id', 1)
      .maybeSingle();

    if (error || !data) {
      return DEFAULT_SITE_SETTINGS;
    }
    return data as SiteSettingsRecord;
  } catch {
    return DEFAULT_SITE_SETTINGS;
  }
}

export async function getVisibleSocialLinks(): Promise<SocialLinkRecord[]> {
  const supabase = getPublicClient();
  if (!supabase) return [];

  try {
    const { data, error } = await supabase
      .from('social_links')
      .select('id, platform, url, sort_order, is_visible')
      .eq('is_visible', true)
      .order('sort_order', { ascending: true });

    if (error || !data) return [];
    return data as SocialLinkRecord[];
  } catch {
    return [];
  }
}

export async function getPublishedProjects(): Promise<ProjectRecord[]> {
  const supabase = getPublicClient();
  if (!supabase) return [];

  try {
    const { data, error } = await supabase
      .from('projects')
      .select('*')
      .eq('is_published', true)
      .order('sort_order', { ascending: true })
      .order('created_at', { ascending: false });

    if (error || !data) return [];
    return data as ProjectRecord[];
  } catch {
    return [];
  }
}

export async function getProjectBySlugFromDb(
  slug: string
): Promise<ProjectRecord | null> {
  const supabase = getPublicClient();
  if (!supabase) return null;

  try {
    const { data, error } = await supabase
      .from('projects')
      .select('*')
      .eq('slug', slug)
      .eq('is_published', true)
      .maybeSingle();

    if (error || !data) return null;
    return data as ProjectRecord;
  } catch {
    return null;
  }
}

export async function getApprovedTestimonials(
  locale: Locale
): Promise<TestimonialRecord[]> {
  const supabase = getPublicClient();
  if (!supabase) return [];

  try {
    const { data, error } = await supabase
      .from('testimonials')
      .select(
        'id, author_name, author_role, content, rating, language, status, created_at'
      )
      .eq('status', 'approved')
      .eq('language', locale)
      .order('created_at', { ascending: false });

    if (error || !data) return [];
    return data as TestimonialRecord[];
  } catch {
    return [];
  }
}

export async function getPublicQuestions(): Promise<QuestionRecord[]> {
  const supabase = getPublicClient();
  if (!supabase) return [];

  try {
    const { data, error } = await supabase
      .from('questions')
      .select(
        'id, asker_name, asker_email, question, answer, status, is_public, created_at, answered_at'
      )
      .eq('is_public', true)
      .eq('status', 'answered')
      .order('answered_at', { ascending: false });

    if (error || !data) return [];
    return data as QuestionRecord[];
  } catch {
    return [];
  }
}