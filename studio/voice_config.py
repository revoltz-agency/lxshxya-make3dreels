"""Render-pipeline voice engine config. Kokoro default, Qwen and Nano optional/heavy.
Precedence: explicit project voiceEngine > VOICE_ENGINE env > kokoro.
Toolkit: Zod-style validation mirrored in Python; Betterleaks scan in CI/docs.
"""
import os
ENGINES=("kokoro","qwen","nano")
DEFAULT="kokoro"
def resolve_engine(project=None, env=None):
    env=os.environ if env is None else env
    raw=(project or {}).get("voiceEngine") or (project or {}).get("voice_engine") or env.get("VOICE_ENGINE") or DEFAULT
    engine=str(raw).strip().lower()
    if engine not in ENGINES:
        raise ValueError("voiceEngine must be kokoro, qwen or nano")
    return engine
def engine_info(project=None, env=None):
    e=resolve_engine(project,env)
    return {"voiceEngine":e,"default":DEFAULT,"optional":"qwen","heavy":e in ("qwen","nano"),
            "fallback":"kokoro" if e=="qwen" else None}
