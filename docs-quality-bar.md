# Quality bar gate — score 70+ before posting (26 Dec)
Original craft rules from trending-reel research (Segment Zero / Talha /
Saveo / Ricks / Zack benchmarks). No competitor scripts, branding or
characters copied. Kokoro default voice, Qwen optional/heavy.
## Hard fails (any one = do not post, whatever the score)
- 2D mechanism overlay on — it read cheap/flat in the Windows test vs the
  lighthouse benchmark. Mechanism must be real 3D geometry in the scene
  (`mechanism3d`, e.g. ship tank cutaway in `studio/film.ts` world()).
  Overlay code remains only as explicit debug opt-in (`mechanismOverlay:true`).
- Sign-only explanation, clipping, glow/blown-white planes, static >2s,
  captions <56px or not fixed lower-third, missing COMMENT REEL ending held 2s.
## Scorecard (`studio/quality_bar.py`, wired into QA export)
Hook 20 (mechanism moving/failing frame 1, hook <3s) · Mechanism 25
(real 3D, readable without signs, contact-correct, one driver parameter) ·
Depth/materials 15 (FG/MG/BG layers, differentiated roughness/metalness,
soft shadows) · Acting 15 (character large, gaze/expression, motion every
shot) · Camera 10 (named rig, hold-burst-hold, parallax/orbit, macro of
working contact) · Captions/voice 10 (1-3 word fixed captions, locked
narrator) · Ending 5 (loop or COMMENT REEL held 2s, characters pointing).
Pass = score >= 70 AND no hard fails. Export QA records `quality` in the
production log; export is never deleted on QA issues.
## Honest limits
Score is spec/frame-heuristic based; code cannot see semantics. Human 1fps
contact-sheet review against the lighthouse benchmark is still required
before posting. Ship 3D builder needs Windows render + frame check.
Toolkit: ESLint, Prettier, Betterleaks, Playwright, Supertest, axe-core,
Helmet, express-rate-limit, Zod, Renovate, Pino, Uptime Kuma where applicable.
