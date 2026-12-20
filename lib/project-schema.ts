import { z } from 'zod';

export const PROJECT_TYPES = ['website', 'app', 'system'] as const;

export const projectSchema = z.object({
  title_ar: z.string().trim().min(3, 'العنوان العربي مطلوب (3 أحرف على الأقل)'),
  title_en: z.string().trim().min(3, 'العنوان الإنجليزي مطلوب (3 أحرف على الأقل)'),
  slug: z
    .string()
    .trim()
    .min(3, 'الرابط الدائم (Slug) مطلوب')
    .regex(/^[a-z0-9-]+$/, 'الرابط يجب أن يحتوي على أحرف إنجليزية صغيرة وأرقام وفواصل (-) فقط'),
  type: z.enum(PROJECT_TYPES),
  sector: z.string().trim().min(2, 'القطاع مطلوب'),
  summary_ar: z.string().trim().min(10, 'الملخص العربي مطلوب'),
  summary_en: z.string().trim().min(10, 'الملخص الإنجليزي مطلوب'),
  challenge_ar: z.string().trim().min(15, 'شرح التحدي بالعربية مطلوب'),
  challenge_en: z.string().trim().min(15, 'شرح التحدي بالإنجليزية مطلوب'),
  solution_ar: z.string().trim().min(15, 'شرح الحل بالعربية مطلوب'),
  solution_en: z.string().trim().min(15, 'شرح الحل بالإنجليزية مطلوب'),
  results_ar: z.string().optional().default('[]'),
  results_en: z.string().optional().default('[]'),
  live_url: z.string().trim().url('رابط غير صحيح').or(z.literal('')).optional().nullable(),
  cover_url: z.string().trim().optional().nullable(),
  gallery: z.array(z.string()).default([]),
  tech: z.array(z.string()).default([]),
  market_ar: z.string().trim().optional().nullable(),
  market_en: z.string().trim().optional().nullable(),
  timeline_ar: z.string().trim().optional().nullable(),
  timeline_en: z.string().trim().optional().nullable(),
  role_ar: z.string().trim().optional().nullable(),
  role_en: z.string().trim().optional().nullable(),
  year: z.string().trim().default('2025'),
  is_published: z.boolean().default(true),
  sort_order: z.number().int().default(0),
});

export type ProjectFormData = z.infer<typeof projectSchema>;

export function generateSlug(text: string): string {
  return text
    .toLowerCase()
    .trim()
    .replace(/[^\w\s-]/g, '')
    .replace(/[\s_-]+/g, '-')
    .replace(/^-+|-+$/g, '');
}