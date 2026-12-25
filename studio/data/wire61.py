from pathlib import Path
def patch(f,changes):
 p=Path(f)
 text=p.read_text(encoding='utf-8-sig')
 for old,new in changes:
    if old not in text:raise ValueError(old)
    text=text.replace(old,new)
 p.write_text(text,encoding='utf8')
patch('studio.py',[
 ('from sound import ROOT,DATA,MODELS,synth','from sound import ROOT,DATA,MODELS,synth\nfrom production import prepare,direct\nfrom reel_gate import review,require,save'),
 ('    return dict(mode=mode,title=',"""    if p.get('series')=='What-If Town':
        raise ValueError('Use the locked What-If Town renderer in upward/v2.')
    return dict(direction=p.get('direction') or {},mode=mode,title="""),
 ('def encode(job,project,timeline,audio,report):','def encode(job,project,timeline,audio,report,plan):'),
 ('    temp.replace(dest)',"""    report('Checking motion, loudness and phone mix',99)
    stats=review(temp,dest.with_suffix(''),[(a+b)/2 for a,b in zip(plan['cuts'],plan['cuts'][1:])],' '.join(plan['lines']))
    require(stats['frames']==frames,'Incomplete video')
    save(OUT/(job+'-production.json'),dict(**plan,quality=stats))
    project['scenes']=project['scenes'][:-1]
    temp.replace(dest)"""),
 ("""        a,timeline=synth(p,report)
        audio=DATA/(job+'.wav')
        sf.write(audio,np.tanh(a),24000)""","""        if kind=='render':
            audio,timeline,plan=direct(p,report,job)
        else:
            a,timeline=synth(p,report)
            audio=DATA/(job+'.wav')
            sf.write(audio,np.tanh(a),24000)"""),
 ("""        if kind=='render': result['video']=encode(job,p,timeline,audio,report)""","""        if kind=='render':
            result['video']=encode(job,p,timeline,audio,report,plan)
            result['log']='/renders/'+job+'-production.json'"""),
 ("kind not in ['preview','render']","kind not in ['preview','render','hooks']"),
 ("            p=validate(json.loads(self.rfile.read(n)))","            p=validate(json.loads(self.rfile.read(n)))\n            if kind=='hooks': return self.reply(prepare(p))"),
 ("'choices=choices'","'choices=choices'") if False else ('dict(voices=voices,choices=choices','dict(version="6.1",voices=voices,choices=choices')
])
patch('film.ts',[
 ('   if(s.actor!==\'None\'){',"""   const estimatedFaceBottom=(1-pos.y)*960-190*(1920/(2*d*Math.tan(21*pi/180)*220))
   if(s.actor!=='None'){"""),
 ('   if(p.captions&&word){',"""   if(track.cta){
     if(s.actor!=='None'&&estimatedFaceBottom>1055)throw Error('CTA may cover the actor. Change the final framing.')
     const tokens=track.cta.split(' ')
     ctx.lineJoin='round';ctx.lineWidth=14;ctx.strokeStyle='#141122';ctx.textAlign='center'
     ;[tokens.slice(0,4),tokens.slice(4,9),tokens.slice(9)].forEach((row,i)=>{
       const y=1150+i*103
       ctx.font='900 '+(i===2?88:74)+'px Studio';ctx.fillStyle=i===2?'#ffed70':'white'
       ctx.strokeText(row.join(' '),510,y,839);ctx.fillText(row.join(' '),510,y,839)
     })
   }else if(p.captions&&word){
     if(s.actor!=='None'&&estimatedFaceBottom>1240)throw Error('Caption may cover the actor. Change the framing.')"""),
 ("ctx.font='900 78px Studio';ctx.fillStyle=label.length>=6?'#ffdb69':'white'","ctx.font=index===0?'900 108px Studio':'900 81px Studio';ctx.fillStyle='#ffed70'"),
 ("ctx.strokeText(label,540,1490,950);ctx.fillText(label,540,1490,950)","ctx.strokeText(label,510,1330,838);ctx.fillText(label,510,1330,838)")
])
patch('web/index.html',[('class="version">V6<','class="version">V6.1<')])
patch('web/app.js',[
 ("row.append(download(url,url.split('/').pop()),download(url.replace(/mp4$/,'json'),'JSON'));b.append(row)", """row.append(download(url,url.split('/').pop()))
  if(/-[a-f0-9]{12}\\.mp4$/.test(url))row.append(download(url.replace(/mp4$/,'json'),'JSON'))
  b.append(row)"""),
 ("  tracks=r.timeline;ready=true;audio.src=r.audio;cards();select(0)", """  if(r.video){
   status.replaceChildren(download(r.video,'Download MP4'),' · ',download(r.log,'Production log'))
   return
  }
  tracks=r.timeline;ready=true;audio.src=r.audio;cards();select(0)"""),
 ("$('render').onclick=()=>run('render')","""$('render').onclick=async()=>{
 if(busy)return
 stop();select(0)
 const panel=modal('V6.1 · Hook review')
 const fields={}
 const directions=p.direction||{}
 const premise=p.scenes[0].text.split(/[.!?]/)[0].trim()
 panel.append(el('p','The highest-scoring hook replaces the opening narration. Keep the strange act visible in frame one.'))
 for(const [k,title,value] of [
    ['premise','Strange act',premise],['strange','Alternate phrasing','Suddenly '+premise.charAt(0).toLowerCase()+premise.slice(1)],
    ['stakes','Stakes or disbelief','Nobody believed it.'],['alternative','Alternate reaction','Everyone laughed.']]){
   const label=el('label',title),input=el('input')
   input.value=directions[k]||value;input.style.width='100%';label.append(input);panel.append(label);fields[k]=input
 }
 const twist=el('select')
 p.scenes.forEach((s,i)=>twist.add(new Option('Twist · '+(i+1)+' — '+s.text.slice(0,35),String(i+1))))
 twist.value=String(directions.twist||Math.min(p.scenes.length,Math.round((p.scenes.length+1)*.7)+1))
 const ending=el('select')
 for(const name of ['cliffhanger','loop'])ending.add(new Option('End with a '+name,name))
 ending.value=directions.ending||'cliffhanger'
 const results=el('div')
 panel.append(twist,ending,button('Score five hooks',async()=>{
   const direction=Object.fromEntries(Object.entries(fields).map(([k,input])=>[k,input.value]))
   const r=await (await fetch('/hooks',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({...p,direction})})).json()
   results.replaceChildren()
   if(r.error){results.textContent=r.error;return}
   const test={...p,scenes:[{...p.scenes[0],text:r.winner.text}]}
   const still=el('canvas');still.width=144;still.height=256
   thumbDraw(test,[{duration:2.5,words:[[r.winner.text.split(' ')[0],0,.3]]}],0)
   still.getContext('2d').drawImage(tiny,0,0)
   results.append(still,el('p','Curiosity / stakes / clarity'))
   for(const h of r.candidates)results.append(el('p',(h.text===r.winner.text?'★ ':'')+h.text+' · '+[h.curiosity,h.stakes,h.clarity].join('/')+(h.eligible?'':' · rejected')))
   results.append(el('p','Check the first frame above. Approve only if the impossible action is clear, the hook leaves the cause open and the last scene fits the selected ending.'))
   results.append(button('Approve opening & render',()=>{
      p.direction={...direction,twist:Number(twist.value),ending:ending.value,verified:r.winner.text}
      p.scenes[0].text=r.winner.text
      $('modal').close();refresh();run('render')
   }))
   results.scrollIntoView({block:'start'})
 }),results)
 for(const input of Object.values(fields))input.oninput=()=>results.replaceChildren()
}"""),
 ("  const scenes=rows.map", "  const scenes=rows.map"),
 ("project({...p,title:raw.split", "project({...p,direction:null,title:raw.split"),
 ("project({...p,title:'Untitled story'", "project({...p,direction:null,title:'Untitled story'"),
 (" stop();p.scenes[idx].text=", " stop();if(idx===0)delete p.direction;p.scenes[idx].text=")
])

