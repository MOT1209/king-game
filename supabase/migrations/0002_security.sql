-- Security hardening (run after 0001). Safe to re-run.

-- 1) Tables used by the /api/app/* shims. Service-role only: RLS on, no policies.
create table if not exists public.kg_store (
  key text primary key,
  value jsonb,
  updated_at timestamptz not null default now()
);
alter table public.kg_store enable row level security;

create table if not exists public.kg_records (
  id text primary key,
  collection text not null,
  data jsonb not null default '{}'::jsonb,
  created_by text,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  expires_at timestamptz
);
create index if not exists kg_records_collection_idx on public.kg_records (collection);
alter table public.kg_records enable row level security;

-- 2) Users must not be able to change their own role (or anyone's) through the API.
create or replace function public.protect_profile_role() returns trigger
language plpgsql security definer set search_path = public as $$
begin
  if tg_op = 'INSERT' then
    if auth.uid() is not null then new.role := 'user'; end if;
  elsif new.role is distinct from old.role and auth.uid() is not null then
    new.role := old.role;
  end if;
  return new;
end $$;
drop trigger if exists profiles_protect_role on public.profiles;
create trigger profiles_protect_role before insert or update on public.profiles
  for each row execute function public.protect_profile_role();

-- 3) Scores are written only by the server (service role) after validation.
drop policy if exists "auth insert own result" on public.game_results;
revoke insert, update, delete on public.game_results from anon, authenticated;

-- 4) Play counter: atomic increment, callable by the service role only.
create or replace function public.increment_play(p_game text) returns bigint
language sql security definer set search_path = public as $$
  insert into public.game_plays (game_id, plays, updated_at) values (p_game, 1, now())
  on conflict (game_id) do update set plays = public.game_plays.plays + 1, updated_at = now()
  returning plays;
$$;
revoke all on function public.increment_play(text) from public, anon, authenticated;
grant execute on function public.increment_play(text) to service_role;
