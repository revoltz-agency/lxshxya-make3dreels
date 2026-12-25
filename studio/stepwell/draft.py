from pathlib import Path
import base64,sys,os,subprocess
from playwright.sync_api import sync_playwright
from PIL import Image
from io import BytesIO
os.chdir(Path(__file__).parent)
source=Path('../../references/source')
Path('scene.ts').write_text('\n'.join(Path(n).read_text(encoding='utf-8-sig') for n in ['well.ts','camera.part']),encoding='utf8')
subprocess.run(['node',source/'node_modules/esbuild/bin/esbuild','scene.ts','--bundle','--outfile=app.js'],check=True)
font='data:font/woff2;base64,'+base64.b64encode((source/'public/inter.woff2').read_bytes()).decode()
preview='--review' in sys.argv
with sync_playwright() as pw:
 browser=pw.chromium.launch(executable_path=os.getenv('BROWSER_EXE','C:/Program Files/Google/Chrome/Application/chrome.exe'),args=['--enable-webgl','--use-angle=d3d11','--enable-unsafe-swiftshader'])
 p=browser.new_page()
 p.on('pageerror',lambda e:print(e,flush=True))
 p.on('console',lambda m:print(m.text[:1800],flush=True) if m.type=='error' else None)
 p.add_script_tag(path='app.js')
 p.evaluate('([w,f])=>window.init(w,f)',[540 if preview else 1080,font])
 def frame(t):return base64.b64decode(p.evaluate('t=>window.frame(t)',t))
 if preview:
  sheet=Image.new('RGB',(4*270,480*2))
  for i,t in enumerate([0,1.5,2.6,3.85,4.93,5.95,6.9,7.96]):
   pic=Image.open(BytesIO(frame(t)))
   sheet.paste(pic.resize((270,480)),((i%4)*270,(i//4)*480))
  sheet.save('check.jpg',quality=96)
 else:
  cmd=['ffmpeg','-y','-loglevel','error','-f','image2pipe','-framerate','30','-vcodec','mjpeg','-i','pipe:0','-i','mix.wav','-t','8','-c:v','libx264','-preset','fast','-crf','16','-pix_fmt','yuv420p','-c:a','aac','-b:a','192k','-movflags','+faststart','-metadata','title=Why India Built a Well With 3,500 Steps | Grey draft','-metadata','artist=Lakshya Gupta (@lxshxya)','Stepwell-Grey-08s.mp4']
  with subprocess.Popen(cmd,stdin=subprocess.PIPE) as proc:
   for j in range(240):
    proc.stdin.write(frame(j/30))
    if not j%30:print(j,flush=True)
   proc.stdin.close()
   if proc.wait():raise RuntimeError('Encoding failed')
 browser.close()
