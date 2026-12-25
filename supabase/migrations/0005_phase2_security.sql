-- Phase 2 security repair. Run after 0001-0004, and AFTER the site version that
-- ships with it is live (older pages write profiles in a way section 2 refuses).
-- Safe to re-run. Changes no stored row and drops no table.
-- Undo: supabase/rollback/0005_phase2_security_down.sql
-- Check: supabase/tests/0005_policies.sql

begin;

-- 1) KG-008: profiles were readable by everyone, with role, permissions,
-- suspension and last visit. The site reads only the visitor's own row here;
-- names and photos on the boards come from the API (service role).
drop policy if exists "public read profiles" on public.profiles;
drop policy if exists "users read own profile" on public.profiles;
create policy "users read own profile" on public.profiles
  for select using ((select auth.uid()) = id);

-- 2) KG-015: a direct update skipped the checks of api/profile.js (length of the
-- name, address of the photo). Changes go through the server only. INSERT stays
-- for an account whose row is missing, and is cleaned in section 3.
revoke update, delete on public.profiles from anon, authenticated;
revoke insert on public.profiles from anon;

-- 3) Same function as 0003, plus the cleaning of a row the player inserts.
create or replace function public.protect_profile_role() returns trigger
language plpgsql security definer set search_path = public as $$
begin
  if auth.uid() is null then return new; end if;
  if tg_op = 'INSERT' then
    new.role := 'user';
    new.permissions := '{}'::jsonb;
    new.suspended := false;
    new.username := null;
    new.display_name := left(new.display_name, 40);
    if new.avatar_url !~* '^https://' or length(new.avatar_url) > 500 then new.avatar_url := null; end if;
  else
    new.role := old.role;
    new.permissions := old.permissions;
    new.suspended := old.suspended;
  end if;
  return new;
end $$;

-- 4) KG-009: names are public, so a new account without a name no longer gets
-- the first part of its e-mail address. Existing names are left as they are.
create or replace function public.handle_new_user() returns trigger
language plpgsql security definer set search_path = public as $$
begin
  insert into public.profiles (id, display_name, avatar_url)
  values (
    new.id,
    left(coalesce(nullif(trim(new.raw_user_meta_data->>'display_name'), ''), nullif(trim(new.raw_user_meta_data->>'full_name'), ''),
                  nullif(trim(new.raw_user_meta_data->>'user_name'), ''), 'لاعب-' || upper(right(new.id::text, 4))), 40),
    new.raw_user_meta_data->>'avatar_url')
  on conflict (id) do nothing;
  return new;
end $$;

-- 5) KG-019: the daily boards filter by date; the two foreign keys had no index.
create index if not exists game_results_game_created_idx on public.game_results (game_id, created_at desc);
create index if not exists game_reviews_user_idx on public.game_reviews (user_id);
create index if not exists games_created_by_idx on public.games (created_by);

commit;
