-- LOCAL ONLY: access rules after migrations 0001-0005. Stops at the first broken rule.
-- Everything is rolled back at the end. How to run: supabase/tests/run.sh
begin;
insert into auth.users (id, email, raw_user_meta_data) values
  ('aaaaaaaa-0000-4000-8000-00000000000a', 'anna.secret@test.local', '{}'),
  ('bbbbbbbb-0000-4000-8000-00000000000b', 'b@test.local', jsonb_build_object('full_name', repeat('x', 90))),
  ('cccccccc-0000-4000-8000-00000000000c', 'c@test.local', '{"display_name":"Carl"}');
insert into public.game_results (user_id, game_id, score) values ('bbbbbbbb-0000-4000-8000-00000000000b', 'moto', 50);
insert into public.user_settings (user_id) values ('bbbbbbbb-0000-4000-8000-00000000000b');
insert into public.game_reviews (game_id, user_id, rating) values ('moto', 'bbbbbbbb-0000-4000-8000-00000000000b', 5);
insert into public.kg_store (key, value) values ('kg:test', '1');
update public.profiles set role = 'admin' where id = 'cccccccc-0000-4000-8000-00000000000c'; -- as the server

create function pg_temp.act(uid text, app text default '') returns void language plpgsql as $$
begin
  perform set_config('request.jwt.claims', case when uid = '' then '' else json_build_object('sub', uid, 'client_id', app)::text end, true);
  execute 'set local role ' || case when uid = '' then 'anon' else 'authenticated' end;
end $$;
create function pg_temp.ok(what text, cond boolean) returns void language plpgsql as $$
begin
  if cond is not true then raise exception 'FAILED: %', what; end if;
  raise notice 'ok - %', what;
end $$;
-- true when the statement is refused, or touches no row
create function pg_temp.refused(q text) returns boolean language plpgsql as $$
declare n bigint;
begin
  execute q; get diagnostics n = row_count; return n = 0;
exception when insufficient_privilege or check_violation then return true;
end $$;

select pg_temp.ok('a new account without a name shows nothing of its e-mail', (select display_name from public.profiles where id::text like 'aaaa%') = 'لاعب-000A');
select pg_temp.ok('a long provider name is cut, sign-up works', (select length(display_name) from public.profiles where id::text like 'bbbb%') = 40);

-- visitor
select pg_temp.act('');
select pg_temp.ok('visitor reads no profile', (select count(*) from public.profiles) = 0);
select pg_temp.ok('visitor reads games', (select count(*) from public.games) > 0);
select pg_temp.ok('visitor reads scores', (select count(*) from public.game_results) = 1);
select pg_temp.ok('visitor reads no settings', (select count(*) from public.user_settings) = 0);
select pg_temp.ok('visitor reads no kg_store', (select count(*) from public.kg_store) = 0);
select pg_temp.ok('visitor reads no audit log', (select count(*) from public.admin_audit) = 0);
select pg_temp.ok('visitor writes no score', pg_temp.refused($q$insert into public.game_results (game_id, score) values ('moto', 9)$q$));
select pg_temp.ok('visitor writes no kg_store', pg_temp.refused($q$insert into public.kg_store (key) values ('x')$q$));
select pg_temp.ok('visitor inserts no profile', pg_temp.refused($q$insert into public.profiles (id) values (gen_random_uuid())$q$));
select pg_temp.ok('visitor cannot count plays', pg_temp.refused($q$select public.increment_play('moto')$q$));
reset role;

-- player A
select pg_temp.act('aaaaaaaa-0000-4000-8000-00000000000a');
select pg_temp.ok('player reads exactly the own profile', (select array_agg(id::text) from public.profiles) = array['aaaaaaaa-0000-4000-8000-00000000000a']);
select pg_temp.ok('player cannot update the own row directly', pg_temp.refused($q$update public.profiles set display_name = repeat('y', 5000)$q$));
select pg_temp.ok('player cannot raise the own role', pg_temp.refused($q$update public.profiles set role = 'owner'$q$));
select pg_temp.ok('player cannot delete profiles', pg_temp.refused($q$delete from public.profiles$q$));
select pg_temp.ok('player cannot insert a profile for someone else', pg_temp.refused($q$insert into public.profiles (id) values ('dddddddd-0000-4000-8000-00000000000d')$q$));
select pg_temp.ok('player cannot see settings of another', (select count(*) from public.user_settings) = 0);
select pg_temp.ok('player cannot change settings of another', pg_temp.refused($q$update public.user_settings set language = 'de'$q$));
select pg_temp.ok('player cannot change a review of another', pg_temp.refused($q$update public.game_reviews set rating = 1$q$));
select pg_temp.ok('player keeps the own settings', not pg_temp.refused($q$insert into public.user_settings (user_id) values ('aaaaaaaa-0000-4000-8000-00000000000a')$q$));
select pg_temp.ok('player cannot change scores', pg_temp.refused($q$update public.game_results set score = 999$q$));
select pg_temp.ok('site fallback: insert that ignores an existing row works', pg_temp.refused($q$insert into public.profiles (id, display_name) values ('aaaaaaaa-0000-4000-8000-00000000000a', 'A') on conflict (id) do nothing$q$));
reset role;

-- a missing profile row, created by the player: cleaned, and never privileged
delete from public.profiles where id::text like 'aaaa%';
select pg_temp.act('aaaaaaaa-0000-4000-8000-00000000000a');
insert into public.profiles (id, display_name, avatar_url, role, permissions) values
  ('aaaaaaaa-0000-4000-8000-00000000000a', repeat('z', 500), 'javascript:alert(1)', 'owner', '{"users.view":true}') on conflict (id) do nothing;
select pg_temp.ok('own insert is cleaned', (select role = 'user' and permissions = '{}' and length(display_name) = 40 and avatar_url is null from public.profiles));
reset role;

-- an app connected through /connect
select pg_temp.act('bbbbbbbb-0000-4000-8000-00000000000b', 'some-app');
select pg_temp.ok('connected app reads no settings', (select count(*) from public.user_settings) = 0);
select pg_temp.ok('connected app changes no review', pg_temp.refused($q$update public.game_reviews set rating = 1$q$));
reset role;

-- the server
select set_config('request.jwt.claims', '', true);
set local role service_role;
select pg_temp.ok('server reads all profiles', (select count(*) from public.profiles) = 3);
select pg_temp.ok('server changes a role', not pg_temp.refused($q$update public.profiles set role = 'admin' where id::text like 'bbbb%'$q$));
select pg_temp.ok('server counts plays', (select public.increment_play('moto')) >= 1);
reset role;
rollback;
