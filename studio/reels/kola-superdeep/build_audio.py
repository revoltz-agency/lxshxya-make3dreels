"""Kola Superdeep Borehole - acted narration, SFX, music, -14 LUFS master, timing.
Run: .vene/Scripts/python.exe studio/reels/kola-superdeep/build_audio.py
"""
import json
import math
import os
import re
import subprocess
import sys
from pathlib import Path

import numpy as np
import soundfile as sf

HERE = Path(__file__).resolve().parent
REPO = HERE.parents[2]
VOICE_DIR = HERE / "voice"
AUDIO_DIR = HERE / "audio"
VOICE_DIR.mkdir(exist_ok=True)
AUDIO_DIR.mkdir(exist_ok=True)

SR = 24000          # Kokoro native / working rate
FINAL_SR = 48000

# ---------------------------------------------------------------- script ----
# Exact words, acted as clauses. All emphasis/stress is in per-chunk speed, gain, pitch.
SCRIPT = json.loads((HERE / "script_lines.json").read_text(encoding="utf-8"))

CHUNKS = [
    # line id, chunks: (tts_text, speed, semitones, gain, gap_after_s)
    ("hook", [
        ("DO NOT!", 0.78, -0.9, 1.18, 0.13),
        ("Open this.", 0.90, -0.3, 1.06, 0.0),
    ], 0.34, 0.0),
    ("lid", [
        ("Under this steel lid,", 1.00, 0.0, 1.00, 0.16),
        ("is the deepest hole humans ever dug.", 0.94, -0.5, 1.08, 0.0),
    ], 0.28, 0.55),
    ("everest", [
        ("Deeper than Everest is tall.", 0.96, -0.2, 1.05, 0.0),
    ], 0.30, 0.0),
    ("years", [
        ("They drilled,", 0.97, 0.0, 1.00, 0.17),
        ("for 22 years.", 0.86, -0.8, 1.14, 0.0),
    ], 0.26, 0.5),
    ("heat", [
        ("At 12 kilometres,", 1.02, 0.0, 1.03, 0.15),
        ("heat hit 350 degrees.", 0.94, -0.5, 1.12, 0.0),
    ], 0.30, 0.0),
    ("plastic", [
        ("Rock moved,", 0.92, -0.3, 1.04, 0.20),
        ("like plastic.", 0.80, -0.6, 1.10, 0.0),
    ], 0.36, 0.6),
    ("broke", [
        ("Drill broke.", 0.80, -1.0, 1.18, 0.0),
    ], 0.38, 0.0),
    ("sealed", [
        ("So they sealed it,", 0.96, -0.1, 1.02, 0.18),
        ("forever.", 0.78, -0.7, 1.14, 0.0),
    ], 0.34, 0.5),
    ("question", [
        ("Would you open it?", 0.92, 0.2, 1.05, 0.0),
    ], 0.32, 0.0),
    ("cta", [
        ("Comment PACK!", 1.02, 0.2, 1.10, 0.15),
        ("I will send setup.", 1.00, 0.0, 1.05, 0.0),
    ], 0.0, 0.0),
]
LINE_IDS = [c[0] for c in CHUNKS]


def norm_word(w: str) -> str:
    w = w.lower().replace("â€™", "'")
    w = re.sub(r"[^a-z0-9']", "", w)
    return w


def resample_pitch(x: np.ndarray, sr: int, semitones: float) -> np.ndarray:
    if abs(semitones) < 1e-3:
        return x
    ratio = 2.0 ** (semitones / 12.0)
    # resample so the same waveform plays ratio faster (pitch up) / slower (pitch down)
    n_out = int(round(len(x) / ratio))
    xin = np.linspace(0, len(x) - 1, n_out, dtype=np.float64)
    return np.interp(xin, np.arange(len(x)), x).astype(np.float32)


def trim_silence(x: np.ndarray, sr: int, floor_db: float = -42.0) -> np.ndarray:
    env = np.abs(x)
    win = max(1, int(sr * 0.01))
    smooth_env = np.convolve(env, np.ones(win) / win, mode="same")
    thr = max(1e-5, np.max(smooth_env) * 10 ** (floor_db / 20))
    idx = np.where(smooth_env > thr)[0]
    if len(idx) == 0:
        return x
    a = max(0, idx[0] - int(0.015 * sr))
    b = min(len(x), idx[-1] + int(0.04 * sr))
    return x[a:b]


def make_breath(dur: float, sr: int, amp: float, rng) -> np.ndarray:
    n = int(dur * sr)
    noise = rng.standard_normal(n).astype(np.float32)
    # band-limited breath: mix of soft low-pass and airy high-pass, with slow swell
    k_lo = np.ones(10, dtype=np.float32) / 10.0
    lo = np.convolve(noise, k_lo, mode="same")
    hi = noise - lo
    mix = 0.55 * lo + 0.45 * hi
    t = np.linspace(0, 1, n, dtype=np.float32)
    env = (np.clip(np.sin(np.pi * np.clip(t * 1.15, 0, 1)), 0.0, None) ** 1.25) * (0.75 + 0.25 * np.sin(2 * np.pi * 1.7 * t))
    out = mix * env
    out = out / (np.max(np.abs(out)) + 1e-6) * amp
    return out.astype(np.float32)


