# Master animated shorts: a Claude skill

**Creator of this edition** · Lakshya Gupta (@lxshxya) · [revoltz.agency@gmail.com](mailto:revoltz.agency@gmail.com)  
© 2026 Lakshya Gupta. See [licence and ownership details](LICENSE.md).

Write, direct and build vertical animated shorts (40-65 s, up to 3 min) that turn one hidden mechanism, or an imagined "what if", into a tiny drama. Every short comes out in the same **locked look**: flat-paint characters with shaped heads and noodle limbs, in lit, detailed 3D worlds, filmed by a camera that never stops.

## Voice options

**Kokoro is the default for buyers.** The standard installation works without PyTorch or Qwen. For an optional English CPU voice, follow the [Qwen3-TTS installation guide](INSTALL.md) and set `VOICE_ENGINE=qwen`. Studio and the standalone narrator fall back to Kokoro on failure or timeout.

Compare the same ship script in [Kokoro](samples/ship-kokoro.mp3) and [Qwen](samples/ship-qwen.mp3). See [CPU time and memory measurements](samples/README.md).

## What's inside

| Path | What it is |
|---|---|
| `SKILL.md` | The skill: story types, hooks, script voice, voiceover, the locked look, light, motion, overlap audit, camera, captions, sound, delivery and the final checklist |
| `brand.example.json` | The only part that is yours: channel, host character, voice, format, folders. The skill fills in `brand.json` on first use |
| `references/templates/` | Production brief (v4), set and environment template, Build Chain story template |
| `references/light-kit/` | Lighting code (`lightkit.tsx`) and how to use it |
| `references/acting/` | Face kit, acting rules, the motion study, and a head tracker to check stillness |
| `references/audit/` | Picture-based overlap audit, camera-in-set check, overlap check example |
| `references/nature/` | Grass, sky, clouds and trees: code and reference stills |
| `references/source/` | The worked example: a finished 14-second short ("The Lighthouse in Pyjamas") with all its code, its filled production brief, every check and a contact sheet (`demo_sheet.jpg`). No voice is included; bring your own |
| `references/camo-tree/` | Full code of a second film: depth of field, POV shots, nature, effects, plus the optional ElevenLabs voice adapter |

## Install

1. Unzip into your Claude skills folder, so the path is `~/.claude/skills/master-animated-shorts/SKILL.md` (Windows: `%USERPROFILE%\.claude\skills\master-animated-shorts\SKILL.md`).
2. Restart Claude Code (or open a new session).
3. Ask for a short, for example: *"Make a 60-second animated short about why ships have bulbous bows."*

## First run

On first use the skill asks you a few questions and saves your answers to `brand.json`:

- your channel or brand name and handle;
- whether you want a recurring host character, and if so their name, head shape, hero marker, costume and colours (built on the locked body plan);
- your text-to-speech provider, voice, accent and language, and whether your plan allows commercial use;
- resolution and frame rate (default 1080x1920, 30 fps);
- where projects and renders go.

Change an answer any time by editing `brand.json` or asking Claude to re-run the intake. Everything else (the look, light, motion, camera and captions) is locked and the same for every owner.

## What you need

- **Script and plan only:** just Claude Code. Every step up to the shot list and production brief works without anything else installed.
- **To build and render the video:**
  - Node.js 20 or later, and the example's dependencies (`npm install` in a copy of `references/source/`): Remotion 4, @remotion/three, react-three-fiber 9, three 0.180, React 19;
  - Python 3.10+ with `numpy`, `Pillow`, `opencv-python` and `faster-whisper` (sound, contact sheets, transcription, head tracking);
  - ffmpeg on the PATH;
  - a text-to-speech account (ElevenLabs works with the included adapter; others work by generating the take yourself);
  - a browser tool for Claude (used for the real-reference research each shot requires).
- **Optional:** an image-generation tool or texture library for photo texture plates, and an audio-analysis tool for checking sound effects.

## Keys and privacy

API keys never go in `brand.json` or in the skill. The voice adapter reads `ELEVENLABS_API_KEY` and `ELEVENLABS_VOICE_ID` from a `.env` file in your own project folder.

## Your responsibility

You are responsible for the rights to everything you publish: music, sound effects, texture images, the voice, and the facts and stories in your scripts. The skill's checklist reminds you to check each one.

## Local narration and optional Sarvam

From this workspace root in PowerShell, use a UTF-8 plain text script and a fresh WAV filename for each take.

    $py = ".\.venv\Scripts\python.exe"
    & $py narration.py sample.txt references/source/voice/take1.wav
    & $py references/source/tools/transcribe.py references/source/voice/take1.wav

Kokoro runs offline using am_michael by default. Try --voice af_heart for another voice. A fresh installation needs kokoro-onnx==0.6.1 and soundfile plus kokoro-v1.0.onnx and voices-v1.0.bin from [Kokoro ONNX releases](https://github.com/thewh1teagle/kokoro-onnx/releases/tag/model-files-v1.0) under models/.

For Sarvam, set SARVAM_API_KEY in the process environment. This sends the script to Sarvam and may incur charges. Use at most 2500 characters per take. Defaults are Bulbul v4-flash, hi-IN and shubh_enhi_ads. See [Sarvam voice options](https://docs.sarvam.ai/api-reference/text-to-speech/convert).

    & $py narration.py hindi.txt references/source/voice/hindi1.wav --provider sarvam --lang hi-IN
    $env:WHISPER_MODEL = "small"
    & $py references/source/tools/transcribe.py references/source/voice/hindi1.wav
    Remove-Item Env:WHISPER_MODEL

The multilingual small model downloads on first use. Both examples support WHISPER_MODEL. Substitute references/camo-tree for the second example. Review the resulting *_words.json before tightening the take and rebuilding cues. These commands do not replace the finished mix.

## Local Story Studio (V6)

Open **Launch Studio.cmd** for the storyboard editor, local voice preview and MP4 rendering. See the [studio guide](studio/README.md) and [V6 sample project](studio/winter.json).

