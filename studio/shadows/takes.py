import sys
sys.path.insert(0,'..')
from reel_gate import *
from kokoro_onnx import Kokoro
r=24000
lines=['In this town, shadows grow hungry at sunset.','First, the bakery sign.','Then the mayor’s hat.','And his car.']
start=[0,2.5,4.3,6.1,8]
mix=np.zeros(8*r);spans=[];k=None
for i,line in enumerate(lines):
    f=Path('am_michael-'+hashlib.sha256(line.encode()).hexdigest()[:10]+'.wav')
    if not f.exists():
        if k is None:k=Kokoro('../data/timed.onnx','../../models/voices-v1.0.bin')
        a,sr=k.create(line,voice='am_michael',speed=1,lang='en-us')
        sf.write(f,a,sr,subtype='FLOAT')
    a,sr=sf.read(f)
    assert sr==r
    active=np.flatnonzero(abs(a)>.008);a=a[max(0,active[0]-500):active[-1]+650]
    ratio=max(1,len(a)/r/(start[i+1]-start[i]-.085))
    if ratio>1:
        a=np.frombuffer(ff(['-f','f32le','-ar',r,'-i','-','-af',f'atempo={ratio}','-f','f32le','-'],a.astype('f').tobytes()).stdout,'f')
    print(i,len(a)/r,ratio,flush=True)
    assert len(a)/r<=start[i+1]-start[i]
    j=round(start[i]*r)
    mix[j:j+len(a)]=a*.13/np.mean(a*a)**.5
    spans.append((start[i],start[i]+len(a)/r))
voice=process_voice(mix)
sf.write('voice.wav',voice,r,subtype='FLOAT')
if not Path('words.json').exists():
    words,missing=align(lines,spans,recognize('voice.wav'))
    print(missing)
    save('words.json',words)
def clip(file):
    return np.frombuffer(ff(['-i',file,'-ar',r,'-ac',1,'-f','f32le','-']).stdout,'f')
foley=clip('music-8s-d8fd9394e74d.wav')
buzz=clip('music-2s-c48b0282fcaf.wav')
bed=np.zeros_like(voice)
def cue(x,start,peak,speed=1):
    hit=np.interp(np.arange(0,len(x),speed),np.arange(len(x)),x)
    j=int(start*r)
    hit=hit[:len(bed)-j]
    hit[-240:]*=np.linspace(1,0,240)
    bed[j:j+len(hit)]+=hit*peak/max(abs(hit))
cue(foley[:r*4],0,.36)
for t in [.23,.84,1.21]:cue(buzz[6000:11700],t,.245)
for t,pitch in zip([1.47,3.48,5.21,6.99],[1.1,.96,1.25,.87]):
    cue(foley[int(4.52*r):int(5.43*r)],t-.13,.64,pitch)
cue(foley[6*r:],1.71,.24)
cue(foley[6*r:],5.52,.18,1.19)
a=voice+bed*duck(len(voice),spans)
sf.write('raw.wav',a,r,subtype='FLOAT')
master('raw.wav','mix.wav',-1.85)
y,s=sf.read('mix.wav')
sf.write('mix.wav',np.clip(y*1.17,-.79,.79),s)
print(measure('mix.wav')['input_i'])


