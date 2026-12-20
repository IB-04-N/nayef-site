import { z } from 'zod';

// Honeypot + Turnstile + Field validation for Public Reviews
export const publicReviewSubmitSchema = z.object({
  author_name: z.string().trim().min(2, 'الاسم مطلوب (حرفان على الأقل)').max(100),
  author_role: z.string().trim().max(120).optional().or(z.literal('')),
  content: z.string().trim().min(10, 'نص التقييم يجب ألا يقل عن 10 أحرف').max(1000),
  rating: z.number().int().min(1).max(5),
  language: z.enum(['ar', 'en']).default('ar'),
  honeypot: z.string().max(0, 'Spam detected').optional().or(z.literal('')),
  turnstileToken: z.string().optional().or(z.literal('')),
});

// Honeypot + Turnstile + Field validation for Public Questions
export const publicQuestionSubmitSchema = z.object({
  asker_name: z.string().trim().min(2, 'الاسم مطلوب (حرفان على الأقل)').max(100),
  asker_email: z.string().trim().email('صيغة بريد غير صحيحة').max(150).optional().or(z.literal('')),
  question: z.string().trim().min(10, 'نص السؤال يجب ألا يقل عن 10 أحرف').max(1000),
  honeypot: z.string().max(0, 'Spam detected').optional().or(z.literal('')),
  turnstileToken: z.string().optional().or(z.literal('')),
});

// Admin Manual Review Creation Schema
export const adminReviewCreateSchema = z.object({
  author_name: z.string().trim().min(2, 'الاسم مطلوب').max(100),
  author_role: z.string().trim().max(120).optional().or(z.literal('')),
  content: z.string().trim().min(5, 'نص التقييم مطلوب').max(1500),
  rating: z.number().int().min(1).max(5),
  language: z.enum(['ar', 'en']),
  status: z.enum(['approved', 'pending', 'rejected']).default('approved'),
});

export type PublicReviewSubmitInput = z.infer<typeof publicReviewSubmitSchema>;
export type PublicQuestionSubmitInput = z.infer<typeof publicQuestionSubmitSchema>;
export type AdminReviewCreateInput = z.infer<typeof adminReviewCreateSchema>;

// دالة تنظيف وتعقيم النصوص لمنع كود HTML ضار
export function sanitizeText(str: string): string {
  return str
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#039;');
}