import { NextResponse } from 'next/server';
import { createClient } from '@supabase/supabase-js';
import { Resend } from 'resend';
import { contactFormSchema, type ContactFormValues } from '@/lib/contact-schema';
import { checkRateLimit } from '@/lib/rate-limit';

function getClientIp(request: Request): string {
  const forwarded = request.headers.get('x-forwarded-for');
  if (forwarded) {
    return forwarded.split(',')[0]?.trim() || 'unknown';
  }
  return request.headers.get('x-real-ip') ?? 'local';
}

async function verifyTurnstileToken(
  token: string | undefined,
  ip: string
): Promise<boolean> {
  const secretKey = process.env.TURNSTILE_SECRET_KEY;

  // If secret key is not set yet in local development, allow testing gracefully
  if (!secretKey) {
    if (process.env.NODE_ENV === 'production') {
      console.warn('TURNSTILE_SECRET_KEY is not set in production.');
    }
    return true;
  }

  if (!token) {
    return false;
  }

  try {
    const formData = new URLSearchParams();
    formData.set('secret', secretKey);
    formData.set('response', token);
    if (ip && ip !== 'local' && ip !== 'unknown') {
      formData.set('remoteip', ip);
    }

    const response = await fetch(
      'https://challenges.cloudflare.com/turnstile/v0/siteverify',
      {
        method: 'POST',
        headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
        body: formData.toString(),
      }
    );

    const data = (await response.json()) as { success?: boolean };
    return Boolean(data.success);
  } catch {
    return false;
  }
}

function buildOwnerEmailHtml(data: ContactFormValues): string {
  const conditionalSummary = [
    data.websiteGoal ? `<li><strong>Website Goal:</strong> ${data.websiteGoal}</li>` : '',
    data.mobilePlatforms ? `<li><strong>Mobile Platforms:</strong> ${data.mobilePlatforms}</li>` : '',
    data.systemUsersScale ? `<li><strong>System Users Scale:</strong> ${data.systemUsersScale}</li>` : '',
    data.uiuxScope ? `<li><strong>UI/UX Scope:</strong> ${data.uiuxScope}</li>` : '',
    data.existingUrl ? `<li><strong>Existing URL:</strong> ${data.existingUrl}</li>` : '',
  ]
    .filter(Boolean)
    .join('');

  const estimateBlock = data.estimateJson
    ? `<pre style="background:#f4f4f5;padding:12px;border-radius:8px;font-size:12px;">${JSON.stringify(
        data.estimateJson,
        null,
        2
      )}</pre>`
    : '<p>None</p>';

  return `
    <div style="font-family:system-ui,sans-serif;line-height:1.6;color:#0B1020;max-width:600px;">
      <h2 style="margin-bottom:4px;">New Project Inquiry — ${data.name}</h2>
      <p style="color:#5B6478;margin-top:0;">Submitted in <strong>${data.language.toUpperCase()}</strong> • Preferred channel: <strong>${data.preferredChannel}</strong></p>
      <hr style="border:none;border-top:1px solid #E5E7EB;margin:16px 0;" />
      <ul>
        <li><strong>Name:</strong> ${data.name}</li>
        <li><strong>Email:</strong> ${data.email}</li>
        <li><strong>Phone / WhatsApp:</strong> ${data.phone}</li>
        <li><strong>Country:</strong> ${data.country.toUpperCase()}</li>
        <li><strong>Service:</strong> ${data.service}</li>
        <li><strong>Budget Range:</strong> ${data.budgetRange}</li>
        <li><strong>Timeline:</strong> ${data.timeline}</li>
        ${conditionalSummary}
      </ul>
      <h3>Project Brief</h3>
      <p style="background:#FAFAF9;padding:14px;border:1px solid #E5E7EB;border-radius:10px;white-space:pre-wrap;">${data.message}</p>
      <h3>Attached Calculator Estimate</h3>
      ${estimateBlock}
    </div>
  `;
}

