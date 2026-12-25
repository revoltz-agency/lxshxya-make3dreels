# Troubleshooting

- **Studio will not open / port busy:** close the old Studio window, relaunch
  `Launch Studio.cmd`. Check http://127.0.0.1:7864/options answers.
- **No voice / Kokoro error:** `models/kokoro-v1.0.onnx` + `models/voices-v1.0.bin`
  must exist; reinstall with `.\setup-windows.ps1`. Keep Kokoro installed always -
  it is the fallback.
- **Qwen very slow / out of memory:** expected on CPU (minutes, several GB RAM).
  Switch dashboard Voice engine back to Kokoro; Qwen is optional/heavy only.
  Qwen failure auto-falls back to Kokoro. Clear cache: delete `studio/data/qwen/`.
- **Render fails / black frames:** FFmpeg + Chrome installed, GPU flags are
  Windows/Direct3D in Studio; update Chrome, retry Draft mode first.
- **Broken visuals (glow box, tiny character, unreadable mechanism):** run QA gate
  `python studio/qa_gate.py <spec.json>`, check 1fps contact sheet, use
  `studio/templates/mechanism/` specs. No emissive white planes, character large,
  mechanism readable without signs, captions fixed lower-third.
- **Captions jumping/small:** caption engine is fixed lower-third >=56px
  (`studio/caption_engine.py`); do not move baseline per scene.
- **0-byte JSON after download:** re-download; `studio/library.json` must be non-empty
  (21 worlds). Never edit library.json by hand.
