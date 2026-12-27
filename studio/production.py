"""V6.1 dashboard direction. The old scratch preview is still available."""
from reel_gate import *
from sound import synth, DATA
from caption_engine import attach_cues

def prepare(project):
    options=project.get('direction') or {}
    scenes=project['scenes']
    lead=split_lines(scenes[0]['text'])[0].strip(' .!?')
    prompt=dict(premise=options.get('premise') or lead,
                strange=options.get('strange') or 'Suddenly '+lead[:1].lower()+lead[1:],
                stakes=options.get('stakes') or 'Nobody believed it.',
                alternative=options.get('alternative') or 'Everyone laughed.')
    require(all(isinstance(v,str) and v.strip() for v in prompt.values()),'Fill all hook fields.')
    scored,best=hooks(prompt)
    require(best['stakes']>=6 and best['clarity']>=5,'Add stakes or a short, concrete contradiction.')
    return dict(prompt=prompt,candidates=scored,winner=best)
def ship_review(p):
    scenes=p['scenes']
    if not any(s.get('mechanism3d')=='ship-tank-cutaway' for s in scenes):
        return None
    review=p.get('direction') or {}
    score=review.get('humanScore')
    motion=review.get('motionScore')
    require(review.get('lakshyaApproved') is True and
            all(type(v) is int and 80<=v<=100 for v in (score,motion)),
            'Ship held for Lakshya approval and separate still and motion scores of 80–100.')
    require(len(scenes)==6 and all(s.get('mechanism3d')=='ship-tank-cutaway' and not s.get('mechanismOverlay') for s in scenes),
            'Use all six 3D ship shots with the overlay off.')
    hook=scenes[0]['text']
    return dict(prompt={},winner=dict(text=hook,clauses=[hook]),humanScore=score,motionScore=motion)

