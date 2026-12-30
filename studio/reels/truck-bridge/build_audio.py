import json
import os
import subprocess
import tempfile
import numpy as np
import soundfile as sf
from kokoro_onnx import Kokoro

REPO = "/home/antigravity/revoltz-agency/lxshxya-make3dreels"
OUT_DIR = "/home/antigravity/.gemini/jetski/brain/v1/default/jetski_remote_agents_3p_devbox/f68be098-817b-4f4d-a2f2-2cb23aed36b3/scratch/truck_bridge"
REEL_DIR = os.path.join(REPO, "studio/reels/truck-bridge")
os.makedirs(OUT_DIR, exist_ok=True)
os.makedirs(REEL_DIR, exist_ok=True)

kokoro = Kokoro(
    os.path.join(REPO, "models/kokoro-v1.0.onnx"),
    os.path.join(REPO, "models/voices-v1.0.bin"),
)

SR = 24000
FINAL_SR = 48000


def estimate_f0_stats(samples: np.ndarray, sr: int = SR):
    """Lightweight autocorrelation F0 estimator for voice A/B diagnostics."""
    win = int(sr * 0.04)
    hop = int(sr * 0.02)
    f0s = []
    min_lag = int(sr / 260)
    max_lag = int(sr / 65)
    for start in range(0, len(samples) - win, hop):
        frame = samples[start : start + win]
        if np.sqrt(np.mean(frame**2)) < 0.015:
            continue
        frame = frame - np.mean(frame)
        corr = np.correlate(frame, frame, mode="full")[win - 1 :]
        if corr[0] <= 1e-6:
            continue
        seg = corr[min_lag:max_lag]
        lag = min_lag + int(np.argmax(seg))
        if corr[lag] / corr[0] > 0.45:
            f0s.append(sr / lag)
    if not f0s:
        return 0.0, 0.0
    arr = np.array(f0s)
    return float(np.median(arr)), float(np.std(arr))


def pitch_and_trim(samples: np.ndarray, sr: int, semitones: float) -> np.ndarray:
    """Subtle pitch variation via ffmpeg asetrate + atempo without duration drift."""
    ratio = 2.0 ** (semitones / 12.0)
    if abs(semitones) < 0.05:
        out = samples
    else:
        with tempfile.TemporaryDirectory() as td:
            inp = os.path.join(td, "in.wav")
            outp = os.path.join(td, "out.wav")
            sf.write(inp, samples, sr)
            # Scale pitch by ratio, compensate tempo by 1/ratio (clamp safe range)
            atempo = np.clip(1.0 / ratio, 0.8, 1.25)
            filt = f"asetrate={int(sr * ratio)},aresample={sr},atempo={atempo:.4f}"
            subprocess.run(
                ["ffmpeg", "-y", "-i", inp, "-af", filt, outp],
                stdout=subprocess.DEVNULL,
                stderr=subprocess.DEVNULL,
                check=True,
            )
            out, _ = sf.read(outp, dtype="float32")
    # Trim leading/trailing dead silence while preserving soft edge
    idx = np.where(np.abs(out) > 0.008)[0]
    if len(idx) > 0:
        a = max(0, idx[0] - int(sr * 0.025))
        b = min(len(out), idx[-1] + int(sr * 0.045))
        out = out[a:b]
    return out.astype(np.float32)


def make_breath(dur_s: float = 0.13, sr: int = SR, amp: float = 0.018) -> np.ndarray:
    """Subtle band-limited breath intake before key documentary reveals."""
    rng = np.random.default_rng(19)
    n = int(dur_s * sr)
    noise = rng.standard_normal(n).astype(np.float32)
    # Soft moving-average bandpass feel
    kernel_lo = np.ones(18, dtype=np.float32) / 18.0
    kernel_hi = np.ones(4, dtype=np.float32) / 4.0
    smooth_a = np.convolve(noise, kernel_hi, mode="same")
    smooth_b = np.convolve(noise, kernel_lo, mode="same")
    breath = smooth_a - smooth_b
    t = np.linspace(0, 1, n, dtype=np.float32)
    env = np.maximum(0.0, np.sin(np.pi * t)) ** 1.4
    return (breath * env * (amp / max(1e-5, np.max(np.abs(breath))))).astype(np.float32)


