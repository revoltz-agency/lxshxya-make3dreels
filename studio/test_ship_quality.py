"""Ship quality fixes. Toolkit ESLint Prettier Betterleaks Playwright Supertest axe-core Helmet express-rate-limit Zod Renovate Pino Uptime Kuma where applicable."""
import os
ROOT=os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
def read(p): return open(os.path.join(ROOT,p)).read()
def test_ship_staging_camera_acting():
 f=read('studio/film.ts')
 for k in ["pier(scene,mesh,mat)","shipShot","turnValve(ctx,camera","d:3.45","!marine&&s.actor"]: assert k in f,k
 actor=f
 assert 'macroLens' in f and 'weatheredSteel' in f and 'rain.visible=storm' in f
 assert 'texture2D(tDiffuse' in read('studio/sea.ts')
 for k in ["drawChar(ctx,{...costume('Sailor')","'Gasp'","dock.userData.tank.clone().project(camera)","'Point'","dock.visible"]:
  assert k in actor,k
def test_slosh_cargo_depth_lighting():
 f=read('studio/film.ts')
 for k in ["sin(u*6.4)*.21","cargo.position.y","cable.scale.y","jets","rim=new T.DirectionalLight","fill=new T.PointLight","sea(u,storm,ship)","level ticks"]: assert k in f,k
def test_loft_and_tank_tracking():
 sea=read('studio/sea.ts')
 film=read('studio/film.ts')
 assert 'hullEnds(mesh,hull,deck,brass,steel)' in film
 assert 'geo.setIndex(indices)' in sea and 'point(t,v,face' in sea
 assert 'Math.atan2(dx,dy)' in film and 'waveHeight(x,z)' in film
 assert 'glow,x+side' in film and 'Math.exp(-.24*u)' in film

def test_ripple_surface_and_cargo():
 f=read('studio/film.ts')
 assert 'waveHeight(x,z)' in f and 'standing+' in f and 'tint.setXYZ' in f
 assert 'surface=mesh(new T.BoxGeometry' not in f
 assert 'cargoPush' in f and 'CAP.x=540' in f
 assert 'Entire video one prompt' in f and 'Rs999' in f

def test_kokoro_and_overlay_off():
 from voice_config import resolve_engine
 import sys; sys.path.insert(0,os.path.join(ROOT,'studio'))
 assert resolve_engine({},{})=='kokoro'
 assert 's.mechanismOverlay===true' in read('studio/film.ts')
def test_human_hold():
 from production import ship_review
 from mechanism_templates import load
 spec=load('ship-tank-cutaway')
 assert all(2<=sc['duration']<=2.5 for sc in spec['scenes'])
 assert spec['ending']['lines'][:2]==['COMMENT','REEL']
 assert spec['ending']['lines'][2:4]==['Entire video one prompt','Rs999']
 assert spec['ending']['lines'][4]=='Windows \u00b7 Kokoro voice.'
 assert spec['captions']['x']==540 and spec['captions']['font_px']>=130
 scenes=[dict(sc,mechanism3d=spec['id']) for sc in spec['scenes']]
 def check(score,approved,motion=80):
  return ship_review(dict(scenes=scenes,direction=dict(humanScore=score,motionScore=motion,lakshyaApproved=approved)))
 for score,approved in [(None,True),(79,True),(101,True),(99,False),(100,'true')]:
  try: check(score,approved)
  except ValueError: continue
  raise AssertionError('Unsafe render approval')
 for motion in [None,79,101,True,'80']:
  try: check(100,True,motion)
  except ValueError: continue
  raise AssertionError('Invalid motion score passed')
 assert check(80,True)['motionScore']==80
 from quality_bar import score
 assert score(spec)['pass_score']==80
 scenes[2]['mechanismOverlay']=True
 try: check(100,True)
 except ValueError: return
 raise AssertionError('Overlay passed')

def test_full_ship_timing():
 from ship_reel import SHOTS
 from sound import score_bed
 import numpy as np
 assert {shot[0] for shot in SHOTS}==set(range(6))
 assert all(60<=shot[2]<=75 for shot in SHOTS)
 assert 35*30<=sum(shot[2] for shot in SHOTS)+60<=40*30
 assert SHOTS[0][-1].startswith("We are sinking!")
 assert SHOTS[-1][-1]=="Sink a little. Sail a lot."
 parts=[np.zeros(24000),np.zeros(16000)]
 bed=score_bed(parts)
 assert len(bed)==40000 and np.isfinite(bed).all() and np.max(abs(bed))>0

if __name__=='__main__':
 for n,f in sorted(globals().items()):
  if n.startswith('test_'): f(); print('ok',n)
