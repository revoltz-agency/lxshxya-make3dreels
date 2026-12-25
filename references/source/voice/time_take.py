import os,onnx,json,soundfile as sf,itertools
from kokoro_onnx import Kokoro
from pathlib import Path
m=onnx.load('../../models/kokoro-v1.0.onnx')
m.graph.node.append(onnx.helper.make_node('Identity',['/encoder/Clip_output_0'],['duration']))
m.graph.output.append(onnx.helper.make_tensor_value_info('duration',onnx.TensorProto.FLOAT,None))
onnx.save(m,'out/timed.onnx')
del m
k=Kokoro('out/timed.onnx','../../models/voices-v1.0.bin')
script=Path('voice/script.txt').read_text(encoding='utf-8-sig').strip()
a,r,t=k.create_timed(script,os.getenv('KOKORO_VOICE','am_michael'),sentence_pause=0,clause_pause=0)
del k; Path('out/timed.onnx').unlink()
groups=[list(g) for sep,g in itertools.groupby(t,key=lambda x:x.phoneme==' ') if not sep]
print(len(a)/r,len(groups),len(script.split()))
print([(round(g[0].start,2),''.join(x.phoneme for x in g)) for g in groups])
Path('voice/phones.json').write_text(json.dumps([[x.phoneme,x.start,x.end] for x in t]))
words=[dict(w=w,s=round(g[0].start,3),e=round(next(x.end for x in reversed(g) if x.phoneme not in '.,?'),3)) for w,g in zip(script.split(),groups,strict=True)]
assert len(words)==46 and all(x['s']<x['e'] for x in words), 'Check lighthouse script timing'
sf.write('voice/timed.wav',a,r)
Path('src/words.json').write_text(json.dumps(words))