# --- 1) HONEST KOKORO MULTI-VOICE A/B TEST (Qwen TTS not installed on CPU VM) ---
test_line = "Will this bridge hold a forty-ton dump truck? Listen closely."
ab_results = []
for v in ["am_michael", "am_onyx", "am_fenrir", "am_adam"]:
    wav, sr = kokoro.create(test_line, voice=v, speed=1.02, lang="en-us")
    wav = wav.astype(np.float32)
    med_f0, std_f0 = estimate_f0_stats(wav, sr)
    rms = float(np.sqrt(np.mean(wav**2)))
    peak = float(np.max(np.abs(wav)))
    crest_db = 20 * np.log10(max(1e-6, peak / max(1e-6, rms)))
    ab_results.append(
        {
            "voice": v,
            "dur_s": round(len(wav) / sr, 2),
            "median_f0_hz": round(med_f0, 1),
            "f0_std_hz": round(std_f0, 1),
            "crest_db": round(crest_db, 1),
        }
    )

print("=== TTS A/B REPORT ===")
print("qwen_tts: NOT INSTALLED (no torch/transformers/GPU on VM)")
for r in ab_results:
    print(f"  kokoro/{r['voice']}: {r}")

# Choose am_michael as primary dry documentary narrator (most dynamic/crisp prosody)
# — blend subtly with expressive per-line speed/pitch variation!
CHOSEN_VOICE = "am_michael"

# Per-line acted script: (shot_id, text, speed, semitone_shift, pause_after_ms, breath_before)
LINES = [
    ("s1", "Will this bridge hold a forty-ton dump truck?", 1.08, +0.45, 290, False),
    ("s2", "It was only rated", 0.96, -0.35, 210, True),
    ("s2", "for twenty-five.", 0.92, -0.65, 310, False),
    ("s3", "Listen closely.", 0.94, -0.5, 250, True),
    ("s3", "Underneath the deck, hairline cracks are tearing open.", 1.0, -0.2, 360, False),
    ("s4", "One bump too hard—", 1.06, +0.55, 240, True),
    ("s4", "and the whole span gives way.", 0.98, -0.45, 350, False),
    ("s5", "So engineers locked in twin steel girders", 1.04, +0.15, 200, True),
    ("s5", "and rebuilt it stronger.", 1.0, +0.25, 280, False),
    ("s6", "Strong enough for a fire engine.", 1.04, +0.4, 240, False),
    ("s6", "Comment pack, I will send setup.", 1.03, +0.2, 180, False),
]

voice_chunks = []
words_out = []
shot_ranges = {}
cursor = 0.08  # tiny crisp head lead so frame 0 hits immediately
voice_chunks.append(np.zeros(int(cursor * SR), dtype=np.float32))

for shot_id, text, speed, semi, pause_ms, breath in LINES:
    if breath:
        b_arr = make_breath(0.125, SR, 0.014)
        voice_chunks.append(b_arr)
        cursor += len(b_arr) / SR

    raw, sr = kokoro.create(text, voice=CHOSEN_VOICE, speed=speed, lang="en-us")
    seg = pitch_and_trim(raw.astype(np.float32), sr, semi)
    # Soft normalize individual line RMS so soft lines keep crisp intelligibility
    rms = np.sqrt(np.mean(seg**2)) + 1e-6
    seg = np.clip(seg * (0.14 / rms), -0.92, 0.92)

    start_t = cursor
    end_t = cursor + len(seg) / SR
    voice_chunks.append(seg)
    cursor = end_t

    # Track shot window
    if shot_id not in shot_ranges:
        shot_ranges[shot_id] = [start_t - 0.08, end_t]
    else:
        shot_ranges[shot_id][1] = end_t

    # Allocate word timestamps weighted by character length + punctuation
    toks = text.split()
    weights = [max(2.0, len(tk) + (1.8 if tk[-1] in ".,?!—" else 0.0)) for tk in toks]
    tot_w = sum(weights)
    w_cur = start_t
    dur = end_t - start_t
    for tk, wt in zip(toks, weights):
        wd = dur * (wt / tot_w)
        words_out.append(
            {"w": tk, "s": round(w_cur, 3), "e": round(w_cur + wd, 3), "shot": shot_id}
        )
        w_cur += wd

    # Add intentional 200-400 ms pause after clause
    pad = np.zeros(int((pause_ms / 1000.0) * SR), dtype=np.float32)
    voice_chunks.append(pad)
    cursor += len(pad) / SR

