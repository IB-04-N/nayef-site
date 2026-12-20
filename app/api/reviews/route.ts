import { NextResponse } from 'next/server';
import { createClient } from '@supabase/supabase-js';
import { Resend } from 'resend';
import {
  publicReviewSubmitSchema,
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
  if (!secretKey) return true; // Graceful fallback in dev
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
    const parsed = publicReviewSubmitSchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json(
        { ok: false, error: 'VALIDATION_ERROR', details: parsed.error.flatten().fieldErrors },
        { status: 400 }
      );
    }

    const data = parsed.data;

    // 1. فحص الـ Honeypot
    if (data.honeypot && data.honeypot.trim().length > 0) {
      return NextResponse.json({ ok: false, error: 'SPAM_DETECTED' }, { status: 400 });
    }

    // 2. فحص الـ Turnstile
    const turnstileOk = await verifyTurnstileToken(data.turnstileToken, ip);
    if (!turnstileOk) {
      return NextResponse.json({ ok: false, error: 'TURNSTILE_FAILED' }, { status: 400 });
    }

    // 3. الحفظ في جدول testimonials مع status = 'pending' وتعقيم النص
    const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
    const anonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;

    if (!supabaseUrl || !anonKey) {
      return NextResponse.json({ ok: false, error: 'CONFIG_ERROR' }, { status: 500 });
    }

    const supabase = createClient(supabaseUrl, anonKey, { auth: { persistSession: false } });

    const safeName = sanitizeText(data.author_name);
    const safeRole = data.author_role ? sanitizeText(data.author_role) : 'عميل موثّق';
    const safeContent = sanitizeText(data.content);

    const { error: dbError } = await supabase.from('testimonials').insert({
      author_name: safeName,
      author_role: safeRole,
      content: safeContent,
      rating: data.rating,
      language: data.language,
      status: 'pending',
    });

    if (dbError) {
      return NextResponse.json({ ok: false, error: dbError.message }, { status: 500 });
    }

    // 4. إشعارك بالإيميل عبر Resend
    const resendApiKey = process.env.RESEND_API_KEY;
    const toEmail = process.env.CONTACT_TO_EMAIL || process.env.ADMIN_EMAIL;
    const fromEmail = process.env.CONTACT_FROM_EMAIL || 'onboarding@resend.dev';

    if (resendApiKey && toEmail) {
      const resend = new Resend(resendApiKey);
      await resend.emails.send({
        from: fromEmail,
        to: toEmail,
        subject: `New Review Pending Approval (${data.rating}★) — ${safeName}`,
        html: `
          <div dir="rtl" style="font-family:sans-serif;line-height:1.6;color:#0B1020;">
            <h2>وصلك تقييم جديد بانتظار الموافقة ⭐</h2>
            <p><strong>الاسم:</strong> ${safeName}</p>
            <p><strong>الشركة / الصفة:</strong> ${safeRole}</p>
            <p><strong>التقييم:</strong> ${data.rating} من 5</p>
            <p><strong>نص التقييم:</strong></p>
            <blockquote style="background:#FAFAF9;padding:12px;border-right:3px solid #4F46E5;">${safeContent}</blockquote>
            <p><a href="https://nayef-site.vercel.app/admin/reviews" style="color:#4F46E5;font-weight:bold;">افتح لوحة التحكم للموافقة أو التعديل</a></p>
          </div>
        `,
      }).catch((e) => console.error('Review notification email error:', e));
    }

    return NextResponse.json({ ok: true }, { status: 201 });
  } catch {
    return NextResponse.json({ ok: false, error: 'SERVER_ERROR' }, { status: 500 });
  }
}