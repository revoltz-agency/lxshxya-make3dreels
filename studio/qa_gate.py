"""QA gate for reels: catches 25-Dec breakage before posting.
Checks (heuristics, honest limits in docs/qa-gate.md):
1 glow planes 2 character large (spec) 3 mechanism readable (spec: mechanism_visible, no sign-only)
4 empty foreground 5 clipping (spec flags) 6 static >2s 7 fixed big captions (spec) 8 1fps contact sheet.
Toolkit: Playwright/axe-core for dashboard, Betterleaks secret scan, ESLint/Prettier JS, Zod/Pino etc where applicable.
"""
import json, subprocess
from pathlib import Path
import numpy as np
from PIL import Image

def frame_stats(path):
    a=np.asarray(Image.open(path).convert('RGB'),dtype=float)/255
    glow=float(((a>0.92).all(axis=2)).mean())  # blown white area
    bottom=a[int(a.shape[0]*0.75):]
    empty_fg=float(bottom.std()<0.03)  # flat foreground
    return dict(glow_ratio=round(glow,4), flat_foreground=bool(empty_fg), mean=round(float(a.mean()),3))

def check_frames(paths):
    issues=[]; stats=[frame_stats(p) for p in paths]
    for i,s in enumerate(stats):
        if s['glow_ratio']>0.08: issues.append(f"frame {i}s: glow/blown-white {s['glow_ratio']:.0%} >8%")
        if s['flat_foreground']: issues.append(f"frame {i}s: empty flat foreground")
    # static >2s: near-identical consecutive frames
    imgs=[np.asarray(Image.open(p).convert('L').resize((54,96)),dtype=float) for p in paths]
    run=1
    for i in range(1,len(imgs)):
        run=run+1 if np.abs(imgs[i]-imgs[i-1]).mean()<1.5 else 1
        if run>2: issues.append(f"static >2s ending at {i}s"); run=1
    return issues,stats

def check_spec(spec):
    issues=[]
    for i,sc in enumerate(spec.get('scenes',[])):
        if sc.get('character_scale',1)<0.35: issues.append(f"scene {i}: character too small")
        if sc.get('mechanismOverlay'): issues.append(f"scene {i}: 2D mechanism overlay on (below quality floor; real 3D only)")
        if (sc.get('mechanism') or sc.get('mechanism3d')) and not sc.get('mechanism_visible'): issues.append(f"scene {i}: mechanism not readable without signs")
        if sc.get('sign_only'): issues.append(f"scene {i}: sign explains instead of visual")
        if sc.get('clipping'): issues.append(f"scene {i}: clipping flagged")
        if sc.get('duration',0)>2 and not sc.get('motion'): issues.append(f"scene {i}: static >2s")
    cap=spec.get('captions',{})
    if cap and (cap.get('font_px',64)<56 or cap.get('position')!='lower-third-fixed'):
        issues.append("captions must be >=56px fixed lower-third")
    end=spec.get('ending',{})
    if end.get('keyword')!='REEL' or end.get('hold_s',0)<2: issues.append("ending COMMENT REEL held >=2s required")
    return issues

def contact_sheet(video,out):
    subprocess.run(['ffmpeg','-hide_banner','-y','-i',str(video),'-vf','fps=1,scale=180:320,tile=6x6','-frames:v','1',str(out)],check=True,capture_output=True)
    return Path(out)

def run(video=None,spec=None,frames=()):
    issues=[]; quality=None
    if spec: issues+=check_spec(spec)
    if frames:
        f,_=check_frames(list(frames)); issues+=f
    if spec:
        from quality_bar import score as quality_score
        quality=quality_score(spec,frame_issues=issues)
        issues.extend(f for f in quality['hard_fails'] if f not in issues)
        if quality['score']<quality['pass_score']:
            issues.append(f"quality score {quality['score']} < {quality['pass_score']} (do not post)")
    return dict(passed=not issues,issues=issues,quality=quality)
if __name__=='__main__':
    import sys; print(json.dumps(run(spec=json.loads(Path(sys.argv[1]).read_text())),indent=2))

def check_export(video,out_dir,spec=None):
    """Export-flow QA: extract 1fps frames, run frame+spec checks, contact sheet.
    Returns dict; caller records it, never deletes the export on QA issues."""
    import tempfile
    out=Path(out_dir); out.mkdir(parents=True,exist_ok=True)
    with tempfile.TemporaryDirectory() as d:
        subprocess.run(['ffmpeg','-hide_banner','-y','-i',str(video),'-vf','fps=1',str(Path(d)/'f%04d.png')],check=True,capture_output=True)
        frames=sorted(Path(d).glob('*.png'))
        result=run(spec=spec,frames=frames)
        result['frames_checked']=len(frames)
    try:
        sheet=out/(Path(video).stem+'-contact.jpg'); contact_sheet(video,sheet); result['contact_sheet']=sheet.name
    except Exception as e: result['contact_sheet_error']=str(e)[:200]
    return result
