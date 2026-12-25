-- Phase 4: ranked boards computed by the database. Run after 0001-0005. Safe to
-- re-run. Adds one function and two indexes; changes no row, table or policy.
-- The site works without it (api/_lib/boards.js then reads all results of a game),
-- so it can go in at any time.
-- Undo: supabase/rollback/0006_leaderboards_down.sql
-- Check: supabase/tests/0006_leaderboards.sql

begin;

create index if not exists game_results_board_idx on public.game_results (game_id, score desc, created_at, id);
create index if not exists game_results_user_created_idx on public.game_results (user_id, created_at desc);

-- The best result of each player of each game, ranked. Equal scores: who reached it
-- first is ahead. Returns ranks p_offset+1 .. p_offset+p_limit, plus the row of p_user.
create or replace function public.kg_best_scores(
  p_games text[], p_since timestamptz default null, p_limit integer default 50, p_offset integer default 0, p_user uuid default null)
returns table (id uuid, game_id text, score integer, player_name text, user_id uuid, created_at timestamptz, rank bigint, total bigint)
language sql stable set search_path = '' as $$
  with best as (
    select distinct on (r.game_id, coalesce(r.user_id::text, 'n:' || lower(btrim(r.player_name))))
           r.id, r.game_id, r.score, r.player_name, r.user_id, r.created_at
    from public.game_results r
    left join public.profiles p on p.id = r.user_id
    where r.game_id = any (p_games)
      and (p_since is null or r.created_at >= p_since)
      and not coalesce(p.suspended, false)
    order by r.game_id, coalesce(r.user_id::text, 'n:' || lower(btrim(r.player_name))), r.score desc, r.created_at, r.id
  ), ranked as (
    select b.*, row_number() over (partition by b.game_id order by b.score desc, b.created_at, b.id) as rank,
           count(*) over (partition by b.game_id) as total
    from best b
  )
  select * from ranked k
  where (k.rank > p_offset and k.rank <= p_offset + p_limit) or k.user_id = p_user
  order by k.game_id, k.rank
$$;
-- The server only: suspension is not public.
revoke all on function public.kg_best_scores(text[], timestamptz, integer, integer, uuid) from public, anon, authenticated;
grant execute on function public.kg_best_scores(text[], timestamptz, integer, integer, uuid) to service_role;

commit;
notify pgrst, 'reload schema';