# ---------------------------------------------------------------- voices ----
def synth_kokoro_lines():
    from kokoro_onnx import Kokoro

    kokoro = Kokoro(str(REPO / "models/kokoro-v1.0.onnx"), str(REPO / "models/voices-v1.0.bin"))
    voice = "am_michael"
    rng = np.random.default_rng(7)
    total = int(2.6 * SR)  # head lead 0.08 + tail hold
    parts = [np.zeros(int(0.08 * SR), dtype=np.float32)]
    cursor = 0.08
    words = []
    lines = []
    raw_render = []
    for lid, chunks, pause_after, breath in CHUNKS:
        line_start = cursor
        if breath:
            b = make_breath(0.15, SR, 0.018 * breath / 0.5, rng)
            parts.append(b)
            cursor += len(b) / SR
        for (text, speed, semis, gain, gap) in chunks:
            raw, sr = kokoro.create(text, voice=voice, speed=speed, lang="en-us")
            assert sr == SR, f"unexpected sr {sr}"
            seg = raw.astype(np.float32)
            seg = trim_silence(seg, SR)
            seg = resample_pitch(seg, SR, semis)
            rms = float(np.sqrt(np.mean(seg ** 2)) + 1e-6)
            seg = seg * (0.135 / rms)
            seg = np.tanh(seg * 1.02) / 1.02  # gentle dry saturation
            seg = (seg * gain).astype(np.float32)
            start = cursor
            end = cursor + len(seg) / SR
            parts.append(seg)
            cursor = end
            raw_render.append((lid, text, speed, semis, gain))
            toks = [w for w in text.split() if w.strip()]
            weights = [max(2.0, len(norm_word(w)) + (1.6 if re.search(r"[.,!?]", w) else 0.0)) for w in toks]
            wsum = sum(weights)
            wc = start
            for w, wt in zip(toks, weights):
                wd = (end - start) * wt / wsum
                words.append({"w": w, "n": norm_word(w), "s": round(wc, 4), "e": round(wc + wd, 4), "line": lid})
                wc += wd
            if gap > 0:
                pad = np.zeros(int(gap * SR), dtype=np.float32)
                parts.append(pad)
                cursor += gap
            if pause_after > 0:
                pad = np.zeros(int(pause_after * SR), dtype=np.float32)
                parts.append(pad)
                cursor += pause_after
        lines.append({"id": lid, "start": round(line_start, 4), "end": round(cursor, 4)})
    parts.append(np.zeros(int(2.4 * SR), dtype=np.float32))
    cursor += 2.4
    voice_wav = np.concatenate(parts).astype(np.float32)
    total = len(voice_wav) / SR
    return voice, voice_wav, words, lines, raw_render, total


def kokoro_voice_ab():
    """Honest multi-voice Kokoro A/B on the hook line (plus Qwen if available)."""
    from kokoro_onnx import Kokoro

    kokoro = Kokoro(str(REPO / "models/kokoro-v1.0.onnx"), str(REPO / "models/voices-v1.0.bin"))
    line = "DO NOT! Open this. Under this steel lid is the deepest hole humans ever dug."
    rows = []
    for v in ["am_michael", "am_onyx", "am_fenrir", "am_adam", "am_puck"]:
        wav, sr = kokoro.create(line, voice=v, speed=0.92, lang="en-us")
        wav = wav.astype(np.float32)
        rms = float(np.sqrt(np.mean(wav ** 2)) + 1e-6)
        peak = float(np.max(np.abs(wav)) + 1e-6)
        rows.append({
            "engine": "kokoro",
            "voice": v,
            "dur_s": round(len(wav) / sr, 2),
            "rms_dbfs": round(20 * math.log10(rms), 1),
            "crest_db": round(20 * math.log10(peak / rms), 1),
            "note": "evaluated on hook + lid line, speed 0.92",
        })
    return rows


def qwen_voice_ab():
    """Try Qwen3-TTS if the optional venv is installed. Never fake it."""
    qpy = REPO / ".venv-qwen/Scripts/python.exe"
    if not qpy.exists():
        return None, "optional .venv-qwen not installed"
    probe = subprocess.run(
        [str(qpy), "-c", "import torch, qwen_tts; print('ok')"],
        capture_output=True, text=True, timeout=180,
    )
    if probe.returncode != 0:
        return None, "qwen_tts/torch not importable in .venv-qwen"
    # Use repo's worker with QWEN_PYTHON pointed at .venv-qwen
    env = os.environ.copy()
    env["QWEN_PYTHON"] = str(qpy)
    code = r'''
import os, sys, json
os.environ["QWEN_PYTHON"] = sys.argv[1]
sys.path.insert(0, sys.argv[2])
from voice.qwen_tts import takes
try:
    res = takes([("DO NOT! Open this. Under this steel lid is the deepest hole humans ever dug.", "excited", 1.0)], timed=False)
    print("OK", res[0][0])
except Exception as e:
    print("ERR", type(e).__name__, str(e)[:300])
'''
    try:
        r = subprocess.run([str(qpy), "-c", code, str(qpy), str(REPO)], capture_output=True, text=True, timeout=1500, env=env)
    except subprocess.TimeoutExpired:
        return None, "Qwen synthesis timed out on CPU"
    out = (r.stdout + "\n" + r.stderr).strip()
    for ln in out.splitlines():
        if ln.startswith("OK "):
            p = Path(ln[3:].strip())
            if p.exists():
                wav, sr = sf.read(p, dtype="float32")
                rms = float(np.sqrt(np.mean(wav ** 2)) + 1e-6)
                peak = float(np.max(np.abs(wav)) + 1e-6)
                return {
                    "engine": "qwen",
                    "voice": "Qwen3-TTS-0.6B-CustomVoice/Ryan (excited)",
                    "dur_s": round(len(wav) / sr, 2),
                    "rms_dbfs": round(20 * math.log10(rms), 1),
                    "crest_db": round(20 * math.log10(peak / rms), 1),
                    "file": str(p),
                }, "ok"
    tail = out.splitlines()[-1] if out.splitlines() else "no output"
    return None, f"Qwen generation failed: {tail[:240]}"


