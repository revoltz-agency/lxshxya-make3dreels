"""Ship quality fixes. Toolkit ESLint Prettier Betterleaks Playwright Supertest axe-core Helmet express-rate-limit Zod Renovate Pino Uptime Kuma where applicable."""
import os
ROOT=os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
def read(p): return open(os.path.join(ROOT,p)).read()
def test_ship_staging_camera_acting():
 f=read('studio/film.ts')
 for k in ["deckhand(scene,mesh,mat)","shipShot","d:3.55","d:3.45","!marine&&s.actor"]: assert k in f,k
 actor=read('studio/deckhand.ts')
 for k in ['finger.visible','brow.rotation','eye.scale','mouth.scale','body.rotation','jump','cta']:
  assert k in actor,k
def test_slosh_cargo_depth_lighting():
 f=read('studio/film.ts')
 for k in ["sin(u*6.4)*.34","cargo.position.y","cable.scale.y","jets","rim=new T.DirectionalLight","fill=new T.PointLight","fg.forEach","level ticks"]: assert k in f,k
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
 assert spec['ending']['lines']==['COMMENT','REEL']
 scenes=[dict(sc,mechanism3d=spec['id']) for sc in spec['scenes']]
 def check(score,approved):
  return ship_review(dict(scenes=scenes,direction=dict(humanScore=score,lakshyaApproved=approved)))
 for score,approved in [(None,True),(69,True),(101,True),(99,False),(100,'true')]:
  try: check(score,approved)
  except ValueError: continue
  raise AssertionError('Unsafe render approval')
 assert check(70,True)['humanScore']==70
 scenes[2]['mechanismOverlay']=True
 try: check(100,True)
 except ValueError: return
 raise AssertionError('Overlay passed')
if __name__=='__main__':
 for n,f in sorted(globals().items()):
  if n.startswith('test_'): f(); print('ok',n)
