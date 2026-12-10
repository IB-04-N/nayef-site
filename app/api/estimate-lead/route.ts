import { NextResponse } from 'next/server';
import { createClient } from '@supabase/supabase-js';
import { z } from 'zod';

const estimateLeadSchema = z
  .object({
    locale: z.enum(['ar', 'en']).default('ar'),
    email: z.string().trim().email().optional().or(z.literal('')),
    phone: z.string().trim().min(7).max(25).optional().or(z.literal('')),
    estimate: z.object({
      projectType: z.enum([
        'website',
        'ecommerce',
        'web-app',
        'mobile-app',
        'software-system',
      ]),
      pages: z.number().int().min(1).max(40),
      features: z.array(
        z.enum([
          'payments',
          'adminDashboard',
          'multiLanguage',
          'apiIntegrations',
          'notifications',
          'reports',
        ])
      ),
      designStatus: z.enum(['ready', 'partial', 'none']),
      urgency: z.enum(['flexible', 'standard', 'urgent']),
      minWeeks: z.number().int().min(1),
      maxWeeks: z.number().int().min(2),
      estimatedDays: z.number().int().min(1),
    }),
  })
  .refine((data) => Boolean(data.email || data.phone), {
    message: 'Email or phone is required',
    path: ['email'],
  });

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const parsed = estimateLeadSchema.safeParse(body);

    if (!parsed.success) {
      return NextResponse.json(
        {
          ok: false,
          error: 'INVALID_INPUT',
          details: parsed.error.flatten().fieldErrors,
        },
        { status: 400 }
      );
    }

    const { locale, email, phone, estimate } = parsed.data;

    const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
    const supabaseServiceKey = process.env.SUPABASE_SERVICE_ROLE_KEY;

    let savedToDb = false;

    if (supabaseUrl && supabaseServiceKey) {
      const supabase = createClient(supabaseUrl, supabaseServiceKey, {
        auth: { persistSession: false },
      });

      const { error } = await supabase.from('leads').insert({
        name: locale === 'ar' ? 'عميل من حاسبة المدة' : 'Estimator Lead',
        email: email || 'phone-only@estimator.local',
        phone: phone || null,
        service: estimate.projectType,
        timeline: `${estimate.minWeeks}-${estimate.maxWeeks} weeks`,
        message: 'Preliminary duration estimate saved from /estimate calculator.',
        estimate_json: estimate,
        preferred_channel: phone ? 'whatsapp' : 'email',
        language: locale,
        status: 'new',
      });

      if (error) {
        console.error('Supabase estimate lead insert warning:', error.message);
      } else {
        savedToDb = true;
      }
    }

    return NextResponse.json({ ok: true, savedToDb }, { status: 201 });
  } catch {
    return NextResponse.json(
      { ok: false, error: 'SERVER_ERROR' },
      { status: 500 }
    );
  }
}