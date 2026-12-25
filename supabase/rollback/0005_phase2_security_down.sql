-- Undoes 0005_phase2_security.sql: policies, grants and functions as in 0001-0003.
-- It brings back KG-008, KG-009 and KG-015, so use it only if 0005 breaks something.
begin;

drop policy if exists "users read own profile" on public.profiles;
drop policy if exists "public read profiles" on public.profiles;
create policy "public read profiles" on public.profiles for select using (true);

grant insert, update, delete on public.profiles to anon, authenticated;

create or replace function public.protect_profile_role() returns trigger
language plpgsql security definer set search_path = public as $$
begin
  if auth.uid() is null then return new; end if;
  if tg_op = 'INSERT' then
    new.role := 'user';
    new.permissions := '{}'::jsonb;
    new.suspended := false;
  else
    new.role := old.role;
    new.permissions := old.permissions;
    new.suspended := old.suspended;
  end if;
  return new;
end $$;

create or replace function public.handle_new_user() returns trigger
language plpgsql security definer set search_path = public as $$
begin
  insert into public.profiles (id, display_name, avatar_url)
  values (
    new.id,
    coalesce(new.raw_user_meta_data->>'display_name', new.raw_user_meta_data->>'full_name',
             new.raw_user_meta_data->>'user_name', split_part(coalesce(new.email, ''), '@', 1), 'Player'),
    new.raw_user_meta_data->>'avatar_url')
  on conflict (id) do nothing;
  return new;
end $$;

drop index if exists public.game_results_game_created_idx;
drop index if exists public.game_reviews_user_idx;
drop index if exists public.games_created_by_idx;

commit;
