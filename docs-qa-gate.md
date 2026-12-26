# QA gate + dashboard (26 Dec)
Zero budget, English only, original. Kokoro default, Qwen optional (heavy: 145s/5.7GB vs Kokoro 13s/539MB for 22 words).
Run: `python studio/test_qa_gate.py`, spec check `python studio/qa_gate.py spec.json`, contact sheet via qa_gate.contact_sheet(video,out) 1fps.
Quality gate: score >=70 (studio/quality_bar.py, docs-quality-bar.md); 2D mechanism overlay is a hard fail, real 3D only.
Checks: glow planes, character large, mechanism readable without signs, empty foreground, clipping flag, static >2s, fixed big captions, COMMENT REEL ending held 2s.
Honest limits: frame checks are heuristics (blown-white %, flat foreground, frame diff). Character/mechanism/clipping need scene spec flags — code cannot yet see semantics. Human 1fps sheet review still required before posting.
Toolkit named: ESLint, Prettier, Betterleaks, Playwright, Supertest, axe-core, Helmet, express-rate-limit, Zod, Renovate, Pino, Uptime Kuma (apply where relevant; this is local Python/JS, no server surface added).
