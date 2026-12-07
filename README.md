# Freelance Services Website (Bilingual AR / EN)

A bilingual services website (Arabic primary RTL at `/ar`, English secondary LTR at `/en`) built with Next.js App Router, TypeScript, Tailwind CSS, and `next-intl`.

## Tech Stack

- **Framework:** Next.js (App Router) + TypeScript
- **Styling:** Tailwind CSS (RTL / LTR logical properties)
- **Internationalization:** `next-intl` (`/ar` default RTL, `/en` secondary LTR)
- **Animations:** Framer Motion
- **Forms & Validation:** React Hook Form + Zod
- **Icons:** Lucide React
- **Database:** Supabase (PostgreSQL)
- **Email:** Resend
- **Hosting:** Vercel

## Project Structure

```text
freelance-site/
├── app/
│   ├── [locale]/         # Localized layouts & pages (/ar, /en)
│   └── globals.css       # Tailwind CSS v4 & RTL/LTR font rules
├── components/           # Reusable UI components
├── content/              # Portfolio, case studies, services & blog content
├── lib/
│   └── i18n/             # next-intl routing, navigation & request config
├── messages/             # Translation JSON files (ar.json, en.json)
├── public/               # Static assets (images, icons)
├── proxy.ts              # Next.js 16 locale routing proxy
├── next.config.ts        # Next.js + next-intl configuration
└── .env.example          # Required environment variables template
```

## Getting Started

1. **Install dependencies:**

```bash
npm install
```

2. **Set up environment variables:**
   Copy `.env.example` to `.env.local` and fill in your values when needed:

```powershell
Copy-Item .env.example .env.local
```

*(Never commit `.env.local` to Git.)*

3. **Run the development server:**

```bash
npm run dev
```

4. **Open in your browser:**
   - Default Arabic (RTL): `http://localhost:3000` (redirects automatically to `/ar`)
   - English (LTR): `http://localhost:3000/en`

## Available Scripts

- `npm run dev` — Start the local development server
- `npm run build` — Build the application for production
- `npm run start` — Start the production server
- `npm run lint` — Run ESLint checks