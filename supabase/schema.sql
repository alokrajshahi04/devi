-- Supabase schema for Devi. Run this in your Supabase SQL editor.
-- The app works without Supabase (falls back to a local JSON file)
-- but you'll want this for production.

create table if not exists public.waitlist (
  id bigserial primary key,
  email text unique not null,
  referrer text,
  created_at timestamptz not null default now()
);

-- Optional: track integrations once the OAuth flow is wired up.
create table if not exists public.connections (
  id bigserial primary key,
  user_id uuid not null references auth.users(id) on delete cascade,
  provider text not null check (provider in ('notion', 'github', 'linear', 'calendar')),
  access_token text not null,
  refresh_token text,
  scope text,
  account_label text,
  account_meta jsonb default '{}'::jsonb,
  last_synced_at timestamptz,
  created_at timestamptz not null default now(),
  unique (user_id, provider)
);

-- Optional: store conversations with Devi.
create table if not exists public.conversations (
  id bigserial primary key,
  user_id uuid not null references auth.users(id) on delete cascade,
  role text not null check (role in ('user', 'devi', 'system')),
  content text not null,
  context_chips jsonb default '[]'::jsonb,
  model text,
  created_at timestamptz not null default now()
);

create index if not exists conversations_user_id_created_at_idx
  on public.conversations (user_id, created_at desc);

-- RLS — turn on when you wire auth.
-- alter table public.waitlist enable row level security;
-- alter table public.connections enable row level security;
-- alter table public.conversations enable row level security;
