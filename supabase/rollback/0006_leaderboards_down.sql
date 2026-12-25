-- Undo 0006. No data is lost; the API goes back to counting ranks itself.
begin;
drop function if exists public.kg_best_scores(text[], timestamptz, integer, integer, uuid);
drop index if exists public.game_results_board_idx;
drop index if exists public.game_results_user_created_idx;
commit;
notify pgrst, 'reload schema';
