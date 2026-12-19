# King SDK 1.3 — Godot 4 (GDScript). Project > Project Settings > Autoload:
# add this file with the name "KingGame". Export for Web. Outside the web build
# (editor, desktop) every call is a safe no-op.
#
#   KingGame.score(points)
#   KingGame.game_over(points)
#   KingGame.save_data({"best": best}, func(ok): print(ok))
#   KingGame.load_data(func(data): best = data.get("best", 0) if data else 0)
#   KingGame.get_leaderboard(10, func(rows): for r in rows: print(r.name, r.score))
#   KingGame.unlock("first-win", "First win!")
#   KingGame.paused.connect(func(): get_tree().paused = true)
#   KingGame.resumed.connect(func(): get_tree().paused = false)
#   KingGame.mute_changed.connect(func(m): AudioServer.set_bus_mute(0, m))
extends Node

signal paused
signal resumed
signal mute_changed(muted: bool)
signal player_changed(player)

const SDK_URL := "https://kinggame.dpdns.org/sdk/king-sdk.js"
var _pending := {}  # request id -> [Callable, deadline_msec]
var _web := OS.has_feature("web")

func _ready() -> void:
	if _web:
		JavaScriptBridge.eval("if(!window.KingGame&&!window.__kgLoading){window.__kgLoading=true;var s=document.createElement('script');s.src='%s';document.head.appendChild(s);}" % SDK_URL, true)

func _js(code: String) -> String:
	if not _web:
		return ""
	var r = JavaScriptBridge.eval("(function(){try{if(!window.KingGame||!KingGame.request)return '';return String(%s);}catch(e){return '';}})()" % code, true)
	return "" if r == null else str(r)

func _q(v) -> String:
	return JSON.stringify(v)

func _call(method: String, args = null) -> void:
	_js("KingGame.call(%s,%s)" % [_q(method), _q(JSON.stringify(args) if args != null else "")])

# ---- one-way calls ----
func score(points: int) -> void: _call("score", points)
func game_over(points: int, meta = null) -> void: _call("gameOver", [points, meta] if meta else points)
func toast(text: String) -> void: _call("toast", text)
func exit_game() -> void: _call("exit")
func haptic(ms: int = 12) -> void: _call("haptic", ms)
func request_fullscreen() -> void: _call("requestFullscreen")

# ---- state ----
func state() -> Dictionary:
	var s := _js("KingGame.state()")
	if s == "":
		return {}
	var d = JSON.parse_string(s)
	return d if d is Dictionary else {}

func player():
	return state().get("player", null)

func is_muted() -> bool:
	return state().get("muted", false)

# ---- requests with answers ----
func save_data(data, done: Callable = Callable()) -> void:
	_ask("save", {"data": data}, func(r): if done.is_valid(): done.call(r != null and r.get("ok", false)))

func load_data(done: Callable) -> void:
	_ask("load", null, func(r): done.call(r.get("data", null) if r != null else null))

func get_leaderboard(limit: int, done: Callable) -> void:
	_ask("leaderboard", {"limit": limit}, func(r): done.call(r.get("rows", []) if r != null else []))

func unlock(key: String, title: String = "", done: Callable = Callable()) -> void:
	_ask("unlock", {"key": key, "title": title if title != "" else key}, func(r): if done.is_valid(): done.call(r != null and r.get("isNew", false)))

func get_achievements(done: Callable) -> void:
	_ask("achievements", null, func(r): done.call(r.get("list", []) if r != null else []))

func _ask(type: String, payload, done: Callable) -> void:
	var id := _js("KingGame.request(%s,%s)" % [_q(type), _q(JSON.stringify(payload) if payload != null else "")])
	if id == "":
		done.call(null)
		return
	_pending[id] = [done, Time.get_ticks_msec() + 10000]

func _process(_delta: float) -> void:
	if not _web:
		return
	for id in _pending.keys():
		var r := _js("KingGame.poll(%s)" % _q(id))
		var entry = _pending[id]
		if r != "":
			_pending.erase(id)
			entry[0].call(JSON.parse_string(r))
		elif Time.get_ticks_msec() > entry[1]:
			_pending.erase(id)
			entry[0].call(null)
	for i in 10:
		var e := _js("KingGame.nextEvent()")
		if e == "":
			break
		var ev = JSON.parse_string(e)
		if not (ev is Dictionary):
			continue
		match ev.get("type", ""):
			"pause": paused.emit()
			"resume": resumed.emit()
			"mute": mute_changed.emit(ev.get("muted", false))
			"player", "connect": player_changed.emit(ev.get("value", null))
