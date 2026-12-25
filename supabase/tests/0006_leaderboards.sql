-- LOCAL ONLY: ranked boards after migration 0006. Everything is rolled back.
begin;
create function pg_temp.ok(what text, cond boolean) returns void language plpgsql as $$
begin
  if cond is not true then raise exception 'FAILED: %', what; end if;
  raise notice 'ok - %', what;
end $$;
insert into auth.users (id, email) select ('00000000-0000-4000-8000-00000000000' || n)::uuid, n || '@test.local' from generate_series(1, 3) n;
update public.profiles set suspended = true where id = '00000000-0000-4000-8000-000000000003'; -- as the server
insert into public.game_results (id, game_id, score, user_id, player_name, created_at) values
  ('00000000-0000-4000-8000-0000000000a1', 'moto', 90, '00000000-0000-4000-8000-000000000001', 'x', '2026-12-02'),
  ('00000000-0000-4000-8000-0000000000a2', 'moto', 80, '00000000-0000-4000-8000-000000000001', 'x', '2026-12-01'),
  ('00000000-0000-4000-8000-0000000000a3', 'moto', 90, null, 'Zed', '2026-12-01'),
  ('00000000-0000-4000-8000-0000000000a4', 'moto', 10, null, ' zed ', '2026-12-05'),
  ('00000000-0000-4000-8000-0000000000a5', 'moto', 5, '00000000-0000-4000-8000-000000000002', 'x', '2026-12-05'),
  ('00000000-0000-4000-8000-0000000000a6', 'moto', 999, '00000000-0000-4000-8000-000000000003', 'x', '2026-12-05'),
  ('00000000-0000-4000-8000-0000000000a7', 'star', 7, null, 'Zed', '2026-12-05');
select pg_temp.ok('one row per player, equal scores: first one ahead, suspended left out',
  (select array_agg(right(id::text, 2) order by rank) from public.kg_best_scores(array['moto'])) = array['a3', 'a1', 'a5']);
select pg_temp.ok('the total counts players', (select bool_and(total = 3) from public.kg_best_scores(array['moto'], null, 1)));
select pg_temp.ok('second page', (select array_agg(rank) from public.kg_best_scores(array['moto'], null, 1, 1)) = array[2::bigint]);
select pg_temp.ok('the own row comes with any page', (select array_agg(rank order by rank) from public.kg_best_scores(array['moto'], null, 1, 0, '00000000-0000-4000-8000-000000000002')) = array[1::bigint, 3]);
select pg_temp.ok('since', (select array_agg(right(id::text, 2) order by rank) from public.kg_best_scores(array['moto'], '2026-12-05')) = array['a4', 'a5']);
select pg_temp.ok('games are ranked apart', (select count(*) from public.kg_best_scores(array['moto', 'star']) where rank = 1) = 2);
select pg_temp.ok('players and visitors cannot call it',
  not has_function_privilege('anon', 'public.kg_best_scores(text[],timestamptz,integer,integer,uuid)', 'execute')
  and not has_function_privilege('authenticated', 'public.kg_best_scores(text[],timestamptz,integer,integer,uuid)', 'execute'));
rollback;
