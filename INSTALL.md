# Voice setup

## Standard installation

Keep your working Studio environment and Kokoro files. For the standalone English narrator, install Python 3.12, `kokoro-onnx==0.6.1` and `soundfile`. Download [kokoro-v1.0.onnx and voices-v1.0.bin](https://github.com/thewh1teagle/kokoro-onnx/releases/tag/model-files-v1.0) into `models/`. Run `python narration.py sample.txt test.wav` with a new output filename. Studio also needs its [usual dependencies](studio/README.md). No Qwen packages are necessary.

## Optional Qwen3-TTS on CPU

Use a separate Python 3.12 environment so PyTorch and Transformers cannot replace Studio dependencies. Have FFmpeg on PATH. The upstream package also checks for SoX. Run these PowerShell commands from the repository root.

```powershell
py -3.12 -m venv .venv-qwen
$env:QWEN_PYTHON = (Resolve-Path .venv-qwen/Scripts/python.exe).Path
& $env:QWEN_PYTHON -m pip install torch==2.8.0 torchaudio==2.8.0 --index-url https://download.pytorch.org/whl/cpu
& $env:QWEN_PYTHON -m pip install -r voice/requirements-qwen.txt
$env:VOICE_ENGINE = "qwen"
.\.venv\Scripts\python.exe narration.py sample.txt qwen-test.wav
& ".\Launch Studio.cmd"
```

Stop the previous Studio server before switching engines. Repeat the two environment assignments in each new shell. On Linux use `python3.12 -m venv .venv-qwen`, set `export QWEN_PYTHON="$PWD/.venv-qwen/bin/python"` and run the same pip commands with `"$QWEN_PYTHON" -m pip`. Set `export VOICE_ENGINE=qwen` before starting Studio. Set `VOICE_ENGINE=kokoro` or unset it to revert. Explicit CLI `--provider` overrides the environment, including for Sarvam.

The first run downloads [CustomVoice 0.6B](https://huggingface.co/Qwen/Qwen3-TTS-12Hz-0.6B-CustomVoice) (about 2.5 GB of weights). Studio additionally uses faster-whisper small.en for word alignment. You can set `QWEN_MODEL` and `WHISPER_MODEL` to local model directories. V6.1 delivery checks still require their original local small.en model. No models are bundled. See [Qwen3-TTS](https://github.com/QwenLM/Qwen3-TTS) for Apache-2.0 terms.

Qwen uses Ryan for English. Keep scripts to short lines. The first line is excited, middle lines calm and the last confident. A single line gets the hook preset. Studio uses the lines supplied by its existing scene or direction pass. The 0.6B checkpoint ignores style instructions, so these presets adjust pitch and tempo. Mouth cues approximate phonemes using letters within Whisper word boundaries.

`voice.qwen_tts.synthesize(text, emotion, speed)` returns a cached mono 48 kHz WAV path targeting −14 LUFS. Studio converts to 24 kHz before its normal mix. Delete `studio/data/qwen/` to clear local audio and timing data, including after replacing weights at the same path. The timeout covers all uncached lines in one request, including downloads. Set `QWEN_TIMEOUT` in seconds (default 600) higher for long CPU jobs. On error or timeout Studio and the CLI retry the entire request with the selected Kokoro voice. Keep Kokoro installed.
