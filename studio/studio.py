import argparse, base64, json, os, re, subprocess, threading, shutil, uuid, webbrowser
from http.server import BaseHTTPRequestHandler,ThreadingHTTPServer
from pathlib import Path
from urllib.parse import urlsplit
from sound import ROOT,DATA,MODELS,synth
from voice_config import ENGINES,resolve_engine
from voice.nano_tts import available as nano_available, controls as nano_controls
from production import prepare,direct
from script_render import workflow,script_direct
from reel_gate import review,require,save
from qa_gate import check_export
import numpy as np, soundfile as sf

WEB=ROOT/'web'
OUT=ROOT/'renders'
SOURCE=ROOT.parent/'references/source'
for d in (DATA, OUT): d.mkdir(exist_ok=True)
with np.load(MODELS/'voices-v1.0.bin') as bank:
    voices=[v for v in bank.files if v[:2] in ('af','am','bf','bm')]
lock=threading.Lock()
jobs={}
library=json.loads((ROOT/'library.json').read_text(encoding='utf-8-sig'))
modes=library['modes']
choices={k:library[k] for k in ('world','action','camera')}
choices['actor']=[*library['costumes'],'None']

def validate(p):
    if not isinstance(p,dict) or p.get('voice') not in voices: raise ValueError('Choose an installed English voice.')
    mode=p.get('mode','Standard')
    if mode not in modes: raise ValueError('Invalid mode')
    speed=float(p['speed'])
    if not .7<=speed<=1.4: raise ValueError('Invalid speed')
    scenes=p['scenes']
    if not isinstance(scenes,list) or not 1<=len(scenes)<=60: raise ValueError('Use 1 to 60 scenes.')
    for i,s in enumerate(scenes):
        if not isinstance(s['text'],str) or not re.search('[a-zA-Z0-9]',s['text']) or len(s['text'])>1200:
            raise ValueError(f'Scene {i+1} needs English narration, up to 1200 characters.')
        if s.get('prop','none') not in library['prop']: raise ValueError('Unknown prop')
        for k,opts in choices.items():
            if s[k] not in opts: raise ValueError('Invalid '+k)
    if resolve_engine(p) == 'nano':
        for s in scenes: nano_controls(s, speed)
    if not isinstance(p['title'],str) or len(p['title'])>100: raise ValueError('Invalid title')
    if p.get('series')=='What-If Town':
        raise ValueError('Use the locked What-If Town renderer in upward/v2.')
    return dict(direction=p.get('direction') or {},mode=mode,title=p['title'],speed=speed,voice=p['voice'],voiceEngine=resolve_engine(p),renderWorkflow=workflow(p),scenes=scenes,
                music=bool(p.get('music')),captions=bool(p.get('captions')),talk=bool(p.get('talk')))

