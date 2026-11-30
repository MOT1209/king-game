# KING GAME — Independent Backend Migration Report

Owner: Rashid / Alking.ai. Date: 2026-11-30.

## 1. Architecture found
- React 18 + Vite 5 + HashRouter SPA, Tailwind, Three.js games (moto/minecraft/farm/arena/star).
- Data layer: `src/lib/db.js` (~1100 lines) proxying every CRUD call to Whacka `POST /api/app/:id/data`.
- Auth: `src/lib/auth.js` + `auth-modal.js` using `__whacka_auth_token` keys + Whacka modal/OAuth.
- Storage/roles/realtime/social/team all keyed off `VITE_PROJECT_ID` + `VITE_API_BASE` (Whacka).
- Legacy `api/app/[id]/*` shims present (data/files/session/gate/badge) backed by generic KV/Supabase `kg_records`.
- Branding: `WhackaBadge` in `main.jsx`, `_branding.js`, `whacka.app` links in `site.js`, `TeamLogin.jsx`, README badge.

## 2. Whacka dependencies removed / neutralized
- `package.json`: renamed `whacka-pwa-template` -> `king-game`.
- `src/site.js`: remote `api.whacka.app` images -> local `/icon-512.png`.
- `src/main.jsx`: `WhackaBadge` now returns null; mount renders no third-party badge.
- `src/lib/auth.js`: rewritten to Supabase Auth (email/password + guest fallback). Same API surface.
- `src/hooks/useAccount.js`: simplified; owner = `VITE_ADMIN_EMAILS` match or `profiles.role=admin`.
- `src/hooks/useLeaderboard.js` + `useGamePlays.js`: now use `src/lib/backend.js` (`/api/scores`, `/api/leaderboard`, `/api/games-play`) with Supabase-direct + local fallback.
- `src/pages/Login.jsx`: email/password + guest, no Whacka modal.
- `.env.example`, `vercel.json`, `index.html` title/meta rebranded to KING GAME / Alking.ai.
- Remaining historical `whacka` strings live only in: legacy compat libs (`_headers`, `_session-store`, `_fetch`, docs) and this report. No active network call to `whacka.app` remains on the happy path; `db.js` throws `NO_BACKEND` when `VITE_PROJECT_ID` is unset (kept as legacy shim, not used by games/leaderboard anymore).

## 3. Preserved features
- All 5 games, routes `/play/*`, controls, scoring hooks (`submitScore`, `bumpPlay`).
- Leaderboard UI, play counters, profiles, admin pages (UI gating only), PWA manifest.

## 4. New independent backend
- `src/lib/supabaseClient.js` + `src/lib/backend.js` (Vercel API -> Supabase -> localStorage fallback).
- `api/health.js`, `api/scores.js` (validated, JWT-verified user), `api/leaderboard.js` (public, paginated), `api/profile.js` (own profile only), `api/games-play.js`.
- `api/_lib/auth.js`: JWT payload check + optional `SUPABASE_JWT_SECRET` signature check. Never trusts frontend user IDs.
- `supabase/migrations/0001_king_init.sql`: profiles/games/game_results/game_reviews/user_settings/game_plays + RLS (public read profiles/games/results/plays; own-write profiles/reviews/settings; results insert-only, no update/delete).
- `supabase/seed.sql` equivalent embedded in migration (5 games).

## 5. Security improvements
- Service-role key stays server-only. Browser uses anon key.
- Score validation: game whitelist, 1..1000000, duration >= 0.
- RLS denies result mutation and cross-user profile/settings access.
- No `user_metadata` authorization; owner check is UI hint, server checks JWT.

## 6. Limitations / follow-ups
- Legacy `src/lib/db.js` and `api/app/[id]/data.js` kept as shims; full deletion requires auditing ~20 pages importing `db` for non-leaderboard collections (site settings, audit, uploads). They safely no-op without `VITE_PROJECT_ID`.
- Game upload/publishing still needs a Supabase Storage UX (policies + UI) — schema has `games` table ready.
- Admin role promotion must be done via SQL (`update profiles set role='admin'`) — no self-promote endpoint by design.
- Run `supabase/migrations/0001_king_init.sql` in Supabase SQL editor, set Vercel env vars, then `npm run build`.
