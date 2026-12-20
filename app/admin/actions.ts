'use server';

import { redirect } from 'next/navigation';
import { createServerSupabaseClient } from '@/lib/supabase-server';

export interface LoginState {
  error: string | null;
}

export async function loginAction(
  _prevState: LoginState,
  formData: FormData
): Promise<LoginState> {
  const email = (formData.get('email') as string)?.trim().toLowerCase();
  const password = formData.get('password') as string;

  if (!email || !password) {
    return { error: 'يرجى إدخال البريد الإلكتروني وكلمة المرور' };
  }

  // استخدام إيميلك الصريح والمضمون كأدمن
  const adminEmail = (
    process.env.ADMIN_EMAIL || 'ibrahimnayef.2004@gmail.com'
  ).trim().toLowerCase();

  if (email !== adminEmail) {
    return { error: 'غير مصرح لك بالدخول، هذا الحساب ليس حساب الأدمن' };
  }

  try {
    const supabase = await createServerSupabaseClient();
    const { error } = await supabase.auth.signInWithPassword({
      email,
      password,
    });

    if (error) {
      return { error: 'بيانات تسجيل الدخول غير صحيحة، يرجى التأكد من كلمة المرور' };
    }
  } catch {
    return { error: 'حدث خطأ في الاتصال بالخادم، يرجى المحاولة لاحقاً' };
  }

  redirect('/admin');
}

export async function logoutAction() {
  try {
    const supabase = await createServerSupabaseClient();
    await supabase.auth.signOut();
  } catch {
    // Ignore sign out network errors
  }

  redirect('/admin/login');
}