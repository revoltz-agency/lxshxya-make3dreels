"""Tests: voice config wiring, caption engine, mechanism templates."""
import os, sys
sys.path.insert(0, os.path.dirname(__file__))
from voice_config import resolve_engine, engine_info
from caption_engine import cues, validate_spec, SPEC
from mechanism_templates import load, validate, validate_all, NAMES

def test_voice_default_kokoro():
    assert resolve_engine({}, {}) == "kokoro"
    assert resolve_engine(None, {}) == "kokoro"
def test_voice_project_beats_env():
    assert resolve_engine({"voiceEngine":"qwen"}, {"VOICE_ENGINE":"kokoro"}) == "qwen"
    assert resolve_engine({"voiceEngine":"kokoro"}, {"VOICE_ENGINE":"qwen"}) == "kokoro"
    assert resolve_engine({}, {"VOICE_ENGINE":"qwen"}) == "qwen"
def test_voice_invalid_rejected():
    try: resolve_engine({"voiceEngine":"elevenlabs"}, {}); assert False
    except ValueError: pass
    assert engine_info({"voiceEngine":"qwen"}, {})["fallback"] == "kokoro"
def test_captions_fixed_lower_third():
    c = cues([["Sink",0,0.4],["a",0.4,0.6],["little.",0.6,1.0]])
    assert [x["label"] for x in c] == ["Sink","a","little"]
    assert len({(x["x"],x["y"]) for x in c}) == 1 and c[0]["y"] == SPEC["y"]
    assert all(x["font_px"] >= 56 for x in c) and validate_spec() == []
    assert validate_spec({"position":"top","font_px":30})
def test_mechanism_templates_pass_qa():
    assert set(NAMES) == {"ship-tank-cutaway","town-coffin","town-plane","town-desk"}
    results = validate_all()
    assert all(not v for v in results.values()), results
    ship = load("ship-tank-cutaway")
    assert any("water level rises" in s["mechanism"] for s in ship["scenes"])
if __name__ == "__main__":
    for n,f in sorted(list(globals().items())):
        if n.startswith("test_"): f(); print("ok",n)