# ------------------------------------------------------- whisper alignment --
def whisper_align(voice_wav: np.ndarray, words: list):
    """Real word timestamps with faster-whisper base.en (if installed). Returns (words, meta)."""
    try:
        from faster_whisper import WhisperModel
    except Exception as e:
        return words, {"ok": False, "reason": f"faster_whisper unavailable: {type(e).__name__}"}
    tmp = AUDIO_DIR / "voice_16k.wav"
    wav16 = AUDIO_DIR / "voice_16k_16k.wav"
    subprocess.run(["ffmpeg", "-y", "-loglevel", "error", "-i", str(tmp), "-ar", "16000", "-ac", "1", "-c:a", "pcm_f32le", str(wav16)], check=True)
    import soundfile as _sf
    audio16, sr16 = _sf.read(wav16, dtype="float32")
    model_name = os.getenv("WHISPER_MODEL", "base.en")
    try:
        model = WhisperModel(model_name, device="cpu", compute_type="int8")
        segments, info = model.transcribe(audio16, word_timestamps=True, beam_size=5, language="en", vad_filter=False)
        det = []
        for seg in segments:
            for w in seg.words or []:
                n = norm_word(w.word)
                if n:
                    det.append({"w": w.word.strip(), "n": n, "s": float(w.start), "e": float(w.end)})
    except Exception as e:
        return words, {"ok": False, "reason": f"whisper failed: {type(e).__name__}: {str(e)[:120]}"}
    a = [w["n"] for w in words]
    b = [d["n"] for d in det]
    # DP edit-distance alignment with substitution cost 0 (match) / 1.2 (mismatch), ins/del 1.0
    n, m = len(a), len(b)
    INF = 1e9
    dp = np.full((n + 1, m + 1), INF, dtype=np.float64)
    bt = np.zeros((n + 1, m + 1), dtype=np.int8)
    dp[0, 0] = 0
    for i in range(1, n + 1):
        dp[i, 0] = i * 1.0
        bt[i, 0] = 1
    for j in range(1, m + 1):
        dp[0, j] = j * 1.0
        bt[0, j] = 2
    for i in range(1, n + 1):
        for j in range(1, m + 1):
            sub = dp[i - 1, j - 1] + (0.0 if a[i - 1] == b[j - 1] else 1.2)
            dele = dp[i - 1, j] + 1.0
            ins = dp[i, j - 1] + 1.0
            best = min(sub, dele, ins)
            dp[i, j] = best
            bt[i, j] = 0 if best == sub else (1 if best == dele else 2)
    # traceback
    pairs = []
    i, j = n, m
    while i > 0 or j > 0:
        t = bt[i, j]
        if i > 0 and j > 0 and t == 0:
            pairs.append((i - 1, j - 1, a[i - 1] == b[j - 1]))
            i -= 1
            j -= 1
        elif i > 0 and (j == 0 or t == 1):
            pairs.append((i - 1, None, False))
            i -= 1
        else:
            j -= 1
    pairs.reverse()
    out = [dict(w) for w in words]
    matched = 0
    # assign matched times; for unmatched, interpolate between neighboring anchors
    anchors = [None] * n
    for si, di, ok in pairs:
        if di is not None and ok:
            anchors[si] = (det[di]["s"], det[di]["e"])
            matched += 1
    for k in range(n):
        if anchors[k] is not None:
            out[k]["s"], out[k]["e"] = round(anchors[k][0], 4), round(anchors[k][1], 4)
        else:
            # fallback keep proportional but clamp inside line neighbours
            pass
    # fill gaps by proportional allocation between known anchors
    def proportional_fill(idxs):
        if not idxs:
            return
        prev_e = out[idxs[0]]["s"]
        # local durations by length
        lens = [max(2, len(out[k]["n"])) for k in idxs]
        span_end = out[idxs[-1]]["e"]
        total = span_end - prev_e
        if total <= 0:
            total = sum(lens) * 0.12
            span_end = prev_e + total
        cur = prev_e
        for k, l in zip(idxs, lens):
            d = total * l / sum(lens)
            out[k]["s"], out[k]["e"] = round(cur, 4), round(cur + d, 4)
            cur += d
    unmatched = [k for k in range(n) if anchors[k] is None]
    # group contiguous unmatched runs and interpolate between surrounding anchors
    run = []
    for k in range(n + 1):
        if k < n and anchors[k] is None:
            run.append(k)
        else:
            if run:
                left = run[0] - 1
                right = k if k < n else None
                if left >= 0 and right is not None and out[right]["s"] > out[left]["e"]:
                    a0, a1 = out[left]["e"], out[right]["s"]
                elif left >= 0:
                    a0 = out[left]["e"]
                    a1 = a0 + 0.12 * len(run)
                elif right is not None:
                    a1 = out[right]["s"]
                    a0 = max(0.0, a1 - 0.12 * len(run))
                else:
                    a0, a1 = 0.0, 0.12 * len(run)
                lens = [max(2, len(out[q]["n"])) for q in run]
                tot = max(1e-3, a1 - a0)
                cur = a0
                for q, l in zip(run, lens):
                    d = tot * l / sum(lens)
                    out[q]["s"], out[q]["e"] = round(cur, 4), round(cur + d, 4)
                    cur += d
                run = []
    # enforce monotonic
    for k in range(1, n):
        if out[k]["s"] < out[k - 1]["e"] - 0.02:
            out[k]["s"] = out[k - 1]["e"]
        if out[k]["e"] < out[k]["s"] + 0.03:
            out[k]["e"] = round(out[k]["s"] + 0.03, 4)
    for w in out:
        w.pop("n", None)
    meta = {
        "ok": True,
        "model": f"faster-whisper {model_name} (int8 CPU)",
        "script_words": n,
        "detected_words": m,
        "matched_words": matched,
        "transcript": " ".join(d["w"] for d in det),
        "detected": det,
    }
    return out, meta


# ------------------------------------------------------------------- SFX ----
def lp(sig, k):
    k = max(1, int(k))
    ker = np.ones(k, dtype=np.float32) / k
    return np.convolve(sig, ker, mode="same")


def hp(sig, k):
    return sig - lp(sig, k)


def env_ad(t, a, d, power=1.0):
    return np.clip(t / max(1e-4, a), 0, 1) ** power * np.exp(-np.maximum(0, t - a) * d)


