"""Generate a narration WAV for either example."""
import argparse, base64, io, json, os
from pathlib import Path
from urllib.request import Request, urlopen
from urllib.error import HTTPError
import soundfile as sf

MODELS = Path(__file__).resolve().parent / "models"

def sarvam(text, lang, speaker):
    key = os.getenv("SARVAM_API_KEY")
    if not key:
        raise SystemExit("Set SARVAM_API_KEY before selecting Sarvam.")
    if len(text) > 2500:
        raise SystemExit("Split the script into takes of at most 2500 characters.")
    payload = dict(text=text, model="bulbul:v4-flash", language_code=lang,
                   speaker=speaker or "shubh_enhi_ads", output_audio_codec="wav")
    req = Request("https://api.sarvam.ai/text-to-speech", json.dumps(payload).encode(),
                  {"Content-Type":"application/json", "api-subscription-key":key})
    try:
        with urlopen(req, timeout=120) as response:
            clips = json.load(response)["audios"]
    except HTTPError as err:
        raise SystemExit(f"Sarvam HTTP {err.code}. Check key, balance, language and speaker.")
    import numpy as np
    parts = [sf.read(io.BytesIO(base64.b64decode(c)), dtype="float32") for c in clips]
    if not parts or len({rate for _,rate in parts}) != 1:
        raise SystemExit("Missing or inconsistent Sarvam audio.")
    return np.concatenate([a for a,_ in parts]), parts[0][1]

def main():
    p = argparse.ArgumentParser(description=__doc__)
    p.add_argument("script", type=Path)
    p.add_argument("output", type=Path)
    p.add_argument("--provider", choices=["kokoro","sarvam","qwen"], default="qwen" if os.getenv("VOICE_ENGINE") == "qwen" else "kokoro")
    p.add_argument("--voice")
    p.add_argument("--lang")
    args = p.parse_args()
    if args.output.suffix.lower() != ".wav" or args.output.exists():
        p.error("Choose a new .wav file.")
    script = args.script.read_text(encoding="utf-8-sig")
    text = " ".join(script.split())
    if not text:
        p.error("Empty script")
    args.output.parent.mkdir(parents=True, exist_ok=True)
    if args.provider == "qwen":
        try:
            from voice.qwen_tts import emotion, takes
            import numpy as np
            lines = [line.strip() for line in script.splitlines() if line.strip()]
            paths = takes([(line, emotion(i, len(lines)), 1.) for i, line in enumerate(lines)], timed=False)
            audio = np.concatenate([sf.read(path)[0] for path, _ in paths])
            rate = 48000
        except Exception as exc:
            print(f"Qwen unavailable ({type(exc).__name__}), using Kokoro")
            args.provider = "kokoro"
    if args.provider == "sarvam":
        audio, rate = sarvam(text, args.lang or "hi-IN", args.voice)
    elif args.provider != "qwen":
        from kokoro_onnx import Kokoro
        engine = Kokoro(str(MODELS/"kokoro-v1.0.onnx"), str(MODELS/"voices-v1.0.bin"))
        audio, rate = engine.create(text, voice=args.voice or "am_michael", lang=args.lang or "en-us")
    if not len(audio):
        p.error("Empty audio")
    with args.output.open("xb") as f:
        sf.write(f, audio, rate, format="WAV", subtype="PCM_16")
    print(args.output, round(len(audio)/rate,2), "seconds")

if __name__ == "__main__":
    main()
