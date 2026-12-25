# Ship narration comparison

> Why does this ship have a bulbous bow?
> It creates a second wave.
> At cruising speed, the waves can cancel, saving fuel.

| Engine and voice | Synthesis and mastering | Peak RAM | MP3 duration | MP3 loudness |
|---|---:|---:|---:|---:|
| [Kokoro · am_michael](ship-kokoro.mp3) | 12.94 s | 539 MiB | 8.32 s | −14.54 LUFS |
| [Qwen3-TTS 0.6B · Ryan](ship-qwen.mp3) | 145.40 s | 5,695 MiB | 14.55 s | −14.43 LUFS |

One run each on Linux with a two-CPU quota (AMD EPYC 7763), 8 GiB memory limit, Python 3.12 and local weights. CPU load varied. Wall time covers imports, model loading, three uncached lines and mastering. Peak RAM is the Python process high-water RSS. Downloads, Whisper, MP3 encoding time and Studio rendering are excluded from the timing. These measurements are specific to this machine.

Both use speed 1, with excited, calm and confident presets on Qwen. Individual 48 kHz mono WAVs measured between −14.20 and −14.09 LUFS. The MP3s include 300 ms between takes and use 192 kbps encoding. A separate faster-whisper tiny.en transcription recovered the same 22 words from both files.

To repeat on Linux, install both engines as described in [INSTALL.md](../INSTALL.md) and run each command with its corresponding Python environment from the repository root. These commands overwrite the samples.

```bash
OMP_NUM_THREADS=2 python voice/benchmark.py kokoro
OMP_NUM_THREADS=2 "$QWEN_PYTHON" voice/benchmark.py qwen
```
