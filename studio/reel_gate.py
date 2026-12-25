"""Shared V6.1 planning, local audio alignment and delivery checks."""
from pathlib import Path
import re, subprocess, json, hashlib, difflib, math
import numpy as np
import soundfile as sf
ROOT=Path(__file__).resolve().parent
OUT=ROOT/'renders'
def read(f):return json.loads(Path(f).read_text(encoding='utf-8-sig'))
def save(f,x):Path(f).write_text(json.dumps(x,indent=2,ensure_ascii=False),encoding='utf8')
def require(ok,msg):
    if not ok: raise ValueError('V6.1 hold: '+msg)
def normalize(s):return re.sub('[^a-z0-9]','',s.lower())
def split_lines(s):
    # Break at punctuation and conjunctions before a last-resort sentence break.
    out=[]
    for part in re.split(r'(?<=[.!?])\s+',s.strip()):
        w=part.split()
        while len(w)>12:
            k=next((j for j in range(12,4,-1) if w[j-1][-1] in ',;:' or w[j].lower() in ('then','and','but','so','yet')),10)
            out.append(' '.join(w[:k]).rstrip(',;:')+'.')
            w=w[k:];w[0]=w[0][0].upper()+w[0][1:]
        if w:out.append(' '.join(w))
    return out

def hooks(p):
    # Scores reward immediacy, concrete reversals, visible social cost and brevity.
    a,b,c,d=[p[k].strip().rstrip(' .!?')+'.' for k in ('premise','strange','stakes','alternative')]
    candidates=[(a,c),(c,b),(d,a),(b,d),(c,a)]
    results=[]
    for first,second in candidates:
        text=first+' '+second
        n=len(text.split())
        strange=first in (a,b)
        curiosity=6+2*strange+int(a in (first,second))+int(bool(re.search(r'upward|backward|vanish|impossible|froze|flew|fall|sky|stopped|missing|disappear',text,re.I)))
        stakes=5+2*int(c in (first,second))+2*int(bool(re.search(r'nobody|never|lost|believed|risk|danger|last|only|trapped|died|alone|everyone|laughed|gone|dead',text,re.I)))+int(bool(re.search(r'\b(him|her|me|us|you|them)\b',text,re.I)))
        clarity=max(0,10-max(0,n-6)-int(not strange))
        eligible=1<n<10 and not re.search(r'\b(because|explained|reason|therefore|turns out|caused by|only one boy noticed)\b',text,re.I)
        results.append(dict(text=text,clauses=[first,second],curiosity=curiosity,stakes=stakes,clarity=clarity,score=curiosity+stakes+clarity,eligible=eligible))
    require(len({x['text'].casefold() for x in results})==5,'Provide distinct hook alternatives.')
    valid=[x for x in results if x['eligible']]
    require(valid,'No hook under ten words without an explanation.')
    best=max(valid,key=lambda x:x['score'])
    return results,best

def pacing(cuts,twist,beats):
    require(len(cuts)==len(beats)+1 and cuts[0]==0 and all(1.9999<=b-a<=3.0001 for a,b in zip(cuts,cuts[1:])),'Cuts must be 2–3 seconds apart.')
    require(0<twist<len(beats) and .65<=cuts[twist]/cuts[-1]<=.75,'Twist must land at 65–75%.')
    require(all(a!=b for a,b in zip(beats,beats[1:])),'Add new visual information at each cut.')

def ff(args,data=None):
    return subprocess.run(['ffmpeg','-hide_banner','-nostats','-y',*map(str,args)],input=data,capture_output=True,check=True)
def measure(path,target=-14,peak=-1.5):
    log=ff(['-i',path,'-vn','-af',f'loudnorm=I={target}:TP={peak}:LRA=8:print_format=json','-f','null','-']).stderr.decode(errors='replace')
    return json.loads(log[log.rindex('{'):log.rindex('}')+1])
def master(src,dest,peak=-1.6):
    # Two-pass loudness measurement. Reserve headroom for AAC reconstruction.
    m=measure(src,-14,peak)
    settings=f"loudnorm=I=-14:TP={peak}:LRA=8:measured_I={m['input_i']}:measured_TP={m['input_tp']}:measured_LRA={m['input_lra']}:measured_thresh={m['input_thresh']}:offset={m['target_offset']}:linear=true"
    ff(['-i',src,'-af',settings,'-ar','48000',dest])
def process_voice(a,rate=24000):
    args=['-f','f32le','-ar',rate,'-ac','1','-i','-','-af','highpass=f=70,deesser=i=0.14:m=0.26:f=0.55,acompressor=threshold=0.16:ratio=2:attack=8:release=80','-f','f32le','-']
    b=np.frombuffer(ff(args,a.astype('<f4').tobytes()).stdout,'<f4')
    return b*.122/max(.001,np.mean(b*b)**.5)
def duck(n,spans,rate=24000):
    gain=np.ones(n)
    for a,b in spans:
        lo=max(0,int((a-.055)*rate));hi=min(n,int((b+.18)*rate))
        times=np.arange(lo,hi)/rate
        env=np.interp(times,[a-.055,a,b,b+.18],[1,10**(-12/20),10**(-12/20),1])
        gain[lo:hi]=np.minimum(gain[lo:hi],env)
    return gain
