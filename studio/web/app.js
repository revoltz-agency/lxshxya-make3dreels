const $=id=>document.getElementById(id), el=(tag,text)=>{const e=document.createElement(tag);if(text!=null)e.textContent=text;return e}
const button=(text,fn)=>{const b=el('button',text);b.onclick=fn;return b}
const get=async path=>(await fetch(path)).json()
const {voices,choices,modes,props,nanoAvailable}=await get('/options')
if(!modes)throw Error('Restart the local studio to load V6')
const demo=await get('/demo.json')
const stored=JSON.parse(localStorage.getItem('lx-projects')||'{}')
let key=localStorage.getItem('lx-current')||crypto.randomUUID()
let p=stored[key]||structuredClone(demo), idx=0, tracks, time=0, playing=false, busy=false, ready=false, prev=0
const audio=new Audio()
const draw=window.makeFilm($('preview'),540)
const tiny=el('canvas'), thumbDraw=window.makeFilm(tiny,144)
const pad=n=>String(n).padStart(2,'0')
const clock=t=>pad(Math.floor(t/60))+':'+pad(Math.floor(t%60))
function save(){
 stored[key]=p
 try{localStorage.setItem('lx-projects',JSON.stringify(stored));localStorage.setItem('lx-current',key);$('saved').textContent='Saved locally'}
 catch{$('saved').textContent='Storage full · Save JSON'}
}
function draft(){
 tracks=p.scenes.map(s=>{
  const words=s.text.trim().split(/\s+/).filter(Boolean)
  const d=.365/p.speed
  const ws=words.map((w,i)=>[w,i*d,(i+1)*d]);return {duration:Math.max(1,words.length*d+.34),words:ws,captionCues:ws.map((w,i)=>({label:w[0].replace(/[.,;:!?]+$/,''),start:w[1],end:w[2],x:510,y:1330,max_width:838,font_px:i===0&&s===p.scenes[0]?108:81}))}
 })
 ready=false
 $('status').textContent='Visual draft · Preview voice to sync narration'
}
function start(i){return tracks.slice(0,i).reduce((a,t)=>a+t.duration,0)}
function total(){return start(tracks.length)}
const thumbs=new Map()
function thumbnail(s){
 const key=JSON.stringify([s.world,s.actor,s.camera,s.action,s.prop])
 if(!thumbs.has(key)){
   if(thumbs.size>=72)thumbs.delete(thumbs.keys().next().value)
   thumbDraw({scenes:[s],captions:false},[{duration:3,words:[]}],.65)
   const copy=el('canvas');copy.width=144;copy.height=256
   copy.getContext('2d').drawImage(tiny,0,0)
   thumbs.set(key,copy)
 }
 const c=el('canvas'); c.width=144;c.height=256
 c.getContext('2d').drawImage(thumbs.get(key),0,0)
 return c
}
function cards(){
 $('count').textContent=p.scenes.length
 $('scenes').replaceChildren();$('timeline').replaceChildren()
 p.scenes.forEach((s,i)=>{
  const b=button('',()=>select(i));b.className='scene'
  const info=el('div');info.append(el('small',pad(i+1)+'  ·  '+s.world+'  ·  '+tracks[i].duration.toFixed(1)+'s'),el('span',s.text||'Add narration'))
  b.append(thumbnail(s),info);$('scenes').append(b)
  const clip=button(pad(i+1)+'  '+s.world,()=>select(i))
  clip.style.flex=tracks[i].duration+' 0 0';$('timeline').append(clip)
 })
}
function inspector(){
 const s=p.scenes[idx]
 $('nanoDelivery').value=s.nanoDelivery||'neutral';$('nanoPace').value=String(s.nanoPace||1)
 $('prop').value=s.prop||'none';$('text').value=s.text;$('words').textContent=(s.text.trim().match(/\S+/g)||[]).length+' words'
 $('num').textContent=pad(idx+1)
 for(const id of ['actor','camera','action'])$(id).value=s[id]
 $('environment').value=s.world
 showWorlds(s.world)
 for(const b of $('worlds').children)b.classList.toggle('selected',b.textContent===s.world)
 $('up').disabled=!idx;$('down').disabled=idx===p.scenes.length-1;$('del').disabled=p.scenes.length===1
 $('add').disabled=$('copy').disabled=p.scenes.length>=60
 for(const id of ['scenes','timeline'])Array.from($(id).children).forEach((b,i)=>b.classList.toggle('selected',idx===i))
}
function paint(){
 const i=draw(p,tracks,time)
 if(i!==idx){idx=i;inspector()}
 $('clock').textContent=clock(time)+' / '+clock(total())
 $('seek').value=time/total()
 let a=0
 tracks.forEach((tr,i)=>{
  $('timeline').children[i].style.setProperty('--fill',100*Math.min(1,Math.max(0,(time-a)/tr.duration))+'%')
  a+=tr.duration
 })
}
function stop(){audio.pause();playing=false;$('play').textContent='▶'}
function tick(now){
 if(!playing)return
 if(now-prev<1000/modes[p.mode][1]-1){requestAnimationFrame(tick);return}
 time=ready?audio.currentTime:time+(now-prev)/1000;prev=now
 if(time>=total()||(ready&&audio.ended)){time=total();stop()}
 paint()
 if(playing)requestAnimationFrame(tick)
}
async function play(){
 if(playing)return stop()
 if(time>=total()-.01)time=0
 if(ready){audio.currentTime=time;try{await audio.play()}catch{ $('status').textContent='Audio ready · Press play';return }}
 playing=true;$('play').textContent='Ⅱ';prev=performance.now();requestAnimationFrame(tick)
}
function select(i){stop();idx=i;time=start(i)+.001;inspector();paint()}
function refresh(reset=true){
 stop();if(reset)draft()
 save();cards();select(idx)
}
for(const m of Object.keys(modes))$('mode').add(new Option(m,m))
function resolution(){
 const [w,fps,preview]=modes[p.mode]
 $('resolution').textContent=w+' × '+w*16/9+' · '+fps+' fps'
 $('mode').title='Live preview '+preview+'px wide'
 $('mode').value=p.mode
}
$('mode').onchange=()=>{
 stop();p.mode=$('mode').value;resolution();save();paint()
}
function load(){
 if(!Object.hasOwn(modes,p.mode))p.mode='Standard'
 resolution()
 if(!['kokoro','qwen','nano'].includes(p.voiceEngine))p.voiceEngine='kokoro'
 if(!['directed','script'].includes(p.renderWorkflow))p.renderWorkflow='directed'
 $('renderWorkflow').value=p.renderWorkflow
 $('title').value=p.title;$('voice').value=p.voice;$('voiceEngine').value=p.voiceEngine;$('speed').value=p.speed;$('rate').textContent=p.speed.toFixed(2)+'×'
 for(const id of ['music','talk','captions'])$(id).checked=p[id]
 syncVoiceControls()
 idx=0;refresh()
}
function project(data,id=crypto.randomUUID()){
 if(busy)return
 key=id;p=data;$('modal').close();load()
}
function changeScene(k,v){p.scenes[idx][k]=v;refresh(false)}
for(const k of ['actor','action','camera']){
 for(const opt of choices[k])$(k).add(new Option(opt,opt))
 $(k).onchange=()=>changeScene(k,$(k).value)
}
for(const prop of ['none',...props.slice(1).sort()]){
 $('prop').add(new Option(prop[0].toUpperCase()+prop.slice(1),prop))
}
$('prop').onchange=()=>changeScene('prop',$('prop').value)
for(const name of choices.world)$('environment').add(new Option(name,name))
$('environment').onchange=()=>changeScene('world',$('environment').value)
function showWorlds(world){
 const start=Math.min(choices.world.length-4,4*Math.floor(choices.world.indexOf(world)/4))
 if($('worlds').dataset.first===String(start))return
 $('worlds').dataset.first=start
 $('worlds').replaceChildren()
 for(const name of choices.world.slice(start,start+4)){
   const b=button(name,()=>changeScene('world',name))
   b.prepend(thumbnail({world:name,actor:'None',camera:'Wide'}));$('worlds').append(b)
 }
}
for(const voice of voices){
 const name=voice.slice(3);$('voice').add(new Option(name[0].toUpperCase()+name.slice(1)+' · '+(voice[0]==='a'?'US':'UK')+' '+voice[1].toUpperCase(),voice))
}
$('voice').onchange=()=>{p.voice=$('voice').value;refresh()}
function syncVoiceControls(){
 const nano=p.voiceEngine==='nano'
 $('voice').disabled=nano;$('nanoHelp').hidden=!nano;$('nanoDirection').hidden=!nano
 $('nanoHelp').textContent=nanoAvailable?'Built-in English voice. Kokoro narrator selection does not apply.':'Nano needs the optional local setup in voice/V7.md. Choose Kokoro until installed.'
}
$('voiceEngine').onchange=()=>{p.voiceEngine=$('voiceEngine').value;syncVoiceControls();refresh()}
$('renderWorkflow').onchange=()=>{p.renderWorkflow=$('renderWorkflow').value;save()}
$('nanoDelivery').onchange=()=>{p.scenes[idx].nanoDelivery=$('nanoDelivery').value;refresh()}
$('nanoPace').onchange=()=>{p.scenes[idx].nanoPace=Number($('nanoPace').value);refresh()}
$('speed').oninput=()=>{p.speed=+$('speed').value;$('rate').textContent=p.speed.toFixed(2)+'×';refresh()}
for(const k of ['music','talk','captions'])$(k).onchange=()=>{p[k]=$(k).checked;refresh(k==='music')}
$('title').oninput=()=>{p.title=$('title').value;save()}
$('text').oninput=()=>{
 stop();if(idx===0)delete p.direction;p.scenes[idx].text=$('text').value;draft();save()
 const b=$('scenes').children[idx]
 b.querySelector('span').textContent=$('text').value||'Add narration'
 b.querySelector('small').textContent=pad(idx+1)+'  ·  '+p.scenes[idx].world+'  ·  '+tracks[idx].duration.toFixed(1)+'s'
 $('words').textContent=tracks[idx].words.length+' words';$('timeline').children[idx].style.flexGrow=tracks[idx].duration
 time=start(idx);paint()
}
function insert(copy){
 const s={...p.scenes[idx]};if(!copy)s.text=''
 p.scenes.splice(++idx,0,s);refresh();$('scenes').children[idx].scrollIntoView({block:'nearest'});$('text').focus()
}
$('add').onclick=()=>insert(false);$('copy').onclick=()=>insert(true)
$('del').onclick=()=>{p.scenes.splice(idx,1);idx=Math.min(idx,p.scenes.length-1);refresh()}
function move(n){let s=p.scenes.splice(idx,1)[0];idx+=n;p.scenes.splice(idx,0,s);refresh()}
$('up').onclick=()=>move(-1);$('down').onclick=()=>move(1)
$('play').onclick=play
$('seek').oninput=()=>{stop();time=total()*$('seek').value;paint()}
function modal(title){
 stop();$('heading').textContent=title;$('body').replaceChildren();$('modal').showModal();return $('body')
}
$('close').onclick=()=>$('modal').close()
$('paste').onclick=()=>{
 const b=modal('Paste a story'),area=el('textarea')
 area.placeholder='Paste your story here…'
 b.append(el('p','Start a new project. Use one paragraph per scene, or paste a single paragraph to split by sentence.'),area,button('Create storyboard',()=>{
  const raw=area.value.trim()
  const lines=raw.split(/\n+/).filter(x=>x.trim())
  const rows=lines.length>1?lines:raw.split(/(?<=[.!?])\s+/)
  if(!raw||rows.length>60||rows.some(s=>s.length>1200)){alert('Use 1–60 scenes of up to 1200 characters each.');return}
  const {mechanism,mechanism3d,mechanismOverlay,...baseScene}=p.scenes[idx]
  const {series,...baseProject}=p
  const scenes=rows.map((text,i)=>{
   const rules=[
     ['Snowmill',/snowy mill/],['Windmill',/windmill|mill|flour/],['Aurora',/aurora|northern lights/],
     ['Glacier',/glacier|iceberg/],['Alpine',/snow|mountain/],['Village',/village|cottage/],['Harbor',/dock|harbou?r/],
     ['Bamboo',/bamboo/],['Castle',/kingdom|castle|princess/],['Meadow',/meadow|fields?|garden/],['Volcano',/volcano|lava/],
     ['Desert',/desert|dunes/],['Islands',/island|palm/],['Canyon',/canyon/],['Oasis',/oasis/],['Mars',/mars/],['Moon',/moon/],
     ['Orbit',/planet|orbit|stars?|space|cosmos/],['Forest',/tree|forest|woods/],['Coast',/sea|ocean|beach|coast|ship|sail|lighthouse/],['City',/city|street|town|house|car/]]
   const guess=(pairs,fallback)=>pairs.find(([name,re])=>re.test(text.toLowerCase()))?.[0]||fallback
   const world=guess(rules,p.scenes[idx].world)
   const action=guess([['Laugh',/laugh|giggle/],['Jump',/jump|leap/],['Listen',/listen|whisper/],['Shiver',/cold|shiver/],
      ['Wave',/waved|hello/],['Think',/thought|think/],['Dance',/danc/],['Sleep',/asleep|slept/],['Gasp',/shock|gasp/],
      ['Wonder',/[?]/],['Cheer',/!/]],'Tell')
   const prop=props.find(x=>x!=='none'&&text.toLowerCase().split(/[^a-z]+/).includes(x.toLowerCase()))||'none'
   return {...baseScene,text,world,action,prop,nanoDelivery:'neutral',nanoPace:1,camera:choices.camera[i%choices.camera.length]}
  })
  project({...baseProject,renderWorkflow:'script',captions:true,direction:null,title:raw.split(/\s+/).slice(0,5).join(' ').slice(0,75),scenes})
 }))
 area.focus()
}
$('loadMechanism').onclick=async()=>{
 try{const t=await get('/templates/mechanism/'+$('mechanism').value+'.json')
  const base=p.scenes[idx]
  const ship=t.id==='ship-tank-cutaway'
  project({...p,...(ship?{mode:'Cinematic',speed:1.22,talk:true}:{}),renderWorkflow:'directed',direction:null,title:t.title,voiceEngine:'kokoro',captions:true,scenes:t.scenes.map((s,i)=>({...base,...(ship?{actor:'Sailor',world:'Coast',prop:'none'}:{}),text:s.text,mechanism3d:t.id,mechanismOverlay:false,camera:choices.camera[i%choices.camera.length]}))})
  $('status').textContent='Mechanism template loaded (real 3D, overlay off) · Kokoro default · quality score '+(ship?80:70)+'+ required'
 }catch{$('status').textContent='Template load failed · restart Studio and retry'}}
