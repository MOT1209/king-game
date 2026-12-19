"""King SDK 1.3 — Python (pygame-ce / pygbag web builds).

Put king_game.py next to main.py, build with pygbag. Add the SDK to the page:
pygbag's template supports extra <script> tags, or the module loads it itself.

    import king_game as king
    king.score(points); king.game_over(points)
    best = (await king.load()) or {}          # inside your async main loop
    await king.save({"best": 120})
    rows = await king.leaderboard(10)
    for ev in king.events(): ...              # {"type": "pause"} …

Off the web every call is a safe no-op.
"""
import asyncio
import json

try:
    import platform  # pygbag exposes the browser window here
    _window = platform.window
except Exception:  # desktop run
    _window = None

SDK_URL = "https://kinggame.dpdns.org/sdk/king-sdk.js"


def _api():
    if _window is None:
        return None
    try:
        kg = getattr(_window, "KingGame", None)
        if kg is None and not getattr(_window, "__kgLoading", False):
            _window.eval("window.__kgLoading=true;var s=document.createElement('script');s.src='%s';document.head.appendChild(s);" % SDK_URL)
        return kg
    except Exception:
        return None


def call(method, args=None):
    kg = _api()
    if kg is not None:
        kg.call(method, "" if args is None else json.dumps(args))


def score(points):
    call("score", int(points))


def game_over(points):
    call("gameOver", int(points))


def toast(text):
    call("toast", str(text))


def state():
    kg = _api()
    s = str(kg.state()) if kg is not None else ""
    return json.loads(s) if s else {}


async def request(kind, payload=None, timeout=10.0):
    kg = _api()
    if kg is None:
        return None
    rid = str(kg.request(kind, "" if payload is None else json.dumps(payload)))
    waited = 0.0
    while waited < timeout:
        r = str(kg.poll(rid))
        if r:
            return json.loads(r)
        await asyncio.sleep(0.05)
        waited += 0.05
    return None


async def save(data):
    r = await request("save", {"data": data})
    return bool(r and r.get("ok"))


async def load():
    r = await request("load")
    return r.get("data") if r else None


async def leaderboard(limit=10):
    r = await request("leaderboard", {"limit": limit})
    return r.get("rows", []) if r else []


async def unlock(key, title=None):
    r = await request("unlock", {"key": key, "title": title or key})
    return bool(r and r.get("isNew"))


def events():
    kg = _api()
    while kg is not None:
        e = str(kg.nextEvent())
        if not e:
            break
        yield json.loads(e)
