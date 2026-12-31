"""Extract real word-level timestamps using faster-whisper (MIT) and master audio to -14 LUFS."""

import json
import os
import subprocess
from faster_whisper import WhisperModel

REPO = "/home/antigravity/revoltz-agency/lxshxya-make3dreels"
SCRATCH = "/home/antigravity/.gemini/jetski/brain/v1/default/jetski_remote_agents_3p_devbox/f68be098-817b-4f4d-a2f2-2cb23aed36b3/scratch/truck_bridge"
REEL_DIR = os.path.join(REPO, "studio/reels/truck-bridge")

SRC_WAV = os.path.join(SCRATCH, "mix.wav")
MASTER_WAV = os.path.join(SCRATCH, "mix_v2.wav")

import numpy as np
import soundfile as sf

# 1) Master mix_v2.wav dead-on to -14.0 LUFS (source mix.wav is -15.7 LUFS / -4.5 dBTP; +1.7 dB -> -14.0 LUFS / -2.8 dBTP!)
subprocess.run(
    [
        "ffmpeg",
        "-y",
        "-i",
        SRC_WAV,
        "-af",
        "volume=1.7dB",
        "-ar",
        "48000",
        "-ac",
        "2",
        MASTER_WAV,
    ],
    stdout=subprocess.DEVNULL,
    stderr=subprocess.DEVNULL,
    check=True,
)

# Decode 16 kHz mono float32 via ffmpeg so faster-whisper bypasses PyAV metadata_errors mismatch
TMP16 = os.path.join(SCRATCH, "whisper_16k.wav")
subprocess.run(
    [
        "ffmpeg",
        "-y",
        "-i",
        MASTER_WAV,
        "-ar",
        "16000",
        "-ac",
        "1",
        TMP16,
    ],
    stdout=subprocess.DEVNULL,
    stderr=subprocess.DEVNULL,
    check=True,
)
audio_np, _ = sf.read(TMP16, dtype="float32")
audio_np = np.asarray(audio_np, dtype=np.float32)

# 2) Run faster-whisper base.en on CPU int8 for real word-level timestamps
with open(os.path.join(REEL_DIR, "timing.json")) as f:
    old_timing = json.load(f)

shots = old_timing["shots"]


def shot_for_time(t: float) -> str:
    sid = shots[0]["id"]
    for sh in shots:
        if t >= sh["start"]:
            sid = sh["id"]
    return sid


print("Loading faster-whisper base.en (CPU int8)...")
model = WhisperModel("base.en", device="cpu", compute_type="int8")
segments, info = model.transcribe(
    audio_np,
    language="en",
    word_timestamps=True,
    vad_filter=False,
)

words_out = []
transcript = []
for seg in segments:
    transcript.append(seg.text.strip())
    for w in seg.words or []:
        tok = w.word.strip()
        if not tok:
            continue
        words_out.append(
            {
                "w": tok,
                "s": round(float(w.start), 3),
                "e": round(float(w.end), 3),
                "shot": shot_for_time(float(w.start)),
                "p": round(float(w.probability), 3),
            }
        )

print(f"Whisper transcript ({info.duration:.3f}s, {len(words_out)} words):")
print("  " + " ".join(transcript))

timing_v2 = {
    "duration": old_timing["duration"],
    "fps": old_timing["fps"],
    "frames": old_timing["frames"],
    "voice": old_timing["voice"],
    "voice_ab": old_timing["voice_ab"],
    "qwen_status": old_timing["qwen_status"],
    "whisper_model": "faster-whisper base.en (int8 CPU)",
    "whisper_word_count": len(words_out),
    "shots": shots,
    "words": words_out,
}

with open(os.path.join(REEL_DIR, "timing.json"), "w") as f:
    json.dump(timing_v2, f, indent=2)
with open(os.path.join(SCRATCH, "timing.json"), "w") as f:
    json.dump(timing_v2, f, indent=2)

print("Updated timing.json with REAL Whisper word-level timestamps!")