def direct(p,report,job):
    ship=ship_review(p)
    choice=ship or prepare(p)
    opt=p['direction']
    require(opt.get('verified')==choice['winner']['text'],'Review the selected hook against frame zero before export.')
    require(opt.get('ending') in ['loop','cliffhanger'],'Specify a loop or cliffhanger.')
    series=read(ROOT/'series.json')
    scenes=p['scenes']
    if ship: series['cta']='COMMENT REEL'
    n=len(scenes)
    require(n>=3,'Include a setup, a turn and an ending.')
    twist=int(opt['twist'])-1
    require(0<twist<n,'Choose a twist scene.')
    require(all(s['actor']==scenes[0]['actor'] or s['actor']=='None' or scenes[0]['actor']=='None' for s in scenes),'Keep the same lead costume between shots.')
    cast={s['actor'] for s in scenes}-{'None'}
    require(len(cast)<=1,'Lead character changed.')
    require(p['captions'],'Enable word captions before export.')
    p['scenes'][0]['text']=choice['winner']['text']
    p['direction'].update(choice['prompt'])
    lines=[]; groups=[]; voice_scenes=[]
    for i,s in enumerate(scenes):
        chunks=[s['text']] if ship else choice['winner']['clauses'] if i==0 else split_lines(s['text'])
        require(chunks and all(0<len(c.split())<=12 for c in chunks),'Split long narration.')
        groups.append(chunks)
        lines.extend(chunks)
        for j, chunk in enumerate(chunks):
            voice_scenes.append(dict(text=chunk, nanoDelivery=s.get("nanoDelivery","neutral") if j==0 else "neutral",
                                     nanoPace=s.get("nanoPace",1.0)))
    temp=dict(p,music=False,scenes=voice_scenes if p.get('voiceEngine')=='nano' else [dict(text=x) for x in lines])
    raw,tracks=synth(temp,report)
    R=24000
    cursor=0;clips=[]
    for tr in tracks:
        length=round(tr['duration']*R)
        clip=raw[cursor:cursor+length];cursor+=length
        active=np.flatnonzero(abs(clip)>.007)
        require(len(active)>0,'Empty voice line')
        a=max(0,active[0]-460);b=active[-1]+550
        clips.append((clip[a:b],[[k,max(0,x-a/R),max(0,y-a/R)] for k,x,y in tr['phones'] if y>a/R]))
    timeline=[];arr=[];spans=[];cuts=[0];j=0
    for i,pieces in enumerate(groups):
        part=[];phones=[];t=0
        for k,phrase in enumerate(pieces):
            if k:
                gap=.25 if not i else .11
                part.append(np.zeros(round(gap*R)));t+=gap
            clip,ph=clips[j];j+=1
            spans.append([cuts[-1]+t,cuts[-1]+t+len(clip)/R])
            phones.extend([[c,a+t,b+t] for c,a,b in ph])
            t+=len(clip)/R
            part.append(clip)
        if not i:require(t<=2.5,'Opening exceeds 2.5 seconds. Shorten the hook.')
        hold=.6 if i+1==n-1 else .4 if i+1==twist else .07
        if ship:
            length=2 if i==0 and t<=2 else 2.5
            hold=0
            require(t<=length,'Shorten the ship line or increase voice speed.')
        else:
            length=max(2.5,math.ceil((t+hold)*30)/30)
        require(length<=3,'Shorten scene '+str(i+1)+' or split it into two shots.')
        pad=round(length*R)-sum(map(len,part))
        before=pad-round(hold*R) if hold>.1 and i else 0
        if before>0:
            for span in spans[-len(pieces):]:
                span[0]+=before/R;span[1]+=before/R
            phones=[[c,a+before/R,b+before/R] for c,a,b in phones]
        arr.append(np.pad(np.concatenate(part),(before,pad-before)))
        timeline.append(dict(duration=length,phones=phones,words=[],approximate=False))
        cuts.append(cuts[-1]+length)
    # The CTA gets its own shot. Only its framing changes, never the lead.
    cta=dict(scenes[-1],camera='Wide' if scenes[-1]['camera']!='Wide' else 'Pull back',action='Wave',text=series['cta'])
    beats=[(s['world'],s['action'],s['prop'] if 'prop' in s else 'none',s['camera'],s['actor']) for s in scenes]
    cta_length=2 if ship else 2.5
    cuts.append(cuts[-1]+cta_length)
    pacing(cuts,twist,beats+['CTA'])
    p['scenes']=[*scenes,cta]
    arr.append(np.zeros(round(cta_length*R)))
    timeline.append(dict(duration=cta_length,words=[],phones=[],cta=series['cta'],approximate=False))
    v=process_voice(np.concatenate(arr))
    dry=DATA/(job+'-dry.wav')
    sf.write(dry,v,R,subtype='FLOAT')
    report('Aligning words locally',26)
    aligned,missing=align(lines,spans,recognize(dry))
    require(not missing,'Unmatched words '+str(missing)+'. Check wording or pronunciation.')
    for token,a,b,_ in aligned:
        i=np.searchsorted(cuts,a+.0005,side='right')-1
        timeline[i]['words'].append([token,a-cuts[i],b-cuts[i]])
    attach_cues(timeline)  # renderer consumes captionCues directly; words kept as fallback
    if p['music']:
        bed=np.zeros(len(v))
        for k,start in enumerate(range(0,len(v),16800)):
            u=np.arange(min(R*2,len(v)-start))/R
            f=440*2**(([50,57,62,66,47,54,59,62,43,50,59,62,45,52,57,64][k%16]-69)/12)
            bed[start:start+len(u)]+=.095*(np.sin(2*np.pi*f*u)+.24*np.sin(4.02*np.pi*f*u))*np.exp(-2.7*u)*(1-np.exp(-100*u))
        v+=bed*duck(len(v),spans)
    v[-7200:]*=np.linspace(1,0,7200)
    sf.write(dry,v,R,subtype='FLOAT')
    wav=DATA/(job+'.wav')
    master(dry,wav,peak=-1.9)
    choice.update(cuts=cuts,lines=lines,spans=spans,twist=twist,ending=opt['ending'],aligned=aligned)
    save(OUT/(job+'-production.json'),choice)
    return wav,timeline,choice