def tone(freq, dur, sr=SR, kind="sine", phase=0.0):
    t = np.arange(int(dur * sr), dtype=np.float32) / sr
    if callable(freq):
        ph = np.cumsum(2 * np.pi * np.array([freq(x) for x in t], dtype=np.float32) / sr) + phase
    else:
        ph = 2 * np.pi * freq * t + phase
    if kind == "sine":
        return np.sin(ph).astype(np.float32)
    if kind == "saw":
        return (2 * ((ph / (2 * np.pi)) % 1.0) - 1.0).astype(np.float32)
    if kind == "square":
        return np.sign(np.sin(ph)).astype(np.float32) * 0.7
    if kind == "tri":
        return (2 * np.abs(2 * ((ph / (2 * np.pi)) % 1.0) - 1) - 1).astype(np.float32)
    raise ValueError(kind)


def metallic_clang(dur=1.6, base=62.0, amp=0.9, seed=1):
    """Inharmonic steel lid clang: partials with random decay + noise transient."""
    rng = np.random.default_rng(seed)
    n = int(dur * SR)
    t = np.arange(n, dtype=np.float32) / SR
    out = np.zeros(n, dtype=np.float32)
    ratios = [1.0, 1.47, 2.09, 2.83, 3.76, 5.12, 6.9, 8.4, 11.3, 14.2]
    for i, r in enumerate(ratios):
        f = base * r * (1 + rng.uniform(-0.02, 0.02))
        dec = 2.2 + i * 0.75 + rng.uniform(0, 0.4)
        a = 1.0 / (1 + i * 0.55)
        out += a * np.sin(2 * np.pi * f * t + rng.uniform(0, 6.28)) * np.exp(-t * dec)
    # bright metallic transient
    nt = int(0.09 * SR)
    tr = rng.standard_normal(nt).astype(np.float32) * np.linspace(1, 0, nt) ** 2
    tr = hp(tr, 4)
    out[:nt] += tr * 1.4
    # low thud
    thud = np.sin(2 * np.pi * (base * 0.62) * t) * np.exp(-t * 9.0)
    out += thud * 1.3
    out = out / (np.max(np.abs(out)) + 1e-6) * amp
    return out.astype(np.float32)


def sparks_burst(dur=0.5, amp=0.4, seed=3, density=70):
    rng = np.random.default_rng(seed)
    n = int(dur * SR)
    t = np.arange(n, dtype=np.float32) / SR
    out = np.zeros(n, dtype=np.float32)
    for _ in range(density):
        pos = int(rng.uniform(0, dur - 0.03) * SR)
        ln = int(rng.uniform(0.004, 0.025) * SR)
        s = rng.standard_normal(ln).astype(np.float32) * np.linspace(1, 0, ln) ** 2
        s = hp(s, 3)
        out[pos:pos + ln] += s * rng.uniform(0.3, 1.0)
    hiss = hp(rng.standard_normal(n).astype(np.float32), 3) * np.exp(-t * 5.0) * 0.15
    out += hiss
    out = out / (np.max(np.abs(out)) + 1e-6) * amp
    return out.astype(np.float32)


