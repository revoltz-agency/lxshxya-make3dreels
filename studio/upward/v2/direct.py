from pathlib import Path
import sys, os, hashlib
HERE=Path(__file__).resolve().parent
os.chdir(HERE)
sys.path[:0]=[str(HERE.parent),str(HERE.parents[1])]
from reel_gate import *
from score import score
from kokoro_onnx import Kokoro
R=24000
base=OUT/'Rain-Fell-Upward-v2'
series=read(ROOT/'series.json')
p=read('episode.json')
cuts=p['shots']
candidates,best=hooks(p)
pacing(cuts,p['twist'],p['beats'])
require(p['ending'] in ('cliffhanger','loop') and cuts[-1]-cuts[-2]<=3,'Invalid ending')
require(cuts[-1]==40 and cuts[12]==30 and cuts[-2]==37,'Retiming requires a new stage map')
p['lines'][0]=best['text']
narrator=series['narrator']
pause=series['pauseSeconds']
save(str(base)+'-hooks.json',dict(candidates=candidates,selected=best))
print(best,flush=True)
engine=None
def take(phrase):
    global engine
    cache=HERE/(hashlib.sha256(json.dumps([narrator,phrase]).encode()).hexdigest()[:18]+'.wav')
    if not cache.exists():
        if engine is None: engine=Kokoro(str(ROOT/'data/timed.onnx'),str(ROOT.parent/'models/voices-v1.0.bin'))
        a,r=engine.create(phrase,voice=narrator['voice'],speed=narrator['speed'],lang='en-us')
        require(r==R,'Wrong sample rate')
        ind=np.flatnonzero(abs(a)>.006)
        a=a[max(0,ind[0]-460):ind[-1]+550]
        sf.write(cache,a,R,subtype='FLOAT')
    clip=sf.read(cache)[0]
    return clip*.13/max(.001,np.mean(clip**2)**.5)

def compose():
    v=np.zeros(R*40)
    phrases=[];spans=[];shot_ids=[]
    for i,line in enumerate(p['lines']):
        pieces=best['clauses'] if not i else split_lines(line)
        audio=[take(x) for x in pieces]
        gap=round(R*(pause['hook'] if i==0 else .11))
        length=sum(map(len,audio))+gap*(len(pieces)-1)
        start=round(R*cuts[i])
        if i==11 or i==13:
            delay=pause['twist' if i==11 else 'final']
            start=round(R*(cuts[i+1]-delay))-length
        print(i,line,round(start/R,3),round((start+length)/R,3),flush=True)
        require(start>=round(R*cuts[i]) and start+length<=round(R*cuts[i+1]),'Shorten scene '+str(i+1))
        for phrase,x in zip(pieces,audio):
            require(len(phrase.split())<=12,'Long line')
            phrases.append(phrase);shot_ids.append(i)
            spans.append([start/R,(start+len(x))/R])
            v[start:start+len(x)]=x
            start+=len(x)+gap
    require(spans[1][1]<=2.5,'Hook exceeds 2.5s')
    voice=process_voice(v)
    sf.write('voice.wav',voice,R,subtype='FLOAT')
    words=recognize('voice.wav')
    save('whisper.json',words)
    aligned,missing=align(phrases,spans,words)
    print('Estimated:',missing,flush=True)
    for w in aligned:w[3]=shot_ids[w[3]]
    chunks=[]
    for i in range(len(p['lines'])):
        line=[w for w in aligned if w[3]==i]
        for j in range(0,len(line),5 if i else 3):
            chunks.append(line[j:j+(5 if i else 3)])
    plan=dict(series=series,episode=p,words=aligned,chunks=chunks,interpolated=missing,
              hookScores=candidates,winner=best,spans=spans,phrases=phrases)
    save('plan.json',plan)
    save(str(base)+'-timings.json',plan)
    bed=score()
    mix=voice[:,None]+bed*duck(len(v),spans)[:,None]
    mix[-9000:]*=np.linspace(1,0,9000)[:,None]
    sf.write('unmastered.wav',mix,R,subtype='FLOAT')
    master('unmastered.wav','mix.wav')
    print(measure('mix.wav'))
if __name__=='__main__':compose()
