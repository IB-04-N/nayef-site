import { cookies } from 'next/headers';
import { createServerClient } from '@supabase/ssr';

export async function createServerSupabaseClient() {
  const cookieStore = await cookies();

  const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const anonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;

  if (!url || !anonKey) {
    throw new Error('Supabase URL or Anon Key is missing in environment variables');
  }

  return createServerClient(url, anonKey, {
    cookies: {
      getAll() {
        return cookieStore.getAll();
      },
      setAll(cookiesToSet) {
        try {
          cookiesToSet.forEach(({ name, value, options }) => {
            cookieStore.set(name, value, options);
          });
        } catch {
          // Handle setAll when called from a Server Component
        }
      },
    },
  });
}

export async function getAuthenticatedAdmin() {
  try {
    const supabase = await createServerSupabaseClient();
    const {
      data: { user },
      error,
    } = await supabase.auth.getUser();

    if (error || !user) {
      return null;
    }

    const adminEmail = (
      process.env.ADMIN_EMAIL || 'ibrahimnayef.2004@gmail.com'
    ).trim().toLowerCase();
    const userEmail = (user.email || '').trim().toLowerCase();

    if (userEmail !== adminEmail) {
      return null;
    }

    return user;
  } catch {
    return null;
  }
}