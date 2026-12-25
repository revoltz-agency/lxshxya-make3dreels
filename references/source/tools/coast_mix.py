"""Run from the film directory after generating timed.wav and words.json."""
import json, subprocess
from pathlib import Path
import numpy as np
import soundfile as sf

w=json.loads(Path("src/words.json").read_text())
R=24000
N=round((w[-1]["e"]+.6)*30)*(R//30)
t=np.arange(N)/R
rng=np.random.default_rng(216)
def at(i): return w[i]["s"]
def noise(n,low,high):
    hz=np.fft.rfftfreq(n,1/R)
    a=np.fft.rfft(rng.standard_normal(n))
    a*=np.minimum(1,(hz/low)**2)/(1+(hz/high)**4)
    x=np.fft.irfft(a,n)
    return x/x.std()

def add(track,start,x,pan=0):
    i=round(start*R)
    x=x[:N-i]
    track[i:i+len(x)]+=x[:,None]*np.sqrt([1-pan,1+pan])

def norm(x):
    return x/np.sqrt(np.mean(x*x))
def blank(): return np.zeros((N,2))
sea,fx,score=blank(),blank(),blank()
for channel in range(2):
    swell=.54+.29*np.cos(t*1.8+channel*.38)+.13*np.sin(3*t)
    sea[:,channel]=noise(N,110,680)*swell+.18*noise(N,800,4400)*swell**2
# Water on the oar, followed by droplets.
for start in [.48,2.18,at(42)+.13]:
    u=np.arange(R)/R
    add(fx,start,noise(R,320,3700)*(1-np.exp(-35*u))*np.exp(-5*u),-.36)
    for _ in range(14):
        f=rng.uniform(420,1200)
        add(fx,start+rng.uniform(.04,.44),.38*np.sin(2*np.pi*f*(u+u*u*3))*np.exp(-64*u),rng.uniform(-.65,.3))
# Air through the cuts and a pair of short cloth rubs.
for i in [8,17,25,30,36]:
    u=np.arange(int(.42*R))/R
    add(fx,at(i)-.29,.43*noise(len(u),200,950)*np.sin(np.pi*u/.42)**3,.32)
for start in [at(15)+.39,at(20)+.22,at(20)+.77]:
    u=np.arange(int(.22*R))/R
    add(fx,start,.19*noise(len(u),1300,5800)*np.sin(np.pi*u/.22)**2,.2)
# Plucked wood and bell partials, following the three comparisons and their answer.
def note(start,midi,level,pan):
    u=np.arange(R*2)/R
    a=2*np.pi*440*2**((midi-69)/12)*u
    x=(np.sin(a)+.33*np.sin(2*a)*np.exp(-5*u)+.15*np.sin(4.02*a)*np.exp(-9*u))
    add(score,start,level*x*(1-np.exp(-240*u))*np.exp(-3.8*u),pan)
for i,chord in [(0,[50,57]),(3,[62]),(5,[66]),(7,[69]),(9,[47,54]),(15,[71,76]),(20,[45,64]),(24,[57]),(25,[47,54]),(29,[62]),(30,[43,59]),(35,[67,74]),(37,[45,64]),(41,[50,57]),(45,[62,66,69,74])]:
    for j,m in enumerate(chord):
        note(at(i)+j*.073,m,.82 if m<65 else .53,(-1)**j*.31)
a,r=sf.read('voice/timed.wav')
assert r==R and len(a)<=N and len(w)==46
voice=norm(np.pad(a,(0,N-len(a))))*.133
activity=np.zeros(N)
for word in w:
    activity=np.maximum(activity,np.clip(np.minimum((t-word['s']+.09)/.09,(word['e']+.24-t)/.24),0,1))
fade=np.minimum(1,np.minimum(t/.06,(N/R-t)/.36))
folder=Path('voice/stems')
folder.mkdir(exist_ok=True)
mix=np.repeat(voice[:,None],2,axis=1)
for name,track,level in [('surf',sea,.011),('foley',fx,.011),('score',score,.024)]:
    stem=norm(track)*level*(fade*(1-.53*activity))[:,None]
    sf.write(folder/(name+'.wav'),stem,R,subtype='FLOAT')
    mix+=stem
sf.write(folder/'master.wav',mix,R,subtype='FLOAT')
subprocess.run(['ffmpeg','-y','-v','error','-i',str(folder/'master.wav'),'-af','loudnorm=I=-16:TP=-1.8:LRA=7','-ar','48000','public/mix.wav'],check=True)
