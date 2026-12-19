-- King SDK 1.3 — Defold (Lua). Put this file in your project (e.g. /king/king_game.lua)
-- and call king.update() from a script's update(). Bundle for HTML5. Off the web
-- (desktop, editor) every call is a safe no-op.
--
--   local king = require "king.king_game"
--   function init(self) king.init() end
--   function update(self, dt) king.update() end
--   king.score(points) ; king.game_over(points)
--   king.save({best = best}, function(ok) print(ok) end)
--   king.load(function(data) best = data and data.best or 0 end)
--   king.get_leaderboard(10, function(rows) for _, r in ipairs(rows) do print(r.name, r.score) end end)
--   king.unlock("first-win", "First win!")
--   king.on("pause", function() ... end) ; king.on("mute", function(muted) ... end)
local M = {}
local pending = {}
local handlers = {}
local SDK_URL = "https://kinggame.dpdns.org/sdk/king-sdk.js"

local function web() return html5 ~= nil end
local function q(v) return json.encode(v) end

local function js(code)
  if not web() then return "" end
  local ok, r = pcall(html5.run, "(function(){try{if(!window.KingGame||!KingGame.request)return '';return String(" .. code .. ");}catch(e){return '';}})()")
  return ok and r or ""
end

function M.init()
  if web() then
    html5.run("if(!window.KingGame&&!window.__kgLoading){window.__kgLoading=true;var s=document.createElement('script');s.src='" .. SDK_URL .. "';document.head.appendChild(s);}")
  end
end

local function call(method, args)
  js("KingGame.call(" .. q(method) .. "," .. q(args ~= nil and json.encode(args) or "") .. ")")
end

function M.score(n) call("score", n) end
function M.game_over(n) call("gameOver", n) end
function M.toast(text) call("toast", text) end
function M.exit() call("exit") end
function M.haptic(ms) call("haptic", ms or 12) end
function M.request_fullscreen() call("requestFullscreen") end

function M.state()
  local s = js("KingGame.state()")
  if s == "" then return {} end
  local ok, d = pcall(json.decode, s)
  return ok and d or {}
end

local function ask(kind, payload, done)
  local id = js("KingGame.request(" .. q(kind) .. "," .. q(payload ~= nil and json.encode(payload) or "") .. ")")
  if id == "" then done(nil) return end
  pending[id] = { done = done, deadline = socket.gettime() + 10 }
end

function M.save(data, done) ask("save", { data = data }, function(r) if done then done(r ~= nil and r.ok == true) end end) end
function M.load(done) ask("load", nil, function(r) done(r and r.data or nil) end) end
function M.get_leaderboard(limit, done) ask("leaderboard", { limit = limit }, function(r) done(r and r.rows or {}) end) end
function M.unlock(key, title, done) ask("unlock", { key = key, title = title or key }, function(r) if done then done(r ~= nil and r.isNew == true) end end) end
function M.get_achievements(done) ask("achievements", nil, function(r) done(r and r.list or {}) end) end

-- events: "pause" | "resume" | "mute" (muted) | "player" (player) | "connect"
function M.on(name, fn) handlers[name] = handlers[name] or {}; table.insert(handlers[name], fn) end

function M.update()
  if not web() then return end
  for id, p in pairs(pending) do
    local r = js("KingGame.poll(" .. q(id) .. ")")
    if r ~= "" then
      pending[id] = nil
      local ok, d = pcall(json.decode, r)
      p.done(ok and d or nil)
    elseif socket.gettime() > p.deadline then
      pending[id] = nil
      p.done(nil)
    end
  end
  for _ = 1, 10 do
    local e = js("KingGame.nextEvent()")
    if e == "" then break end
    local ok, ev = pcall(json.decode, e)
    if ok and ev and handlers[ev.type] then
      local arg = ev.type == "mute" and ev.muted or ev.value
      for _, fn in ipairs(handlers[ev.type]) do fn(arg) end
    end
  end
end

return M
