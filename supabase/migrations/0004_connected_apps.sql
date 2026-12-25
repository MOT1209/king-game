-- Apps connected through /connect (Claude, Codex…) hold a token of the person's
-- account that carries a client_id claim; the site's own sessions carry none.
-- King Game serves those apps through /mcp only, on the server. Straight to the
-- database they may read what is public, change nothing, and see no settings.
-- Restrictive policies are checked in addition to the existing ones, so nothing
-- changes for the site itself. Run after 0001-0003. Safe to re-run.

create or replace function public.is_connected_app() returns boolean
language sql stable set search_path = '' as $$
  select coalesce(auth.jwt() ->> 'client_id', '') <> ''
$$;

do $$
declare t text;
begin
  foreach t in array array['profiles', 'game_results', 'game_reviews', 'user_settings'] loop
    execute format('drop policy if exists "connected apps no insert" on public.%I', t);
    execute format('create policy "connected apps no insert" on public.%I as restrictive for insert with check (not (select public.is_connected_app()))', t);
    execute format('drop policy if exists "connected apps no update" on public.%I', t);
    execute format('create policy "connected apps no update" on public.%I as restrictive for update using (not (select public.is_connected_app()))', t);
    execute format('drop policy if exists "connected apps no delete" on public.%I', t);
    execute format('create policy "connected apps no delete" on public.%I as restrictive for delete using (not (select public.is_connected_app()))', t);
  end loop;
end $$;

drop policy if exists "connected apps no read" on public.user_settings;
create policy "connected apps no read" on public.user_settings
  as restrictive for select using (not (select public.is_connected_app()));
