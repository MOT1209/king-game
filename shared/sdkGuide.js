// The King SDK instructions an AI assistant needs to prepare a game for King Game.
// One text, two readers: the MCP tool get_sdk_guide and the "copy for your AI"
// button in the developer studio. Keep it in step with src/sdk/king-sdk.js.
export const SDK_GUIDE = `# King SDK — how to prepare a game for King Game (kinggame.dpdns.org)

## Include it (one line, inside <head>, before the game's own scripts)
<script src="https://kinggame.dpdns.org/sdk/king-sdk.js"></script>

## Must do
- KingGame.score(n): while playing, whenever the score changes.
- KingGame.gameOver(n): once, when a round ends. n is a whole number from 0 to 1000000.

## Should do
- Save progress with KingGame.save(obj, (ok, error) => {}) and read it with KingGame.load(data => {}). data is null on the first visit. Limit: 200 KB per game.
- localStorage is NOT kept inside the platform frame. Use save/load instead.
- KingGame.on('pause', fn) and KingGame.on('resume', fn): stop and continue the game loop.
- KingGame.on('mute', muted => {}): turn the sound off and on. KingGame.muted holds the current state.

## Can do
- KingGame.unlock('first-win', 'First win', isNew => {}): achievement. The key uses letters, digits, - and _.
- KingGame.getLeaderboard({ limit: 10 }, rows => {}): rows are [{ rank, name, score, you }].
- KingGame.toast(text), KingGame.haptic(ms), KingGame.requestFullscreen(), KingGame.exit().
- KingGame.player is { name, signedIn } or null. KingGame.locale is 'ar', 'de' or 'en'.
- Promise versions: saveAsync, loadAsync, getLeaderboardAsync, unlockAsync, getAchievementsAsync.

## Rules for the game file
- One HTML file, 4 MB at most, with CSS, JavaScript, images and sounds inside it (images and sounds as data: URIs).
- Relative files (src="img/a.png") do not exist on the platform and will not load.
- Larger games, and Unity or Godot exports: host them on your own HTTPS address and submit that link instead.
- Works with touch and with mouse or keyboard. Include <meta name="viewport" content="width=device-width, initial-scale=1">.
- No logins, no ads, no collecting personal data, and only content the developer has the rights to.
- The game must still start when the SDK is not answering (opened outside the platform).

## Engines
Adapter files are under https://kinggame.dpdns.org/sdk/engines/ :
unity/KingGame.cs + unity/KingGame.jslib, godot/king_game.gd, defold/king_game.lua, gamemaker/KingGame.js + gamemaker/KingGame.gml, c/king_game.h, rust/king_game.rs, python/king_game.py, typescript/king-sdk.d.ts
Working example: https://kinggame.dpdns.org/sdk/example-game.html
`