asr=None
def recognize(path):
    global asr
    if asr is None:
        from faster_whisper import WhisperModel
        asr=WhisperModel('small.en',device='cpu',compute_type='int8',local_files_only=True,cpu_threads=4)
    pcm=ff(['-i',path,'-f','f32le','-ar',16000,'-ac',1,'-']).stdout
    segments,_=asr.transcribe(np.frombuffer(pcm,'<f4').copy(),language='en',word_timestamps=True,beam_size=5,temperature=0,condition_on_previous_text=False)
    return [[w.word.strip(),round(w.start,3),round(w.end,3)] for s in segments for w in s.words]
def align(lines,spans,detected):
    tokens=[(i,w) for i,s in enumerate(lines) for w in s.split()]
    match=difflib.SequenceMatcher(None,[normalize(w) for i,w in tokens],[normalize(x[0]) for x in detected],autojunk=False)
    hits={a+j:detected[b+j] for a,b,size in match.get_matching_blocks() for j in range(size)}
    out=[];missing=[]
    for i,(a,b) in enumerate(spans):
        indices=[k for k,(j,w) in enumerate(tokens) if i==j]
        anchors={0:a,len(indices):b}
        for j,k in enumerate(indices):
            if k in hits and (j==0 or a-.24<=hits[k][1]) and hits[k][1]<b:
                anchors[j]=min(b-.04,max(a,hits[k][1]))
            else:missing.append(tokens[k][1])
        points=sorted(anchors)
        edges=np.interp(range(len(indices)+1),points,[anchors[j] for j in points])
        for j,k in enumerate(indices):
            out.append([tokens[k][1],round(float(edges[j]),3),round(float(edges[j+1]),3),i])
    require(len(missing)<=max(1,len(tokens)*.12),'Whisper alignment failed: '+str(missing))
    return out,missing
def phone_check(path,script,ref):
    # Narrow mono passband plus attenuation. This is a proxy, not a physical phone.
    ff(['-i',path,'-vn','-af','highpass=f=350,lowpass=f=3600,volume=-12dB','-ac','1','-ar',16000,ref])
    recognized=recognize(ref)
    a=[normalize(w) for w in script.split()];b=[normalize(w[0]) for w in recognized]
    seq=difflib.SequenceMatcher(None,a,b,autojunk=False)
    recall=sum(x.size for x in seq.get_matching_blocks())/max(1,len(a))
    return {'mono_band_hz':[350,3600],'attenuation_db':12,'word_recall':round(recall,4),'transcript':' '.join(w[0] for w in recognized)}
def review(video,base,times,script):
    import cv2
    cap=cv2.VideoCapture(str(video));fps=cap.get(cv2.CAP_PROP_FPS)
    require(fps>0,'No decodable frames.')
    selected={int(round(t*fps)) for t in times}
    sheet=[];j=0;last=None;quiet=longest=0
    while cap.grab():
        if j in selected or j%max(1,round(fps/5))==0:
            ok,frame=cap.retrieve()
            require(ok,'Unreadable frame')
            if j==0:cv2.imwrite(str(base)+'-first.png',frame)
            if j in selected:sheet.append(cv2.resize(frame,(225,400),interpolation=cv2.INTER_AREA))
            if j%max(1,round(fps/5))==0:
                gray=cv2.cvtColor(cv2.resize(frame,(90,160),interpolation=cv2.INTER_AREA),cv2.COLOR_BGR2GRAY)[:98]
                if last is not None:
                    delta=cv2.absdiff(gray,last).mean()
                    quiet=quiet+1 if delta<.85 else 0
                    longest=max(longest,quiet)
                last=gray
        j+=1
    cap.release()
    require(len(sheet)==len(selected),'Short render.')
    cols=min(4,len(sheet))
    while len(sheet)%cols:sheet.append(np.zeros_like(sheet[0]))
    grid=np.vstack([np.hstack(sheet[k:k+cols]) for k in range(0,len(sheet),cols)])
    cv2.imwrite(str(base)+'-sheet.jpg',grid,[cv2.IMWRITE_JPEG_QUALITY,95])
    stats=measure(video)
    phone=phone_check(video,script,str(base)+'-phone.wav')
    data={'frames':j,'fps':fps,'longest_static_seconds':round(longest*round(fps/5)/fps,3),'integrated_LUFS':float(stats['input_i']),'true_peak_dBTP':float(stats['input_tp']),'range_LU':float(stats['input_lra']),'phone_proxy':phone}
    save(str(base)+'-audio.json',data)
    require(-15<=data['integrated_LUFS']<=-13,'Loudness outside range')
    require(data['true_peak_dBTP']<=-1.5,'Encoded true peak above -1.5 dBTP')
    require(data['longest_static_seconds']<=3,'Static scene exceeds three seconds')
    require(phone['word_recall']>=.9,'Phone proxy speech recognition below 90%')
    return data


