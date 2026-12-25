import sys,os,json
from pathlib import Path
os.chdir(Path(__file__).parent)
sys.path.insert(0,'..')
from reel_gate import process_voice,master,measure
from kokoro_onnx import Kokoro
import numpy as np, soundfile as sf
r=24000
k=Kokoro('../data/timed.onnx','../../models/voices-v1.0.bin')
parts=[]
for i,s in enumerate(['India built an air conditioner.','With stairs.']):
 a,sr=k.create(s,voice='am_michael',speed=.94,lang='en-us')
 idx=np.flatnonzero(abs(a)>.008)
 a=a[max(0,idx[0]-290):idx[-1]+420]
 a=a*.13/np.sqrt(np.mean(a**2))
 parts.append(a)
print([len(a)/r for a in parts])
pause=min(.32,2.995-sum(map(len,parts))/r)
print('pause',pause)
if pause<.16:sys.exit('Check timing')
v=process_voice(np.r_[parts[0],np.zeros(round(pause*r)),parts[1]])
sf.write('voice.wav',v,r)
Path('timing.json').write_text(json.dumps([len(parts[0])/r,len(parts[0])/r+pause,len(v)/r]))
# A quiet wind-to-water transition provides a sense of descent under the grey model.
t=np.arange(8*r)/r
rng=np.random.default_rng(351)
f=np.fft.rfftfreq(len(t),1/r)
def band(lo,hi):
 y=np.fft.irfft(np.fft.rfft(rng.normal(size=len(t)))*np.minimum(1,(f/lo)**2)/(1+(f/hi)**4))
 return y/y.std()
wind=band(160,740)*(.004+.025*np.exp(-((t-3.96)/.91)**2))
air=band(1300,3700)*(.001+.003*np.clip(t-4,0,1))
bed=wind+air+band(44,112)*.011*np.exp(-((t-4.2)/1.9)**2)
for t0 in (5.56,6.48,6.77,7.32):
 q=np.maximum(0,t-t0)
 bed+=.046*np.exp(-26*q)*np.sin(2*np.pi*rng.uniform(460,830)*(q+2.7*q*q))
bed*=np.minimum(1,(8-t)*4)
bed[:len(v)]+=v
sf.write('mix-raw.wav',bed,r,subtype='FLOAT')
master('mix-raw.wav','mix.wav',peak=-1.8)
print(measure('mix.wav'))

