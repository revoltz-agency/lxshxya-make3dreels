"""Experimental local narration director. No hosted API or project mutation."""
import argparse
import json
import subprocess
from pathlib import Path

if __package__:
    from .v7_benchmark import load_engine, normalize_peak
else:
    from v7_benchmark import load_engine, normalize_peak

DELIVERIES = ("neutral", "chuckle", "laugh", "cough")


def validate(document, engine):
    if not isinstance(document, dict) or not isinstance(document.get("lines"), list):
        raise ValueError("Provide a JSON object with a lines list.")
    lines = document["lines"]
    if not 1 <= len(lines) <= 60:
        raise ValueError("Use 1–60 lines.")
    result = []
    for idx, line in enumerate(lines, 1):
        if not isinstance(line, dict) or not isinstance(line.get("text"), str):
            raise ValueError(f"Line {idx}: narration text required.")
        text = " ".join(line["text"].split())
        if not text or len(text) > 250 or "[" in text or "]" in text:
            raise ValueError(f"Line {idx}: use 1–250 plain-text characters; select delivery separately.")
        delivery = line.get("delivery", "neutral")
        speed = line.get("speed", 1.0)
        pause = line.get("pause_ms", 180)
        if delivery not in DELIVERIES:
            raise ValueError(f"Line {idx}: unsupported delivery.")
        if engine == "kokoro" and delivery != "neutral":
            raise ValueError(f"Line {idx}: expressive sounds require Nano; choose neutral for Kokoro.")
        if type(speed) not in (float, int) or not .75 <= speed <= 1.25:
            raise ValueError(f"Line {idx}: speed must be between 0.75 and 1.25.")
        if type(pause) is not int or not 0 <= pause <= 2000:
            raise ValueError(f"Line {idx}: pause must be 0–2000 milliseconds.")
        result.append(dict(text=text, delivery=delivery, speed=float(speed), pause_ms=pause))
    return result


def render(document, engine, models, output, voice="am_michael"):
    import numpy as np
    import soundfile as sf

    lines = validate(document, engine)
    if not models.is_dir():
        raise ValueError("Model directory missing. Follow voice/V7.md.")
    if output.exists():
        raise FileExistsError("Choose a new output directory.")
    generator = load_engine(engine, models, voice)
    output.mkdir(parents=True, exist_ok=False)
    parts = []
    timings = []
    cursor = 0
    target = 24000
    for i, line in enumerate(lines, 1):
        spoken = line["text"]
        if line["delivery"] != "neutral":
            spoken = f'[{line["delivery"]}] {spoken}'
        samples, rate = generator(spoken)
        samples = normalize_peak(samples).astype("<f4")
        # Keep the pitch unchanged while changing the pace.
        cmd = ["ffmpeg", "-v", "error", "-f", "f32le", "-ar", str(rate), "-ac", "1",
               "-i", "pipe:0", "-af", f'atempo={line["speed"]}', "-ar", str(target),
               "-f", "f32le", "pipe:1"]
        audio = np.frombuffer(subprocess.run(cmd, input=samples.tobytes(), check=True,
                                           capture_output=True).stdout, dtype="<f4").copy()
        if not audio.size:
            raise ValueError(f"Line {i}: empty retimed take.")
        audio = normalize_peak(audio)
        clip = f"line-{i:02d}.wav"
        sf.write(output / clip, audio, target, subtype="PCM_16")
        start, end = cursor, cursor + len(audio)
        timings.append(dict(**line, start_seconds=start / target, end_seconds=end / target, audio=clip))
        silence = np.zeros(round(target * line["pause_ms"] / 1000), dtype=np.float32)
        parts.extend((audio, silence))
        cursor = end + len(silence)
    sf.write(output / "narration.wav", np.concatenate(parts), target, subtype="PCM_16")
    (output / "lines.json").write_text(json.dumps({"engine": engine, "lines": timings}, indent=2) + "\n",
                                       encoding="utf-8")
    return timings


def main():
    p = argparse.ArgumentParser(description=__doc__)
    p.add_argument("script", type=Path)
    p.add_argument("--engine", required=True, choices=("kokoro", "nano"))
    p.add_argument("--models", required=True, type=Path)
    p.add_argument("--output", required=True, type=Path)
    p.add_argument("--voice", default="am_michael")
    args = p.parse_args()
    render(json.loads(args.script.read_text(encoding="utf-8-sig")), args.engine,
           args.models, args.output, args.voice)
    print(args.output / "narration.wav")


if __name__ == "__main__":
    main()
