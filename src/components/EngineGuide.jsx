/**
 * King SDK مع كل المحركات: لكل محرك خطوات قصيرة ومقتطف كود وملفات للتنزيل.
 * الملفات تُخدم من /sdk/engines/ (المصدر: src/sdk/engines/).
 */
import { useState } from 'react'
import { Check, Copy, Download, Layers } from 'lucide-react'
import { useI18n } from '../i18n'

const F = (p) => '/sdk/engines/' + p

export const ENGINES = [
  {
    id: 'web', emoji: '🌐', name: 'HTML5 · JavaScript · TypeScript',
    tags: 'Phaser · PixiJS · Three.js · Babylon.js · PlayCanvas · Kaboom · Excalibur',
    files: [F('typescript/king-sdk.d.ts')],
    code: `<script src="https://kinggame.dpdns.org/sdk/king-sdk.js"></script>
<script>
  KingGame.score(points)
  KingGame.gameOver(points)
  const best = await KingGame.loadAsync()
  await KingGame.saveAsync({ best: 120 })
  const rows = await KingGame.getLeaderboardAsync({ limit: 10 })
  KingGame.on('pause', () => game.pause())
</script>`,
  },
  {
    id: 'unity', emoji: '🎮', name: 'Unity (C#)', tags: 'WebGL',
    files: [F('unity/KingGame.cs'), F('unity/KingGame.jslib')],
    code: `// Assets/Plugins/WebGL/KingGame.jslib  +  KingGame.cs
KingGame.Score(points);
KingGame.GameOver(points);
KingGame.Save(JsonUtility.ToJson(progress), ok => Debug.Log(ok));
KingGame.Load(json => progress = JsonUtility.FromJson<Progress>(json));
KingGame.GetLeaderboard(10, rows => { foreach (var r in rows) Debug.Log(r.name); });
KingGame.OnPause += () => Time.timeScale = 0;`,
  },
  {
    id: 'godot', emoji: '🤖', name: 'Godot 4 (GDScript)', tags: 'Web export',
    files: [F('godot/king_game.gd')],
    code: `# Project Settings > Autoload: king_game.gd  →  "KingGame"
KingGame.score(points)
KingGame.game_over(points)
KingGame.save_data({"best": best}, func(ok): print(ok))
KingGame.load_data(func(data): best = data.get("best", 0) if data else 0)
KingGame.get_leaderboard(10, func(rows): print(rows))
KingGame.paused.connect(func(): get_tree().paused = true)`,
  },
  {
    id: 'construct', emoji: '🧱', name: 'Construct 3', tags: 'Scripting · Execute JavaScript',
    files: [],
    code: `// Project > Files: add king-sdk.js, or in an "Execute JavaScript" action:
KingGame.score(runtime.globalVars.Score)
KingGame.gameOver(runtime.globalVars.Score)
// event sheet scripting:
const rows = await KingGame.getLeaderboardAsync({ limit: 5 })`,
  },
  {
    id: 'gdevelop', emoji: '🟣', name: 'GDevelop', tags: 'JavaScript code event',
    files: [],
    code: `// Add a "JavaScript code" event:
const score = runtimeScene.getVariables().get("Score").getAsNumber()
window.KingGame && KingGame.score(score)
// at game over:
window.KingGame && KingGame.gameOver(score)`,
  },
  {
    id: 'cocos', emoji: '🥥', name: 'Cocos Creator (TS)', tags: 'Web Mobile / Web Desktop',
    files: [F('typescript/king-sdk.d.ts')],
    code: `// build-templates/web-mobile/index.html: add the script tag
// any component (TypeScript, with king-sdk.d.ts):
window.KingGame?.score(this.points)
const rows = await window.KingGame?.getLeaderboardAsync({ limit: 10 })`,
  },
  {
    id: 'defold', emoji: '🦊', name: 'Defold (Lua)', tags: 'HTML5 bundle',
    files: [F('defold/king_game.lua')],
    code: `local king = require "king.king_game"
function init(self) king.init() end
function update(self, dt) king.update() end
king.score(points) ; king.game_over(points)
king.save({ best = best }, function(ok) print(ok) end)
king.on("pause", function() --[[ pause ]] end)`,
  },
  {
    id: 'gamemaker', emoji: '🕹️', name: 'GameMaker (GML)', tags: 'HTML5 / GX.games',
    files: [F('gamemaker/KingGame.js'), F('gamemaker/KingGame.gml')],
    code: `// Extension: KingGame.js  ·  persistent obj_king:
// Create:  king_init();     Step:  king_step();
king_score(points);
king_game_over(points);
king_save({ best: global.best }, function(ok) { show_debug_message(ok); });
king_leaderboard(10, function(rows) { /* ... */ });`,
  },
  {
    id: 'c', emoji: '⚙️', name: 'C / C++ (Emscripten)', tags: 'raylib · SDL2 · sokol · bgfx',
    files: [F('c/king_game.h')],
    code: `#include "king_game.h"
kg_score(points);
kg_game_over(points);
char *id = kg_request("leaderboard", "{\\"limit\\":10}");
// every frame:
char *r = kg_poll(id); if (r[0]) { /* JSON */ } free(r);`,
  },
  {
    id: 'rust', emoji: '🦀', name: 'Rust (WebAssembly)', tags: 'Bevy · macroquad · wasm-bindgen',
    files: [F('rust/king_game.rs')],
    code: `mod king_game;
king_game::score(120);
let id = king_game::request("save", r#"{"data":{"best":120}}"#);
// each frame:
let answer = king_game::poll(&id);
while let Some(ev) = king_game::next_event() { /* pause… */ }`,
  },
  {
    id: 'python', emoji: '🐍', name: 'Python (pygame + pygbag)', tags: 'pygame-ce',
    files: [F('python/king_game.py')],
    code: `import king_game as king
king.score(points)
king.game_over(points)
await king.save({"best": 120})
best = await king.load()
for ev in king.events(): ...`,
  },
  {
    id: 'other', emoji: '🧩', name: 'أي لغة أو محرك آخر', tags: 'Go · Kotlin/JS · C# Blazor · Haxe/OpenFL · LÖVE (love.js) · Ren\u2019Py Web · Flutter Web · TurboWarp',
    files: [],
    code: `// Any language that can call a JavaScript function and read a string:
KingGame.call("score", "120")                     // → true
id = KingGame.request("leaderboard", '{"limit":10}')
KingGame.poll(id)       // "" while waiting, then JSON (once)
KingGame.nextEvent()    // "" or {"type":"pause"}
KingGame.state()        // {"player":…,"muted":…}`,
  },
]

