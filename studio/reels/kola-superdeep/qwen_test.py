"""Run an honest Qwen3-TTS vs Kokoro comparison on the Kola hook+lid test line."""
import json
import math
import os
import sys
from pathlib import Path

HERE = Path(__file__).resolve().parent
REPO = HERE.parents[2]
sys.path.insert(0, str(REPO))

import numpy as np
import soundfile as sf

out = {"status": "unknown", "row": None}
try:
    from voice.qwen_tts import takes
    line = "DO NOT! Open this. Under this steel lid is the deepest hole humans ever dug."
    res = takes([(line, "excited", 1.0)], timed=False)
    wav, sr = sf.read(res[0][0], dtype="float32")
    if wav.ndim > 1:
        wav = wav.mean(axis=1)
    rms = float(np.sqrt(np.mean(wav ** 2)) + 1e-6)
    peak = float(np.max(np.abs(wav)) + 1e-6)
    out = {
        "status": "ok",
        "row": {
            "engine": "qwen",
            "voice": "Qwen/Qwen3-TTS-12Hz-0.6B-CustomVoice • speaker Ryan • excited",
            "dur_s": round(len(wav) / sr, 2),
            "rms_dbfs": round(20 * math.log10(rms), 1),
            "crest_db": round(20 * math.log10(peak / rms), 1),
            "file": str(res[0][0]),
            "note": "evaluated on the same hook+lid line as Kokoro A/B; CPU 0.6B CustomVoice, cached by repo qwen_tts.py",
        },
    }
except Exception as e:
    out = {"status": "failed", "error": f"{type(e).__name__}: {str(e)[:500]}"}

(HERE / "audio" / "qwen_ab.json").write_text(json.dumps(out, indent=2), encoding="utf-8")
print(json.dumps(out))
