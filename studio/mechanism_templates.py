"""Load + validate mechanism scene templates against the QA gate rules."""
import json
from pathlib import Path
from caption_engine import validate_spec as caption_issues
DIR=Path(__file__).parent/"templates"/"mechanism"
NAMES=("ship-tank-cutaway","town-coffin","town-plane","town-desk")
def load(name):
    if name not in NAMES: raise ValueError("unknown mechanism template: "+name)
    return json.loads((DIR/(name+".json")).read_text())
def validate(spec):
    from qa_gate import check_spec
    issues=list(check_spec(spec))+caption_issues(spec.get("captions"))
    for i,sc in enumerate(spec.get("scenes",[])):
        if not sc.get("layers") or len(sc["layers"])<3: issues.append(f"scene {i}: needs 3 depth layers")
        if "emissive" in str(sc.get("materials","")).lower() and "no emissive" not in str(sc["materials"]).lower():
            issues.append(f"scene {i}: emissive material forbidden")
        if not sc.get("safe_frame",{}).get("signs_inside"): issues.append(f"scene {i}: signs must stay in safe frame")
    if spec.get("voiceEngine","kokoro") not in ("kokoro","qwen"): issues.append("voiceEngine must be kokoro or qwen")
    return issues
def validate_all(): return {n:validate(load(n)) for n in NAMES}
