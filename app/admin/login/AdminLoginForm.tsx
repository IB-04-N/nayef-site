'use client';

import { useActionState } from 'react';
import { Lock, Mail, ShieldAlert, ArrowLeft } from 'lucide-react';
import { loginAction } from '../actions';
import BrandLogo from '@/components/layout/BrandLogo';
import Button from '@/components/ui/Button';

export default function AdminLoginForm() {
  const [state, formAction, isPending] = useActionState(loginAction, {
    error: null,
  });

  return (
    <div
      dir="rtl"
      className="flex min-h-screen items-center justify-center bg-[#0B1020] p-4 text-[#EEF1FA]"
    >
      <div className="w-full max-w-md">
        {/* Header / Logo */}
        <div className="text-center">
          <div className="inline-flex items-center justify-center">
            <BrandLogo className="h-12 w-12 border-[#222B4D] bg-[#121933]" />
          </div>
          <h1 className="mt-4 font-heading text-2xl font-bold tracking-tight text-white">
            لوحة تحكم الأدمن
          </h1>
          <p className="mt-2 text-sm text-[#9AA4C0]">
            أدخل بيانات حسابك الإداري للمتابعة
          </p>
        </div>

        {/* Card Form */}
        <div className="mt-8 rounded-card border border-[#222B4D] bg-[#121933] p-6 shadow-card sm:p-8">
          <form action={formAction} className="space-y-5">
            {/* Error Banner */}
            {state.error && (
              <div
                role="alert"
                className="flex items-start gap-2.5 rounded-control border border-rose-500/30 bg-rose-500/10 p-3.5 text-xs text-rose-300"
              >
                <ShieldAlert className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
                <span>{state.error}</span>
              </div>
            )}

            {/* Email Field */}
            <div>
              <label
                htmlFor="email"
                className="block text-xs font-semibold text-[#EEF1FA]"
              >
                البريد الإلكتروني الإداري
              </label>
              <div className="relative mt-2">
                <input
                  id="email"
                  name="email"
                  type="email"
                  required
                  autoComplete="email"
                  placeholder="name@example.com"
                  className="w-full rounded-control border border-[#222B4D] bg-[#0B1020] ps-10 pe-4 py-2.5 text-sm text-white placeholder-[#5B6478] focus:border-[#818CF8] focus:outline-2 focus:outline-[#818CF8]"
                />
                <Mail
                  className="pointer-events-none absolute start-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[#5B6478]"
                  aria-hidden="true"
                />
              </div>
            </div>

            {/* Password Field */}
            <div>
              <label
                htmlFor="password"
                className="block text-xs font-semibold text-[#EEF1FA]"
              >
                كلمة المرور
              </label>
              <div className="relative mt-2">
                <input
                  id="password"
                  name="password"
                  type="password"
                  required
                  autoComplete="current-password"
                  placeholder="••••••••••••"
                  className="w-full rounded-control border border-[#222B4D] bg-[#0B1020] ps-10 pe-4 py-2.5 text-sm text-white placeholder-[#5B6478] focus:border-[#818CF8] focus:outline-2 focus:outline-[#818CF8]"
                />
                <Lock
                  className="pointer-events-none absolute start-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[#5B6478]"
                  aria-hidden="true"
                />
              </div>
            </div>

            {/* Submit Button */}
            <div className="pt-2">
              <Button
                type="submit"
                variant="primary"
                fullWidth
                isLoading={isPending}
              >
                <span>تسجيل الدخول</span>
                <ArrowLeft className="h-4 w-4" aria-hidden="true" />
              </Button>
            </div>
          </form>
        </div>

        {/* Return to website */}
        <div className="mt-6 text-center">
          <a
            href="/"
            className="text-xs text-[#9AA4C0] transition-colors hover:text-white"
          >
            ← العودة إلى الموقع الرئيسي
          </a>
        </div>
      </div>
    </div>
  );
}