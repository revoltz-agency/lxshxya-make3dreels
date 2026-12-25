"""CPU CustomVoice worker. Keep ML dependencies out of the Studio process."""
import hashlib
import json
import os
from pathlib import Path
import subprocess
import sys
import tempfile

ROOT = Path(__file__).resolve().parents[1]
MODEL = "Qwen/Qwen3-TTS-12Hz-0.6B-CustomVoice"
# CustomVoice 0.6B ignores instruct. Shift pitch and tempo independently.
PRESETS = {"excited": (1.055, 1.07), "calm": (1., .96), "confident": (.965, 1.)}


def emotion(index, count):
    return "excited" if index == 0 else "confident" if index == count - 1 else "calm"


def synthesize(text, emotion="calm", speed=1.0):
    """Return a cached 48 kHz mono WAV path. Errors propagate to the caller."""
    return takes([(text, emotion, speed)], timed=False)[0][0]


def takes(lines, timed=True):
    cache = ROOT / "studio/data/qwen"
    cache.mkdir(parents=True, exist_ok=True)
    pending = {}
    paths = []
    for line in lines:
        identity = [1, MODEL, os.getenv("QWEN_MODEL"), os.getenv("WHISPER_MODEL") if timed else None, timed, line]
        key = hashlib.sha256(json.dumps(identity).encode()).hexdigest()
        path = cache / (key + ".wav")
        paths.append(path)
        if not path.exists() or (timed and not path.with_suffix(".json").exists()):
            pending[key] = line
    if pending:
        with tempfile.TemporaryDirectory(dir=cache) as tmp:
            subprocess.run([os.getenv("QWEN_PYTHON") or sys.executable, "-P", str(Path(__file__).resolve()), tmp],
                           input=json.dumps([pending, timed]), text=True, check=True,
                           timeout=int(os.getenv("QWEN_TIMEOUT", "600")))
            for file in Path(tmp).iterdir():
                file.replace(cache / file.name)
    return [(p, json.loads(p.with_suffix(".json").read_text()) if timed else None) for p in paths]


def normalize(raw, path):
    import math
    import reel_gate

    gain = 0.
    for _ in range(12):
        level = float(reel_gate.measure(path if path.exists() else raw)["input_i"])
        if not math.isfinite(level):
            raise ValueError("Silent take")
        if path.exists() and abs(level + 14) <= .2:
            return
        gain += -14 - level
        reel_gate.ff(["-i", raw, "-af", f"volume={gain}dB,alimiter=limit=0.89:level=0:latency=1",
                      "-ar", 48000, "-ac", 1, path])
    raise ValueError(f"Loudness target missed at {level} LUFS")


def master(audio, rate, emotion, speed, path):
    import soundfile as sf
    import reel_gate

    pitch, tempo = PRESETS[emotion]
    filters = f"asetrate={round(rate*pitch)},aresample=48000,atempo={speed*tempo/pitch}"
    with tempfile.TemporaryDirectory(dir=path.parent) as tmp:
        raw = Path(tmp) / "raw.wav"
        reel_gate.ff(["-f", "f32le", "-ar", rate, "-ac", 1, "-i", "-",
                      "-af", filters, raw], audio.astype("<f4").tobytes())
        normalize(raw, path)
    return sf.info(path).duration


def worker(directory, pending, timed):
    import torch
    from qwen_tts import Qwen3TTSModel

    torch.set_num_threads(min(4, torch.get_num_threads()))
    model = Qwen3TTSModel.from_pretrained(os.getenv("QWEN_MODEL", MODEL),
                                         device_map="cpu", dtype=torch.float32,
                                         attn_implementation="sdpa")
    sys.path.insert(0, str(ROOT / "studio"))
    if timed:
        from faster_whisper import WhisperModel
        import reel_gate
        reel_gate.asr = WhisperModel(os.getenv("WHISPER_MODEL", "small.en"),
                                     device="cpu", compute_type="int8")
    for key, (text, style, speed) in pending.items():
        path = directory / (key + ".wav")
        torch.manual_seed(42)
        waves, rate = model.generate_custom_voice(text=text, language="English", speaker="Ryan")
        duration = master(waves[0], rate, style, speed, path)
        if timed:
            detected = reel_gate.recognize(path)
            if not detected:
                raise ValueError("No Whisper words")
            aligned, missing = reel_gate.align([text], [(0, duration)], detected)
            words = [row[:3] for row in aligned]
            # Approximate mouth cues within each aligned word.
            phones = [[c, a+i*(b-a)/len(w), a+(i+1)*(b-a)/len(w)]
                      for w, a, b in words for i, c in enumerate(w.lower())]
            path.with_suffix(".json").write_text(json.dumps(dict(words=words, phones=phones, approximate=True)))


if __name__ == "__main__":
    worker(Path(sys.argv[1]), *json.load(sys.stdin))
