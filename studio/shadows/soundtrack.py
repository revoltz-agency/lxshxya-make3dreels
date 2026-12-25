import sys
sys.path.insert(0,'..')
from reel_gate import *
p=sys.argv[1]
r=24000
voice,_=sf.read(p+'-voice.wav')
spans=json.loads(Path(p+'-spans.json').read_text())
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
score=clip('music-95s-e40379edc82a.wav').copy()
if p=='55':
    def splice(a,b):
        w=r//2
        f=np.linspace(0,1,w)
        return np.r_[a[:-w],a[-w:]*(1-f)+b[:w]*f,b[w:]]
    score=splice(splice(score[:35*r],score[62*r+r//2:73*r]),score[84*r+r//2:])
    score=score[:len(voice)]
fx=clip('music-10s-347287db3b81.wav')
for name,s,e in json.loads(Path(p+'-shots.json').read_text())[4:]:
    if name in ('rules','board','refuse','more','toe'):cue(fx[2*r:3*r],s,.35)
    if name in ('bread','roll','lamp','bulb','gulp'):cue(foley[int(4.52*r):int(5.43*r)],s+1.41,.46)
    if name in ('clock','point','vote'):cue(foley[:r*2],s,.29)
    if name in ('dark','reveal','sleep','fade'):cue(fx[4*r:6*r],s,.35,.92)
    if name in ('beam','charge','shield','crack','glow'):cue(fx[6*r:9*r],s,.24)
    if name in ('boy','hide','offer','guard','watch','spark','choice'):cue(fx[:2*r],s,.24,1.4)
score*=.086/np.sqrt(np.mean(score**2))
score[-r:]*=np.linspace(1,0,r)
a=voice+(bed+score)*duck(len(voice),spans)
sf.write(p+'-raw.wav',a,r,subtype='FLOAT')
master(p+'-raw.wav',p+'-mix.wav',-2.1)

