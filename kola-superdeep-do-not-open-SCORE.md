# Kola Superdeep — "DO NOT OPEN THIS" — Review Score (v1)

**Status: AWAITING LAKSHYA APPROVAL. Not posted. `main` untouched.**
Branch: `kola-viral-reel` (from `origin/feat/video-stack-hyperframes`).

## Deliverable

| Item | Value |
|---|---|
| Video | `KolaSuperdeep_DO_NOT_OPEN_720x1280.mp4` |
| Resolution / fps | 720×1280 (9:16) @ 30 fps, 953 frames |
| Duration | 31.76 s (narration ends 28.76 s → 3.0 s CTA hold) |
| Codec | H.264 High@4.1, yuv420p, + AAC 192 kbps 48 kHz stereo, faststart |
| Loudness (final MP4, ebur128) | **−13.9 LUFS integrated**, true peak **−3.6 dBTP**, LRA 3.5 |
| Contact sheet | `kola-superdeep-contact-sheet.jpg` (12 labeled key frames) |
| Script | Exact brief script, 53 words, 10 shots, 19 caption beats (2–4 words each) |
| Voice | Kokoro `am_michael`, acted per-clause (speed/gain/pauses 0.26–0.38 s, breaths, stress) |
| Alignment | faster-whisper `base.en` DP alignment, 49/53 words matched, proportional fallback for the rest |
| Qwen A/B | Qwen3-TTS-12Hz-0.6B CustomVoice (Ryan, excited) ran the same hook+lid line on CPU: 7.46 s, −14.0 dBFS RMS vs Kokoro am_michael 5.65 s, −23.1 dBFS RMS. **Kokoro kept** for the final mix; Qwen full-reel pass not run (CPU cost). See `audio/qwen_ab.json`, `audio/qwen_ab_sample.wav` |

## Scorecard (honest)

| Category | Score | Notes |
|---|---:|---|
| Script fidelity | 10/10 | Every brief line in order; CTA is exactly "Comment PACK, I will send setup" — no price, no website |
| Voice / performance | 8/10 | Directed Kokoro take with pauses, breaths, speed shifts and stressed keywords; still clearly synthetic |
| SFX / music / mix | 9/10 | Procedural lid clangs (hook, drill, snap, seal, CTA), drill/steam/heat/whoosh, 96 BPM dark pulse bed, voice sidechain ducking, 2-pass loudnorm to target |
| Captions | 8.5/10 | 2–4 word beats, keyword highlight, pop animation, backing plate; Whisper-aligned with DP fallback |
| Visual density / art direction | 7.5/10 | 6 toggleable 3D sets, PBR textures + HDRI env + shadows + fog + particles + GLTF props, 2D explorer acting overlay, 12 bespoke overlay cards; stylized real-time look, not photoreal |
| Story / pacing / retention structure | 8.5/10 | First-frame warning + shocked character, new visual/overlay every 2–4 s, depth/Everest/year/temp counters, debate pills, held CTA |
| Technical delivery | 9.5/10 | Exact spec, clean render (only HDRI deprecation warning), deterministic frame capture, verified with ffprobe + extracted frames |
| Brief compliance | 9.5/10 | All requested beats and assets present; original build, no Segment Zero/Talha assets copied |

**Overall: 8.4 / 10 — approval-ready v1.** It clears the "dense, readable, no empty dark frames" bar in motion; the gap to a 9+ is photorealism and a few crude geometry moments, not structure or edit.

## Known weaknesses (do not hide)

1. **Stylized 3D, not photoreal.** Close-ups expose primitive geometry; the "rock moved like plastic" strands read slightly organic/tentacle-like; the shaft is a cutaway diagram with a near-black bore backdrop (the depth gauge + casing rings carry the information).
2. **Explorer is a 2D canvas sticker** (the house style from `references/source/src/draw.ts`), composited over 3D with a soft halo — no true ground-contact shadow.
3. **Caption timing drift:** Whisper matched 49/53 script words; unmatched words use DP/proportional timing. Most boundaries are within ~100–250 ms; the "AT 12 KILOMETRES" beat is the loosest.
4. **Qwen was A/B tested on one line only**, not the full reel, because CPU generation is slow (7.46 s audio took >10 min wall after model load).
5. **Steam/smoke sprites** can read as soft blobs on some frames; sizes/opacity were reduced after the first contact-sheet review but not eliminated.
6. Bottom captions occasionally overlap the explorer's legs/body; the backing plate keeps text readable.
7. The old `references/source` Kola project has **uncommitted local edits from the earlier ending-only task**; they were intentionally left untouched and are not part of this commit.

## What was reviewed frame-by-frame

Hook lid macro + DO NOT OPEN banner + danger strip; shaft descent with animated depth counter (0 → 12,262 m) and final DEEPEST tag; Everest 8,849 m vs Kola 12,262 m with +3,413 m badge; drilling shot with 1970→1992 / 22 YEARS counter; tunnel thermometer 0→350 °C with target badge; plastic-deformation funnel + strands; drill-snap sparks + broken string + red emergency lights; SEALED FOREVER stamp + lid landing; OPEN IT / KEEP IT SEALED debate pills; COMMENT PACK card with 3 s hold.

## Reproduce

```powershell
# audio (uses .venv: kokoro, faster-whisper, soundfile, numpy)
.\.venv\Scripts\python.exe studio\reels\kola-superdeep\build_audio.py
# video (auto-bundles kola_reel.ts via the repo's esbuild, serves studio/ on localhost)
.\.venv\Scripts\python.exe studio\reels\kola-superdeep\render.py
# contact sheet from the encoded mp4
.\.venv\Scripts\python.exe studio\reels\kola-superdeep\make_sheet.py
```

Preview stills without a full render: `preview.py --times 0.5 4.6 ...`.
