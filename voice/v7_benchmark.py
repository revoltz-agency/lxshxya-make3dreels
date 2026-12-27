"""Offline, opt-in voice comparison; never overwrites Studio projects.

Run each engine in its own environment and use a fresh output directory.
Only local checkpoints are loaded. An explicit setup step handles downloads.
"""
import argparse
import json
import os
from pathlib import Path
import platform
import subprocess
import sys
import time

SCRIPT = (
    ("hook", "Wait. How can this tiny wheel lift a heavy rock?", "Wait! How can this tiny wheel lift a heavy rock?"),
    ("explain", "A longer handle gives your hand more leverage. The wheel turns slowly.", "A longer handle gives your hand more leverage. The wheel turns slowly."),
    ("twist", "Then the handle slips. He catches it just in time.", "Then the handle slips. He catches it just in time!"),
    ("numbers", "The distance is two metres, and the load weighs one hundred kilograms.", "The distance is two metres, and the load weighs one hundred kilograms."),
    ("warm", "That is the trick. You trade distance for force.", "[chuckle] That is the trick. You trade distance for force."),
)
ROOT = Path(__file__).resolve().parents[1]
NANO_REVISION = "71ccd1d0081b430592cea481f4307e764e07bc64"


def args_for(engine, entry, expressive):
    # Keep plain-script comparisons fair. Native expressive take is opt-in.
    return entry[2] if engine == "nano" and expressive else entry[1]


def normalize_peak(samples):
    """A shared peak normalization, not an assertion about perceived loudness."""
    import numpy as np
    samples = np.asarray(samples, dtype=np.float32).reshape(-1)
    if not samples.size or not np.all(np.isfinite(samples)):
        raise ValueError("Empty or invalid audio")
    peak = float(np.max(np.abs(samples)))
    if peak < 1e-5:
        raise ValueError("Silent audio")
    return samples * (0.8 / peak)


def load_engine(engine, model_dir, voice):
    if engine == "kokoro":
        from kokoro_onnx import Kokoro
        k = Kokoro(str(model_dir / "kokoro-v1.0.onnx"), str(model_dir / "voices-v1.0.bin"))
        return lambda text: k.create(text, voice=voice, lang="en-us", speed=1.0)
    # Explicit local checkpoint loading; nothing calls a hosted TTS provider.
    os.environ["HF_HUB_OFFLINE"] = "1"
    os.environ["TRANSFORMERS_OFFLINE"] = "1"
    import torch
    from chatterbox.tts_turbo import ChatterboxTurboTTS
    torch.set_num_threads(min(4, os.cpu_count() or 1))
    torch.manual_seed(42)
    m = ChatterboxTurboTTS.from_local(model_dir, device="cpu", nano=True)
    def generate(text):
        with torch.inference_mode():
            audio = m.generate(text)
        return audio.detach().cpu().numpy().reshape(-1), m.sr
    return generate


def run(engine, model_dir, output, voice, expressive=False):
    import soundfile as sf
    if not model_dir.is_dir():
        raise ValueError("Model directory is missing; see voice/V7.md.")
    if expressive and engine != "nano":
        raise ValueError("Expressive tags are currently supported only for Nano.")
    output.mkdir(parents=True, exist_ok=False)
    start = time.perf_counter()
    generate = load_engine(engine, model_dir, voice)
    load_seconds = time.perf_counter() - start
    takes = []
    for entry in SCRIPT:
        key, display_text, _ = entry
        text = args_for(engine, entry, expressive)
        before = time.perf_counter()
        samples, rate = generate(text)
        elapsed = time.perf_counter() - before
        samples = normalize_peak(samples)
        path = output / f"{key}.wav"
        sf.write(path, samples, rate, subtype="PCM_16")
        duration = len(samples) / rate
        takes.append(dict(id=key, script=display_text, spoken_input=text,
                          audio=path.name, duration_seconds=round(duration, 3),
                          synthesis_seconds=round(elapsed, 3),
                          realtime_factor=round(elapsed / duration, 3)))
        print(f"{key}: {duration:.2f}s audio, {elapsed:.2f}s generation", flush=True)
    peak_ram_mib = None
    if sys.platform.startswith("linux"):
        import resource
        peak_ram_mib = round(resource.getrusage(resource.RUSAGE_SELF).ru_maxrss / 1024, 1)
    report = dict(engine=engine, expressive=expressive, device="cpu",
                  platform=platform.platform(), python=platform.python_version(),
                  model_load_seconds=round(load_seconds, 3), peak_ram_mib=peak_ram_mib,
                  note="Peak normalized; listening and word accuracy must be judged separately.",
                  takes=takes)
    (output / "report.json").write_text(json.dumps(report, indent=2) + "\n", encoding="utf-8")
    print(json.dumps(report, indent=2), flush=True)
    return report


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--engine", choices=("kokoro", "nano"), required=True)
    parser.add_argument("--models", type=Path, required=True)
    parser.add_argument("--output", type=Path, required=True)
    parser.add_argument("--voice", default="am_michael")
    parser.add_argument("--expressive", action="store_true", help="Native expression tags for Nano only")
    args = parser.parse_args()
    run(args.engine, args.models, args.output, args.voice, args.expressive)


if __name__ == "__main__":
    main()
