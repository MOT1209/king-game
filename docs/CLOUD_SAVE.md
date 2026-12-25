# Cloud saves

A signed-in player's progress lives in the account and on the device. Guests keep it on the device; signing in moves it into the account.

## Parts

| File | Job |
|---|---|
| `shared/saveGames.js` | The games, the size limit and the check of each save. Used by browser and API |
| `api/saves/[game].js` | The endpoint. `/api/saves/hotel` goes to `api/_lib/hotelSave.js`, which keeps its own rules |
| `src/lib/cloudSave.js` | The rules: what to load, when to upload, retries, conflicts, several people on one device |
| `src/lib/saveAdapters.js` | How each game stores progress on the device, and the summary shown in a conflict |
| `src/hooks/useCloudSave.js` | `useCloudSave` for games of the site, `useFrameSave` for games in a frame |
| `src/components/SaveStatus.jsx` | The cloud icon, its panel, and the choice between two copies |

Kinds of data, kept apart: account data in `profiles`; progress of one game in `kg_store` under `save:<game>:<account id>`; best scores and SDK saves in the private collections (`kg:col:…`); results in `game_results`.

## Endpoint

Account from the bearer token only. No table or migration was added: `kg_store` has no access rules for browsers, only the server reads it.

- `GET /api/saves/<game>` → `{ save, rev, updatedAt, backup }`
- `PUT { save, baseRev, keepOld? }` → replaces the save the caller has seen. Another `rev` on the server: `409` with the stored save, and nothing changes
- `PUT { backup }` → stores the copy the player did not choose
- `PUT { restore: true, baseRev }` → swaps save and backup

`rev` and the time come from the server. Saves from before this system (`kg:col:<game>:u:<id>`) are read as `rev: 0`; the old rows are never changed.

## Conflicts

The device remembers the revision and a fingerprint of the last confirmed state.

| Device | Account | Result |
|---|---|---|
| unchanged | newer | the account's copy is loaded |
| changed | unchanged | upload |
| changed | changed | the player chooses; the other copy becomes the backup |
| empty | has progress | the account's copy; empty defaults never win |

## A new game with progress

1. Add it to `SAVE_GAMES` (limit and check), and its storage keys to `LS_KEYS` if it runs in a frame.
2. Add an adapter: `read`, `write`, `isEmpty`, `summary`. New summary words go into `save.sum.*` in three languages.
3. Site game: `useCloudSave(id, { onLoaded })`, save on the device as usual, then `cloudChanged(id)`; at the end of a run `cloudChanged(id, { now: true })`. Frame game: `EmbeddedGame` does it.
4. Add a sample to `SAMPLES` in `tests/cloudSave.test.js`; the tests fail until all three lists agree.

## Limits

- Unsent progress of a game is sent while that game is open, or the next time it opens.
- King Craft: all worlds together up to 2 MB, sent at most once a minute. Above that they stay on the device and the icon says so.
- One backup per game.
- Volume, language, graphics and the ghost of the daily bike track stay on the device.