def encode(job,project,timeline,audio,report,plan):
    from playwright.sync_api import sync_playwright
    width,fps,_=modes[project['mode']]
    frames=round(sum(x['duration'] for x in timeline)*fps)
    low=width<1080
    name=re.sub('[^a-zA-Z0-9_-]+','-',project['title']).strip('-') or 'Story'
    dest=OUT/(name+'-'+job+'.mp4')
    temp=DATA/(job+'.mp4')
    report('Opening renderer',28)
    with sync_playwright() as pw:
        browser=pw.chromium.launch(executable_path=os.getenv('BROWSER_EXE','C:/Program Files/Google/Chrome/Application/chrome.exe'),args=['--enable-webgl','--use-angle=d3d11','--enable-unsafe-swiftshader'])
        page=browser.new_page()
        page.goto(URL+'/render.html')
        page.evaluate('data=>window.prepare(data)',[project,timeline])
        cmd=['ffmpeg','-y','-loglevel','error','-f','image2pipe','-framerate',str(fps),'-vcodec','mjpeg','-i','pipe:0','-i',str(audio),
            '-c:v','libx264','-preset','ultrafast' if low else 'veryfast','-threads','2' if low else '0','-crf','21' if low else '17','-pix_fmt','yuv420p','-c:a','aac','-b:a','192k','-ar','48000',
            '-movflags','+faststart','-metadata','title='+project['title'],'-metadata','artist=Lakshya Gupta (@lxshxya)',
            '-metadata','copyright=© 2026 Lakshya Gupta. Original contributions to this edition.',str(temp)]
        with subprocess.Popen(cmd,stdin=subprocess.PIPE) as proc:
            try:
                for i in range(frames):
                    jpeg=page.evaluate('t=>window.frame(t)',i/fps)
                    proc.stdin.write(base64.b64decode(jpeg))
                    if i%4==0: report(f'Rendering {i+1} / {frames}',30+int(i/frames*68))
            finally: proc.stdin.close()
            if proc.wait(): raise RuntimeError('FFmpeg failed')
        browser.close()
    report('Checking motion, loudness and phone mix',99)
    stats=review(temp,dest.with_suffix(''),[(a+b)/2 for a,b in zip(plan['cuts'],plan['cuts'][1:])],' '.join(plan['lines']))
    require(stats['frames']==frames,'Incomplete video')
    report('QA gate: glow, foreground, static, captions',99)
    spec=None
    if any(sc.get('mechanism3d') or sc.get('mechanism') for sc in project['scenes']):
        spec=dict(mechanismOverlay=any(sc.get('mechanismOverlay') for sc in project['scenes']),
                  voiceEngine=project.get('voiceEngine','kokoro'),
                  scenes=[dict(character_scale=.5,mechanism3d=sc.get('mechanism3d'),mechanism=sc.get('mechanism'),
                               mechanism_visible=True,render_mode='real-3d' if sc.get('mechanism3d') else None,
                               mechanismOverlay=bool(sc.get('mechanismOverlay')),
                               layers=['fg','mg','bg'],camera=sc.get('camera','Push in'),
                               duration=2,motion=True) for sc in project['scenes']],
                  captions=dict(font_px=81,position='lower-third-fixed'),
                  ending=dict(keyword='REEL',hold_s=2,characters_pointing=True))
    try: qa=check_export(temp,OUT,spec)
    except Exception as e: qa=dict(passed=False,issues=['QA gate error: '+str(e)[:200]])
    save(OUT/(job+'-production.json'),dict(**plan,quality=stats,qa=qa))
    encode.qa=qa
    if plan.get('appended_cta',True): project['scenes']=project['scenes'][:-1]
    temp.replace(dest)
    dest.with_suffix('.json').write_text(json.dumps(project,indent=2),encoding='utf8')
    return '/renders/'+dest.name

def work(job,p,kind):
    def report(label,percent): jobs[job]=dict(label=label,percent=percent)
    try:
        if kind=='render':
            audio,timeline,plan=(script_direct if workflow(p)=='script' else direct)(p,report,job)
        else:
            a,timeline=synth(p,report)
            audio=DATA/(job+'.wav')
            sf.write(audio,np.tanh(a),24000)
        result=dict(audio='/audio/'+audio.name,timeline=timeline)
        if kind=='render':
            result['video']=encode(job,p,timeline,audio,report,plan)
            result['log']='/renders/'+job+'-production.json'; result['qa']=getattr(encode,'qa',None)
        jobs[job]=dict(label='Ready',percent=100,**result)
    except Exception as e:
        import traceback
        traceback.print_exc()
        jobs[job]=dict(error=str(e)[:400] or type(e).__name__)
    finally: lock.release()

