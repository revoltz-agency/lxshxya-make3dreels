# Video Stack & Toolkit Licences

Installed on branch `feat/video-stack-hyperframes` (backup tag: `backup-pre-videostack-3bbc12b`).  
All new Node packages live in the isolated `studio/stack/` package so `references/source/` (`three@0.180.0`, `esbuild@0.28.1`) remains untouched with zero regression risk.

## Video Production Stack

| Component                             | Version          | Location                                | Licence                      | Source                                      |
| ------------------------------------- | ---------------- | --------------------------------------- | ---------------------------- | ------------------------------------------- |
| FFmpeg                                | `6.1.1-3ubuntu5` | System (`/usr/bin/ffmpeg`)              | LGPL-2.1+ / GPL-2.0+         | https://ffmpeg.org                          |
| HyperFrames                           | `0.10.83`        | `studio/stack/node_modules/hyperframes` | Apache-2.0                   | https://www.npmjs.com/package/hyperframes   |
| faster-whisper (Whisper word timings) | `1.2.1`          | `.venv` (`pip`)                         | MIT                          | https://github.com/SYSTRAN/faster-whisper   |
| GSAP                                  | `3.15.1`         | `studio/stack/node_modules/gsap`        | Standard 'no charge' license | https://gsap.com/standard-license           |
| Three.js                              | `0.180.0`        | `references/source/node_modules/three`  | MIT                          | https://threejs.org                         |
| Kokoro ONNX (offline TTS)             | `0.6.1`          | `.venv` + `models/`                     | Apache-2.0                   | https://github.com/thewh1teagle/kokoro-onnx |

## Quality & Security Toolkit

| Tool                | Version   | Location                                        | Licence    | Source                                     |
| ------------------- | --------- | ----------------------------------------------- | ---------- | ------------------------------------------ |
| ESLint              | `10.15.0` | Global (`npm`)                                  | MIT        | https://eslint.org                         |
| Prettier            | `3.10.1`  | Global (`npm`)                                  | MIT        | https://prettier.io                        |
| Betterleaks         | `2.0.3`   | `~/.local/bin/betterleaks`                      | MIT        | https://github.com/betterleaks/betterleaks |
| Playwright (Python) | `.venv`   | `.venv/lib/python3.12/site-packages/playwright` | Apache-2.0 | https://playwright.dev                     |
| axe-core            | `4.14.1`  | `studio/stack/node_modules/axe-core`            | MPL-2.0    | https://github.com/dequelabs/axe-core      |

## 3D Asset Licences

All downloaded HDRIs, PBR texture sets, and 3D models under `studio/assets/` remain **CC0 1.0 Universal** (Poly Haven + kernelCAD), cataloged in `studio/assets/LICENSES-ASSETS.md`.

## Notes on GSAP & Compliance

- GSAP is distributed under Webflow/GreenSock's Standard "no charge" license (permits commercial video/reel rendering and web use, review terms if bundling GSAP into a paid visual site-builder tool sold to end users).
- Existing `studio/assets/lib/` and `references/source/` were **not** modified or deleted.
