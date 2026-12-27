"""Local narration with Kokoro as the default and fallback."""
import hashlib, itertools, json, os, sys
from pathlib import Path

ROOT=Path(__file__).resolve().parent
DATA=ROOT/'data'
MODELS=ROOT.parent/'models'
engine=None
if str(ROOT.parent) not in sys.path:
    sys.path.append(str(ROOT.parent))

def synth(project, report):
    from voice_config import resolve_engine
    selected = resolve_engine(project)
    if selected == "nano":
        from voice.nano_tts import controls, takes
        from reel_gate import recognize, align
        import soundfile as sf
        lines = [controls(scene, project["speed"]) for scene in project["scenes"]]
        report("Loading Nano (optional offline engine)", 2)
        paths = takes(lines)
        aligned_takes = []
        for i, (path, (text, _, _)) in enumerate(zip(paths,lines)):
            report(f"Aligning Nano scene {i + 1}", 8 + int(16 * i / len(lines)))
            meta = path.with_suffix(".timing-v1.json")
            if meta.is_file():
                timing = json.loads(meta.read_text())
            else:
                detected = recognize(path)
                if not detected:
                    raise ValueError("Nano produced no recognizable words. Revise the line or choose Kokoro.")
                words, missing = align([text], [(0., sf.info(path).duration)], detected)
                if missing:
                    raise ValueError("Nano narration missed words. Revise the line or choose Kokoro.")
                words = [row[:3] for row in words]
                phones = [[c, a+i*(b-a)/len(w), a+(i+1)*(b-a)/len(w)]
                          for w,a,b in words for i,c in enumerate(w.lower())]
                timing = dict(words=words, phones=phones, approximate=True)
                temp = meta.with_suffix(".tmp")
                temp.write_text(json.dumps(timing)); temp.replace(meta)
            aligned_takes.append((path, timing))
        return _synth(project, report, aligned_takes)
    if selected == "qwen":
        try:
            from voice.qwen_tts import emotion, takes
            scenes = project["scenes"]
            lines = [(" ".join(s["text"].split()), emotion(i, len(scenes)), project["speed"])
                     for i, s in enumerate(scenes)]
            report("Loading Qwen", 2)
            return _synth(project, report, takes(lines))
        except Exception as exc:
            report(f"Qwen unavailable ({type(exc).__name__}), using Kokoro", 2)
    return _synth(project, report)


def _synth(project, report, qwen=None):
    global engine
    import numpy as np, soundfile as sf
    model=DATA/'timed.onnx'
    if qwen is None and engine is None:
        import onnx
        from kokoro_onnx import Kokoro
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
        if qwen is not None:
            from reel_gate import ff
            path, timing = qwen[i]
            audio = np.frombuffer(ff(["-i", path, "-ar", R, "-f", "f32le", "-"]).stdout, "<f4")
        elif wav.exists() and meta.exists():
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
        background=score_bed(parts)
        env=np.sqrt(np.mean(a.reshape(-1,800)**2,axis=1))
        duck=np.interp(np.arange(len(a)),np.arange(len(env))*800,np.clip(1-env*4,.36,1))
        a+=.058*background*duck
    a[-7200:]*=np.linspace(1,0,7200)
    return a,timeline



def score_bed(parts):
    import numpy as np
    R=24000
    background=np.zeros(sum(map(len, parts)))
    offset=0
    for j,part in enumerate(parts):
        for k,start in enumerate(range(offset,offset+len(part)-3600,16800)):
            u=np.arange(min(R*2,len(background)-start))/R
            midi=[[50,57,62,66],[47,54,59,62],[43,50,59,62],[45,52,57,64]][j%4][k%4]
            phase=2*np.pi*440*2**((midi-69)/12)*u
            background[start:start+len(u)]+=(np.sin(phase)+.24*np.sin(phase*2.01))*np.exp(-2.7*u)*(1-np.exp(-100*u))
        offset+=len(part)
    return background
