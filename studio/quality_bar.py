"""Quality-bar scorecard gate: score >=70 before posting (26 Dec research).

Categories (100): hook 20, mechanism 25, depth/materials 15, acting 15,
camera 10, captions/voice 10, ending 5. Hard fails override the score:
2D mechanism overlay on, sign-only explanation, clipping, glow planes,
static >2s, small/moving captions, missing COMMENT REEL ending.
Spec-driven and honest: this scores the declared scene spec + frame QA
issues passed in; it cannot see semantics. Human 1fps sheet review against
the lighthouse benchmark is still required. Original craft rules only --
no competitor scripts/branding. Kokoro default, Qwen optional.
Toolkit: ESLint/Prettier/Betterleaks/Playwright/Supertest/axe-core/Helmet/
express-rate-limit/Zod/Renovate/Pino/Uptime Kuma where applicable.
"""
PASS_SCORE = 70
WEIGHTS = dict(hook=20, mechanism=25, depth=15, acting=15, camera=10,
               captions_voice=10, ending=5)

def _frac(scenes, pred):
    return sum(1 for s in scenes if pred(s)) / len(scenes) if scenes else 0.0

def score(spec, frame_issues=()):
    scenes = spec.get("scenes", []) or []
    hard = []
    if spec.get("mechanismOverlay") or any(s.get("mechanismOverlay") for s in scenes):
        hard.append("2D mechanism overlay is on (below quality floor; real 3D only)")
    if any(s.get("sign_only") for s in scenes):
        hard.append("sign explains instead of visual")
    if any(s.get("clipping") for s in scenes):
        hard.append("clipping flagged")
    if any(s.get("duration", 0) > 2 and not s.get("motion") for s in scenes):
        hard.append("static >2s")
    cap = spec.get("captions", {}) or {}
    if cap and (cap.get("font_px", 64) < 56 or cap.get("position") != "lower-third-fixed"):
        hard.append("captions must be >=56px fixed lower-third")
    end = spec.get("ending", {}) or {}
    if end.get("keyword") != "REEL" or end.get("hold_s", 0) < 2:
        hard.append("ending COMMENT REEL held >=2s required")
    if any("glow" in str(i) for i in frame_issues):
        hard.append("glow/blown-white frames in export QA")

    first = scenes[0] if scenes else {}
    hook = WEIGHTS["hook"] * (
        0.5 * bool(first.get("mechanism_visible") or first.get("mechanism3d"))
        + 0.3 * bool(first.get("motion"))
        + 0.2 * (first.get("duration", 99) <= 3))
    mech_scenes = [s for s in scenes if s.get("mechanism") or s.get("mechanism3d")]
    mechanism = WEIGHTS["mechanism"] * (
        0.4 * bool(mech_scenes)
        + 0.3 * _frac(mech_scenes, lambda s: s.get("mechanism_visible"))
        + 0.3 * _frac(mech_scenes, lambda s: s.get("render_mode") == "real-3d"
                      or s.get("mechanism3d")))
    depth = WEIGHTS["depth"] * _frac(
        scenes, lambda s: len(s.get("layers") or []) >= 3)
    acting = WEIGHTS["acting"] * (
        0.6 * _frac(scenes, lambda s: s.get("character_scale", 0) >= 0.35)
        + 0.4 * _frac(scenes, lambda s: bool(s.get("motion"))))
    camera = WEIGHTS["camera"] * _frac(scenes, lambda s: bool(s.get("camera")))
    captions_voice = WEIGHTS["captions_voice"] * (
        0.6 * bool(cap and cap.get("font_px", 0) >= 56
                   and cap.get("position") == "lower-third-fixed")
        + 0.4 * (spec.get("voiceEngine", "kokoro") in ("kokoro", "qwen")))
    ending = WEIGHTS["ending"] * (
        0.6 * (end.get("keyword") == "REEL" and end.get("hold_s", 0) >= 2)
        + 0.4 * bool(end.get("characters_pointing")))
    parts = dict(hook=hook, mechanism=mechanism, depth=depth, acting=acting,
                 camera=camera, captions_voice=captions_voice, ending=ending)
    total = round(sum(parts.values()), 1)
    ship = spec.get("id") == "ship-tank-cutaway" or any(
        s.get("mechanism3d") == "ship-tank-cutaway" for s in scenes)
    threshold = 80 if ship else PASS_SCORE
    return dict(score=total, pass_score=threshold,
                passed=total >= threshold and not hard,
                hard_fails=hard,
                parts={k: round(v, 1) for k, v in parts.items()},
                weights=dict(WEIGHTS))
