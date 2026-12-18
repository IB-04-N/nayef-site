-- =========================================================
-- Stage 11: Content Tables, Storage Bucket & RLS Policies
-- =========================================================

create extension if not exists "pgcrypto";

-- Helper trigger function to keep updated_at current
create or replace function public.set_updated_at()
returns trigger
language plpgsql
as $$
begin
  new.updated_at = now();
  return new;
end;
$$;

-- ---------------------------------------------------------
-- 1. site_settings (single row enforced via id = 1)
-- ---------------------------------------------------------
create table if not exists public.site_settings (
  id integer primary key default 1 check (id = 1),
  name_ar text not null default 'نايف',
  name_en text not null default 'Nayef',
  email text not null default 'hello@example.com',
  phone text,
  whatsapp text,
  hero_badge_ar text,
  hero_badge_en text,
  hero_title_ar text,
  hero_title_en text,
  hero_subtitle_ar text,
  hero_subtitle_en text,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

drop trigger if exists site_settings_updated_at on public.site_settings;
create trigger site_settings_updated_at
  before update on public.site_settings
  for each row execute function public.set_updated_at();

-- ---------------------------------------------------------
-- 2. social_links
-- ---------------------------------------------------------
create table if not exists public.social_links (
  id uuid primary key default gen_random_uuid(),
  platform text not null check (
    platform in (
      'linkedin',
      'instagram',
      'x',
      'behance',
      'github',
      'telegram',
      'tiktok',
      'youtube',
      'facebook'
    )
  ),
  url text not null,
  sort_order integer not null default 0,
  is_visible boolean not null default true,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

drop trigger if exists social_links_updated_at on public.social_links;
create trigger social_links_updated_at
  before update on public.social_links
  for each row execute function public.set_updated_at();

-- ---------------------------------------------------------
-- 3. projects
-- ---------------------------------------------------------
create table if not exists public.projects (
  id uuid primary key default gen_random_uuid(),
  slug text not null unique,
  type text not null check (type in ('website', 'app', 'system')),
  sector text not null,
  title_ar text not null,
  title_en text not null,
  summary_ar text not null,
  summary_en text not null,
  challenge_ar text not null,
  challenge_en text not null,
  solution_ar text not null,
  solution_en text not null,
  results_ar jsonb not null default '[]'::jsonb,
  results_en jsonb not null default '[]'::jsonb,
  live_url text,
  cover_url text,
  gallery text[] not null default '{}',
  tech text[] not null default '{}',
  market_ar text,
  market_en text,
  timeline_ar text,
  timeline_en text,
  role_ar text,
  role_en text,
  year text default '2025',
  is_published boolean not null default true,
  sort_order integer not null default 0,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

drop trigger if exists projects_updated_at on public.projects;
create trigger projects_updated_at
  before update on public.projects
  for each row execute function public.set_updated_at();

-- ---------------------------------------------------------
-- 4. testimonials
-- ---------------------------------------------------------
create table if not exists public.testimonials (
  id uuid primary key default gen_random_uuid(),
  author_name text not null,
  author_role text not null,
  content text not null,
  rating integer not null default 5 check (rating between 1 and 5),
  language text not null default 'ar' check (language in ('ar', 'en')),
  status text not null default 'pending' check (status in ('pending', 'approved', 'rejected')),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

drop trigger if exists testimonials_updated_at on public.testimonials;
create trigger testimonials_updated_at
  before update on public.testimonials
  for each row execute function public.set_updated_at();

-- ---------------------------------------------------------
-- 5. questions
-- ---------------------------------------------------------
create table if not exists public.questions (
  id uuid primary key default gen_random_uuid(),
  asker_name text not null,
  asker_email text,
  question text not null,
  answer text,
  status text not null default 'pending' check (status in ('pending', 'answered', 'hidden')),
  is_public boolean not null default false,
  created_at timestamptz not null default now(),
  answered_at timestamptz,
  updated_at timestamptz not null default now()
);

drop trigger if exists questions_updated_at on public.questions;
create trigger questions_updated_at
  before update on public.questions
  for each row execute function public.set_updated_at();

-- ---------------------------------------------------------
-- 6. Row Level Security (RLS)
-- ---------------------------------------------------------
alter table public.site_settings enable row level security;
alter table public.social_links enable row level security;
alter table public.projects enable row level security;
alter table public.testimonials enable row level security;
alter table public.questions enable row level security;

-- Reset explicit grants for public roles
revoke all on table public.site_settings from anon, authenticated;
revoke all on table public.social_links from anon, authenticated;
revoke all on table public.projects from anon, authenticated;
revoke all on table public.testimonials from anon, authenticated;
revoke all on table public.questions from anon, authenticated;

grant select on public.site_settings to anon, authenticated;
grant select on public.social_links to anon, authenticated;
grant select on public.projects to anon, authenticated;
grant select, insert on public.testimonials to anon, authenticated;
grant select, insert on public.questions to anon, authenticated;

-- Public read policies
drop policy if exists "Public can read site_settings" on public.site_settings;
create policy "Public can read site_settings"
  on public.site_settings
  for select
  to anon, authenticated
  using (true);

drop policy if exists "Public can read visible social_links" on public.social_links;
create policy "Public can read visible social_links"
  on public.social_links
  for select
  to anon, authenticated
  using (is_visible = true);

drop policy if exists "Public can read published projects" on public.projects;
create policy "Public can read published projects"
  on public.projects
  for select
  to anon, authenticated
  using (is_published = true);

drop policy if exists "Public can read approved testimonials" on public.testimonials;
create policy "Public can read approved testimonials"
  on public.testimonials
  for select
  to anon, authenticated
  using (status = 'approved');

drop policy if exists "Public can submit pending testimonials" on public.testimonials;
create policy "Public can submit pending testimonials"
  on public.testimonials
  for insert
  to anon, authenticated
  with check (status = 'pending');

drop policy if exists "Public can read public answered questions" on public.questions;
create policy "Public can read public answered questions"
  on public.questions
  for select
  to anon, authenticated
  using (is_public = true and status = 'answered' and answer is not null);

drop policy if exists "Public can submit pending questions" on public.questions;
create policy "Public can submit pending questions"
  on public.questions
  for insert
  to anon, authenticated
  with check (status = 'pending' and is_public = false and answer is null);

-- ---------------------------------------------------------
-- 7. Storage Bucket: project-images (public read, admin-only write)
-- ---------------------------------------------------------
insert into storage.buckets (id, name, public)
values ('project-images', 'project-images', true)
on conflict (id) do update set public = true;

drop policy if exists "Public can read project-images" on storage.objects;
create policy "Public can read project-images"
  on storage.objects
  for select
  to anon, authenticated
  using (bucket_id = 'project-images');