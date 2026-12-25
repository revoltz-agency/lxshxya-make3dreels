from qa_gate import check_spec, check_frames
from PIL import Image
import tempfile, os
def test_spec_catches_breakage():
    bad=dict(scenes=[dict(character_scale=.1,mechanism='ballast',mechanism_visible=False,sign_only=True,clipping=True,duration=5,motion=False)],captions=dict(font_px=24,position='jumping'),ending={})
    assert len(check_spec(bad))>=6
    good=dict(scenes=[dict(character_scale=.6,mechanism='ballast',mechanism_visible=True,duration=2,motion=True)],captions=dict(font_px=64,position='lower-third-fixed'),ending=dict(keyword='REEL',hold_s=2))
    assert check_spec(good)==[]
def test_glow_and_static():
    d=tempfile.mkdtemp(); paths=[]
    for i in range(4):
        p=os.path.join(d,f'{i}.png'); Image.new('RGB',(108,192),(255,255,255)).save(p); paths.append(p)
    issues,_=check_frames(paths); assert any('glow' in x for x in issues) and any('static' in x for x in issues)
if __name__=='__main__':
    test_spec_catches_breakage(); test_glow_and_static(); print('qa_gate tests passed')