def build_sfx_and_music(total, shots, word_marks):
    """Procedural SFX + dark drive music. Returns (sfx, music) stereo-ready mono arrays."""
    rng = np.random.default_rng(42)
    n = int(total * SR) + 1
    sfx = np.zeros(n, dtype=np.float32)
    music = np.zeros(n, dtype=np.float32)
    t_arr = np.arange(n, dtype=np.float32) / SR

    def add(buf, start_s, sig, gain=1.0):
        i0 = max(0, int(round(start_s * SR)))
        i1 = min(len(buf), i0 + len(sig))
        if i1 > i0:
            buf[i0:i1] += sig[: i1 - i0] * gain

    S = {s["id"]: s for s in shots}
    t_hook = S["hook"]["start"]
    t_lid = S["lid"]["start"]
    t_eve = S["everest"]["start"]
    t_drill = S["years"]["start"]
    t_heat = S["heat"]["start"]
    t_plastic = S["plastic"]["start"]
    t_broke = S["broke"]["start"]
    t_sealed = S["sealed"]["start"]
    t_question = S["question"]["start"]
    t_cta = S["cta"]["start"]

    # -- wind ambient (cold outdoor) across everything, until tunnel shots
    wind = lp(rng.standard_normal(n).astype(np.float32), 70)
    wind2 = lp(rng.standard_normal(n).astype(np.float32), 300)
    slow = 0.55 + 0.45 * np.sin(2 * np.pi * 0.11 * t_arr + 1.3)
    wind_bed = (wind * 1.2 + wind2 * 0.28) * slow
    sfx += wind_bed * 0.055

    # -- HOOK: lid boom at frame 0 + danger sub hit + metallic ring
    add(sfx, 0.02, metallic_clang(1.9, base=48.0, amp=0.95, seed=11), 0.95)
    add(sfx, 0.0, tone(lambda x: 58 - 20 * np.clip(x / 0.7, 0, 1), 0.9), 0.6)
    add(sfx, 0.06, sparks_burst(0.35, amp=0.25, seed=5, density=30), 0.8)

    # -- LID PLUNGE: descending whoosh + depth rumble + pressure creak
    dl = S["lid"]["end"] - t_lid
    add(sfx, t_lid, tone(lambda x: 220 * np.exp(-x * 0.55) + 38, dl * 0.95, kind="tri"), 0.07)
    whoosh = lp(rng.standard_normal(int(dl * SR)).astype(np.float32), 26)
    wt = np.linspace(0, 1, len(whoosh), dtype=np.float32)
    whoosh = whoosh * np.clip(np.sin(np.pi * wt), 0, None) ** 1.5
    add(sfx, t_lid + 0.05, whoosh / (np.max(np.abs(whoosh)) + 1e-6), 0.40)
    add(sfx, t_lid + 0.55, tone(44, dl * 0.7, kind="saw"), 0.07)
    # creak
    add(sfx, t_lid + 0.35, metallic_clang(0.7, base=150.0, amp=0.24, seed=13), 0.5)
    add(sfx, t_lid + dl * 0.68, metallic_clang(0.6, base=120.0, amp=0.22, seed=17), 0.45)

    # -- EVEREST: icy air + deep reveal swell
    dl = S["everest"]["end"] - t_eve
    add(sfx, t_eve, tone(65.4, dl, kind="sine"), 0.10)
    add(sfx, t_eve, tone(98.0, dl, kind="sine"), 0.06)
    swell = lp(rng.standard_normal(int(dl * SR)).astype(np.float32), 180)
    swt = np.linspace(0, 1, len(swell), dtype=np.float32)
    add(sfx, t_eve, swell / (np.max(np.abs(swell)) + 1e-6) * (np.clip(np.sin(np.pi * swt), 0, None) ** 1.2), 0.10)
    add(sfx, t_eve + dl * 0.5, metallic_clang(0.8, base=320.0, amp=0.10, seed=19), 0.5)

    # -- DRILL: 22 years of industrial drilling. Motor + drill-bite churn + spark ticks.
    dl = S["years"]["end"] - t_drill
    dn = int(dl * SR)
    dt = np.arange(dn, dtype=np.float32) / SR
    # diesel/engine motor with slight wobble
    motor = 0.5 * tone(lambda x: 46 + 5 * np.sin(2 * np.pi * 3.1 * x), dl, kind="saw") + \
            0.3 * tone(lambda x: 92 + 10 * np.sin(2 * np.pi * 3.1 * x), dl, kind="square") + \
            0.35 * lp(rng.standard_normal(dn).astype(np.float32), 12)
    motor = lp(motor.astype(np.float32), 5)
    d_env = np.clip(dt / 0.18, 0, 1) * np.clip((dl - dt) / 0.35, 0, 1)
    add(sfx, t_drill, motor * d_env, 0.22)
    # drill bite squeal/grind pulses
    for k in range(int(dl / 0.42) + 1):
        st = t_drill + 0.15 + k * 0.42
        if st < t_drill + dl - 0.2:
            add(sfx, st, sparks_burst(0.26, amp=0.26, seed=31 + k, density=38), 0.75)
            add(sfx, st + 0.02, tone(lambda x: 620 + 160 * np.sin(2 * np.pi * 7 * x), 0.2, kind="saw") * np.exp(-np.arange(int(0.2 * SR)) / SR * 14), 0.035)
    # metal clank accents
    for k, frac in enumerate([0.12, 0.47, 0.79]):
        add(sfx, t_drill + dl * frac, metallic_clang(0.5, base=210 + 30 * k, amp=0.16, seed=41 + k), 0.55)

    # -- HEAT: steam hiss, crackle, rising ominous tone. 350 degrees.
    dl = S["heat"]["end"] - t_heat
    hn = int(dl * SR)
    ht = np.arange(hn, dtype=np.float32) / SR
    hiss = hp(rng.standard_normal(hn).astype(np.float32), 3)
    hiss = lp(hiss, 2)
    hiss_env = (0.6 + 0.4 * np.sin(2 * np.pi * 0.8 * ht)) * np.clip(ht / 0.25, 0, 1) * np.clip((dl - ht) / 0.4, 0, 1)
    add(sfx, t_heat, hiss * hiss_env, 0.085)
    # heat riser (filtered saw sweep)
    riser = tone(lambda x: 70 + 85 * np.clip(x / max(0.1, dl), 0, 1) ** 2, dl, kind="saw")
    riser = lp(riser, 9) * np.clip(ht / 0.5, 0, 1) * np.clip((dl - ht) / 0.25, 0, 1)
    add(sfx, t_heat, riser, 0.11)
    add(sfx, t_heat + 0.1, tone(52, dl, kind="sine"), 0.12)
    # steam bursts at key words
    for off in [0.25, dl * 0.42, dl * 0.72]:
        bl = 0.55
        bn = int(bl * SR)
        bt = np.arange(bn, dtype=np.float32) / SR
        steam = hp(rng.standard_normal(bn).astype(np.float32), 2)
        steam = lp(steam, 3) * np.exp(-bt * 7.0) * np.clip(bt / 0.02, 0, 1)
        add(sfx, t_heat + off, steam / (np.max(np.abs(steam)) + 1e-6), 0.16)
    # warning beeps for 350
    for k in range(3):
        add(sfx, t_heat + dl * 0.63 + k * 0.11, tone(880.0, 0.075, kind="square") * np.exp(-np.arange(int(0.075 * SR)) / SR * 18), 0.035)

    # -- PLASTIC: gloopy low sine deformation + crackle
    dl = S["plastic"]["end"] - t_plastic
    pn = int(dl * SR)
    pt = np.arange(pn, dtype=np.float32) / SR
    gloop = tone(lambda x: 95 + 45 * np.sin(2 * np.pi * 1.6 * x) + 18 * np.sin(2 * np.pi * 4.3 * x), dl, kind="sine")
    gloop *= 0.55 + 0.45 * np.sin(2 * np.pi * 2.1 * pt) ** 2
    gloop *= np.clip(pt / 0.2, 0, 1) * np.clip((dl - pt) / 0.3, 0, 1)
    add(sfx, t_plastic, gloop, 0.15)
    add(sfx, t_plastic, tone(41, dl, kind="sine"), 0.12)
    # sticky bursts
    for k, frac in enumerate([0.3, 0.55, 0.8]):
        add(sfx, t_plastic + dl * frac, metallic_clang(0.45, base=85 + 15 * k, amp=0.14, seed=61 + k), 0.45)

    # -- BROKE: massive metal SNAP + debris + sub drop + alarm
    snap_t = t_broke + 0.04
    add(sfx, snap_t, metallic_clang(2.0, base=52.0, amp=1.0, seed=71), 1.0)
    metal_snap = tone(lambda x: 1900 * np.exp(-x * 9) + 180, 0.5, kind="saw") * env_ad(np.arange(int(0.5 * SR)) / SR, 0.002, 7.5)
    add(sfx, snap_t, lp(metal_snap, 3), 0.16)
    for k in range(9):
        add(sfx, snap_t + 0.08 + k * 0.075 + rng.uniform(0, 0.04), metallic_clang(0.5, base=150 + rng.uniform(-40, 90), amp=0.10 + rng.uniform(0, 0.10), seed=80 + k), 0.8)
    add(sfx, snap_t, tone(lambda x: 95 * np.exp(-x * 2.3) + 30, 1.4), 0.35)
    add(sfx, t_broke + 0.24, sparks_burst(0.8, amp=0.30, seed=91, density=70), 0.8)
    dl = S["broke"]["end"] - t_broke
    # klaxon two-tone warning after the snap
    for k in range(2):
        add(sfx, t_broke + 0.42 + k * 0.34, lp(tone(440 if k == 0 else 330, 0.32, kind="square"), 4) * np.exp(-np.arange(int(0.32 * SR)) / SR * 3.0), 0.035)

    # -- SEALED: heavy lid clang as it lands, weld crackle, steam, lock bolts
    dl = S["sealed"]["end"] - t_sealed
    lid_t = t_sealed + 0.10
    add(sfx, lid_t, metallic_clang(2.2, base=44.0, amp=1.0, seed=101), 0.95)
    add(sfx, lid_t, tone(lambda x: 70 * np.exp(-x * 3.0) + 28, 1.1), 0.5)
    # bolt clunks
    for k in range(6):
        add(sfx, lid_t + 0.42 + k * 0.19, metallic_clang(0.55, base=125 + 13 * k, amp=0.26, seed=110 + k), 0.65)
    # weld crackle at "forever"
    forever_t = word_marks.get("forever", t_sealed + dl * 0.62)
    add(sfx, forever_t - 0.08, sparks_burst(0.9, amp=0.30, seed=137, density=110), 0.8)
    add(sfx, forever_t - 0.05, lp(tone(110, 0.55, kind="saw"), 8) * env_ad(np.arange(int(0.55 * SR)) / SR, 0.03, 4.0), 0.10)
    # steam seal hiss
    bl = 1.1
    bn = int(bl * SR)
    bt = np.arange(bn, dtype=np.float32) / SR
    steam = lp(hp(rng.standard_normal(bn).astype(np.float32), 2), 2) * np.clip(bt / 0.05, 0, 1) * np.exp(-bt * 2.8)
    add(sfx, forever_t + 0.12, steam / (np.max(np.abs(steam)) + 1e-6), 0.15)

    # -- QUESTION: heartbeat pulse + eerie high harmonic
    dl = S["question"]["end"] - t_question
    add(sfx, t_question + 0.05, tone(50, 0.28) * env_ad(np.arange(int(0.28 * SR)) / SR, 0.01, 14), 0.28)
    add(sfx, t_question + 0.26, tone(44, 0.28) * env_ad(np.arange(int(0.28 * SR)) / SR, 0.01, 14), 0.22)
    add(sfx, t_question + dl * 0.45, tone(52, 0.26) * env_ad(np.arange(int(0.26 * SR)) / SR, 0.01, 14), 0.24)
    add(sfx, t_question + dl * 0.45 + 0.2, tone(45, 0.26) * env_ad(np.arange(int(0.26 * SR)) / SR, 0.01, 14), 0.18)
    eerie = tone(523.25, dl, kind="sine") * (0.5 + 0.5 * np.sin(2 * np.pi * 2.4 * np.arange(int(dl * SR)) / SR))
    eerie *= np.clip(np.arange(int(dl * SR)) / SR / 0.3, 0, 1) * np.clip((dl - np.arange(int(dl * SR)) / SR) / 0.2, 0, 1)
    add(sfx, t_question, eerie, 0.03)

    # -- CTA: stamp hit + rising shimmer + warm resolve chord
    cta_end = total
    dl = max(0.5, cta_end - t_cta)
    add(sfx, t_cta + 0.02, metallic_clang(1.3, base=66.0, amp=0.55, seed=151), 0.75)
    add(sfx, t_cta + 0.02, tone(lambda x: 110 * np.exp(-x * 4.0) + 45, 0.8), 0.38)
    # sparkle arp
    for k, f in enumerate([523.25, 659.25, 783.99, 1046.5]):
        st = t_cta + 0.10 + k * 0.085
        note = tone(f, 0.6, kind="sine") * env_ad(np.arange(int(0.6 * SR)) / SR, 0.008, 6.5)
        add(sfx, st, note, 0.075)
    # warm resolve pad under end card
    pad_d = max(0.8, dl - 0.2)
    pn = int(pad_d * SR)
    pt = np.arange(pn, dtype=np.float32) / SR
    pad = (np.sin(2 * np.pi * 130.81 * pt) * 0.45 + np.sin(2 * np.pi * 196.0 * pt) * 0.35 +
           np.sin(2 * np.pi * 261.63 * pt) * 0.3 + np.sin(2 * np.pi * 329.63 * pt) * 0.2)
    pad *= np.clip(pt / 0.3, 0, 1) * np.exp(-np.maximum(0, pt - 1.4) * 1.4)
    add(sfx, t_cta + 0.18, pad.astype(np.float32), 0.12)
    # card land thump ~ 0.95s after CTA start
    add(sfx, t_cta + 0.95, metallic_clang(0.8, base=72.0, amp=0.35, seed=161), 0.65)

    # ------------------------------------------------------------ MUSIC ----
    # Dark pulse bed: minor bass ostinato + soft kick/hat + pad; ducks under voice.
    bpm = 96.0
    beat = 60.0 / bpm
    music_end = t_cta + 0.15
    k = 0
    while True:
        st = 0.02 + k * (beat / 2.0)  # eighth-note grid
        if st >= music_end:
            break
        if st >= t_hook:
            # intensity ramps through story, drops held breath at question, resolves at CTA
            prog = np.clip((st - t_lid) / max(0.1, t_question - t_lid), 0, 1)
            inten = 0.45 + 0.55 * prog
            if t_question <= st < t_cta:
                inten = 0.25
            # bass ostinato in D minor: D2 D2 F2 D2 / D2 D2 Ab2 G2
            pattern = [73.42, 73.42, 87.31, 73.42, 73.42, 73.42, 103.83, 98.0]
            f = pattern[(k % 8)]
            dur_n = beat / 2.0 * 0.92
            ln = int(dur_n * SR)
            tt = np.arange(ln, dtype=np.float32) / SR
            saw = (2 * ((f * tt) % 1.0) - 1).astype(np.float32)
            saw = lp(saw, 9)
            env = np.clip(tt / 0.012, 0, 1) * np.exp(-tt * 5.5)
            add(music, st, saw * env, 0.11 * inten)
            add(music, st, np.sin(2 * np.pi * f * tt).astype(np.float32) * env, 0.10 * inten)
            # kick on beats
            if k % 4 == 0:
                kl = int(0.24 * SR)
                kt = np.arange(kl, dtype=np.float32) / SR
                kick = np.sin(2 * np.pi * (95 * np.exp(-kt * 22) + 42) * kt) * np.exp(-kt * 13)
                add(music, st, kick.astype(np.float32), 0.26 * inten)
            # hat tick on offbeats when drive is high
            if k % 2 == 1 and st > t_drill - 0.2:
                hl = int(0.05 * SR)
                ht2 = np.arange(hl, dtype=np.float32) / SR
                hat = hp(rng.standard_normal(hl).astype(np.float32), 2) * np.exp(-ht2 * 70)
                add(music, st, hat, 0.055 * inten)
        k += 1
    # drone pad strings-like (detuned saws low-passed) through story
    dn = int(music_end * SR)
    dt = np.arange(dn, dtype=np.float32) / SR
    pad = np.zeros(dn, dtype=np.float32)
    for f, a in [(73.42, 0.5), (110.0, 0.32), (146.83, 0.26), (174.61, 0.16)]:
        for det in [-0.002, 0.002]:
            ph = (f * (1 + det) * dt) % 1.0
            pad += (2 * ph - 1).astype(np.float32) * a * 0.25
    pad = lp(pad, 16)
    pad_env = np.clip(dt / 1.2, 0, 1) * np.clip((music_end - dt) / 0.8, 0, 1)
    # dip pad at question for tension
    pad_env = pad_env * np.where((dt > t_question) & (dt < t_cta), 0.55, 1.0)
    add(music, 0.0, pad * pad_env, 0.085)

    # -- CTA music resolve (major lift): brighter pad + light pulse
    cl = max(0.8, (total - t_cta) * 1.0)
    cn = int(cl * SR)
    ct = np.arange(cn, dtype=np.float32) / SR
    lift = np.zeros(cn, dtype=np.float32)
    for f, a in [(130.81, 0.5), (196.0, 0.34), (261.63, 0.3), (329.63, 0.24), (392.0, 0.18)]:
        lift += np.sin(2 * np.pi * f * ct).astype(np.float32) * a
    lift *= np.clip(ct / 0.25, 0, 1) * np.exp(-np.maximum(0, ct - 1.6) * 1.2)
    add(music, t_cta, lift, 0.10)
    # light kick pulse for CTA
    for kk in range(int(cl / beat) + 1):
        st = t_cta + 0.28 + kk * beat
        if st < t_cta + cl - 0.25:
            kl = int(0.2 * SR)
            kt = np.arange(kl, dtype=np.float32) / SR
            kick = np.sin(2 * np.pi * (80 * np.exp(-kt * 24) + 44) * kt) * np.exp(-kt * 15)
            add(music, st, kick.astype(np.float32), 0.16)

    return sfx, music


