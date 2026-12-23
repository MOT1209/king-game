"""Render the library covers to public/games/<id>.webp (1024x576).

    python3 tools/covers/render.py [id ...]

Needs Playwright with Chrome and Pillow; run from the repo root after npm ci.
"""
import functools, http.server, io, sys, threading
from pathlib import Path
from PIL import Image
from playwright.sync_api import sync_playwright

ROOT = Path(__file__).resolve().parents[2]


class Quiet(http.server.SimpleHTTPRequestHandler):
    def log_message(self, *a):
        pass


srv = http.server.ThreadingHTTPServer(("127.0.0.1", 0), functools.partial(Quiet, directory=str(ROOT)))
threading.Thread(target=srv.serve_forever, daemon=True).start()
with sync_playwright() as p:
    b = p.chromium.launch(executable_path="/usr/bin/google-chrome", args=["--use-gl=angle", "--use-angle=swiftshader", "--enable-unsafe-swiftshader", "--no-sandbox"])
    pg = b.new_page(viewport={"width": 1024, "height": 576}, device_scale_factor=2)
    pg.on("pageerror", lambda e: print("error:", e))
    pg.goto(f"http://127.0.0.1:{srv.server_port}/tools/covers/index.html")
    pg.wait_for_function("window.COVER_IDS")
    for i in sys.argv[1:] or pg.evaluate("COVER_IDS"):
        pg.evaluate("(i) => renderCover(i)", i)
        im = Image.open(io.BytesIO(pg.locator("canvas").screenshot())).convert("RGB").resize((1024, 576), Image.LANCZOS)
        out = ROOT / "public/games" / f"{i}.webp"
        im.save(out, quality=84, method=6)
        print(out.name, out.stat().st_size // 1024, "KB")
    b.close()
