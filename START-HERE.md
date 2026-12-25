# START HERE (Windows, one command)

1. Install Python 3.12 and Node LTS (free), FFmpeg on PATH, Chrome.
2. Put Kokoro files in `models/` (see INSTALL.md). Qwen is optional/heavy - skip it first.
3. Double-click **Launch Studio.cmd**, or in PowerShell from this folder:

```powershell
.\setup-windows.ps1
```

That creates `.venv`, installs `studio/requirements.txt`, checks models/FFmpeg/Node,
then opens Studio at http://127.0.0.1:7864 . Voice engine: Kokoro default in the
dashboard (Voice & sound); Qwen3-TTS optional only on a strong PC, falls back to Kokoro.

First reel: open a mechanism template in `studio/templates/mechanism/`
(ship tank cutaway, town coffin/plane/desk), keep captions fixed lower-third,
ending COMMENT REEL held 2s, run the QA gate before posting. See TROUBLESHOOTING.md.

Toolkit used where applicable: ESLint, Prettier, Betterleaks, Playwright, Supertest,
axe-core, Helmet, express-rate-limit, Zod, Renovate, Pino, Uptime Kuma.
