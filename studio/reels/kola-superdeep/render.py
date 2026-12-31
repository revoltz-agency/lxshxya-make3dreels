"""Full render: drive the bundled reel in headless Chrome, pipe JPEG frames to
ffmpeg, mux the mastered audio. Outputs 720x1280@30 H.264 + AAC."""
import argparse
import base64
import functools
import http.server
import json
import os
import socketserver
import subprocess
import sys
import threading
import time
from pathlib import Path

from playwright.sync_api import sync_playwright

HERE = Path(__file__).resolve().parent
STUDIO = HERE.parents[1]
REPO = HERE.parents[2]
CHROME = os.getenv("BROWSER_EXE", "C:/Program Files/Google/Chrome/Application/chrome.exe")
if not Path(CHROME).exists():
    CHROME = "C:/Program Files (x86)/Google/Chrome/Application/chrome.exe"

W, H, FPS = 720, 1280, 30


class Quiet(http.server.SimpleHTTPRequestHandler):
    def log_message(self, *a):
        pass


def serve():
    handler = functools.partial(Quiet, directory=str(STUDIO))
    srv = socketserver.ThreadingTCPServer(("127.0.0.1", 0), handler)
    srv.daemon_threads = True
    port = srv.server_address[1]
    threading.Thread(target=srv.serve_forever, daemon=True).start()
    return srv, port


def build_bundle():
    esbuild = REPO / "references" / "source" / "node_modules" / "esbuild" / "bin" / "esbuild"
    print("building bundle...")
    subprocess.run(["node", str(esbuild), "kola_reel.ts", "--bundle", "--outfile=app.js"],
                   cwd=str(HERE), check=True)


def main():
    build_bundle()
    ap = argparse.ArgumentParser()
    ap.add_argument("--out", default=str(HERE / "KolaSuperdeep_DO_NOT_OPEN_720x1280.mp4"))
    ap.add_argument("--crf", default="19")
    ap.add_argument("--preset", default="medium")
    ap.add_argument("--start", type=int, default=0)
    ap.add_argument("--end", type=int, default=None)
    ap.add_argument("--frame-dir", default=None, help="also save every frame as JPG (debug)")
    args = ap.parse_args()

    timing = json.loads((HERE / "timing.json").read_text(encoding="utf-8"))
    total = int(round(timing["duration"] * FPS))
    f0 = args.start
    f1 = args.end if args.end is not None else total
    audio = HERE / "audio" / "mix.wav"
    assert audio.exists(), f"missing {audio}"

    srv, port = serve()
    url = f"http://127.0.0.1:{port}/reels/kola-superdeep/index.html"
    out = Path(args.out)
    out.parent.mkdir(parents=True, exist_ok=True)

    ff = [
        "ffmpeg", "-y", "-loglevel", "error", "-stats",
        "-f", "image2pipe", "-framerate", str(FPS), "-vcodec", "mjpeg", "-i", "-",
        "-i", str(audio),
        "-map", "0:v:0", "-map", "1:a:0",
        "-c:v", "libx264", "-preset", args.preset, "-crf", args.crf,
        "-pix_fmt", "yuv420p", "-profile:v", "high", "-level", "4.1",
        "-c:a", "aac", "-b:a", "192k", "-ar", "48000",
        "-movflags", "+faststart",
        "-shortest",
        str(out),
    ]
    proc = subprocess.Popen(ff, stdin=subprocess.PIPE)
    frame_dir = Path(args.frame_dir) if args.frame_dir else None
    if frame_dir:
        frame_dir.mkdir(parents=True, exist_ok=True)

    errors = []
    t_start = time.time()
    with sync_playwright() as pw:
        browser = pw.chromium.launch(
            executable_path=CHROME,
            headless=True,
            args=[
                "--enable-webgl", "--use-angle=d3d11", "--enable-unsafe-swiftshader",
                "--ignore-gpu-blocklist", "--disable-gpu-sandbox", "--disable-dev-shm-usage",
            ],
        )
        page = browser.new_page(viewport={"width": W + 40, "height": H + 40}, device_scale_factor=1)
        page.on("pageerror", lambda e: errors.append(f"pageerror: {e}"))
        page.on("console", lambda m: errors.append(f"console.{m.type}: {m.text}") if m.type == "error" else None)
        page.goto(url, wait_until="load")
        page.wait_for_function("window.__ready === true || !!window.__error", timeout=120000)
        init_err = page.evaluate("window.__error || null")
        if init_err:
            print("INIT ERROR:\n", init_err)
            proc.kill()
            browser.close()
            srv.shutdown()
            sys.exit(2)
        n_total = page.evaluate("window.__totalFrames")
        beats = page.evaluate("window.__beats")
        print(f"ready: timeline frames={n_total} rendering {f0}..{f1 - 1} ({f1 - f0} frames)")
        if beats:
            gaps = []
            for i, b in enumerate(beats):
                if i == 0 and b["s"] > 0.6:
                    gaps.append(("head", 0, b["s"]))
                if i > 0 and b["s"] - beats[i - 1]["e"] > 0.55:
                    gaps.append(("gap", beats[i - 1]["e"], b["s"]))
            print(f"caption beats={len(beats)} big_gaps={gaps}")
        try:
            for f in range(f0, f1):
                data_url = page.evaluate("(f) => window.__frameDataUrl(f)", f)
                raw = base64.b64decode(data_url.split(",", 1)[1])
                proc.stdin.write(raw)
                if frame_dir:
                    (frame_dir / f"f{f:04d}.jpg").write_bytes(raw)
                if f % 30 == 0 or f == f1 - 1:
                    el = time.time() - t_start
                    done = f - f0 + 1
                    rate = done / max(el, 1e-6)
                    eta = (f1 - f0 - done) / max(rate, 1e-6)
                    print(f"frame {f}/{f1 - 1}  {rate:.2f} fps  eta {eta/60:.1f} min", flush=True)
        finally:
            proc.stdin.close()
            rc = proc.wait()
            browser.close()
    srv.shutdown()
    if rc != 0:
        print("FFMPEG FAILED rc=", rc)
        for e in errors[:10]:
            print(e[:400])
        sys.exit(3)
    print(f"DONE {out}  in {(time.time()-t_start)/60:.1f} min")
    for e in errors[:10]:
        print(" ", e[:300])


if __name__ == "__main__":
    main()
