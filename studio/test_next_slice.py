"""Next slice: caption cues consumed, starter pack, template loader files."""
import json, os, sys
sys.path.insert(0, os.path.dirname(__file__))
from caption_engine import attach_cues, SPEC
from mechanism_templates import NAMES, load, validate
ROOT=os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
def test_attach_cues():
    tl=[dict(words=[["Sink",0,.4],["little.",.4,.9]]),dict(words=[["Sail",0,.5]]),dict(words=[])]
    attach_cues(tl)
    assert tl[0]["captionCues"][0]["font_px"]==SPEC["hook_font_px"]
    assert tl[1]["captionCues"][0]["font_px"]==SPEC["font_px"]
    assert tl[0]["captionCues"][1]["label"]=="little" and tl[2]["captionCues"]==[]
    assert tl[0]["words"]  # fallback kept
def test_renderer_consumes_cues():
    film=open(os.path.join(ROOT,"studio/film.ts")).read()
    assert "track.captionCues" in film and "cue.label" in film
    assert "attach_cues(timeline)" in open(os.path.join(ROOT,"studio/production.py")).read()
def test_starter_and_loader():
    s=json.load(open(os.path.join(ROOT,"studio/templates/starter/free-starter-scene.json")))
    assert s["voiceEngine"]=="kokoro" and s["captions"] and len(s["scenes"])>=3
    html=open(os.path.join(ROOT,"studio/web/index.html")).read(); app=open(os.path.join(ROOT,"studio/web/app.js")).read()
    assert "loadMechanism" in html and "loadStarter" in html
    assert "/templates/mechanism/" in app and "free-starter-scene" in app
    for n in NAMES: assert validate(load(n))==[]
def test_buyer_checklist():
    t=open(os.path.join(ROOT,"BUYER-CHECKLIST.md")).read()
    assert "Kokoro" in t and "COMMENT REEL" in t and "Betterleaks" in t
if __name__=="__main__":
    for n,f in sorted(list(globals().items())):
        if n.startswith("test_"): f(); print("ok",n)