# Pad slight tail for crisp ending
voice_chunks.append(np.zeros(int(0.45 * SR), dtype=np.float32))
cursor += 0.45
voice = np.concatenate(voice_chunks).astype(np.float32)
TOTAL_DUR = len(voice) / SR

# Build contiguous shot boundaries (meeting at midpoints of pauses!)
ordered_ids = ["s1", "s2", "s3", "s4", "s5", "s6"]
shots_out = []
for i, sid in enumerate(ordered_ids):
    st = 0.0 if i == 0 else shots_out[-1]["end"]
    if i == len(ordered_ids) - 1:
        en = round(TOTAL_DUR, 3)
    else:
        nxt = ordered_ids[i + 1]
        en = round(0.5 * (shot_ranges[sid][1] + shot_ranges[nxt][0]), 3)
    shots_out.append({"id": sid, "start": st, "end": en})

# --- 2) PROCEDURAL FOLEY & SFX BED (DIESEL, CRACK, COLLAPSE, SPLASH, REBUILD, FIRE CHIRP) ---
rng = np.random.default_rng(42)
n_tot = len(voice)
t_arr = np.arange(n_tot, dtype=np.float32) / SR
sfx = np.zeros(n_tot, dtype=np.float32)


def add_sfx(start_s: float, sig: np.ndarray, gain: float = 1.0):
    i0 = max(0, int(start_s * SR))
    i1 = min(n_tot, i0 + len(sig))
    if i1 > i0:
        sfx[i0:i1] += sig[: i1 - i0] * gain


def lp(sig: np.ndarray, k: int) -> np.ndarray:
    ker = np.ones(k, dtype=np.float32) / k
    return np.convolve(sig, ker, mode="same")


# Subtle warm canyon ambient bed (wind + river)
amb = lp(rng.standard_normal(n_tot).astype(np.float32), 42) * 0.045
sfx += amb

# Heavy diesel truck rumble during s1 & s2
s2_end = shots_out[1]["end"]
d_len = int(s2_end * SR)
dt = np.arange(d_len, dtype=np.float32) / SR
diesel = (
    np.sin(2 * np.pi * 46 * dt) * 0.45
    + np.sin(2 * np.pi * 92 * dt) * 0.25
    + lp(rng.standard_normal(d_len).astype(np.float32), 20) * 0.35
)
d_env = np.clip(dt / 0.25, 0, 1) * np.clip((s2_end - dt) / 0.5, 0, 1)
add_sfx(0.0, diesel * d_env, 0.22)

# Macro concrete hairline crackle bursts during s3
s3_start, s3_end = shots_out[2]["start"], shots_out[2]["end"]
for off in [0.45, 1.25, 2.05, 2.65]:
    if s3_start + off < s3_end:
        cl = int(0.18 * SR)
        ct = np.arange(cl, dtype=np.float32) / SR
        crack = rng.standard_normal(cl).astype(np.float32) * np.exp(-ct * 28.0)
        crack = crack - lp(crack, 6)
        add_sfx(s3_start + off, crack, 0.38)
# Sub tension drone through s3
td = int((s3_end - s3_start) * SR)
tt = np.arange(td, dtype=np.float32) / SR
drone = np.sin(2 * np.pi * (55 + 12 * tt / max(0.1, tt[-1])) * tt) * np.sin(
    np.pi * tt / max(0.1, tt[-1])
)
add_sfx(s3_start, drone, 0.16)

# BIG concrete snap + falling rubble + river splash in s4!
s4_start = shots_out[3]["start"]
# Snap bang
sl = int(0.42 * SR)
st = np.arange(sl, dtype=np.float32) / SR
snap = (
    np.sin(2 * np.pi * np.linspace(110, 34, sl) * st) * np.exp(-st * 11)
    + lp(rng.standard_normal(sl).astype(np.float32), 5) * np.exp(-st * 14) * 0.9
)
add_sfx(s4_start + 0.38, snap, 0.72)
# River splash
sp_len = int(0.85 * SR)
spt = np.arange(sp_len, dtype=np.float32) / SR
splash = lp(rng.standard_normal(sp_len).astype(np.float32), 14) * np.exp(-spt * 3.8)
splash *= np.clip(spt / 0.04, 0, 1)
add_sfx(s4_start + 0.95, splash, 0.42)

