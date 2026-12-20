import { NextResponse } from 'next/server';
import { createClient } from '@supabase/supabase-js';
import { Resend } from 'resend';
import {
  publicQuestionSubmitSchema,
  sanitizeText,
} from '@/lib/reviews-questions-schema';
import { checkRateLimit } from '@/lib/rate-limit';

function getClientIp(request: Request): string {
  const forwarded = request.headers.get('x-forwarded-for');
  if (forwarded) return forwarded.split(',')[0]?.trim() || 'unknown';
  return request.headers.get('x-real-ip') ?? 'local';
}

async function verifyTurnstileToken(token: string | undefined, ip: string): Promise<boolean> {
  const secretKey = process.env.TURNSTILE_SECRET_KEY;
  if (!secretKey) return true;
  if (!token) return false;

  try {
    const formData = new URLSearchParams();
    formData.set('secret', secretKey);
    formData.set('response', token);
    if (ip && ip !== 'local') formData.set('remoteip', ip);

    const res = await fetch('https://challenges.cloudflare.com/turnstile/v0/siteverify', {
      method: 'POST',
      headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
      body: formData.toString(),
    });
    const data = (await res.json()) as { success?: boolean };
    return Boolean(data.success);
  } catch {
    return false;
  }
}

export async function POST(request: Request) {
  try {
    const ip = getClientIp(request);
    const rate = checkRateLimit(ip);
    if (!rate.allowed) {
      return NextResponse.json(
        { ok: false, error: 'RATE_LIMITED', retryAfterSeconds: rate.retryAfterSeconds },
        { status: 429 }
      );
    }

    const body = await request.json();
    const parsed = publicQuestionSubmitSchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json(
        { ok: false, error: 'VALIDATION_ERROR', details: parsed.error.flatten().fieldErrors },
        { status: 400 }
      );
    }

    const data = parsed.data;

    if (data.honeypot && data.honeypot.trim().length > 0) {
      return NextResponse.json({ ok: false, error: 'SPAM_DETECTED' }, { status: 400 });
    }

    const turnstileOk = await verifyTurnstileToken(data.turnstileToken, ip);
    if (!turnstileOk) {
      return NextResponse.json({ ok: false, error: 'TURNSTILE_FAILED' }, { status: 400 });
    }

    const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
    const anonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;

    if (!supabaseUrl || !anonKey) {
      return NextResponse.json({ ok: false, error: 'CONFIG_ERROR' }, { status: 500 });
    }

    const supabase = createClient(supabaseUrl, anonKey, { auth: { persistSession: false } });

    const safeName = sanitizeText(data.asker_name);
    const safeEmail = data.asker_email ? data.asker_email.trim().toLowerCase() : null;
    const safeQuestion = sanitizeText(data.question);

    const { error: dbError } = await supabase.from('questions').insert({
      asker_name: safeName,
      asker_email: safeEmail,
      question: safeQuestion,
      answer: null,
      status: 'pending',
      is_public: false,
    });

    if (dbError) {
      return NextResponse.json({ ok: false, error: dbError.message }, { status: 500 });
    }

    // إشعار بالبريد
    const resendApiKey = process.env.RESEND_API_KEY;
    const toEmail = process.env.CONTACT_TO_EMAIL || process.env.ADMIN_EMAIL;
    const fromEmail = process.env.CONTACT_FROM_EMAIL || 'onboarding@resend.dev';

    if (resendApiKey && toEmail) {
      const resend = new Resend(resendApiKey);
      await resend.emails.send({
        from: fromEmail,
        to: toEmail,
        subject: `New Question Submitted — ${safeName}`,
        html: `
          <div dir="rtl" style="font-family:sans-serif;line-height:1.6;color:#0B1020;">
            <h2>وصلك سؤال جديد من زائر في الموقع ❓</h2>
            <p><strong>اسم السائل:</strong> ${safeName}</p>
            <p><strong>البريد:</strong> ${safeEmail || 'لم يحدد بريداً'}</p>
            <p><strong>نص السؤال:</strong></p>
            <blockquote style="background:#FAFAF9;padding:12px;border-right:3px solid #4F46E5;">${safeQuestion}</blockquote>
            <p><a href="https://nayef-site.vercel.app/admin/questions" style="color:#4F46E5;font-weight:bold;">افتح لوحة التحكم للإجابة عليه ونشره</a></p>
          </div>
        `,
      }).catch((e) => console.error('Question notification email error:', e));
    }

    return NextResponse.json({ ok: true }, { status: 201 });
  } catch {
    return NextResponse.json({ ok: false, error: 'SERVER_ERROR' }, { status: 500 });
  }
}