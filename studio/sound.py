"""Offline Kokoro takes. Store exact scene boundaries and phoneme times."""
import hashlib, itertools, json
from pathlib import Path

ROOT=Path(__file__).resolve().parent
DATA=ROOT/'data'
MODELS=ROOT.parent/'models'
engine=None

def synth(project, report):
    global engine
    import numpy as np, soundfile as sf
    import onnx
    from kokoro_onnx import Kokoro
    model=DATA/'timed.onnx'
    if engine is None:
        report('Loading Kokoro', 2)
        if not model.exists():
            m=onnx.load(MODELS/'kokoro-v1.0.onnx')
            m.graph.node.append(onnx.helper.make_node('Identity',['/encoder/Clip_output_0'],['duration']))
            m.graph.output.append(onnx.helper.make_tensor_value_info('duration',onnx.TensorProto.FLOAT,None))
            tmp=DATA/'building.onnx'
            onnx.save(m,tmp)
            tmp.replace(model)
            del m
        engine=Kokoro(str(model),str(MODELS/'voices-v1.0.bin'))
    voice=project['voice']
    lang='en-gb' if voice.startswith('b') else 'en-us'
    parts=[]
    timeline=[]
    R=24000
    for i,s in enumerate(project['scenes']):
        report('Narrating scene '+str(i+1),4+int(22*i/len(project['scenes'])))
        text=' '.join(s['text'].split())
        key=hashlib.sha256(json.dumps([voice,project['speed'],text]).encode()).hexdigest()
        wav=DATA/(key+'.wav')
        meta=wav.with_suffix('.json')
        if wav.exists() and meta.exists():
            audio,r=sf.read(wav)
            timing=json.loads(meta.read_text())
        else:
            audio,r,phones=engine.create_timed(text,voice,lang=lang,speed=project['speed'],sentence_pause=.15,clause_pause=.04)
            groups=[list(g) for space,g in itertools.groupby(phones,key=lambda x:x.phoneme.isspace()) if not space]
            if not groups or r!=R: raise ValueError('No speech in scene '+str(i+1))
            tokens=text.split()
            # Numbers can expand to multiple spoken words. Match boundaries using
            # independent phoneme counts, falling back to weighted text positions.
            sizes=[1]*len(tokens)
            if len(tokens)!=len(groups):
                sizes=[len(engine.tokenizer.phonemize(x,lang).split()) for x in tokens]
                if sum(sizes)!=len(groups): sizes=[len(x) for x in tokens]
            edges=np.interp(np.cumsum([0]+sizes)*len(groups)/max(1,sum(sizes)),np.arange(len(groups)+1),[g[0].start for g in groups]+[groups[-1][-1].end])
            timing=dict(words=[[x,float(a),float(b)] for x,a,b in zip(tokens,edges,edges[1:])],
                        phones=[[x.phoneme,float(x.start),float(x.end)] for x in phones],
                        approximate=len(tokens)!=len(groups))
            sf.write(wav,audio,R,subtype='FLOAT')
            meta.write_text(json.dumps(timing))
        n=((len(audio)+int(.34*R)+799)//800)*800
        audio=np.pad(audio,(0,n-len(audio)))
        parts.append(audio)
        timeline.append(dict(**timing,duration=n/R))
    a=np.concatenate(parts)
    a=.13*a/max(.001,np.sqrt(np.mean(a*a)))
    if project['music']:
        background=np.zeros(len(a))
        offset=0
        for j,part in enumerate(parts):
            for k,start in enumerate(range(offset,offset+len(part)-3600,16800)):
                u=np.arange(min(R*2,len(a)-start))/R
                midi=[[50,57,62,66],[47,54,59,62],[43,50,59,62],[45,52,57,64]][j%4][k%4]
                phase=2*np.pi*440*2**((midi-69)/12)*u
                background[start:start+len(u)]+=(np.sin(phase)+.24*np.sin(phase*2.01))*np.exp(-2.7*u)*(1-np.exp(-100*u))
            offset+=len(part)
        env=np.sqrt(np.mean(a.reshape(-1,800)**2,axis=1))
        duck=np.interp(np.arange(len(a)),np.arange(len(env))*800,np.clip(1-env*4,.36,1))
        a+=.058*background*duck
    a[-7200:]*=np.linspace(1,0,7200)
    return a,timeline

