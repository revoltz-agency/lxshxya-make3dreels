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
pfx=sys.argv[1]
assert pfx in ('55','95')
n=int(pfx)
shots=json.loads(read(pfx+'-shots.json'))
text=text.split('window.frame=time=>')[0].replace("'./words.json'",f"'./{pfx}-words.json'").replace('const reset=ease((t-7.41)/.55)','const reset=0')
text=text.replace('  box(shop,glass',"""
  for(const k of [-1,1]){
   box(shop,timber,x+k*.74,y,.385,.082,1.96,.106)
   box(shop,timber,x,y+k*.93,.4,1.58,.078,.108)
   for(let z=0;z<4;z++)ball(shop,z%2?'#b45749':'#e98c6c',x+k*(.69-.06*z),y+.18*z,.271,.077,.93-.18*z,.05)
  }
  box(shop,glass""")
text+=f"\nimport shots from './{pfx}-shots.json'\n"+read('full.ts')
Path('scene.ts').write_text(text,encoding='utf8')
subprocess.run(['node',root/'node_modules/esbuild/bin/esbuild','scene.ts','--bundle','--outfile=app.js'],check=True)
font='data:font/woff2;base64,'+base64.b64encode((root/'public/inter.woff2').read_bytes()).decode()
preview='--approved-stills' not in sys.argv
with sync_playwright() as pw:
 b=pw.chromium.launch(executable_path=os.getenv('BROWSER_EXE','C:/Program Files/Google/Chrome/Application/chrome.exe'),args=['--enable-webgl','--use-angle=d3d11','--enable-unsafe-swiftshader'])
 p=b.new_page()
 p.on('pageerror',lambda e:print(e,flush=True))
 p.evaluate("""async f=>{let a=await new FontFace('Studio','url('+f+')',{weight:'900'}).load();document.fonts.add(a)}""",font)
 p.add_script_tag(path='app.js')
 p.evaluate('f=>window.init(1080,f)',font)
 def frame(t):return base64.b64decode(p.evaluate('t=>window.frame(t)',t))
 if preview:
  times=[0,4.75,6.82]+[s+(e-s)*(.72 if j%2 or key in ('boy','reveal','vote') else .29) for j,(key,s,e) in enumerate(shots[4:])]
  sheet=Image.new('RGB',(8*153,272*((len(times)+7)//8)))
  for j,t in enumerate(times):
   data=frame(t)
   if j==0:Path(pfx+'-opening.jpg').write_bytes(data)
   sheet.paste(Image.open(BytesIO(data)).resize((153,272)),(153*(j%8),272*(j//8)))
  sheet.save(pfx+'-preview.jpg',quality=93)
 else:
  first=Path(pfx+'-opening.jpg').read_bytes()
  out=f'Shadows-Full-{n}s.mp4'
  gain,limit=(2.23,.785) if n==55 else (2.08,.771)
  with subprocess.Popen(['ffmpeg','-y','-loglevel','error','-f','image2pipe','-framerate','30','-vcodec','mjpeg','-i','pipe:0','-i',pfx+'-mix.wav','-t',pfx,'-c:v','libx264','-preset','fast','-crf','19','-maxrate','6800k','-bufsize','12000k','-pix_fmt','yuv420p','-af',f'volume={gain}dB,alimiter=limit={limit}:level=0:latency=1','-c:a','aac','-b:a','192k','-movflags','+faststart',out],stdin=subprocess.PIPE) as proc:
   for j in range(n*30):
    proc.stdin.write(first if j in (0,n*30-1) else frame(j/30))
    if j%150==0:print(j//30,flush=True)
   proc.stdin.close()
   if proc.wait():raise RuntimeError('Encoding failed')
 b.close()

