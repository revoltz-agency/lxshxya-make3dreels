"""Fixed lower-third word-pop caption engine (1080x1920 reference frame).
One word at a time, same baseline every scene: no jumping captions.
Toolkit: Playwright/axe-core check dashboard; ESLint/Prettier for JS mirrors.
"""
SPEC={"position":"lower-third-fixed","font_px":81,"hook_font_px":108,"min_font_px":56,
      "x":510,"y":1330,"max_width":838,"safe_bottom_px":360,"word_pop":True,
      "fill":"#ffed70","stroke":"#161223","stroke_px":15,"align":"center"}
def clean(word): return str(word).strip(".,;:!?")
def cues(words):
    """words: [[text,start,end],...] -> render cues with fixed geometry."""
    out=[]
    for i,(text,start,end) in enumerate(words):
        label=clean(text)
        if not label: continue
        if end<=start: raise ValueError("caption end must be after start")
        out.append({"label":label,"start":float(start),"end":float(end),
                    "x":SPEC["x"],"y":SPEC["y"],"max_width":SPEC["max_width"],
                    "font_px":SPEC["hook_font_px"] if i==0 else SPEC["font_px"]})
    return out
def validate_spec(spec=None):
    s={**SPEC,**(spec or {})}; issues=[]
    if s["position"]!="lower-third-fixed": issues.append("captions must be lower-third-fixed")
    if s["font_px"]<s["min_font_px"]: issues.append("caption font below 56px")
    if not (1200<=s["y"]<=1500): issues.append("caption baseline outside lower-third safe band")
    if s["max_width"]>900: issues.append("caption wider than safe frame")
    return issues

def attach_cues(timeline):
    """Add captionCues to each track in-place; words kept for fallback/phones."""
    for i,tr in enumerate(timeline):
        words=tr.get("words") or []
        # hook font only on very first cue overall
        cs=cues(words)
        if i and cs: cs[0]["font_px"]=SPEC["font_px"]
        tr["captionCues"]=cs
    return timeline
