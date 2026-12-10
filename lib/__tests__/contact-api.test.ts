import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { POST } from '@/app/api/contact/route';

const VALID_BODY = {
  service: 'mobile-apps',
  mobilePlatforms: 'ios-android',
  budgetRange: '5k-10k',
  timeline: 'standard-1-2m',
  message: 'نرغب في بناء تطبيق حجوزات ثنائي اللغة لعيادة طبية في الرياض.',
  name: 'Ibrahim Nayef',
  email: 'client@example.com',
  phone: '+966501234567',
  country: 'sa',
  preferredChannel: 'whatsapp',
  turnstileToken: '',
  language: 'ar',
};

function createJsonRequest(body: unknown, ip: string): Request {
  return new Request('http://localhost:3000/api/contact', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      'x-forwarded-for': ip,
    },
    body: JSON.stringify(body),
  });
}

describe('POST /api/contact', () => {
  beforeEach(() => {
    vi.stubEnv('NEXT_PUBLIC_SUPABASE_URL', '');
    vi.stubEnv('SUPABASE_SERVICE_ROLE_KEY', '');
    vi.stubEnv('RESEND_API_KEY', '');
    vi.stubEnv('TURNSTILE_SECRET_KEY', '');
  });

  afterEach(() => {
    vi.unstubAllEnvs();
  });

  it('returns 201 ok for a valid submission', async () => {
    const response = await POST(createJsonRequest(VALID_BODY, '198.51.100.10'));
    const data = (await response.json()) as { ok: boolean };

    expect(response.status).toBe(201);
    expect(data.ok).toBe(true);
  });

  it('returns 400 VALIDATION_ERROR for invalid fields', async () => {
    const response = await POST(
      createJsonRequest(
        { ...VALID_BODY, email: 'invalid', message: 'short' },
        '198.51.100.11'
      )
    );
    const data = (await response.json()) as { ok: boolean; error: string };

    expect(response.status).toBe(400);
    expect(data.ok).toBe(false);
    expect(data.error).toBe('VALIDATION_ERROR');
  });

  it('returns 400 TURNSTILE_FAILED when Turnstile secret is active and token is missing', async () => {
    vi.stubEnv('TURNSTILE_SECRET_KEY', 'test-turnstile-secret');

    const response = await POST(createJsonRequest(VALID_BODY, '198.51.100.12'));
    const data = (await response.json()) as { ok: boolean; error: string };

    expect(response.status).toBe(400);
    expect(data.ok).toBe(false);
    expect(data.error).toBe('TURNSTILE_FAILED');
  });

  it('returns 429 RATE_LIMITED after exceeding 5 requests from the same IP', async () => {
    const spamIp = '198.51.100.99';

    for (let i = 0; i < 5; i++) {
      const okRes = await POST(createJsonRequest(VALID_BODY, spamIp));
      expect(okRes.status).toBe(201);
    }

    const blockedRes = await POST(createJsonRequest(VALID_BODY, spamIp));
    const data = (await blockedRes.json()) as { ok: boolean; error: string };

    expect(blockedRes.status).toBe(429);
    expect(data.ok).toBe(false);
    expect(data.error).toBe('RATE_LIMITED');
  });
});