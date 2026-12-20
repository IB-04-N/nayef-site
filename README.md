# Nayef Website — Bilingual Services & Admin Platform

A high-performance bilingual freelance portfolio and digital services platform (Arabic primary RTL at `/ar`, English secondary LTR at `/en`) with an authenticated Admin Portal (`/admin`) powered by Next.js 16 (App Router), TypeScript, Tailwind CSS v4, `next-intl`, Supabase (PostgreSQL + RLS + Storage), and Resend.

## 🚀 Live Links
- **Production Website:** [https://nayef-site.vercel.app](https://nayef-site.vercel.app)
- **Admin Portal (Protected):** [https://nayef-site.vercel.app/admin](https://nayef-site.vercel.app/admin)

---

## 🛠 Tech Stack
- **Framework:** Next.js 16.5 (App Router + Turbopack) + TypeScript
- **Styling:** Tailwind CSS v4 (CSS variables, logical RTL/LTR spacing)
- **Internationalization:** `next-intl` (RTL default `/ar`, LTR `/en`)
- **Backend & Database:** Supabase (`public.leads`, `public.projects`, `public.site_settings`, `public.social_links`, `public.testimonials`, `public.questions`)
- **Storage:** Supabase Storage (`project-images` bucket with server-side `sharp` WebP 1600px resizing)
- **Authentication:** Supabase Auth (`@supabase/ssr` cookies session management)
- **Emails:** Resend (New lead notification, client confirmation, question reply)
- **Spam Protection:** Cloudflare Turnstile + sliding-window Rate Limiting + Honeypot
- **Testing:** Vitest (`npx vitest run`)
- **Hosting:** Vercel

---

## 🔐 Admin Setup & Security

### 1. Create the Admin User
1. Open your Supabase project dashboard -> **Authentication -> Users**.
2. Click **Add user -> Create new user**.
3. Enter your admin email (`ibrahimnayef.2004@gmail.com`) and a strong password.
4. Ensure **Auto Confirm User?** is enabled.
5. In **Authentication -> Sign In / Providers**, disable **Allow new users to sign up** to prevent public registrations.

### 2. Environment Variables (.env.local)
```env
# Site URL
NEXT_PUBLIC_SITE_URL=https://nayef-site.vercel.app

# WhatsApp
NEXT_PUBLIC_WHATSAPP_NUMBER=966501234567

# Supabase
NEXT_PUBLIC_SUPABASE_URL=https://xxxxxxxx.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=sb_publishable_...
SUPABASE_SERVICE_ROLE_KEY=sb_secret_...

# Resend
RESEND_API_KEY=re_...
CONTACT_FROM_EMAIL=onboarding@resend.dev
CONTACT_TO_EMAIL=ibrahimnayef.2004@gmail.com

# Admin Authentication
ADMIN_EMAIL=ibrahimnayef.2004@gmail.com
ADMIN_SESSION_TIMEOUT_MINUTES=60
```
*(Always add these same keys to Vercel Project Settings -> Environment Variables).*

### 3. How to Rotate the Admin Password
- **From Supabase Dashboard:** Go to **Authentication -> Users** -> Click the three dots `...` next to your admin email -> Select **Send Password Reset** (or **Change Password** directly) and enter your new password.
- **From local session:** Log out from `/admin` using the header logout button, then log back in with the updated password.

---

## 🧪 Testing & Quality Assurance
Run all automated unit and security tests locally:
```powershell
npx vitest run
```

Run complete production build audit:
```powershell
npm run build
```

Review manual testing checklist in `ADMIN_QA_CHECKLIST.md`.

---

## 📦 Database Backups
1. **Weekly Quick Export:** In Supabase dashboard -> **Table Editor** -> select table -> click **Export as CSV**.
2. **Automated Database Backups:** In Supabase dashboard -> **Project Settings -> Database -> Database Backups** -> download snapshot.