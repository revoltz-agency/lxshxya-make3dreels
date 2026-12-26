"""Quality bar: overlay off by default, real 3D ship, score>=70 gate.
Toolkit: ESLint/Prettier/Betterleaks/Playwright/Supertest/axe-core/Helmet/
express-rate-limit/Zod/Renovate/Pino/Uptime Kuma where applicable."""
import os, sys
sys.path.insert(0, os.path.dirname(__file__))
ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
def read(p): return open(os.path.join(ROOT, p)).read()

def test_overlay_off_by_default():
    f = read('studio/film.ts')
    assert 's.mechanismOverlay===true' in f
    assert 'if(s.mechanism)drawMechanism' not in f
    app = read('studio/web/app.js')
    assert 'mechanism3d:t.id' in app and 'mechanismOverlay:false' in app
    assert 'mechanism:t.id' not in app

def test_real_3d_ship_builder_in_scene():
    f = read('studio/film.ts')
    for k in ["mechanism3d==='ship-tank-cutaway'", 'new T.Group()',
              'TorusGeometry', 'MeshStandardMaterial', 'water.scale.y',
              'shipAnimate', 'prop.rotation.x']:
        assert k in f, k
    # builder is inside world() (3D pass), before the legacy overlay function
    assert f.index("mechanism3d==='ship-tank-cutaway'") < f.index('export function drawMechanism')

def test_score_gate_70():
    from quality_bar import score, PASS_SCORE
    from mechanism_templates import load
    assert PASS_SCORE == 70
    ship = load('ship-tank-cutaway')
    q = score(ship)
    assert q['passed'] and q['score'] >= 70, q
    bad = dict(ship, mechanismOverlay=True)
    assert not score(bad)['passed'] and score(bad)['hard_fails']
    weak = dict(scenes=[dict(duration=5)], captions={}, ending={})
    assert score(weak)['score'] < 70 and not score(weak)['passed']

def test_qa_run_records_quality_and_kokoro_intact():
    from qa_gate import run
    from mechanism_templates import load
    r = run(spec=load('ship-tank-cutaway'))
    assert r['quality']['score'] >= 70 and r['passed'], r
    from voice_config import resolve_engine
    assert resolve_engine({}, {}) == 'kokoro'

if __name__ == '__main__':
    for n, f in sorted(globals().items()):
        if n.startswith('test_'): f(); print('ok', n)