function buildClientConfirmationEmail(data: ContactFormValues): {
  subject: string;
  html: string;
} {
  if (data.language === 'ar') {
    return {
      subject: 'تم استلام طلبك بنجاح — نايف',
      html: `
        <div dir="rtl" style="font-family:system-ui,sans-serif;line-height:1.8;color:#0B1020;max-width:580px;text-align:right;">
          <h2 style="color:#4F46E5;">أهلاً بك يا ${data.name}،</h2>
          <p>شكراً لتواصلك معي ومشاركتي تفاصيل مشروعك.</p>
          <p>لقد استلمت طلبك بخصوص <strong>${data.service}</strong>، وسأقوم بمراجعة التفاصيل والرد عليك خلال <strong>24 ساعة عمل</strong> عبر وسيلة التواصل المفضلة لديك (<strong>${data.preferredChannel}</strong>).</p>
          <p style="color:#5B6478;font-size:14px;margin-top:24px;">مع خالص التحية،<br /><strong>نايف</strong></p>
        </div>
      `,
    };
  }

  return {
    subject: 'We received your project inquiry — Nayef',
    html: `
      <div dir="ltr" style="font-family:system-ui,sans-serif;line-height:1.6;color:#0B1020;max-width:580px;text-align:left;">
        <h2 style="color:#4F46E5;">Hi ${data.name},</h2>
        <p>Thank you for reaching out and sharing your project details.</p>
        <p>I have received your inquiry regarding <strong>${data.service}</strong> and will review your brief and reply within <strong>24 business hours</strong> via your preferred channel (<strong>${data.preferredChannel}</strong>).</p>
        <p style="color:#5B6478;font-size:14px;margin-top:24px;">Warm regards,<br /><strong>Nayef</strong></p>
      </div>
    `,
  };
}

export async function POST(request: Request) {
  try {
    const ip = getClientIp(request);
    const rate = checkRateLimit(ip);

    if (!rate.allowed) {
      return NextResponse.json(
        {
          ok: false,
          error: 'RATE_LIMITED',
          retryAfterSeconds: rate.retryAfterSeconds,
        },
        { status: 429 }
      );
    }

    const body = await request.json();
    const parsed = contactFormSchema.safeParse(body);

    if (!parsed.success) {
      return NextResponse.json(
        {
          ok: false,
          error: 'VALIDATION_ERROR',
          details: parsed.error.flatten().fieldErrors,
        },
        { status: 400 }
      );
    }

    const data = parsed.data;

    const turnstileOk = await verifyTurnstileToken(data.turnstileToken, ip);
    if (!turnstileOk) {
      return NextResponse.json(
        { ok: false, error: 'TURNSTILE_FAILED' },
        { status: 400 }
      );
    }

    // Combine calculator estimate JSON + service conditional answers
    const combinedEstimateJson = {
      ...(data.estimateJson ?? {}),
      serviceConditional: {
        websiteGoal: data.websiteGoal || null,
        mobilePlatforms: data.mobilePlatforms || null,
        systemUsersScale: data.systemUsersScale || null,
        uiuxScope: data.uiuxScope || null,
        existingUrl: data.existingUrl || null,
      },
    };

    // 1. Save to Supabase leads table
    let savedToDb = false;
    const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
    const supabaseServiceKey = process.env.SUPABASE_SERVICE_ROLE_KEY;

    if (supabaseUrl && supabaseServiceKey) {
      const supabase = createClient(supabaseUrl, supabaseServiceKey, {
        auth: { persistSession: false },
      });

      const { error: dbError } = await supabase.from('leads').insert({
        name: data.name,
        email: data.email,
        phone: data.phone,
        country: data.country,
        service: data.service,
        budget_range: data.budgetRange,
        timeline: data.timeline,
        message: data.message,
        estimate_json: combinedEstimateJson,
        preferred_channel: data.preferredChannel,
        language: data.language,
        status: 'new',
      });

      if (dbError) {
        console.error('Supabase leads insert warning:', dbError.message);
      } else {
        savedToDb = true;
      }
    }

    // 2. Send emails via Resend (owner notification + polite client confirmation)
    let emailsSent = false;
    const resendApiKey = process.env.RESEND_API_KEY;
    const fromEmail =
      process.env.CONTACT_FROM_EMAIL || 'onboarding@resend.dev';
    const toEmail = process.env.CONTACT_TO_EMAIL;

    if (resendApiKey) {
      const resend = new Resend(resendApiKey);

      try {
        if (toEmail) {
          await resend.emails.send({
            from: fromEmail,
            to: toEmail,
            replyTo: data.email,
            subject: `New Lead (${data.service}): ${data.name}`,
            html: buildOwnerEmailHtml(data),
          });
        }

        const confirmation = buildClientConfirmationEmail(data);
        await resend.emails.send({
          from: fromEmail,
          to: data.email,
          subject: confirmation.subject,
          html: confirmation.html,
        });

        emailsSent = true;
      } catch (emailErr) {
        console.error('Resend email warning:', emailErr);
      }
    }

    return NextResponse.json(
      {
        ok: true,
        savedToDb,
        emailsSent,
      },
      { status: 201 }
    );
  } catch {
    return NextResponse.json(
      { ok: false, error: 'SERVER_ERROR' },
      { status: 500 }
    );
  }
}