export default function EngineGuide() {
  const { t } = useI18n()
  const [pick, setPick] = useState('web')
  const [copied, setCopied] = useState(false)
  const e = ENGINES.find((x) => x.id === pick) || ENGINES[0]

  async function copy() {
    try {
      await navigator.clipboard.writeText(e.code)
      setCopied(true)
      setTimeout(() => setCopied(false), 1800)
    } catch {
      /* select manually */
    }
  }

  return (
    <section className="panel mt-4 rounded-3xl p-5">
      <div className="flex items-center gap-2 text-amber-300">
        <Layers className="h-4 w-4" />
        <h2 className="font-display text-lg text-white/95">{t('eng.title')}</h2>
      </div>
      <p className="mt-1.5 text-[12.5px] leading-relaxed text-white/55">{t('eng.sub')}</p>

      <div className="no-scrollbar mt-3 flex gap-1.5 overflow-x-auto pb-1" role="tablist">
        {ENGINES.map((x) => (
          <button
            key={x.id}
            type="button"
            role="tab"
            aria-selected={pick === x.id}
            onClick={() => setPick(x.id)}
            className={`pad-btn shrink-0 rounded-full border px-3 py-1.5 text-[12px] transition ${
              pick === x.id ? 'border-amber-400/60 bg-amber-400/15 text-amber-100' : 'border-white/10 bg-black/20 text-white/60 hover:text-white/85'
            }`}
          >
            <span aria-hidden="true" className="me-1">{x.emoji}</span>
            {x.id === 'other' ? t('eng.other') : x.name}
          </button>
        ))}
      </div>

      <div className="mt-3 rounded-2xl border border-white/[0.08] bg-black/25 p-4">
        <div className="flex flex-wrap items-start justify-between gap-2">
          <div>
            <div className="font-display text-base text-white/95">{e.emoji} {e.id === 'other' ? t('eng.other') : e.name}</div>
            <div className="mt-0.5 text-[11px] text-white/40" dir="ltr">{e.tags}</div>
          </div>
          <button type="button" onClick={copy} className="pad-btn inline-flex items-center gap-1.5 rounded-xl border border-white/15 px-2.5 py-1.5 text-[11.5px] text-white/70">
            {copied ? <Check className="h-3.5 w-3.5" /> : <Copy className="h-3.5 w-3.5" />}
            {copied ? t('dev.sdk.copied') : t('dev.sdk.copy')}
          </button>
        </div>
        <p className="mt-2 text-[12px] leading-relaxed text-white/60">{t(e.id === 'other' ? 'eng.otherHow' : 'eng.' + e.id)}</p>
        <pre className="no-scrollbar mt-3 max-h-64 overflow-auto rounded-xl border border-white/10 bg-black/60 p-3 text-[11px] leading-relaxed text-amber-100/85" dir="ltr">
          <code>{e.code}</code>
        </pre>
        {e.files.length > 0 && (
          <div className="mt-3 flex flex-wrap gap-2">
            {e.files.map((f) => (
              <a key={f} href={f} download className="pad-btn inline-flex items-center gap-1.5 rounded-xl border border-amber-400/35 bg-amber-400/10 px-3 py-1.5 text-[11.5px] font-bold text-amber-200" dir="ltr">
                <Download className="h-3.5 w-3.5" />
                {f.split('/').pop()}
              </a>
            ))}
          </div>
        )}
      </div>
      <p className="mt-3 text-[11px] leading-relaxed text-white/40">{t('eng.note')}</p>
    </section>
  )
}
