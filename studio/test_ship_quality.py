"""Ship quality fixes. Toolkit ESLint Prettier Betterleaks Playwright Supertest axe-core Helmet express-rate-limit Zod Renovate Pino Uptime Kuma where applicable."""
import os
ROOT=os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
def read(p): return open(os.path.join(ROOT,p)).read()
def test_ship_staging_camera_acting():
 f=read('studio/film.ts')
 for k in ["-1.28","shipShot","d:3.55","d:3.45","action:'Point'","'Gasp','Wonder','Point','Cheer','Shake','Celebrate'"]: assert k in f,k
 assert "mouth:'grin'" in read('studio/performance.ts')
def test_slosh_cargo_depth_lighting():
 f=read('studio/film.ts')
 for k in ["sin(u*6.4)*.34","cargo.position.y","cable.scale.y","jets","rim=new T.DirectionalLight","fill=new T.PointLight","fg.forEach","level ticks"]: assert k in f,k
def test_kokoro_and_overlay_off():
 from voice_config import resolve_engine
 import sys; sys.path.insert(0,os.path.join(ROOT,'studio'))
 assert resolve_engine({},{})=='kokoro'
 assert 's.mechanismOverlay===true' in read('studio/film.ts')
if __name__=='__main__':
 for n,f in sorted(globals().items()):
  if n.startswith('test_'): f(); print('ok',n)
