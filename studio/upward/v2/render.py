"""Town renderer. Preflight and review run on the private candidate before release."""
import base64, sys, os, time, hashlib, subprocess
from pathlib import Path
from playwright.sync_api import sync_playwright
here=Path(__file__).resolve().parent
os.chdir(here)
sys.path.insert(0,str(here.parents[1]))
from reel_gate import *
from PIL import Image
from io import BytesIO
base=OUT/'Rain-Fell-Upward-v2'
plan=read('plan.json')
episode=read('episode.json')
series=read(ROOT/'series.json')
scores,best=hooks(episode)
episode['lines'][0]=best['text']
require(plan['series']==series and plan['episode']==episode,'Stale direction. Run direct.py.')
require(plan['winner']==best and plan['spans'][1][1]<=2.5,'Opening failed.')
require(not plan['interpolated'],'Unaligned words require review')
require(all(len(line.split())<=12 for line in plan['phrases']),'Long line')
cuts=episode['shots']
pacing(cuts,episode['twist'],episode['beats'])
require(cuts[-1]-cuts[-2]==series['ctaSeconds']<=3,'CTA timing')
require(all(len(c)<=5 for c in plan['chunks']),'Oversize captions')
require(episode['ending'] in ['cliffhanger','loop'],'Unresolved ending required')
stage=Path('../scene.part').read_text(encoding='utf-8-sig')
stage=stage[:stage.index('const cues=')]+'const cues=plan.episode.shots\n'+stage[stage.index('function orb('):]
stage=stage.replace('t-2.19','t-2.64').replace('a.head.rotation.x=.06-.58*ease(u*2.28)','a.head.rotation.x=-.18-.36*ease(u*2.28)').replace('t<37','t<37')
stage=stage.replace('[-.7+(t-30)*.18,2.77+(t-30)*.92,-.95+Math.floor((t-30)*3)*.47]', '[(t-37)*.18,(t-37)*.92,Math.floor((t-37)*3)*.47]')
rig=Path('../reel.ts').read_text(encoding='utf-8-sig')
rig=rig.replace("['#261962','#7844a0','#ff826a','#ffce80']",'series.palette.sky').replace("['#ec665a','#258da5','#ffc055','#c05291','#9692ed','#48bfa3']","series.palette.homes")
rig=rig.replace("'#13121f','#0e0e19'","series.character.shirtColor,series.character.hairColor")
for name in ['lamp','gold','iron','skin','purple']:
    config='character' if name in ('skin','purple') else 'palette'
    rig=re.sub(name+"='#[a-f0-9]+'",name+'=series.'+config+'.'+name,rig)
# Guard both the painter and its palette against silent episode-to-episode drift.
identity=hashlib.sha256((rig[rig.index('function skull'):rig.index('const town=')]+json.dumps(series['character'],sort_keys=True)+json.dumps(series['palette'],sort_keys=True)).encode()).hexdigest()
require(identity==series.get('rigDigest'),'Series look changed. Review the new rig before updating the series lock: '+identity)
bundle="import plan from './plan.json';const series=plan.series;\n"+rig.replace("from '../../references","from '../../../references").replace("from '../landscapes'","from '../../landscapes'")+'\n'+stage+'\n'+Path('overlay.part').read_text(encoding='utf-8-sig')
Path('main.ts').write_text(bundle,encoding='utf8')
source=ROOT.parent/'references/source'
subprocess.run(['node',source/'node_modules/esbuild/bin/esbuild','main.ts','--bundle','--outfile=app.js'],check=True)
font='data:font/woff2;base64,'+base64.b64encode((source/'public/inter.woff2').read_bytes()).decode()
def fingerprint():
    return hashlib.sha256(Path('app.js').read_bytes()+Path('mix.wav').read_bytes()+font.encode()).hexdigest()
def digest(path):return hashlib.sha256(Path(path).read_bytes()).hexdigest()
def gate():
    receipt=read('visual-review.json') if Path('visual-review.json').exists() else {}
    require(receipt.get('build')==fingerprint() and receipt.get('opening')=='pass','Inspect first-frame and movement previews; record visual review for '+fingerprint())
def publish():
    gate()
    info=read('candidate.json')
    require(info['build']==fingerprint() and info['video']==digest('candidate.mp4'),'Changed candidate')
    decision=read('visual-review.json')
    require(decision.get('contactSheet')==digest(str(base)+'-sheet.jpg') and decision.get('phoneProxy')==digest(str(base)+'-phone.wav'),'Review the exact contact sheet and phone proxy before export.')
    require(info['passed'],'Candidate has failed checks')
    Path('candidate.mp4').replace(base.with_suffix('.mp4'))
    save(str(base)+'-review.json',dict(**info,review=decision))
    print('Released',base)
if '--release' in sys.argv:publish();sys.exit()
preview='--preview' in sys.argv
if not preview:gate()
with sync_playwright() as pw:
    browser=pw.chromium.launch(executable_path=os.getenv('BROWSER_EXE','C:/Program Files/Google/Chrome/Application/chrome.exe'),args=['--enable-webgl','--use-angle=d3d11','--enable-unsafe-swiftshader'])
    page=browser.new_page()
    page.on('pageerror',lambda err:print(err,flush=True))
    page.add_script_tag(path='app.js')
    page.evaluate('([w,f])=>window.init(w,f)',[1080,font])
    def frame(t):return base64.b64decode(page.evaluate('t=>window.frame(t)',t))
    if preview:
        sheet=Image.new('RGB',(4*207,4*368))
        for i,t in enumerate([0,.14,.46,1.68,3.14,6,8.7,10.12,12.7,15.1,18,23,28.8,30.67,34,38]):
            pic=Image.open(BytesIO(frame(t)))
            if not i:pic.save(str(base)+'-opening.png')
            sheet.paste(pic.resize((207,368)),((i%4)*207,i//4*368))
        sheet.save('preview.jpg',quality=94)
        print(fingerprint())
        sys.exit()
    cmd=['ffmpeg','-y','-loglevel','error','-f','image2pipe','-framerate','30','-vcodec','mjpeg','-i','pipe:0','-i','mix.wav','-c:v','libx264','-preset','veryfast','-crf','16','-pix_fmt','yuv420p','-c:a','aac','-b:a','256k','-movflags','+faststart','-metadata','title=Rain Fell Upward V2','-metadata','artist=Lakshya Gupta (@lxshxya)','-metadata','copyright=© 2026 Lakshya Gupta. Original contributions to this edition.','candidate.mp4']
    with subprocess.Popen(cmd,stdin=subprocess.PIPE) as proc:
        for j in range(1200):
            proc.stdin.write(frame(j/30))
            if j%120==0:print(j,flush=True)
        proc.stdin.close()
        require(proc.wait()==0,'Encoder failed')
    observations=page.evaluate('window.inspect()')
    browser.close()
require(observations['checked']==1200 and not observations['staticCamera'],'Camera or frame count')
stats=review('candidate.mp4',base,[(a+b)/2 for a,b in zip(cuts,cuts[1:])],' '.join(episode['lines']))
require(stats['frames']==1200,'Incomplete render')
save('candidate.json',dict(passed=True,video=digest('candidate.mp4'),build=fingerprint(),rig=identity,observations=observations,stats=stats))
print(stats,flush=True)
print('sheet',digest(str(base)+'-sheet.jpg'),'proxy',digest(str(base)+'-phone.wav'))

