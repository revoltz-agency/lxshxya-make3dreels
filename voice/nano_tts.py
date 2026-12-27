"""Optional offline Chatterbox Nano worker with isolated dependencies.

Studio passes plain narration and separate delivery controls. Model files must
already exist locally; no download, API, cloning or environment change occurs.
"""
import hashlib
import json
import os
from pathlib import Path
import subprocess
import sys
import tempfile

ROOT = Path(__file__).resolve().parents[1]
MODEL_REVISION = "71ccd1d0081b430592cea481f4307e764e07bc64"
DELIVERIES = ("neutral", "chuckle", "laugh", "cough")
MODEL_FILES = ("ve.safetensors", "t3_nano_v1.safetensors", "s3gen_meanflow.safetensors",
               "conds.pt", "tokenizer_config.json", "vocab.json", "merges.txt")


def controls(scene, project_speed):
    delivery = scene.get("nanoDelivery", "neutral")
    pace = scene.get("nanoPace", 1.0)
    if delivery not in DELIVERIES:
        raise ValueError("Choose a supported Nano delivery.")
    if type(pace) not in (int, float) or not .75 <= pace <= 1.25:
        raise ValueError("Choose a Nano scene pace between 0.75 and 1.25.")
    text = " ".join(scene["text"].split())
    if not text or "[" in text or "]" in text:
        raise ValueError("Use plain narration; choose expressive sounds separately.")
    return text, delivery, min(1.4, max(.7, project_speed * pace))


def configuration(env=None):
    env = os.environ if env is None else env
    python = env.get("NANO_PYTHON")
    model = env.get("NANO_MODEL")
    if not python or not Path(python).is_file() or not model:
        raise ValueError("Nano is not installed. Follow voice/V7.md, then restart Studio.")
    directory = Path(model).resolve()
    if not all((directory / f).is_file() for f in MODEL_FILES):
        raise ValueError("Nano models are incomplete. Check NANO_MODEL in voice/V7.md.")
    return Path(python).absolute(), directory


def available(env=None):
    try:
        configuration(env)
        return True
    except ValueError:
        return False


def takes(lines):
    python, model = configuration()
    cache = ROOT / "studio/data/nano"
    cache.mkdir(parents=True, exist_ok=True)
    signature = [(f, (model / f).stat().st_size, (model / f).stat().st_mtime_ns) for f in MODEL_FILES]
    pending, paths = {}, []
    for line in lines:
        key = hashlib.sha256(json.dumps([1, MODEL_REVISION, str(model), signature, line]).encode()).hexdigest()
        path = cache / (key + ".wav")
        paths.append(path)
        if not path.is_file() or path.stat().st_size <= 44:
            pending[key] = line
    if pending:
        timeout = int(os.getenv("NANO_TIMEOUT", "900"))
        if not 1 <= timeout <= 3600:
            raise ValueError("NANO_TIMEOUT must be between 1 and 3600 seconds.")
        try:
            with tempfile.TemporaryDirectory(dir=cache) as tmp:
                subprocess.run([str(python), str(Path(__file__).resolve()), str(model), tmp],
                               input=json.dumps(pending), text=True, capture_output=True,
                               check=True, timeout=timeout)
                for key in pending:
                    candidate = Path(tmp) / (key + ".wav")
                    if not candidate.is_file() or candidate.stat().st_size <= 44:
                        raise ValueError("Nano generated no usable audio.")
                for key in pending:
                    (Path(tmp) / (key + ".wav")).replace(cache / (key + ".wav"))
        except subprocess.TimeoutExpired as exc:
            raise ValueError("Nano timed out. Try shorter scenes or Kokoro.") from exc
        except subprocess.CalledProcessError as exc:
            raise ValueError("Nano could not generate audio. Verify the setup or choose Kokoro.") from exc
    return paths


def worker(model, directory, pending):
    import numpy as np
    import soundfile as sf
    from v7_benchmark import load_engine, normalize_peak
    generate = load_engine("nano", model, "")
    for key, (text, delivery, speed) in pending.items():
        if delivery != "neutral":
            text = f"[{delivery}] {text}"
        audio, sr = generate(text)
        audio = normalize_peak(audio).astype("<f4")
        cmd = ["ffmpeg", "-v", "error", "-f", "f32le", "-ar", str(sr), "-ac", "1",
               "-i", "pipe:0", "-af", f"atempo={speed}", "-ar", "24000",
               "-f", "f32le", "pipe:1"]
        pcm = np.frombuffer(subprocess.run(cmd, input=audio.tobytes(), check=True,
                                           capture_output=True).stdout, dtype="<f4").copy()
        if not pcm.size:
            raise ValueError("Empty Nano output")
        sf.write(directory / (key + ".wav"), normalize_peak(pcm), 24000, subtype="PCM_16")


if __name__ == "__main__":
    worker(Path(sys.argv[1]), Path(sys.argv[2]), json.load(sys.stdin))