# Pneumatic steel lock & ascending chord on s5 rebuild
s5_start, s5_end = shots_out[4]["start"], shots_out[4]["end"]
for off in [0.35, 0.85, 1.35]:
    kl = int(0.16 * SR)
    kt = np.arange(kl, dtype=np.float32) / SR
    clank = (
        np.sin(2 * np.pi * 240 * kt) * np.exp(-kt * 22)
        + np.sin(2 * np.pi * 510 * kt) * np.exp(-kt * 32) * 0.5
    )
    add_sfx(s5_start + off, clank, 0.25)
rl = int((s5_end - s5_start) * SR)
rt = np.arange(rl, dtype=np.float32) / SR
chord = (
    np.sin(2 * np.pi * 220 * rt) * 0.35
    + np.sin(2 * np.pi * 277.2 * rt) * 0.25
    + np.sin(2 * np.pi * 329.6 * rt) * 0.22
) * np.sin(np.pi * np.clip(rt / max(0.1, rt[-1]), 0, 1))
add_sfx(s5_start, chord, 0.14)

# Fire engine two-tone siren chirp + triumphant finish on s6
s6_start, s6_end = shots_out[5]["start"], shots_out[5]["end"]
srn_l = int(1.1 * SR)
srn_t = np.arange(srn_l, dtype=np.float32) / SR
freq = np.where((srn_t % 0.55) < 0.28, 660.0, 520.0)
phase = np.cumsum(2 * np.pi * freq / SR)
siren = np.sin(phase) * np.sin(np.pi * srn_t / 1.1)
add_sfx(s6_start + 0.15, siren, 0.12)
# Subtle upbeat resolving chord under CTA
cl2 = int(max(0.5, (s6_end - s6_start - 0.5)) * SR)
ct2 = np.arange(cl2, dtype=np.float32) / SR
res = (
    np.sin(2 * np.pi * 261.6 * ct2) * 0.3
    + np.sin(2 * np.pi * 329.6 * ct2) * 0.25
    + np.sin(2 * np.pi * 392.0 * ct2) * 0.22
) * np.clip(ct2 / 0.25, 0, 1) * np.exp(-ct2 * 0.65)
add_sfx(s6_start + 0.4, res, 0.13)

# --- 3) SMOOTH SIDECHAIN DUCKING OF SFX UNDER VOICE ---
v_env = lp(np.abs(voice), int(SR * 0.09))
duck = 1.0 - np.clip(v_env * 8.5, 0.0, 0.72)  # ducks SFX up to -11 dB during speech
mix_raw = np.nan_to_num(np.clip(voice * 0.92 + sfx * duck * 0.78, -0.98, 0.98))
assert np.isfinite(mix_raw).all(), "Non-finite samples in mix_raw!"

raw_wav = os.path.join(OUT_DIR, "mix_raw.wav")
final_wav = os.path.join(OUT_DIR, "mix.wav")
sf.write(raw_wav, mix_raw, SR)

# Normalize to -14.0 LUFS / -1.5 dBTP, 48 kHz stereo
subprocess.run(
    [
        "ffmpeg",
        "-y",
        "-i",
        raw_wav,
        "-af",
        "loudnorm=I=-14:TP=-1.5:LRA=11",
        "-ar",
        str(FINAL_SR),
        "-ac",
        "2",
        final_wav,
    ],
    stdout=subprocess.DEVNULL,
    stderr=subprocess.DEVNULL,
    check=True,
)

# Print verified loudness
ln = subprocess.run(
    [
        "ffmpeg",
        "-i",
        final_wav,
        "-af",
        "loudnorm=I=-14:TP=-1.5:LRA=11:print_format=json",
        "-f",
        "null",
        "-",
    ],
    capture_output=True,
    text=True,
)
print(ln.stderr[-420:])

# Save timing.json + voice test metadata
timing = {
    "duration": round(TOTAL_DUR, 4),
    "fps": 30,
    "frames": int(round(TOTAL_DUR * 30)),
    "voice": f"kokoro/{CHOSEN_VOICE}",
    "voice_ab": ab_results,
    "qwen_status": "not_installed_no_torch_gpu",
    "shots": shots_out,
    "words": words_out,
}
with open(os.path.join(REEL_DIR, "timing.json"), "w") as f:
    json.dump(timing, f, indent=2)
with open(os.path.join(OUT_DIR, "timing.json"), "w") as f:
    json.dump(timing, f, indent=2)

print(f"DONE! duration={TOTAL_DUR:.3f}s frames={timing['frames']} shots={shots_out}")
