"""Preview renderer: serves studio/ over localhost, drives the page with Playwright,
and writes a contact sheet (and optional individual frames as PNG/JPG)."""
import argparse
import base64
import functools
import http.server
import json
import os
import socketserver
import threading
import time
from io import BytesIO
from pathlib import Path

from PIL import Image
from playwright.sync_api import sync_playwright

HERE = Path(__file__).resolve().parent
STUDIO = HERE.parents[1]
REPO = HERE.parents[2]
CHROME = os.getenv("BROWSER_EXE", "C:/Program Files/Google/Chrome/Application/chrome.exe")


def build_bundle():
    esbuild = REPO / "references" / "source" / "node_modules" / "esbuild" / "bin" / "esbuild"
    subprocess.run(["node", str(esbuild), "kola_reel.ts", "--bundle", "--outfile=app.js"],
                   cwd=str(HERE), check=True)


class Quiet(http.server.SimpleHTTPRequestHandler):
    def log_message(self, *a):
        pass


def serve():
    handler = functools.partial(Quiet, directory=str(STUDIO))
    srv = socketserver.ThreadingTCPServer(("127.0.0.1", 0), handler)
    port = srv.server_address[1]
    threading.Thread(target=srv.serve_forever, daemon=True).start()
    return srv, port


def main():
    build_bundle()
    ap = argparse.ArgumentParser()
    ap.add_argument("--times", nargs="*", type=float, default=None)
    ap.add_argument("--out", default="preview.jpg")
    ap.add_argument("--frames-dir", default=None)
    ap.add_argument("--cols", type=int, default=4)
    ap.add_argument("--thumb", nargs=2, type=int, default=[324, 576])
    args = ap.parse_args()

    timing = json.loads((HERE / "timing.json").read_text(encoding="utf-8"))
    dur = timing["duration"]
    shots = timing["shots"]
    if args.times:
        times = args.times
    else:
        times = []
        for s in shots:
            a, b = s["start"], s["end"]
            times.append(round(a + (b - a) * 0.55, 2))
    frames = sorted(set(int(round(t * 30)) for t in times if t < dur - 0.02))
    if args.times:
        frames = [int(round(t * 30)) for t in args.times]

    srv, port = serve()
    base = f"http://127.0.0.1:{port}/reels/kola-superdeep/index.html"
    errors = []
    with sync_playwright() as pw:
        browser = pw.chromium.launch(
            executable_path=CHROME,
            headless=True,
            args=["--enable-webgl", "--use-angle=d3d11", "--enable-unsafe-swiftshader", "--ignore-gpu-blocklist", "--disable-gpu-sandbox"],
        )
        page = browser.new_page(viewport={"width": 760, "height": 1320})
        page.on("pageerror", lambda e: errors.append(f"pageerror: {e}"))
        page.on("console", lambda m: errors.append(f"console.{m.type}: {m.text}") if m.type in ("error", "warning") else None)
        t0 = time.time()
        page.goto(base, wait_until="load")
        try:
            page.wait_for_function("window.__ready === true || !!window.__error", timeout=90000)
        except Exception as e:
            print("WAIT FAILED", e)
        err = page.evaluate("window.__error || null")
        if err:
            print("INIT ERROR:", err)
        print(f"init {time.time()-t0:.1f}s; frames total:", page.evaluate("window.__totalFrames"))
        out_imgs = []
        for f in frames:
            t1 = time.time()
            data_url = page.evaluate("f => window.__frameDataUrl(f)", f)
            img = Image.open(BytesIO(base64.b64decode(data_url.split(",", 1)[1]))).convert("RGB")
            out_imgs.append((f, img))
            if args.frames_dir:
                Path(args.frames_dir).mkdir(parents=True, exist_ok=True)
                img.save(Path(args.frames_dir) / f"f{f:04d}.jpg", quality=93)
            print(f"frame {f} t={f/30:.2f}s {time.time()-t1:.2f}s", flush=True)
        browser.close()
    srv.shutdown()
    tw, th = args.thumb
    cols = args.cols
    rows = (len(out_imgs) + cols - 1) // cols
    sheet = Image.new("RGB", (cols * tw, rows * th), (8, 8, 10))
    for i, (f, img) in enumerate(out_imgs):
        sheet.paste(img.resize((tw, th), Image.LANCZOS), ((i % cols) * tw, (i // cols) * th))
    outp = Path(args.out)
    if not outp.is_absolute():
        outp = HERE / outp
    sheet.save(outp, quality=92)
    print("wrote", outp, "errors:", len(errors))
    for e in errors[:8]:
        print(" ", e[:300])


if __name__ == "__main__":
    main()
