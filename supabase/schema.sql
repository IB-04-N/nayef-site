-- Enable UUID generator extension if not already enabled
create extension if not exists "pgcrypto";

-- Create leads table
create table if not exists public.leads (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  email text not null,
  phone text,
  country text,
  service text not null,
  budget_range text,
  timeline text,
  message text,
  estimate_json jsonb,
  preferred_channel text not null default 'whatsapp'
    check (preferred_channel in ('whatsapp', 'email', 'call')),
  language text not null default 'ar'
    check (language in ('ar', 'en')),
  status text not null default 'new'
    check (status in ('new', 'contacted', 'qualified', 'archived')),
  created_at timestamptz not null default now()
);

-- Helpful index for ordering newest leads first
create index if not exists leads_created_at_idx
  on public.leads (created_at desc);

-- Enable Row Level Security (RLS)
alter table public.leads enable row level security;

-- Revoke direct access from public/anon/authenticated client roles
revoke all on table public.leads from anon, authenticated;

-- No permissive policies are added for anon/authenticated:
-- Only the backend server using SUPABASE_SERVICE_ROLE_KEY can insert/manage rows.