# ------------------------------------------------------------------ main ----
def main():
    print("Synthesizing Kokoro acted narration...", flush=True)
    kokoro_voice, voice_wav, words, lines, raw_render, total = synth_kokoro_lines()
    print(f"  voice: {kokoro_voice}  duration {total:.3f}s  words {len(words)}", flush=True)

    # Voice A/B tests
    ab = kokoro_voice_ab()
    qwen_row, qwen_note = qwen_voice_ab()
    if qwen_row:
        ab.append(qwen_row)
    voice_ab_meta = {"kokoro": ab, "qwen_status": qwen_note}

    # Whisper word alignment
    try:
        words2, align_meta = whisper_align(voice_wav, words)
        if align_meta.get("ok") and align_meta.get("matched_words", 0) >= int(0.75 * len(words)):
            words = words2
        else:
            align_meta["fallback"] = "proportional timings kept"
    except Exception as e:
        align_meta = {"ok": False, "reason": f"{type(e).__name__}: {str(e)[:120]}"}
    print("  whisper align:", {k: v for k, v in align_meta.items() if k != "detected"}, flush=True)

    # Save voice-only WAV (16-bit mono 24k, then 48k for delivery)
    sf.write(AUDIO_DIR / "voice_raw.wav", np.clip(voice_wav, -0.98, 0.98), SR)
    sf.write(VOICE_DIR / "voice_kokoro_acted.wav", np.clip(voice_wav, -0.98, 0.98), FINAL_SR)

    # Shot windows from lines (midpoint splits) with explicit grouping
    line_by = {ln["id"]: ln for ln in lines}
    shot_defs = [
        ("hook", ["hook"]),
        ("lid", ["lid"]),
        ("everest", ["everest"]),
        ("years", ["years"]),
        ("heat", ["heat"]),
        ("plastic", ["plastic"]),
        ("broke", ["broke"]),
        ("sealed", ["sealed"]),
        ("question", ["question"]),
        ("cta", ["cta"]),
    ]
    # line start/end from words? keep chunk timing lines but for whisper use word first/last
    wl_start = {}
    wl_end = {}
    for w in words:
        lid = w["line"]
        wl_start[lid] = min(wl_start.get(lid, 1e9), w["s"])
        wl_end[lid] = max(wl_end.get(lid, 0), w["e"])
    ordered = [s[0] for s in shot_defs]
    shots = []
    for i, (sid, lids) in enumerate(shot_defs):
        a = min(wl_start[l] for l in lids)
        b = max(wl_end[l] for l in lids)
        shots.append({"id": sid, "start": a, "end": b, "lines": lids})
    # boundaries: shot 0 starts 0; each boundary at midpoint of gap between prev end and next start
    for i in range(len(shots)):
        if i == 0:
            shots[i]["start"] = 0.0
        else:
            prev = shots[i - 1]
            # gap between actual word end of prev and word start of this
            shots[i - 1]["end"] = round(0.5 * (prev["end"] + shots[i]["start"]), 4)
            shots[i]["start"] = shots[i - 1]["end"]
    shots[-1]["end"] = round(total, 4)
    for i in range(len(shots) - 1):
        shots[i]["end"] = shots[i + 1]["start"]
    # freeze/cta: make CTA start at the gap midpoint between question and cta (already)
    print("  shots:", [(s["id"], s["start"], s["end"]) for s in shots], flush=True)

    # Word marks for SFX cues
    word_marks = {}
    for w in words:
        n = norm_word(w["w"])
        if n and n not in word_marks:
            word_marks[n] = w["s"]
        if n:
            word_marks[n + "@" + w["line"]] = w["s"]

    print("Building SFX + music...", flush=True)
    sfx, music = build_sfx_and_music(total, shots, word_marks)
    n = len(voice_wav)
    # ensure lengths align
    sfx = sfx[:n] if len(sfx) >= n else np.pad(sfx, (0, n - len(sfx)))
    music = music[:n] if len(music) >= n else np.pad(music, (0, n - len(music)))

    # Sidechain duck: smooth voice envelope controls music + SFX reductions
    env = lp(np.abs(voice_wav), int(SR * 0.055))
    env = env / (np.max(env) + 1e-6)
    duck_music = 1.0 - 0.58 * np.clip(env * 2.6, 0, 1)   # music drops up to ~-7.5 dB
    duck_sfx = 1.0 - 0.38 * np.clip(env * 2.4, 0, 1)     # sfx drops up to ~-4 dB
    # keep SFX transients alive: use slightly faster envelope for sfx
    env_fast = lp(np.abs(voice_wav), int(SR * 0.02))
    env_fast = env_fast / (np.max(env_fast) + 1e-6)
    duck_sfx = 1.0 - 0.34 * np.clip(env_fast * 2.2, 0, 1)

    voice_mix = voice_wav * 0.96
    mix = voice_mix + sfx * duck_sfx * 0.90 + music * duck_music * 0.95
    mix = np.tanh(mix * 1.02) / 1.02
    assert np.isfinite(mix).all()

    raw_mix = AUDIO_DIR / "mix_raw.wav"
    final_mix = AUDIO_DIR / "mix.wav"
    sf.write(raw_mix, np.clip(mix, -0.98, 0.98), SR)

    # Master to -14 LUFS / -1.5 dBTP, 48 kHz stereo, via ffmpeg loudnorm 2-pass
    def measure_loud(path):
        r = subprocess.run(["ffmpeg", "-hide_banner", "-i", str(path), "-af", "loudnorm=I=-14:TP=-1.5:LRA=11:print_format=json", "-f", "null", "-"], capture_output=True, text=True)
        txt = r.stderr
        j = txt[txt.rfind("{"):txt.rfind("}") + 1]
        return json.loads(j)

    m1 = measure_loud(raw_mix)
    af = (f"loudnorm=I=-14:TP=-1.5:LRA=11:measured_I={m1['input_i']}:measured_TP={m1['input_tp']}:"
          f"measured_LRA={m1['input_lra']}:measured_thresh={m1['input_thresh']}:offset={m1['target_offset']}:linear=true")
    subprocess.run(["ffmpeg", "-y", "-loglevel", "error", "-i", str(raw_mix), "-af", af, "-ar", str(FINAL_SR), "-ac", "2", str(final_mix)], check=True)
    m2 = measure_loud(final_mix)
    loud = {"input_i": float(m2["input_i"]), "input_tp": float(m2["input_tp"]), "input_lra": float(m2["input_lra"]), "target": -14.0}
    print("  master:", loud, flush=True)
    # If linear pass landed >0.3 off, nudge with volume gain (no dynamics)
    if abs(loud["input_i"] + 14.0) > 0.3:
        gain = -14.0 - loud["input_i"]
        tmp = AUDIO_DIR / "mix_adj.wav"
        subprocess.run(["ffmpeg", "-y", "-loglevel", "error", "-i", str(final_mix), "-af", f"volume={gain:.2f}dB,alimiter=limit=0.84:level=0:latency=1", "-ar", str(FINAL_SR), "-ac", "2", str(tmp)], check=True)
        tmp.replace(final_mix)
        m2 = measure_loud(final_mix)
        loud = {"input_i": float(m2["input_i"]), "input_tp": float(m2["input_tp"]), "input_lra": float(m2["input_lra"]), "target": -14.0}
        print("  master adj:", loud, flush=True)

    # final loudness verification with ebur128
    r = subprocess.run(["ffmpeg", "-hide_banner", "-i", str(final_mix), "-af", "ebur128=peak=true", "-f", "null", "-"], capture_output=True, text=True)
    eb = r.stderr[r.stderr.rfind("Integrated loudness:"):][:420] if "Integrated loudness:" in r.stderr else r.stderr[-400:]

    # timing.json
    timing = {
        "reel": "kola-superdeep",
        "title": "Kola Superdeep Borehole - DO NOT OPEN THIS",
        "duration": round(total, 4),
        "fps": 30,
        "frames": int(round(total * 30)),
        "width": 720,
        "height": 1280,
        "voice": f"kokoro/{kokoro_voice}",
        "voice_ab": ab,
        "voice_ab_meta": voice_ab_meta,
        "qwen_status": qwen_note,
        "alignment": align_meta,
        "loudness": loud,
        "ebur128": eb.strip(),
        "shots": [{"id": s["id"], "start": round(s["start"], 4), "end": round(s["end"], 4)} for s in shots],
        "words": words,
        "lines": lines,
    }
    (HERE / "timing.json").write_text(json.dumps(timing, indent=2), encoding="utf-8")
    # human-readable transcript for verification
    (AUDIO_DIR / "transcript.txt").write_text(align_meta.get("transcript", ""), encoding="utf-8")
    print(f"DONE duration={total:.3f}s frames={timing['frames']} words={len(words)}", flush=True)


if __name__ == "__main__":
    main()

