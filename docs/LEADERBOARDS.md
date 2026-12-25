# Scores, leaderboards and achievements

## A score, from the game to the board

1. A game page opens: `POST /api/games-play` returns a play token signed by the server. It holds the game, the start time and, when signed in, the account.
2. A round ends: `recordScore()` (`src/lib/backend.js`) sends `POST /api/scores` with the token and a `runId`, one id per round. No connection: the best unsent score of the game waits on the device and is sent on the next visit (`pendingScores.js`).
3. The server (`api/scores.js`) checks, in this order: known game, score possible in that game, token genuine and for this game, 5 s to 3 h old, score reachable in that time, token and sender are the same account, rate limits, account not suspended, game not hidden.
4. The row id in `game_results` is made from owner + game + `runId`. The same round sent again hits the same primary key and adds nothing (`duplicate: true`).

The rules per game are in `shared/scoreRules.js`. **A new game that sends scores needs an entry there**; without one it has no board, no tab and does not count for the "every game" badge. The King Hotel keeps its own board (`/api/saves/hotel?board=1`); The King Referee sends no score.

## Boards

`GET /api/leaderboard?best=1&game=<id>` or `&games=<id>,<id>` (60 at most), with `since=YYYY-MM-DD`, `limit` (200 at most) and `offset`. One row per player with `rank`, the number of players (`total`) and, for a signed-in caller, the own row (`me`) even when it is on another page. Without `best=1` the endpoint answers as before (raw results).

- A player is the account, or for a guest the typed name.
- Equal scores: who reached it first is ahead, then the row id. The order never changes between two requests.
- Suspended accounts and hidden games are left out before ranks are counted.
- Periods: today, last 7 days, this month, all time. Days are UTC.

Ranks come from the database function `kg_best_scores` (migration `0006`). While it is not installed, `api/_lib/boards.js` computes the same from the raw rows, at most the 10,000 best results per game.

The full board is shown in the admin dashboard only (tab Leaderboard), by the owner's decision. Players see the daily challenge, the boards inside the bike and arena games, and their own ranks on the profile page.

## Achievements

Defined in `shared/achievements.js`, texts `badges.<key>` in `src/i18n/dict.js`. For an account the server measures them from the recorded results after every saved score and on every profile visit (`api/_lib/progress.js`), and stores each unlock once in `kg_store` under `ach:<account id>`: `{ v: 1, got: { <key>: { at, by } } }`. An unlock stays when somebody takes the lead. `by` is the result that unlocked it: when the owner deletes that result in the dashboard, the unlock goes too, and returns only if it is still deserved.

Nothing in a request can claim an achievement. Guests see the badges that can be read from the boards, on their device only.

`GET /api/profile?view=progress` (signed in, own data only): statistics, ranks, latest 10 results, achievements.

Achievements of developer games (King SDK `unlock`) are separate and unchanged.

## Rewards

There is no platform currency. Coins belong to single games and live in the player's own save. Achievements give no coins.

## Limits

- Games run in the browser. The checks stop impossible, repeated and foreign scores, not a cheater who waits and sends a possible number. The dashboard marks results far above the usual (`scoreCheck.js`); the owner deletes them.
- Rate limits count per server instance.
- Achievements first given to an existing player on a profile visit have no `by`, so deleting a result later does not take those back.
- A guest name is not protected: two guests with the same name share a row.
