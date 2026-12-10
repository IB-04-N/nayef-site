# Nayef Website — Complete Build Reference (Stages 1 to 9)

## 1. Overview & Tech Stack
- **Brand:** نايف / Nayef
- **Locales:** Arabic primary RTL (`/ar`), English secondary LTR (`/en`)
- **Framework:** Next.js 16.5 (App Router + Turbopack) + TypeScript
- **Styling:** Tailwind CSS v4 (CSS variables + logical RTL/LTR properties)
- **i18n:** `next-intl`
- **Motion:** `framer-motion` (with `prefers-reduced-motion` support)
- **Validation & Forms:** `react-hook-form` + `zod`
- **Database:** Supabase (`PostgreSQL` + Row Level Security)
- **Email:** Resend (Owner notification + Bilingual client confirmation)
- **Testing:** Vitest (`npx vitest run`)

---

## 2. Stages Completed

### Stage 1 — Project Setup & Bilingual Routing
- `next.config.ts` — Next.js + `next-intl` plugin + `@tailwindcss/turbopack`
- `lib/i18n/routing.ts` — Locales `['ar', 'en']`, default `'ar'`
- `lib/i18n/navigation.ts` — Localized `Link`, `redirect`, `usePathname`, `useRouter`
- `lib/i18n/request.ts` — Server translation loader
- `proxy.ts` — Next.js 16 locale routing proxy
- `messages/ar.json` & `messages/en.json` — Complete Arabic & English translation dictionaries
- `.env.example` & `.env.local` — Environment variables template

### Stage 2 — Visual Identity & Design Tokens
- `app/globals.css` — Light & Dark color tokens (`[data-theme]` + `prefers-color-scheme`), fluid `clamp()` typography (`Readex Pro`, `IBM Plex Sans Arabic`, `Plus Jakarta Sans`, `Inter`, `JetBrains Mono`), soft shadows, hero surface gradient + faint grid, and reduced-motion rules
- `tailwind.config.ts` — Token mappings
- `components/ThemeSwitcher.tsx` & `components/LanguageSwitcher.tsx`
- `components/DesignSystemShowcase.tsx` & `app/[locale]/design-system/page.tsx`

### Stage 3 — Reusable UI Components & Layout
- `components/ui/Button.tsx`, `Container.tsx`, `Section.tsx`, `Card.tsx`, `Badge.tsx`, `Input.tsx`, `Textarea.tsx`, `Select.tsx`, `Modal.tsx`, `OptimizedImage.tsx`, `index.ts`
- `components/layout/BrandLogo.tsx` & `app/icon.svg` — Official "N" logo for Nayef
- `components/layout/Header.tsx` — Sticky header + mobile menu drawer
- `components/layout/Footer.tsx` — Links, social icons, contact, legal links
- `components/layout/WhatsAppFloat.tsx` — Floating WhatsApp button from `NEXT_PUBLIC_WHATSAPP_NUMBER`

### Stage 4 — Home Page
- `components/motion/Reveal.tsx` — Subtle viewport entrance animation
- `content/home.ts` — Data-driven configuration for the 7 homepage sections
- `app/[locale]/page.tsx` — Hero, Services (6), Featured Projects (3), How I Work (4), Stats Strip, Testimonials, Final CTA

### Stage 5 — Services, Portfolio & Case Studies
- `content/services.ts` — 6 bilingual services (`web-design`, `web-development`, `mobile-apps`, `software-systems`, `ui-ux`, `maintenance-support`)
- `app/[locale]/services/page.tsx` & `app/[locale]/services/[slug]/page.tsx`
- `content/projects.ts` — 3 realistic sample seed projects (marked `isSample: true` to replace before launch)
- `components/portfolio/PortfolioFilterGrid.tsx` & `app/[locale]/portfolio/page.tsx`
- `components/portfolio/ProjectGallery.tsx` & `app/[locale]/work/[slug]/page.tsx`

### Stage 6 — Project Duration Calculator (`/estimate`)
- `lib/estimator-config.ts` — All duration numbers & multipliers in one file (no prices)
- `lib/estimator.ts` — Pure calculation function `calculateProjectDuration`
- `lib/__tests__/estimator.test.ts` — 6 unit tests via Vitest
- `app/api/estimate-lead/route.ts` — Saves preliminary estimate lead to Supabase
- `components/estimator/ProjectEstimator.tsx` & `app/[locale]/estimate/page.tsx` & `app/[locale]/estimator/page.tsx`

### Stage 7 — Smart 3-Step Contact Form & Backend (`/contact`)
- `supabase/schema.sql` — `public.leads` table + Row Level Security (server-only insert)
- `lib/contact-schema.ts` — Shared Zod schema + conditional service fields
- `lib/rate-limit.ts` — Sliding-window IP rate limiter
- `app/api/contact/route.ts` — Validation, rate limit, Cloudflare Turnstile check, Supabase insert, Resend emails
- `components/contact/SmartContactForm.tsx` & `app/[locale]/contact/page.tsx`

### Stage 8 — MDX Blog, About & Legal Pages
- `content/blog/how-much-does-a-mobile-app-cost.mdx` & `how-long-to-build-an-online-store.mdx`
- `lib/blog-types.ts`, `lib/blog.ts`, `components/blog/MdxRenderer.tsx`, `components/blog/BlogListClient.tsx`
- `app/[locale]/blog/page.tsx` & `app/[locale]/blog/[slug]/page.tsx`
- `app/[locale]/about/page.tsx`, `app/[locale]/privacy/page.tsx`, `app/[locale]/terms/page.tsx`

### Stage 9 — SEO, Performance, Analytics & Accessibility
- `lib/seo.ts` & `components/seo/JsonLd.tsx` — Canonical URLs, `hreflang`, Open Graph metadata, JSON-LD (`Organization`, `Service`, `Article`, `BreadcrumbList`)
- `app/[locale]/opengraph-image.tsx` — Dynamic `1200x630` OG image generator
- `app/sitemap.ts` & `app/robots.ts`
- `lib/analytics.ts` & `components/analytics/AnalyticsScript.tsx` — Custom events (`calculator_used`, `form_submitted`, `whatsapp_clicked`)

---

## 3. Daily Commands
```powershell
# Start local development server
npm run dev

# Run calculator unit tests
npx vitest run

# Build for production
npm run build

# Check Git status and commit history
git status
git log --oneline
```