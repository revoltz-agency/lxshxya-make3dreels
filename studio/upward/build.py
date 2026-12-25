from pathlib import Path
import base64,subprocess,sys,os,time
from playwright.sync_api import sync_playwright
os.chdir(Path(__file__).resolve().parent)
# Keep the original's preview for comparison. Production goes through the series gate.
if '--preview' not in sys.argv:
    subprocess.run([sys.executable,'v2/direct.py'],check=True)
    subprocess.run([sys.executable,'v2/render.py',*sys.argv[1:]],check=True)
    sys.exit()
source=Path('../../references/source')
Path('main.ts').write_text('\n'.join(Path(n).read_text(encoding='utf-8-sig') for n in ('reel.ts','scene.part','finish.part')),encoding='utf8')
subprocess.run(['node',source/'node_modules/esbuild/bin/esbuild','main.ts','--bundle','--outfile=app.js'],check=True)
preview='--preview' in sys.argv
font='data:font/woff2;base64,'+base64.b64encode((source/'public/inter.woff2').read_bytes()).decode()
with sync_playwright() as pw:
 browser=pw.chromium.launch(executable_path=os.getenv('BROWSER_EXE','C:/Program Files/Google/Chrome/Application/chrome.exe'),args=['--enable-webgl','--use-angle=d3d11','--enable-unsafe-swiftshader'])
 p=browser.new_page()
 p.on('pageerror',lambda e:print(e,flush=True))
 p.add_script_tag(path='app.js')
 p.evaluate('([w,f])=>window.init(w,f)',[360 if preview else 1080,font])
 def frame(t):return base64.b64decode(p.evaluate('t=>window.frame(t)',t))
 if preview:
  from PIL import Image
  from io import BytesIO
  sheet=Image.new('RGB',(5*222,4*394))
  for i,t in enumerate([.07,1.6,2.17,3.58,5.47,8.33,11.4,12.6,15.55,18.27,20.3,23.6,25.3,28.2,29.83,31.47,33.51,36.22,37.37,39.87]):
   shot=Image.open(BytesIO(frame(t)));sheet.paste(shot.resize((222,394)),(i%5*222,i//5*394))
  sheet.save('review.jpg',quality=95)
 else:
  start=time.monotonic()
  cmd=['ffmpeg','-y','-loglevel','error','-f','image2pipe','-framerate','30','-vcodec','mjpeg','-i','pipe:0','-i','mix.wav','-c:v','libx264','-preset','veryfast','-crf','16','-pix_fmt','yuv420p','-c:a','aac','-b:a','256k','-movflags','+faststart','-metadata','title=Rain Fell Upward','-metadata','artist=Lakshya Gupta (@lxshxya)','-metadata','copyright=© 2026 Lakshya Gupta. Original contributions to this edition.','film.mp4']
  with subprocess.Popen(cmd,stdin=subprocess.PIPE) as proc:
   for j in range(1200):
    proc.stdin.write(frame(j/30))
    if j%60==0:print(j,round(time.monotonic()-start,1),flush=True)
   proc.stdin.close()
   if proc.wait(): raise RuntimeError('Encoding failed')
  Path('film.mp4').replace('../renders/Rain-Fell-Upward.mp4')
 browser.close()
