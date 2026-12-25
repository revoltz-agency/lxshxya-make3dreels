"""Run from anywhere using the workspace venv. Existing final movies are protected."""
import argparse, os, subprocess, sys
from pathlib import Path
os.chdir(Path(__file__).resolve().parent)
p=argparse.ArgumentParser()
p.add_argument('--finish-only',action='store_true',help='Reuse existing picture and mix')
p.add_argument('--name',default='Lighthouse-Atlantic')
p.add_argument('--voice',default='am_michael')
args=p.parse_args()
out=Path('out')
out.mkdir(exist_ok=True)
dest=out/(args.name+'.mp4')
if dest.exists(): p.error('Choose another --name to preserve this render')
def run(*cmd): subprocess.run(cmd,check=True)
picture=out/'Atlantic-picture.mp4'
if not args.finish_only:
    os.environ.setdefault('BROWSER_EXE','C:/Program Files/Google/Chrome/Application/chrome.exe')
    os.environ['KOKORO_VOICE']=args.voice
    os.environ['PYTHONIOENCODING']='utf-8'
    run(sys.executable,'voice/time_take.py')
    run(sys.executable,'tools/coast_mix.py')
    for check in ['cam_check','overlap_check']:
        run('node','tools/run-ts.mjs','tools/'+check+'.ts')
    run('node','tools/facecheck.mjs')
    run('node','node_modules/@remotion/cli/remotion-cli.js','render','src/index.ts','Film',str(picture),'--muted','--browser-executable='+os.environ['BROWSER_EXE'],'--crf=17','--concurrency=3','--overwrite')
run('ffmpeg','-v','error','-n','-i',str(picture),'-i','public/mix.wav','-map','0:v','-map','1:a','-c:v','copy','-c:a','aac','-b:a','256k','-movflags','+faststart','-metadata','artist=Lakshya Gupta (@lxshxya)','-metadata','title=The Lighthouse in Pyjamas | Atlantic','-metadata','copyright=© 2026 Lakshya Gupta. Original contributions to this edition.',str(dest))
print(dest)
