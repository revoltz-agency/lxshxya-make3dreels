"""Opt-in script-preserving export orchestration, separate from directed mode."""
from pathlib import Path
import math

WORKFLOWS = ("directed", "script")


def workflow(project):
    value = project.get("renderWorkflow", "directed")
    if value not in WORKFLOWS:
        raise ValueError("Choose a valid render workflow.")
    return value


def validate_script(project):
    """Special reviewed mechanism templates keep the original review gate."""
    if any(s.get("mechanism3d") or s.get("mechanism") or s.get("mechanismOverlay")
           for s in project["scenes"]):
        raise ValueError("Mechanism templates must use Directed review.")
    if not project.get("captions"):
        raise ValueError("Enable captions before rendering your script.")
    lines = [" ".join(s["text"].split()) for s in project["scenes"]]
    if project.get("voiceEngine") == "nano" and any(len(line)>250 for line in lines):
        raise ValueError("Nano script scenes should be 250 characters or fewer. Split the longer scene before rendering.")
    return lines


def script_direct(project, report, job):
    """Render the user's own words with natural shot durations, no appended CTA."""
    import soundfile as sf
    from sound import DATA, synth
    from reel_gate import master
    from caption_engine import attach_cues
    lines = validate_script(project)
    if any(not line for line in lines):
        raise ValueError("Every scene needs narration.")
    audio, tracks = synth(project, report)
    if len(tracks) != len(lines):
        raise ValueError("A narration scene is missing. Preview voice and retry.")
    cuts = [0.0]
    for track in tracks:
        duration = float(track["duration"])
        if not math.isfinite(duration) or duration <= 0:
            raise ValueError("A scene has invalid timing. Preview voice and retry.")
        cuts.append(cuts[-1]+duration)
    if abs(cuts[-1] - len(audio)/24000) > .05:
        raise ValueError("Narration and video timing disagree. Preview voice and retry.")
    attach_cues(tracks)
    raw = Path(DATA)/(job+"-script-dry.wav")
    output = Path(DATA)/(job+".wav")
    sf.write(raw, audio, 24000)
    master(raw,output,peak=-1.9)
    return output,tracks,dict(workflow="script",appended_cta=False,cuts=cuts,lines=lines)
