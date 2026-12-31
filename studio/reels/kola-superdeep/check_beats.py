import functools, http.server, json, socketserver, threading
from pathlib import Path
from playwright.sync_api import sync_playwright

HERE = Path(__file__).resolve().parent
STUDIO = HERE.parents[1]

class Q(http.server.SimpleHTTPRequestHandler):
    def log_message(self, *a): pass

h = functools.partial(Q, directory=str(STUDIO))
srv = socketserver.ThreadingTCPServer(("127.0.0.1", 0), h)
port = srv.server_address[1]
threading.Thread(target=srv.serve_forever, daemon=True).start()
with sync_playwright() as pw:
    b = pw.chromium.launch(executable_path="C:/Program Files/Google/Chrome/Application/chrome.exe", headless=True,
        args=["--enable-webgl", "--use-angle=d3d11", "--enable-unsafe-swiftshader"])
    pg = b.new_page(viewport={"width": 760, "height": 1320})
    pg.goto(f"http://127.0.0.1:{port}/reels/kola-superdeep/index.html", wait_until="load")
    pg.wait_for_function("window.__ready === true || !!window.__error", timeout=120000)
    err = pg.evaluate("window.__error || null")
    if err:
        print("ERR", err); raise SystemExit(1)
    beats = pg.evaluate("window.__beats")
    shots = pg.evaluate("window.__shots")
    b.close()
srv.shutdown()
for x in beats:
    print(f"{x['s']:6.2f}-{x['e']:6.2f}  {' '.join(x['tokens'])}")
print("--- shots")
for s in shots:
    print(s)
# coverage check
dur = json.loads((HERE / "timing.json").read_text(encoding="utf-8"))["duration"]
print("duration", dur, "beats", len(beats))
