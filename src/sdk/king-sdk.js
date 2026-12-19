/*! King SDK 1.2 · King Game — https://kinggame.dpdns.org/#/guide
 * Include: script tag with src = https://kinggame.dpdns.org/sdk/king-sdk.js
 * One line in your game's HTML. Works in any engine that outputs a web page.
 */
(function () {
  if (window.KingGame && window.KingGame.__king) return;
  var G = (window.KingGame = window.KingGame || {});
  var seq = 0;
  var pending = {};
  var handlers = {};
  var paused = false;

  function post(msg) {
    try {
      if (window.parent && window.parent !== window) window.parent.postMessage(msg, '*');
    } catch (e) {}
  }

  function emit(name, value) {
    var list = handlers[name] || [];
    for (var i = 0; i < list.length; i++) {
      try { list[i](value); } catch (e) { if (window.console) console.error('[KingGame] ' + name + ' handler:', e); }
    }
  }

  function setPaused(v) {
    if (paused === v) return;
    paused = v;
    G.paused = v;
    emit(v ? 'pause' : 'resume');
  }

  window.addEventListener('message', function (e) {
    // only the platform page that embeds the game may talk to it
    if (e.source !== window.parent) return;
    var d = e.data;
    if (!d || d.channel !== 'king') return;
    if (d.type === 'hello' || d.type === 'player') {
      G.player = d.player || null;
      if (d.game && d.game.id) G.gameId = d.game.id;
      if (d.locale) G.locale = d.locale;
      if (d.audio) { G.muted = !!d.audio.muted; }
      G.platformVersion = d.sdk || G.platformVersion || null;
      emit('player', G.player);
      if (d.type === 'hello') { G.connected = true; emit('connect', G.player); }
      return;
    }
    if (d.type === 'pause') return setPaused(true);
    if (d.type === 'resume') return setPaused(false);
    if (d.type === 'mute') { G.muted = !!d.muted; emit('mute', G.muted); return; }
    if (typeof d.type === 'string' && d.type.slice(-3) === ':ok') {
      var cb = pending[d.id];
      if (cb) { delete pending[d.id]; cb(d); }
    }
  });

  // The game's own tab being hidden pauses it too (also outside the platform).
  document.addEventListener('visibilitychange', function () {
    setPaused(document.visibilityState === 'hidden');
  });

  function ask(type, payload, cb, timeout) {
    var id = 'q' + (++seq);
    pending[id] = cb || function () {};
    post({ channel: 'king', type: type, id: id, payload: payload === undefined ? null : payload });
    setTimeout(function () {
      var c = pending[id];
      if (c) { delete pending[id]; c(null); }
    }, timeout || 5000);
  }

  G.__king = true;
  G.version = '1.2';
  G.player = null;
  G.connected = false;
  G.paused = false;
  G.muted = false;
  G.sessionId = 's' + Date.now().toString(36) + Math.random().toString(36).slice(2, 7);
  G.gameId = null;
  G.locale = document.documentElement.lang || 'ar';

  /* KingGame.on('pause' | 'resume' | 'mute' | 'player' | 'connect', fn) */
  G.on = function (name, fn) {
    if (typeof fn !== 'function') return G;
    (handlers[name] = handlers[name] || []).push(fn);
    return G;
  };
  G.off = function (name, fn) {
    var list = handlers[name] || [];
    handlers[name] = fn ? list.filter(function (f) { return f !== fn; }) : [];
    return G;
  };

  /* The game is ready (also called automatically when the page loads) */
  G.ready = function (info) { post({ channel: 'king', type: 'ready', info: info || null, version: G.version }); };

  /* Current score while playing (kept as the player's best) */
  G.score = function (n) { post({ channel: 'king', type: 'score', score: Math.round(Number(n) || 0), sessionId: G.sessionId }); };

  /* Round over: final score + optional small metadata */
  G.gameOver = function (n, meta) {
    post({ channel: 'king', type: 'gameover', score: Math.round(Number(n) || 0), meta: meta || null, sessionId: G.sessionId });
  };

  /* Short message in the platform bar */
  G.toast = function (t) { post({ channel: 'king', type: 'toast', text: String(t) }); };

  /* Leave the game and go back to the library */
  G.exit = function () { post({ channel: 'king', type: 'exit' }); };

  /* Save progress to the player's account. cb(ok, error) — error: 'too_large' | 'failed' | 'offline' */
  G.save = function (data, cb) {
    ask('save', data, function (r) {
      if (!cb) return;
      if (!r) return cb(false, 'offline');
      cb(r.ok !== false, r.ok === false ? (r.error || 'failed') : null);
    });
  };

  /* Load saved progress. cb(data or null) */
  G.load = function (cb) {
    ask('load', null, function (r) {
      if (cb) cb(r && r.payload !== undefined ? r.payload : null);
    });
  };

  /* Public leaderboard of this game. cb([{ rank, name, score, you }]) — [] when unavailable */
  G.getLeaderboard = function (opts, cb) {
    if (typeof opts === 'function') { cb = opts; opts = null; }
    var limit = Math.min(50, Math.max(1, Number(opts && opts.limit) || 10));
    ask('leaderboard', { limit: limit }, function (r) {
      if (cb) cb(r && Array.isArray(r.rows) ? r.rows : []);
    }, 8000);
  };

  /* Unlock an achievement once. cb(isNew) — key: letters, digits, - and _ */
  G.unlock = function (key, title, cb) {
    ask('unlock', { key: String(key || ''), title: String(title || key || '') }, function (r) {
      if (cb) cb(!!(r && r.ok && r.isNew));
    });
  };

  /* Achievements this player has unlocked in this game. cb([{ key, title, at }]) */
  G.getAchievements = function (cb) {
    ask('achievements', null, function (r) {
      if (cb) cb(r && Array.isArray(r.list) ? r.list : []);
    });
  };

  /* Fullscreen from inside the game */
  G.requestFullscreen = function () {
    try {
      var el = document.documentElement;
      var fn = el.requestFullscreen || el.webkitRequestFullscreen;
      if (fn) fn.call(el);
    } catch (e) {}
  };

  /* Short vibration on devices that support it */
  G.haptic = function (ms) {
    try { if (navigator.vibrate) navigator.vibrate(Math.min(80, Math.max(8, Number(ms) || 12))); } catch (e) {}
  };

  if (document.readyState === 'complete' || document.readyState === 'interactive') G.ready();
  else window.addEventListener('DOMContentLoaded', function () { G.ready(); });
})();
