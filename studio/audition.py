from pathlib import Path
import numpy as np, soundfile as sf
from kokoro_onnx import Kokoro
root=Path(__file__).parent
engine=Kokoro(str(root/'data/timed.onnx'),str(root.parent/'models/voices-v1.0.bin'))
out=root/'renders/Rain-v2-voice'
out.mkdir(exist_ok=True)
for voice in ('am_michael','am_fenrir'):
    for speed in (.92,.95,1.0):
        clips=[]
        for phrase in ('Rain fell upward.', 'Nobody believed him.'):
            a,r=engine.create(phrase,voice=voice,speed=speed,lang='en-us')
            ind=np.where(abs(a)>.006)[0]
            a=a[max(0,ind[0]-460):ind[-1]+550]
            clips.append(a*.14/np.mean(a**2)**.5)
        a=np.concatenate([clips[0],np.zeros(6000),clips[1]])
        sf.write(out/f'{voice}-{speed:.2f}.wav',np.tanh(a),r)
        print(voice,speed,len(a)/r,flush=True)
