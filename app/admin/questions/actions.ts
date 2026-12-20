'use server';

import { revalidatePath } from 'next/cache';
import { Resend } from 'resend';
import { createServerSupabaseClient, getAuthenticatedAdmin } from '@/lib/supabase-server';

export async function answerQuestionAction(
  id: string,
  answer: string,
  is_public: boolean,
  sendEmailToAsker: boolean,
  askerEmail?: string | null,
  questionText?: string
) {
  const admin = await getAuthenticatedAdmin();
  if (!admin) return { ok: false, error: 'غير مصرح' };

  const supabase = await createServerSupabaseClient();
  const { error } = await supabase
    .from('questions')
    .update({
      answer,
      is_public,
      status: 'answered',
      answered_at: new Date().toISOString(),
    })
    .eq('id', id);

  if (error) return { ok: false, error: error.message };

  // إرسال الإجابة بالإيميل للسائل إذا طلب الأدمن ذلك
  if (sendEmailToAsker && askerEmail) {
    const resendApiKey = process.env.RESEND_API_KEY;
    const fromEmail = process.env.CONTACT_FROM_EMAIL || 'onboarding@resend.dev';

    if (resendApiKey) {
      const resend = new Resend(resendApiKey);
      await resend.emails.send({
        from: fromEmail,
        to: askerEmail,
        subject: 'إجابة على استفسارك — نايف',
        html: `
          <div dir="rtl" style="font-family:sans-serif;line-height:1.8;color:#0B1020;max-width:580px;">
            <h2>مرحباً بك،</h2>
            <p>بخصوص استفسارك الكريم:</p>
            <blockquote style="background:#FAFAF9;padding:12px;border-right:3px solid #E5E7EB;color:#5B6478;">${questionText || ''}</blockquote>
            <p><strong>الإجابة:</strong></p>
            <div style="background:#F4F4F5;padding:14px;border-radius:8px;">${answer}</div>
            <p style="margin-top:24px;color:#5B6478;font-size:13px;">مع خالص التحية،<br /><strong>نايف</strong></p>
          </div>
        `,
      }).catch((e) => console.error('Email reply error:', e));
    }
  }

  revalidatePath('/');
  revalidatePath('/ar');
  revalidatePath('/en');
  return { ok: true };
}

export async function hideQuestionAction(id: string) {
  const admin = await getAuthenticatedAdmin();
  if (!admin) return { ok: false, error: 'غير مصرح' };

  const supabase = await createServerSupabaseClient();
  const { error } = await supabase.from('questions').update({ status: 'hidden', is_public: false }).eq('id', id);
  if (error) return { ok: false, error: error.message };

  revalidatePath('/');
  return { ok: true };
}

export async function deleteQuestionAction(id: string) {
  const admin = await getAuthenticatedAdmin();
  if (!admin) return { ok: false, error: 'غير مصرح' };

  const supabase = await createServerSupabaseClient();
  const { error } = await supabase.from('questions').delete().eq('id', id);
  if (error) return { ok: false, error: error.message };

  revalidatePath('/');
  return { ok: true };
}