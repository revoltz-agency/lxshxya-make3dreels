from pathlib import Path
import numpy as np, soundfile as sf, subprocess,json
from kokoro_onnx import Kokoro
R=24000
rng=np.random.default_rng(485)
segments=[
(0,2,"Rain started falling upward. Only one boy noticed."),
(2,4.5,"Then every umbrella flipped inside out."),
(4.5,7,"People stared at their hands."),
(7,9.5,"The whole river lifted off its bed,"),
(9.5,12,"filling the clouds from underneath."),
(12,14.5,"But one drop stayed behind."),
(14.5,17,"It glowed like a tiny sun."),
(17,19.5,"When he moved, it moved."),
(19.5,22,"When he stopped, it waited."),
(22,24.5,"It led him to the clock tower."),
(24.5,27,"The door was locked."),
(27,30,"The drop slipped into the keyhole."),
(30,32.5,"Inside, time was running backward."),
(32.5,35,"The rain wasn't going up."),
(35,37,"It was going back.")]
Path('script.json').write_text(json.dumps(segments,indent=2))
voice=np.zeros(R*40)
engine=None
for i,(a,b,line) in enumerate(segments):
 f=Path(f'line{i}.wav')
 if not f.exists():
  if engine is None: engine=Kokoro('../data/timed.onnx','../../models/voices-v1.0.bin')
  clip,sr=engine.create(line,voice='am_fenrir',speed=1.35 if i==0 else 1.08,lang='en-us')
  sf.write(f,clip,sr)
 clip,sr=sf.read(f);assert sr==R
 active=np.flatnonzero(abs(clip)>.008)
 clip=clip[max(0,active[0]-840):active[-1]+1520]
 rate=max(1,len(clip)/R/(b-a-.09))
 if rate>1:
  clip=np.frombuffer(subprocess.run(['ffmpeg','-loglevel','error','-f','f32le','-ar',str(R),'-i','-','-af',f'atempo={rate}','-f','f32le','-'],input=clip.astype('f').tobytes(),stdout=subprocess.PIPE,check=True).stdout,'f')
 print(i,round(len(clip)/R,2),round(rate,2),flush=True)
 clip=clip[:int((b-a-.02)*R)]
 clip=clip*.132/np.sqrt(np.mean(clip**2))
 clip[-300:]*=np.linspace(1,0,300)
 j=round((a+.02)*R);voice[j:j+len(clip)]=clip
from score import score
mix=score()
mix+=voice[:,None]
mix[-9000:]*=np.linspace(1,0,9000)[:,None]
sf.write('master.wav',mix,R,subtype='FLOAT')
subprocess.run(['ffmpeg','-y','-v','error','-i','master.wav','-af','loudnorm=I=-15:TP=-1.6:LRA=8','-ar','48000','mix.wav'],check=True)
