import { z } from 'zod';
import type { SocialPlatform } from './supabase-data';

export const ALL_SOCIAL_PLATFORMS = [
  'github',
  'linkedin',
  'x',
  'instagram',
  'youtube',
  'facebook',
  'telegram',
  'tiktok',
  'behance',
] as const;

export const PLATFORM_DOMAINS: Record<
  SocialPlatform,
  { name: string; domain: string; example: string }
> = {
  github: { name: 'GitHub', domain: 'github.com', example: 'https://github.com/username' },
  linkedin: { name: 'LinkedIn', domain: 'linkedin.com', example: 'https://linkedin.com/in/username' },
  x: { name: 'X (Twitter)', domain: 'x.com', example: 'https://x.com/username' },
  instagram: { name: 'Instagram', domain: 'instagram.com', example: 'https://instagram.com/username' },
  youtube: { name: 'YouTube', domain: 'youtube.com', example: 'https://youtube.com/@channel' },
  facebook: { name: 'Facebook', domain: 'facebook.com', example: 'https://facebook.com/username' },
  telegram: { name: 'Telegram', domain: 't.me', example: 'https://t.me/username' },
  tiktok: { name: 'TikTok', domain: 'tiktok.com', example: 'https://tiktok.com/@username' },
  behance: { name: 'Behance', domain: 'behance.net', example: 'https://behance.net/username' },
};

export const siteSettingsSchema = z.object({
  name_ar: z.string().trim().min(2, 'الاسم بالعربية مطلوب (حرفان على الأقل)'),
  name_en: z.string().trim().min(2, 'الاسم بالإنجليزية مطلوب (حرفان على الأقل)'),
  email: z.string().trim().email('صيغة البريد الإلكتروني غير صحيحة'),
  phone: z
    .string()
    .trim()
    .regex(/^\+?[1-9]\d{6,14}$/, 'صيغة رقم الهاتف الدولي غير صحيحة (مثال: +966501234567)')
    .or(z.literal(''))
    .nullable()
    .optional(),
  whatsapp: z
    .string()
    .trim()
    .regex(/^\d{7,15}$/, 'رقم الواتساب يجب أن يتكون من أرقام فقط مع رمز الدولة وبدون علامة + أو مسافات (مثال: 966501234567)')
    .or(z.literal(''))
    .nullable()
    .optional(),
});

export const socialLinkSchema = z
  .object({
    platform: z.enum(ALL_SOCIAL_PLATFORMS),
    url: z.string().trim().url('يجب أن يبدأ الرابط بـ https://'),
  })
  .superRefine((data, ctx) => {
    try {
      const parsedUrl = new URL(data.url);
      if (parsedUrl.protocol !== 'https:') {
        ctx.addIssue({
          code: z.ZodIssueCode.custom,
          message: 'يجب أن يبدأ الرابط ببروتوكول آمن https://',
          path: ['url'],
        });
        return;
      }

      const targetDomain = PLATFORM_DOMAINS[data.platform].domain;
      const isMatch =
        parsedUrl.hostname === targetDomain ||
        parsedUrl.hostname.endsWith(`.${targetDomain}`) ||
        (data.platform === 'x' &&
          (parsedUrl.hostname === 'twitter.com' || parsedUrl.hostname.endsWith('.twitter.com')));

      if (!isMatch) {
        ctx.addIssue({
          code: z.ZodIssueCode.custom,
          message: `الرابط غير متطابق مع منصة ${PLATFORM_DOMAINS[data.platform].name}. يجب أن يكون مثل: ${PLATFORM_DOMAINS[data.platform].example}`,
          path: ['url'],
        });
      }
    } catch {
      ctx.addIssue({
        code: z.ZodIssueCode.custom,
        message: 'رابط غير صالح',
        path: ['url'],
      });
    }
  });

export type SiteSettingsFormData = z.infer<typeof siteSettingsSchema>;
export type SocialLinkFormData = z.infer<typeof socialLinkSchema>;