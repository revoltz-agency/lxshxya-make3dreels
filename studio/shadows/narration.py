import sys
sys.path.insert(0,'..')
from reel_gate import *
from kokoro_onnx import Kokoro
r=24000
lines=['In this town, shadows grow hungry at sunset.','First, the bakery sign.','Then the mayor’s hat.','And his car.']
start=[0,2.5,4.3,6.1,8]
duration=int(sys.argv[1])
assert duration in (55,95)
beats=[l.lstrip('+').split('|') for l in Path('story.txt').read_text(encoding='utf-8-sig').splitlines() if duration==95 or not l.startswith('+')]
names=['hook','sign','hat','car']+[x[0] for x in beats]
lines.extend(x[1] for x in beats)
turn=names.index('reveal')
start=start[:-1]+[8+2.5*i for i in range(turn-4)]+[round(f)/30 for f in np.linspace(30*(8+2.5*(turn-4)),30*(duration-3),len(names)-turn)]+[duration]
prefix=str(duration)
save(prefix+'-shots.json',list(zip(names,start,start[1:])))
mix=np.zeros(duration*r);spans=[];k=None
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
path=prefix+'-voice.wav'
sf.write(path,voice,r,subtype='FLOAT')
words,missing=align(lines,spans,recognize(path))
print('interpolated',missing)
save(prefix+'-words.json',words)
save(prefix+'-spans.json',spans)
