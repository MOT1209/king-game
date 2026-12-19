/// King SDK 1.3 — GameMaker (GML). Needs the KingGame.js extension (HTML5 target).
/// Create a persistent object "obj_king": Create event -> king_init();  Step event -> king_step();
///   king_score(points);  king_game_over(points);
///   king_save({ best: global.best }, function(ok) { show_debug_message(ok); });
///   king_load(function(data) { if (data != undefined) global.best = data.best; });
///   king_leaderboard(10, function(rows) { for (var i = 0; i < array_length(rows); i++) show_debug_message(rows[i].name); });
///   king_unlock("first-win", "First win!");
///   global.king_on_pause = function() { /* pause */ };  global.king_on_resume, global.king_on_mute(muted)

function king_init() {
	global.king_pending = ds_map_create();
	if (!variable_global_exists("king_on_pause")) global.king_on_pause = undefined;
	if (!variable_global_exists("king_on_resume")) global.king_on_resume = undefined;
	if (!variable_global_exists("king_on_mute")) global.king_on_mute = undefined;
	if (os_browser != browser_not_a_browser) KG_init();
}
function king__web() { return os_browser != browser_not_a_browser; }
function king__call(_method, _args) { if (king__web()) KG_call(_method, _args == undefined ? "" : json_stringify(_args)); }

function king_score(_n) { king__call("score", _n); }
function king_game_over(_n) { king__call("gameOver", _n); }
function king_toast(_text) { king__call("toast", _text); }
function king_exit() { king__call("exit", undefined); }

function king__ask(_type, _payload, _done) {
	if (!king__web()) { _done(undefined); return; }
	var _id = KG_request(_type, _payload == undefined ? "" : json_stringify(_payload));
	if (_id == "") { _done(undefined); return; }
	global.king_pending[? _id] = { done: _done, deadline: current_time + 10000 };
}
function king_save(_data, _done) { king__ask("save", { data: _data }, method({ d: _done }, function(r) { if (d != undefined) d(r != undefined && r.ok); })); }
function king_load(_done) { king__ask("load", undefined, method({ d: _done }, function(r) { d(r == undefined ? undefined : r.data); })); }
function king_leaderboard(_limit, _done) { king__ask("leaderboard", { limit: _limit }, method({ d: _done }, function(r) { d(r == undefined ? [] : r.rows); })); }
function king_unlock(_key, _title, _done = undefined) { king__ask("unlock", { key: _key, title: _title }, method({ d: _done }, function(r) { if (d != undefined) d(r != undefined && r.isNew); })); }

function king_step() {
	if (!king__web()) return;
	var _key = ds_map_find_first(global.king_pending);
	while (!is_undefined(_key)) {
		var _next = ds_map_find_next(global.king_pending, _key);
		var _p = global.king_pending[? _key];
		var _r = KG_poll(_key);
		if (_r != "") { ds_map_delete(global.king_pending, _key); _p.done(json_parse(_r)); }
		else if (current_time > _p.deadline) { ds_map_delete(global.king_pending, _key); _p.done(undefined); }
		_key = _next;
	}
	repeat (10) {
		var _e = KG_next_event();
		if (_e == "") break;
		var _ev = json_parse(_e);
		switch (_ev.type) {
			case "pause": if (global.king_on_pause != undefined) global.king_on_pause(); break;
			case "resume": if (global.king_on_resume != undefined) global.king_on_resume(); break;
			case "mute": if (global.king_on_mute != undefined) global.king_on_mute(_ev.muted); break;
		}
	}
}
