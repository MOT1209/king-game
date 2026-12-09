-- Roles and the admin dashboard (run after 0001 and 0002). Safe to re-run.
--   owner : full control of everything.
--   admin : only what the owner grants in profiles.permissions.
--   user  : a regular player.

alter table public.profiles add column if not exists permissions jsonb not null default '{}'::jsonb;
alter table public.profiles add column if not exists suspended boolean not null default false;
alter table public.profiles add column if not exists last_seen_at timestamptz;

-- 1) Every account gets a profile row, created by the database.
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
drop trigger if exists on_auth_user_created on auth.users;
create trigger on_auth_user_created after insert on auth.users
  for each row execute function public.handle_new_user();

-- Accounts created before this trigger existed.
insert into public.profiles (id, display_name, avatar_url)
select u.id,
       coalesce(u.raw_user_meta_data->>'display_name', u.raw_user_meta_data->>'full_name',
                u.raw_user_meta_data->>'user_name', split_part(coalesce(u.email, ''), '@', 1), 'Player'),
       u.raw_user_meta_data->>'avatar_url'
from auth.users u
on conflict (id) do nothing;

-- 2) Players cannot change role, permissions or suspension through the API; only the server can.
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
drop trigger if exists profiles_protect_role on public.profiles;
create trigger profiles_protect_role before insert or update on public.profiles
  for each row execute function public.protect_profile_role();

-- 3) What admins did, for the owner to review. Server (service role) only.
create table if not exists public.admin_audit (
  id bigserial primary key,
  actor_id uuid,
  actor_email text,
  action text not null,
  target text,
  details jsonb not null default '{}'::jsonb,
  created_at timestamptz not null default now()
);
create index if not exists admin_audit_created_idx on public.admin_audit (created_at desc);
alter table public.admin_audit enable row level security;

-- 4) The site owner.
update public.profiles set role = 'owner'
where id in (select id from auth.users where lower(email) = 'zwnt45602@gmail.com');
