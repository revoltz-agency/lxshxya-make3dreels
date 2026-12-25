from pathlib import Path
import base64,sys,os,subprocess,json
from playwright.sync_api import sync_playwright
from PIL import Image
from io import BytesIO
os.chdir(Path(__file__).parent)
root=Path('../../references/source')
read=lambda f:Path(f).read_text(encoding='utf-8-sig')
rig=read('../upward/reel.ts').split('const town=')[0]
rig=rig.replace("'#13121f','#0e0e19'","series.character.shirtColor,series.character.hairColor")
text=rig+read('../upward/finish.part').split('window.frame=')[0].replace('Reel','Studio')+read('grey.ts')
Path('scene.ts').write_text(text,encoding='utf8')
subprocess.run(['node',root/'node_modules/esbuild/bin/esbuild','scene.ts','--bundle','--outfile=app.js'],check=True)
font='data:font/woff2;base64,'+base64.b64encode((root/'public/inter.woff2').read_bytes()).decode()
preview='--approved-stills' not in sys.argv
times=[0,.81,1.42,2.77,3.45,4.72,6.79,7.966666666666667]
with sync_playwright() as pw:
 b=pw.chromium.launch(executable_path=os.getenv('BROWSER_EXE','C:/Program Files/Google/Chrome/Application/chrome.exe'),args=['--enable-webgl','--use-angle=d3d11','--enable-unsafe-swiftshader'])
 p=b.new_page()
 p.on('pageerror',lambda e:print(e,flush=True))
 p.evaluate("""async f=>{let a=await new FontFace('Studio','url('+f+')',{weight:'900'}).load();document.fonts.add(a)}""",font)
 p.add_script_tag(path='app.js')
 p.evaluate('f=>window.init(1080,f)',font)
 def frame(t):return base64.b64decode(p.evaluate('t=>window.frame(t)',t))
 if preview:
  sheet=Image.new('RGB',(1080,960))
  for j,t in enumerate(times):
   data=frame(t)
   if j==0:Path('approved-source.jpg').write_bytes(data)
   if j==7:data=Path('approved-source.jpg').read_bytes()
   sheet.paste(Image.open(BytesIO(data)).resize((270,480)),(270*(j%4),480*(j//4)))
  sheet.save('stills.jpg',quality=95)
 else:
  first=frame(0)
  import numpy as np
  cached=Path('approved-source.jpg').read_bytes()
  pixels=lambda b: np.asarray(Image.open(BytesIO(b)),dtype=np.float32)
  error=np.abs(pixels(first)-pixels(cached)).mean()
  print('Mean RGB difference',error,flush=True)
  assert error<1
  first=cached
  with subprocess.Popen(['ffmpeg','-y','-loglevel','error','-f','image2pipe','-framerate','30','-vcodec','mjpeg','-i','pipe:0','-i','mix.wav','-t','8','-c:v','libx264','-crf','16','-pix_fmt','yuv420p','-c:a','aac','-b:a','256k','-movflags','+faststart','Shadows-Fix-08s.mp4'],stdin=subprocess.PIPE) as proc:
   for j in range(240):proc.stdin.write(first if j in (0,239) else frame(j/30))
   proc.stdin.close()
   if proc.wait():raise RuntimeError('Encoding failed')
 b.close()



