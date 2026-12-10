# QA, Security & Vercel Deployment Guide

## 1. Automated Tests & Build Check
Run before every deployment:
```powershell
npx vitest run
npm run build
```

---

## 2. Manual QA Checklist

### Mobile & Desktop
- [ ] **Mobile (375px):** Header hamburger menu opens/closes smoothly, Escape closes menu, no horizontal overflow on any page.
- [ ] **Desktop (1280px+):** Sticky header aligned, 3-column grids balanced, calculator side summary stays sticky while scrolling.
- [ ] **Floating WhatsApp button:** Positioned cleanly at bottom-end (`left` in AR, `right` in EN), opens `https://wa.me/<number>` with pre-filled text.

### Bilingual Parity (AR / EN)
- [ ] `/` redirects automatically to `/ar`.
- [ ] `/ar` sets `<html lang="ar" dir="rtl">` with Readex Pro + IBM Plex Sans Arabic and zero letter-spacing.
- [ ] `/en` sets `<html lang="en" dir="ltr">` with Plus Jakarta Sans + Inter.
- [ ] Language switcher preserves the current route when toggling between `/ar/...` and `/en/...`.
- [ ] Directional arrows flip cleanly in RTL (`rtl:rotate-180`).

### Light & Dark Themes
- [ ] Respects system `prefers-color-scheme` on first visit.
- [ ] Theme switcher updates `data-theme="light" | "dark"` and persists across page reloads.
- [ ] Text contrast, card borders/glow, and focus-visible rings are clear in both themes.

### Core User Flows
- [ ] `/services` & `/services/[slug]` (all 6 services open + FAQ expands via click/keyboard).
- [ ] `/portfolio` filters work by Type and Sector; `/work/[slug]` gallery slides switch cleanly.
- [ ] `/estimate` completes all 4 steps, shows range (no price!) first, then "Send this estimate to me" pre-fills `/contact`.
- [ ] `/contact` completes 3 steps with conditional fields, submits to Supabase `leads`, sends emails via Resend, and shows Thank You screen.
- [ ] `/blog` filters by tag; `/blog/[slug]` renders TOC jump links, reading time, calculator callout, and related posts.

---

## 3. Step-by-Step Vercel Deployment Guide

### A. Push Code to GitHub
1. Create a new private/public repository on `github.com` (e.g. `nayef-website`).
2. Verify `.env.local` is NOT tracked by Git (`git status` must NOT list `.env.local`).
3. Push from PowerShell inside `freelance-site`:
   ```powershell
   git remote add origin https://github.com/YOUR_USERNAME/nayef-website.git
   git branch -M main
   git push -u origin main
   ```

### B. Import & Configure on Vercel
1. Go to `https://vercel.com` -> **Add New... -> Project** -> Import `nayef-website`.
2. Keep Framework Preset as **Next.js** (default build command `npm run build`).
3. Open **Environment Variables** and add all keys (Production + Preview):
   - `NEXT_PUBLIC_SITE_URL` = `https://yourdomain.com` (update after connecting domain)
   - `NEXT_PUBLIC_WHATSAPP_NUMBER` = `9665XXXXXXXX` (digits only, no `+`)
   - `NEXT_PUBLIC_SUPABASE_URL` = `https://xxxx.supabase.co`
   - `NEXT_PUBLIC_SUPABASE_ANON_KEY` = `sb_publishable_...`
   - `SUPABASE_SERVICE_ROLE_KEY` = `sb_secret_...` *(never expose in client)*
   - `RESEND_API_KEY` = `re_...`
   - `CONTACT_FROM_EMAIL` = `hello@yourdomain.com` *(after verifying domain in Resend)*
   - `CONTACT_TO_EMAIL` = `your-email@gmail.com`
   - `NEXT_PUBLIC_TURNSTILE_SITE_KEY` = `0x...`
   - `TURNSTILE_SECRET_KEY` = `0x...`
   - `NEXT_PUBLIC_PLAUSIBLE_DOMAIN` = `yourdomain.com` *(or `NEXT_PUBLIC_GA_MEASUREMENT_ID`)*
4. Click **Deploy**.

### C. Custom Domain, DNS & HTTPS
1. In Vercel Project -> **Settings -> Domains** -> Add your domain (`yourdomain.com` and `www.yourdomain.com`).
2. In your domain registrar's DNS panel:
   - For root domain (`@`): add **A Record** pointing to `76.76.21.21` (or Vercel's shown IP).
   - For `www`: add **CNAME Record** pointing to `cname.vercel-dns.com`.
3. Wait for DNS propagation (5–30 minutes); Vercel issues and renews the **HTTPS SSL certificate** automatically.
4. Update `NEXT_PUBLIC_SITE_URL=https://yourdomain.com` in Vercel Environment Variables and trigger a **Redeploy**.

---

## 4. Security Checklist
- [ ] **HTTP Security Headers:** `X-Content-Type-Options`, `X-Frame-Options`, `Referrer-Policy`, `Permissions-Policy`, and production `HSTS` active in `next.config.ts`.
- [ ] **API Rate Limiting:** `/api/contact` limits repeated submissions (`429` after 5 requests / 10 min per IP).
- [ ] **Spam Protection:** Enable Cloudflare Turnstile keys in production (`NEXT_PUBLIC_TURNSTILE_SITE_KEY` & `TURNSTILE_SECRET_KEY`).
- [ ] **Supabase RLS:** `public.leads` has RLS enabled with `anon` and `authenticated` revoked; only server-side `SUPABASE_SERVICE_ROLE_KEY` can insert.
- [ ] **Secret Handling:** `.env.local` stays gitignored; rotate any secret keys that were ever screenshotted or tested publicly (in Supabase -> API Keys -> `+ New secret key` and delete old key).
- [ ] **Zod Validation:** Both `/api/contact` and `/api/estimate-lead` validate and sanitize all incoming fields on the server.

---

## 5. Post-Launch Checklist
- [ ] **Google Search Console:** Add property `https://yourdomain.com`, verify via DNS TXT record, and submit `https://yourdomain.com/sitemap.xml`.
- [ ] **Verify Indexing & Previews:** Test `https://yourdomain.com/robots.txt`, `https://yourdomain.com/ar/opengraph-image`, and `https://yourdomain.com/en/opengraph-image`.
- [ ] **Analytics Goals:** In Plausible or GA4, register custom conversion events:
  - `calculator_used`
  - `form_submitted`
  - `whatsapp_clicked`
- [ ] **Resend Domain Verification:** Verify your custom domain DNS records (DKIM/SPF) in Resend so client confirmation emails land in Primary Inbox instead of Spam.
- [ ] **Monitoring:** Enable Vercel Speed Insights / Web Analytics and set up a free uptime monitor (e.g. Better Stack / UptimeRobot) pinging `https://yourdomain.com/ar` every 5 minutes.