$('loadStarter').onclick=async()=>{
 try{project(await get('/templates/starter/free-starter-scene.json'));$('status').textContent='Free starter scene loaded · Kokoro default'}
 catch{$('status').textContent='Starter load failed · restart Studio and retry'}}
$('projects').onclick=()=>{
 const b=modal('Projects')
 b.append(button('Open V6 demo · The July Snow',async()=>project(await get('/winter.json'))))
 const link=el('a','Save project JSON')
 link.href='data:application/json;charset=utf-8,'+encodeURIComponent(JSON.stringify(p,null,2));link.download=(p.title||'Story')+'.json'
 const input=el('input');input.type='file';input.accept='.json'
 input.onchange=async()=>{
  try{
   const q=JSON.parse(await input.files[0].text())
   if((q.voiceEngine&&!['kokoro','qwen','nano'].includes(q.voiceEngine))||!voices.includes(q.voice)||typeof q.title!=='string'||typeof q.speed!=='number'||!(q.speed>=.7&&q.speed<=1.4)||!Array.isArray(q.scenes)||!q.scenes.length||q.scenes.length>60||!q.scenes.every(s=>typeof s.text==='string'&&s.text.length<=1200&&Object.keys(choices).every(k=>choices[k].includes(s[k]))))throw Error()
   project(q)
  }catch{alert('Choose a valid Story Studio JSON file.')}
 }
 b.append(button('＋ New project',()=>project({...p,direction:null,title:'Untitled story',scenes:[{...p.scenes[idx],text:''}]})),button('Paste story',()=>{$('modal').close();$('paste').click()}),link,el('p','Import project JSON'),input,el('p','Saved in this browser'))
 for(const [id,q] of Object.entries(stored).reverse())b.append(button((q.title||'Untitled story')+' · '+q.scenes.length+' scenes',()=>project(q,id)))
}
function download(url,title){
 const a=el('a',title);a.href=url;a.download='';return a
}
$('history').onclick=async()=>{
 const b=modal('Exports'),list=await get('/history')
 if(!list.length)b.append(el('p','Completed MP4 files will appear here.'))
 for(const url of list){
  const row=el('div');row.className='row'
  row.append(download(url,url.split('/').pop()))
  if(/-[a-f0-9]{12}\.mp4$/.test(url))row.append(download(url.replace(/mp4$/,'json'),'JSON'))
  b.append(row)
 }
}
async function run(kind,request=p){
 if(busy)return
 stop();busy=true
 const frozen=document.querySelectorAll('aside,header,#listen,#play,#timeline,#seek')
 frozen.forEach(x=>x.inert=true)
 const status=$('status'),progress=$('progress')
 progress.hidden=false;progress.value=0;status.textContent='Starting local engine…'
 try{
  let r=await (await fetch('/'+kind,{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(request)})).json()
  if(r.error)throw Error(r.error)
  const job=r.job
  do{
   await new Promise(resolve=>setTimeout(resolve,450))
   r=await get('/job/'+job)
   if(r.error)throw Error(r.error)
   progress.value=r.percent;status.textContent=r.label+' · '+r.percent+'%'
  }while(!r.timeline)
  if(r.video){
   status.replaceChildren(r.qa?.passed===false?'Review draft · QA issues. ':'',download(r.video,'Download MP4'),' · ',download(r.log,'Production log'))
   return
  }
  tracks=r.timeline;ready=true;audio.src=r.audio;cards();select(0)
  status.textContent=tracks.some(t=>t.approximate)?'Synced · Some word timings estimated':'Narration synced'
  if(r.video)status.append('  ·  ',download(r.video,'Download MP4'))
  else await play()
 }catch(e){status.textContent=e.message}
 finally{busy=false;progress.hidden=true;frozen.forEach(x=>x.inert=false)}
}
$('listen').onclick=()=>run('preview')
$('render').onclick=async()=>{
 if(busy)return
 stop();select(0)
 if(p.renderWorkflow==='script'){
   if(p.scenes.some(s=>s.mechanism3d||s.mechanism||s.mechanismOverlay)){ $('status').textContent='Choose Directed review for mechanism templates.';return }
   const panel=modal('Render your script')
   panel.append(el('p','Your narration stays exactly as entered. No rewritten hook or automatic ending. Existing quality checks still run.'),button('Render MP4',()=>{ $('modal').close();run('render') }))
   return
 }
 if(p.scenes.some(s=>s.mechanism3d==='ship-tank-cutaway')){
   const panel=modal('Ship · human quality review')
   const sheet=el('canvas')
   sheet.width=4*144;sheet.height=2*256;sheet.style.width='100%'
   const still=tiny,sample=thumbDraw
   const shots=[...p.scenes,{...p.scenes.at(-1),text:'COMMENT REEL'}]
   const timings=shots.map((s,i)=>({duration:2.5,words:[],cta:i===6?s.text:null}))
   shots.forEach((s,i)=>{
     sample({...p,scenes:shots},timings,i*2.5+(i===0?0:.76))
     sheet.getContext('2d').drawImage(still,i%4*144,Math.floor(i/4)*256,144,256)
   })
   panel.append(sheet)
   const score=el('input'),approval=el('input'),note=el('p','Review the contact sheet and all three silent motion tests first. Automated scores cannot approve this render.')
   score.type='number';score.min='80';score.max='100';score.placeholder='Stills / 100'
   const motion=score.cloneNode()
   motion.placeholder='Motion / 100'
   approval.type='checkbox'
   const consent=el('label','Lakshya approved both stills and motion.')
   consent.prepend(approval)
   panel.append(note,score,motion,consent,button('Render approved ship',()=>{
     if(!approval.checked||![score,motion].every(input=>input.value&&input.checkValidity())){note.textContent='Hold for Lakshya’s approval and two scores of 80–100.';return}
     const direction={humanScore:Number(score.value),motionScore:Number(motion.value),lakshyaApproved:true,verified:p.scenes[0].text,twist:6,ending:'loop'}
     $('modal').close();run('render',{...p,direction})
   }))
   return
 }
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
   draw(test,[{duration:2.5,words:[[r.winner.text.split(' ')[0],0,.3]]}],0)
   still.getContext('2d').drawImage($('preview'),0,0,144,256);paint()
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
}
await document.fonts.load('900 78px Studio')
load()


async function pollQueue(){try{const q=await get('/queue');const el=$('queueStatus');if(el)el.textContent=q.running?'Rendering… '+q.jobs.filter(j=>j.percent<100).map(j=>j.label+' '+j.percent+'%').join(', '):(q.jobs.length?'Idle · last: '+(q.jobs[q.jobs.length-1].label||'')+(q.jobs[q.jobs.length-1].qa_passed===false?' · QA issues in log':''):'Idle · Kokoro default')}catch{}}
setInterval(pollQueue,2000);pollQueue()
