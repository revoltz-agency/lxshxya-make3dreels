"""Run once per engine in fresh Linux processes, from the repository root."""
import resource
import sys
import tempfile
import time
from pathlib import Path

start = time.perf_counter()
sys.path[0] = str(Path(__file__).resolve().parents[1])
from voice import qwen_tts as q

sys.path.insert(0, str(q.ROOT / "studio"))
import reel_gate
import soundfile as sf
import numpy as np

lines = ["Why does this ship have a bulbous bow?",
         "It creates a second wave.",
         "At cruising speed, the waves can cancel, saving fuel."]
engine = sys.argv[1]
dest = q.ROOT / "samples" / f"ship-{engine}.mp3"
with tempfile.TemporaryDirectory() as tmp:
    folder = Path(tmp)
    if engine == "qwen":
        q.worker(folder, {str(i): (line, q.emotion(i, 3), 1.) for i, line in enumerate(lines)}, False)
    elif engine == "kokoro":
        from kokoro_onnx import Kokoro
        models = q.ROOT / "models"
        k = Kokoro(str(models / "kokoro-v1.0.onnx"), str(models / "voices-v1.0.bin"))
        for i, line in enumerate(lines):
            audio, rate = k.create(line, voice="am_michael", lang="en-us", speed=1.)
            sf.write(folder / "raw.wav", audio, rate)
            q.normalize(folder / "raw.wav", folder / f"{i}.wav")
    else:
        raise SystemExit("Specify kokoro or qwen")
    elapsed = time.perf_counter() - start
    parts = []
    for i in range(len(lines)):
        wav = folder / f"{i}.wav"
        print(lines[i], reel_gate.measure(wav)["input_i"])
        parts.extend([sf.read(wav)[0], np.zeros(14400)])
    sf.write(folder / "all.wav", np.concatenate(parts[:-1]), 48000)
    dest.parent.mkdir(exist_ok=True)
    reel_gate.ff(["-i", folder / "all.wav", "-b:a", "192k", dest])
    print(engine, elapsed, resource.getrusage(resource.RUSAGE_SELF).ru_maxrss / 1024)
