-- KING GAME independent schema (Alking.ai). Run in Supabase SQL editor or via CLI.
-- Tables: profiles, games, game_results, game_reviews, user_settings, game_plays

create table if not exists public.profiles (
  id uuid primary key references auth.users(id) on delete cascade,
  username text unique,
  display_name text,
  avatar_url text,
  role text not null default 'user' check (role in ('user','admin','owner')),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists public.games (
  id text primary key,
  title text not null,
  slug text unique not null,
  description text default '',
  thumbnail_url text default '',
  game_url text default '',
  category text default 'arcade',
  status text not null default 'published' check (status in ('draft','published','archived')),
  created_by uuid references public.profiles(id) on delete set null,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists public.game_results (
  id uuid primary key default gen_random_uuid(),
  user_id uuid references public.profiles(id) on delete set null,
  game_id text not null references public.games(id) on delete cascade,
  score integer not null check (score > 0 and score <= 1000000),
  duration_seconds integer check (duration_seconds is null or duration_seconds >= 0),
  player_name text not null default 'Player',
  metadata jsonb not null default '{}'::jsonb,
  created_at timestamptz not null default now()
);
create index if not exists game_results_game_score_idx on public.game_results (game_id, score desc);
create index if not exists game_results_user_idx on public.game_results (user_id);

create table if not exists public.game_reviews (
  id uuid primary key default gen_random_uuid(),
  game_id text not null references public.games(id) on delete cascade,
  user_id uuid not null references public.profiles(id) on delete cascade,
  rating integer not null check (rating between 1 and 5),
  review text default '',
  created_at timestamptz not null default now(),
  unique (game_id, user_id)
);

create table if not exists public.user_settings (
  user_id uuid primary key references public.profiles(id) on delete cascade,
  language text default 'ar',
  sound_enabled boolean default true,
  preferences jsonb not null default '{}'::jsonb,
  updated_at timestamptz not null default now()
);

create table if not exists public.game_plays (
  game_id text primary key references public.games(id) on delete cascade,
  plays bigint not null default 0,
  updated_at timestamptz not null default now()
);

-- Seed the 5 built-in games (ids match frontend routes)
insert into public.games (id, title, slug, description, category, status) values
  ('moto','GameMoto','moto','Motorcycle racing 3D','race','published'),
  ('minecraft','GameMine','minecraft','Building adventure 3D','build','published'),
  ('farm','GameFarm','farm','Farm simulation 3D','farm','published'),
  ('arena','GameArena','arena','Battle arena 3D','fight','published'),
  ('star','GameStar','star','Space shooter 3D','space','published')
on conflict (id) do nothing;

-- Row Level Security
alter table public.profiles enable row level security;
alter table public.games enable row level security;
alter table public.game_results enable row level security;
alter table public.game_reviews enable row level security;
alter table public.user_settings enable row level security;
alter table public.game_plays enable row level security;

drop policy if exists "public read profiles" on public.profiles;
create policy "public read profiles" on public.profiles for select using (true);

drop policy if exists "users update own profile" on public.profiles;
create policy "users update own profile" on public.profiles
  for update using (auth.uid() = id) with check (auth.uid() = id);

drop policy if exists "users insert own profile" on public.profiles;
create policy "users insert own profile" on public.profiles
  for insert with check (auth.uid() = id);

drop policy if exists "public read games" on public.games;
create policy "public read games" on public.games for select using (status = 'published');

drop policy if exists "public read results" on public.game_results;
create policy "public read results" on public.game_results for select using (true);

drop policy if exists "auth insert own result" on public.game_results;
create policy "auth insert own result" on public.game_results
  for insert with check (auth.uid() = user_id or user_id is null);

drop policy if exists "no update results" on public.game_results;
create policy "no update results" on public.game_results for update using (false);

drop policy if exists "no delete results" on public.game_results;
create policy "no delete results" on public.game_results for delete using (false);

drop policy if exists "public read reviews" on public.game_reviews;
create policy "public read reviews" on public.game_reviews for select using (true);

drop policy if exists "auth manage own review" on public.game_reviews;
create policy "auth manage own review" on public.game_reviews
  for all using (auth.uid() = user_id) with check (auth.uid() = user_id);

drop policy if exists "users read own settings" on public.user_settings;
create policy "users read own settings" on public.user_settings
  for select using (auth.uid() = user_id);

drop policy if exists "users write own settings" on public.user_settings;
create policy "users write own settings" on public.user_settings
  for all using (auth.uid() = user_id) with check (auth.uid() = user_id);

drop policy if exists "public read plays" on public.game_plays;
create policy "public read plays" on public.game_plays for select using (true);
