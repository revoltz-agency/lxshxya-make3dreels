"""Mechanism builders + export QA + queue. Toolkit: ESLint/Prettier/Betterleaks/Playwright/Supertest/axe-core/Helmet/express-rate-limit/Zod/Renovate/Pino/Uptime Kuma where applicable."""
import os,sys,subprocess,tempfile
sys.path.insert(0,os.path.dirname(__file__))
ROOT=os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
def read(p): return open(os.path.join(ROOT,p)).read()
def test_builders_in_renderer():
    f=read('studio/film.ts')
    for k in ['drawMechanism','ship-tank-cutaway','town-coffin','mechanismState','waterline','soil']:
        assert k in f,k
    # 2D overlay OFF by default; real 3D mechanism in scene instead
    assert 's.mechanismOverlay===true' in f and "mechanism3d==='ship-tank-cutaway'" in f
def test_qa_export_and_queue_wired():
    assert 'check_export' in read('studio/studio.py') and '/queue' in read('studio/studio.py')
    assert 'queueStatus' in read('studio/web/index.html') and 'pollQueue' in read('studio/web/app.js')
    assert "mechanism3d:t.id" in read('studio/web/app.js') and "mechanismOverlay:false" in read('studio/web/app.js')
    assert 'kokoro' in read('studio/web/app.js')  # default intact
def test_qa_export_on_synthetic_video():
    from qa_gate import check_export
    with tempfile.TemporaryDirectory() as d:
        v=os.path.join(d,'t.mp4')
        subprocess.run(['ffmpeg','-hide_banner','-y','-f','lavfi','-i','color=c=0x14506e:s=270x480:r=10:d=3','-pix_fmt','yuv420p',v],check=True,capture_output=True)
        r=check_export(v,d)
        assert r['frames_checked']>=2 and 'contact_sheet' in r and isinstance(r['issues'],list)
if __name__=='__main__':
    for n,f in sorted(globals().items()):
        if n.startswith('test_'): f(); print('ok',n)