class Handler(BaseHTTPRequestHandler):
    def log_message(self,*args): pass
    def reply(self,data,status=200,mime='application/json'):
        if mime=='application/json': data=json.dumps(data).encode()
        self.send_response(status)
        self.send_header('Content-Type',mime)
        self.send_header('Content-Length',str(len(data)))
        self.send_header('Cache-Control','no-store')
        self.send_header('X-Content-Type-Options','nosniff')
        self.end_headers()
        self.wfile.write(data)
    def allowed(self):
        return self.headers.get('Host')==URL.split('//')[1] and self.headers.get('Origin',URL)==URL
    def do_GET(self):
        if not self.allowed(): return self.send_error(403)
        path=urlsplit(self.path).path
        if path=='/winter.json': return self.reply(json.loads((ROOT/'winter.json').read_text(encoding='utf-8-sig')))
        if path=='/demo.json': return self.reply(json.loads((ROOT/'demo.json').read_text(encoding='utf-8-sig')))
        if re.fullmatch(r'/templates/(mechanism/[a-z-]+|starter/[a-z-]+)\.json',path):
            f=ROOT/path[1:]
            if f.is_file(): return self.reply(json.loads(f.read_text(encoding='utf-8-sig')))
            return self.send_error(404)
        if path=='/options': return self.reply(dict(version="6.1",voices=voices,choices=choices,modes=modes,props=library["prop"],voiceEngines=list(ENGINES),voiceEngineDefault="kokoro",nanoAvailable=nano_available()))
        if path.startswith('/job/'): return self.reply(jobs.get(path[5:],dict(error='Job expired')))
        if path=='/queue': return self.reply(dict(running=lock.locked(),jobs=[dict(id=k,label=v.get('label','Error' if 'error' in v else ''),percent=v.get('percent',0),error=v.get('error'),video=v.get('video'),qa_passed=(v.get('qa') or {}).get('passed')) for k,v in list(jobs.items())[-10:]]))
        if path=='/history': return self.reply(['/renders/'+f.name for f in sorted(OUT.glob('*.mp4'),key=lambda x:x.stat().st_mtime,reverse=True)])
        if path=='/': path='/index.html'
        file=None
        if path in ['/index.html','/style.css','/app.js','/film.js','/render.html']: file=WEB/path[1:]
        elif path=='/inter.woff2': file=SOURCE/'public/inter.woff2'
        elif re.fullmatch(r'/audio/[a-f0-9]{12}\.wav',path): file=DATA/path[7:]
        elif re.fullmatch(r'/renders/[a-zA-Z0-9_-]+\.(mp4|json)',path): file=OUT/path[9:]
        if not file or not file.is_file(): return self.send_error(404)
        mime={'.js':'text/javascript','.html':'text/html; charset=utf-8','.css':'text/css','.woff2':'font/woff2','.mp4':'video/mp4','.wav':'audio/wav','.json':'application/octet-stream'}[file.suffix]
        self.send_response(200)
        self.send_header('Content-Type',mime)
        self.send_header('Content-Length',str(file.stat().st_size))
        self.send_header('X-Content-Type-Options','nosniff')
        self.end_headers()
        with file.open('rb') as handle:
            shutil.copyfileobj(handle,self.wfile)
    def do_POST(self):
        if not self.allowed() or self.headers.get('Content-Type')!='application/json': return self.send_error(403)
        kind=self.path[1:]
        if kind not in ['preview','render','hooks']: return self.send_error(404)
        try:
            n=int(self.headers['Content-Length'])
            if not 0<n<=500000: raise ValueError('Invalid project size')
            p=validate(json.loads(self.rfile.read(n)))
            if kind=='hooks': return self.reply(prepare(p))
        except Exception as e: return self.reply(dict(error=str(e)),400)
        if not lock.acquire(False): return self.reply(dict(error='A job is already running. Try again when it finishes.'),409)
        job=uuid.uuid4().hex[:12]
        jobs[job]=dict(label='Starting',percent=1)
        threading.Thread(target=work,args=(job,p,kind),daemon=True).start()
        self.reply(dict(job=job))

if __name__=='__main__':
    parser=argparse.ArgumentParser()
    parser.add_argument('--port',type=int,default=7864)
    parser.add_argument('--open',action='store_true')
    parser.add_argument('--render',type=Path)
    parser.add_argument('--mode',choices=modes)
    parser.add_argument('--voice-engine',choices=ENGINES,help='kokoro default; qwen optional/heavy with Kokoro fallback')
    args=parser.parse_args()
    server=ThreadingHTTPServer(('127.0.0.1',0 if args.render else args.port),Handler)
    URL='http://127.0.0.1:'+str(server.server_port)
    # esbuild's bin can be a native executable on Linux, not JavaScript.
    subprocess.run(['node','-e','require(process.argv[1]).buildSync({entryPoints:["film.ts"],bundle:true,minify:true,outfile:"web/film.js"})',
                    str(SOURCE/'node_modules/esbuild')],cwd=ROOT,check=True)
    print(URL,flush=True)
    if args.render:
        threading.Thread(target=server.serve_forever,daemon=True).start()
        job=uuid.uuid4().hex[:12]
        lock.acquire()
        project=json.loads(args.render.read_text(encoding='utf-8-sig'))
        if args.mode: project['mode']=args.mode
        if args.voice_engine: project['voiceEngine']=args.voice_engine
        work(job,validate(project),'render')
        if 'error' in jobs[job]: raise SystemExit(jobs[job]['error'])
        print(OUT/Path(jobs[job]['video']).name)
    else:
        if args.open: webbrowser.open(URL)
        server.serve_forever()


