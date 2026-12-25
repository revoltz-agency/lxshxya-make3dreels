import * as T from '../references/source/node_modules/three/build/three.module.js'
import {drawChar,setLook} from '../references/source/src/draw'
import {palettes, decorate} from './landscapes'
import {costume, pose, altitude} from './performance'
import library from './library.json'
setLook('locked')
const pi=Math.PI, sin=Math.sin, cos=Math.cos
const worlds={...palettes,
 Orbit:['#111546','#6944ab','#ff9571','#8975b3','#4e4578'],
 Forest:['#449ac2','#ffc78a','#fff2a4','#638853','#164c48'],
 Coast:['#247ac3','#ffdab0','#fff1b7','#ead39b','#177d9f'],
 City:['#222558','#bd5881','#ffab79','#5e507f','#2d3157']
}
function world(name,mode){
 const low=mode==='Draft'||mode==='Performance',cinema=mode==='Cinematic'
 const scene=new T.Scene(), [sky,haze,sun,ground,dark]=worlds[name]
 let seed=5
 const rand=()=> (seed=seed*16807%2147483647)/2147483647
 const bg=document.createElement('canvas'); bg.width=low?384:1024; bg.height=low?576:1536
 const g=bg.getContext('2d'), gradient=g.createLinearGradient(0,0,0,1140)
 g.scale(bg.width/1024,bg.height/1536); gradient.addColorStop(0,sky);gradient.addColorStop(.65,haze);gradient.addColorStop(1,sun)
 g.fillStyle=gradient;g.fillRect(0,0,1024,1536)
 if(['Aurora','Orbit','Moon','Village','City'].includes(name)){
   for(let i=0;i<460;i++){g.fillStyle='rgba(255,255,245,'+rand()+')';g.beginPath();g.arc(rand()*1024,rand()*830,rand()*2+.45,0,pi*2);g.fill()}
 }
 if(name==='Aurora'){
   g.globalCompositeOperation='screen'
   for(let x=0;x<1024;x+=2){
     let y=395+114*sin(x*.007)+53*cos(x*.011)
     const ribbon=g.createLinearGradient(x,y-310,x,y+22)
     ribbon.addColorStop(0,'#8758ff00');ribbon.addColorStop(.72,'#00efbb48');ribbon.addColorStop(.96,'#32ffcebc');ribbon.addColorStop(1,'#40ffd900')
     g.globalAlpha=.7+.2*sin(x*.1)+.1*rand();g.fillStyle=ribbon;g.fillRect(x,y-311,2,335)
   }
 }
 scene.background=new T.CanvasTexture(bg);scene.background.colorSpace=T.SRGBColorSpace
 scene.fog=new T.FogExp2(haze,name==='Orbit'?.026:.043)
 scene.add(new T.HemisphereLight(0xfff7fa,0xb7a5ed,1.6))
 const light=new T.DirectionalLight(0xffdfba,2.45);light.position.set(-5,8,2);scene.add(light)
 if(cinema){
   light.castShadow=true
   light.shadow.mapSize.set(1024,1024)
   Object.assign(light.shadow.camera,{left:-7,right:7,bottom:-8,top:8,near:.1,far:28})
   light.shadow.camera.updateProjectionMatrix()
   light.shadow.bias=-.0007;light.shadow.normalBias=.025
 }
 if(['Aurora','Village','Moon'].includes(name)){light.color.set('#a7cfff');light.intensity=1.32}
 function shape(geo,col,x,y,z,lit=true){
   const m=new T.Mesh(geo,lit?new T.MeshStandardMaterial({color:col,flatShading:true}):new T.MeshBasicMaterial({color:col,side:T.DoubleSide}))
   m.position.set(x,y,z);scene.add(m);return m
 }
 const box=(x,y,z,w,h,d,c)=>shape(new T.BoxGeometry(w,h,d),c,x,y,z)
 const rock=(x,y,z,r,c)=>shape(new T.DodecahedronGeometry(r),c,x,y,z)
 const sunMesh=shape(new T.SphereGeometry(name==='Orbit'?2.55:1.45,low?16:48,low?10:32),sun,-1.25,4.5,-9,name==='Orbit')
 if(name==='Aurora'||name==='Village'){sunMesh.scale.setScalar(.46);sunMesh.position.set(2.2,4.95,-9)}
 if(name==='Windmill'||name==='Snowmill'){sunMesh.position.set(2.3,5.2,-10);sunMesh.scale.setScalar(.72)}
 if(name==='Orbit'){
   const planet=sunMesh
   planet.material.flatShading=false
   const rings=new T.Group()
   for(const [a,b,c] of [[2.88,3.22,'#ffcd98'],[3.29,3.4,'#ff9678'],[3.45,3.49,'#fff1cb']]){
     let m=shape(new T.RingGeometry(a,b,96),c,0,0,0,false);rings.add(m)
   }
   rings.position.copy(planet.position);rings.rotation.set(1.26,-.16,.2,'ZXY');scene.add(rings)
   shape(new T.SphereGeometry(.43,26,18),'#ffe5b6',2,3.6,-6)
 }
 if(name==='Forest'||name==='Orbit'||name==='Coast'){
   for(let i=0;i<20;i++){
     let h=1+rand()*3
     shape(new T.ConeGeometry(2+rand()*3,h,6),dark,rand()*30-15,h/2-.7,-10-rand()*9)
   }
 }
 if(name==='City'){
   for(let i=-8;i<=8;i++){
     let h=1+rand()*5,z=-6-rand()*4
     box(i*1.3,h/2,z,1.18,h,1,i%2?dark:ground)
     for(let y=.4;y<h-.12;y+=.46)for(let dx of [-.32,0,.32])if(rand()>.48)
       shape(new T.BoxGeometry(.14,.23,.02),rand()>.3?'#ffc783':'#95e0ef',i*1.3+dx,y,z+.51,false)
   }
   box(0,.13,-1.7,12,.26,.25,dark)
 }
 if(name==='Forest'){
   for(let i=0;i<(low?18:44);i++){
     let x=(rand()-.5)*18,z=-2-rand()*8,h=1.8+rand()*3.6
     if(Math.abs(x)<1.4)continue
     box(x,.45,z,.19,.95,.19,'#613f2f')
     for(let j=0;j<3;j++)shape(new T.ConeGeometry(h*(.24-j*.043),h*.55,8),['#17463b','#28664b','#39825a'][j],x,h*(.37+j*.18),z)
   }
 }
 if(name==='Coast'){
   box(0,-.19,-9,38,.1,18,dark)
   for(let i=0;i<(low?36:120);i++)box(rand()*14-7,-.13,-rand()*10,rand()*.9,.012,.05,'#7acbc4')
   for(let i=0;i<6;i++)shape(new T.CylinderGeometry(.47-i*.032,.502-i*.032,.48,22),i%2?'#fff2df':'#bd3737',-1.52,i*.48+.24,-4.2)
   box(-1.52,3.06,-4.2,.58,.4,.58,'#334155')
   shape(new T.ConeGeometry(.51,.32,16),'#a02c35',-1.52,3.42,-4.2)
   box(-1.52,3.06,-3.9,.37,.24,.026,'#ffda76')
 }
 box(0,-.21,['Coast','Harbor','Oasis','Islands'].includes(name)?2:0,30,.4,['Coast','Harbor','Oasis','Islands'].includes(name)?6:30,ground)
 for(let i=0;i<(low?28:86);i++){
   let z=rand()*5-3.6,x=rand()*9-4.5,r=.04+rand()*.23
   if(Math.abs(x)<.68||name==='City'||(['Coast','Harbor','Oasis','Islands'].includes(name)&&z<-.85))continue
   if(name==='Forest'){
     for(let j=0;j<3;j++)shape(new T.ConeGeometry(.05,r*1.9,4),j===0?'#a6c447':'#427836',x+j*.06,r*.82,z).rotation.z=.32-j*.32
   }else rock(x,0,z,r,rand()>.48?dark:ground).scale.y=.3+rand()*.5
 }
 const shadow=shape(new T.CircleGeometry(.59,32),'#181630',0,.003,0,false)
 shadow.material.transparent=true;shadow.material.opacity=.32;shadow.rotation.x=-pi/2;shadow.scale.y=.45
 const animate=decorate({scene,name,shape,box,rock,rand,low,cinema,dark,ground})
 return {scene,shadow,animate}
}

// Mechanism scene builders (original): readable without signs, no glow planes.
// Drawn in 1080x1920 space after 3D pass; q = scene progress 0..1.
export function mechanismState(id,q){
 const clamp=v=>Math.max(0,Math.min(1,v))
 if(id==='ship-tank-cutaway')return {water:clamp(q*1.15),settle:clamp(q)*36,bubbles:Math.round(clamp(q)*18)}
 if(id==='town-coffin')return {lid:clamp((q-.25)*2),soil:5,depth:clamp(q)}
 return null
}
function rr(ctx,x,y,w,h,r){ctx.beginPath();ctx.roundRect(x,y,w,h,r)}
export function drawMechanism(ctx,id,q,u){
 const st=mechanismState(id,q); if(!st)return false
 ctx.save()
 if(id==='ship-tank-cutaway'){
  const y=760+st.settle
  // sea + hull cutaway
  ctx.fillStyle='#14506e';ctx.fillRect(0,1120,1080,500)
  ctx.fillStyle='#7acbc4';for(let i=0;i<14;i++)ctx.fillRect((i*83+u*40)%1080,1140+(i%4)*34,54,7)
  ctx.fillStyle='#334155';ctx.beginPath();ctx.moveTo(120,y);ctx.lineTo(960,y);ctx.lineTo(850,y+360);ctx.lineTo(230,y+360);ctx.closePath();ctx.fill()
  ctx.fillStyle='#f2e8d5';ctx.fillRect(430,y-150,220,150) // cabin block, matte
  ctx.fillStyle='#bd3737';ctx.fillRect(505,y-300,26,150)
  // two tanks, rising water readable
  for(const x of [270,590]){
   ctx.fillStyle='#0f2233';rr(ctx,x,y+90,220,230,18);ctx.fill()
   const wh=st.water*210
   ctx.fillStyle='#2f9fd8';rr(ctx,x+10,y+310-wh,200,wh,12);ctx.fill()
   ctx.fillStyle='#bfe9ff';ctx.fillRect(x+10,y+306-wh,200,8) // waterline
   ctx.fillStyle='rgba(255,255,255,.75)'
   for(let i=0;i<st.bubbles;i++){const bx=x+30+((i*47)%160),by=y+300-((u*90+i*31)%Math.max(20,wh));ctx.beginPath();ctx.arc(bx,by,5+(i%3)*2,0,7);ctx.fill()}
   ctx.strokeStyle='#e8dcc3';ctx.lineWidth=8;rr(ctx,x,y+90,220,230,18);ctx.stroke()
   // valve wheel turning as water rises
   ctx.save();ctx.translate(x+110,y+55);ctx.rotate(u*2.2);ctx.strokeStyle='#ffcf5c';ctx.lineWidth=9
   ctx.beginPath();ctx.arc(0,0,30,0,7);ctx.stroke();ctx.beginPath();ctx.moveTo(-30,0);ctx.lineTo(30,0);ctx.moveTo(0,-30);ctx.lineTo(0,30);ctx.stroke();ctx.restore()
  }
 }else if(id==='town-coffin'){
  // soil cutaway: layered earth, roots, stones, wooden coffin, lid opens
  const layers=['#6b4a2f','#59391f','#472c16','#38220f','#2b190a']
  layers.forEach((c,i)=>{ctx.fillStyle=c;ctx.fillRect(0,820+i*170,1080,170)})
  ctx.fillStyle='#3f7d3a';ctx.fillRect(0,790,1080,34)
  ctx.strokeStyle='#8a623d';ctx.lineWidth=7
  for(let i=0;i<9;i++){ctx.beginPath();ctx.moveTo(90+i*115,824);ctx.quadraticCurveTo(120+i*115,980,80+i*115,1120+(i%3)*90);ctx.stroke()}
  ctx.fillStyle='#9a8f7d';for(let i=0;i<16;i++){ctx.beginPath();ctx.ellipse((i*173)%1040+20,900+(i*97)%620,26+(i%4)*9,15+(i%3)*6,i,0,7);ctx.fill()}
  const cx=540,cy=1250
  ctx.fillStyle='#8a5a33';ctx.beginPath();ctx.moveTo(cx-300,cy-70);ctx.lineTo(cx+300,cy-70);ctx.lineTo(cx+230,cy+120);ctx.lineTo(cx-230,cy+120);ctx.closePath();ctx.fill()
  ctx.strokeStyle='#5d3a1c';ctx.lineWidth=10;ctx.stroke()
  ctx.fillStyle='#2b190a';ctx.beginPath();ctx.moveTo(cx-265,cy-45);ctx.lineTo(cx+265,cy-45);ctx.lineTo(cx+205,cy+95);ctx.lineTo(cx-205,cy+95);ctx.closePath();ctx.fill()
  // occupant silhouette sitting up as lid opens (no glow)
  ctx.fillStyle='#e8dcc3';ctx.beginPath();ctx.arc(cx,cy-45-st.lid*95,52,0,7);ctx.fill()
  ctx.fillStyle='#31556e';rr(ctx,cx-58,cy-10-st.lid*95,116,120,36);ctx.fill()
  ctx.save();ctx.translate(cx-300,cy-70);ctx.rotate(-st.lid*.85)
  ctx.fillStyle='#a06a3a';rr(ctx,0,-42,600,42,16);ctx.fill();ctx.strokeStyle='#5d3a1c';ctx.stroke();ctx.restore()
 }
 ctx.restore();return true
}

export function make(canvas,initialWidth){
 const renderer=new T.WebGLRenderer({antialias:initialWidth>=540,alpha:false})
 const registry=new Map()
 const ctx=canvas.getContext('2d'),camera=new T.PerspectiveCamera(42,9/16,.05,80)
 return function draw(p,timeline,time){
   const mode=initialWidth===144?'Draft':p.mode||'Standard'
   const width=initialWidth===540?library.modes[mode][2]:initialWidth
   const h=width*16/9
   if(canvas.width!==width||canvas.height!==h){
     renderer.setSize(width,h);canvas.width=width;canvas.height=h
   }
   renderer.shadowMap.enabled=mode==='Cinematic'
   renderer.shadowMap.type=T.PCFShadowMap
   let index=0,u=time
   while(index<timeline.length-1 && u>=timeline[index].duration-1e-6){u-=timeline[index++].duration}
   const s=p.scenes[index],track=timeline[index],q=Math.min(1,u/track.duration)
   const key=s.world+mode
   if(!registry.has(key)){
     if(registry.size>=2){
       const [old,{scene}]=registry.entries().next().value
       scene.traverse(o=>{o.geometry?.dispose();o.material?.dispose();o.shadow?.dispose()})
       scene.background.dispose();registry.delete(old)
     }
     registry.set(key,world(s.world,mode))
   }
   const {scene,shadow,animate}=registry.get(key)
   animate(u)
   const jump=altitude(s.action,q)
   shadow.material.opacity=.32-.42*jump
   shadow.scale.set(1-jump*.45,.45-jump*.22,1)
   shadow.visible=s.actor!=='None'
   const ease=q*q*(3-2*q),pan=ease-.5
   const d=({Wide:6.4,Portrait:3.93,'Push in':5.95-1.38*ease,'Pull back':4.5+1.32*ease,Rise:5.55,Drift:5.5})[s.camera]||5.35
   const theta=pan*(s.camera==='Arc left'?-.58:s.camera==='Arc right'?.58:s.camera==='Drift'?.36:.14)
   camera.position.set(d*sin(theta),s.camera==='Rise'?.72+1.4*ease:1.42+.07*sin(q*pi),d*cos(theta))
   camera.lookAt(0,s.camera==='Portrait'?1.23:1.29,0)
   shadow.position.x=['Windmill','Snowmill'].includes(s.world)?.57:0
   renderer.render(scene,camera)
   ctx.drawImage(renderer.domElement,0,0)
   const word=track.words.find(w=>u>=w[1]-.015&&u<w[2]-.015)
   const ph=track.phones?.find(x=>u>=x[1]&&u<x[2])?.[0]
   const mill=s.world==='Windmill'||s.world==='Snowmill'
   const px=mill?.57:0
   const pos=new T.Vector3(px,jump,0).project(camera)
   ctx.save();ctx.scale(width/1080,width/1080)
   if(s.mechanism)drawMechanism(ctx,s.mechanism,q,u)
   const estimatedFaceBottom=(1-pos.y)*960-190*(1920/(2*d*Math.tan(21*pi/180)*220))
   if(s.actor!=='None'){
     ctx.save();ctx.translate((1+pos.x)*540,(1-pos.y)*960)
     const scale=1920/(2*d*Math.tan(21*pi/180)*220)
     ctx.scale(scale,scale);ctx.translate(-128,-432)
     drawChar(ctx,{...costume(s.actor),...pose(s,u,q,p.talk,ph,word)})
     ctx.restore()
   }
   if(s.world==='Snowmill'){
     for(let i=0;i<(mode==='Draft'?13:32);i++){
       const phase=i*8.19,fall=(u*.24+i*.618)%1
       ctx.save()
       ctx.translate(540+430*sin(phase)+72*sin(u*2+phase),fall*2160-120)
       ctx.rotate(.7*sin(phase+u*3)+phase)
       ctx.scale(.55+.42*cos(i*3.9),.6+.42*cos(i*3.9))
       ctx.fillStyle='#fffdf1';ctx.strokeStyle='#9db8d6';ctx.lineWidth=2
       ctx.beginPath();ctx.moveTo(0,45);ctx.bezierCurveTo(-42,8,-18,-30,14,-62)
       ctx.bezierCurveTo(5,-7,42,15,0,45);ctx.fill();ctx.stroke()
       ctx.beginPath();ctx.moveTo(-6,61);ctx.quadraticCurveTo(6,8,9,-44);ctx.stroke();ctx.restore()
     }
   }
   if(mode==='Cinematic'){
     const vignette=ctx.createRadialGradient(540,900,515,540,900,1200)
     vignette.addColorStop(0,'#19073200');vignette.addColorStop(1,'#19073255')
     ctx.fillStyle=vignette;ctx.fillRect(0,0,1080,1920)
   }
   if(track.cta){
     if(s.actor!=='None'&&estimatedFaceBottom>1055)throw Error('CTA may cover the actor. Change the final framing.')
     const tokens=track.cta.split(' ')
     ctx.lineJoin='round';ctx.lineWidth=14;ctx.strokeStyle='#141122';ctx.textAlign='center'
     ;[tokens.slice(0,4),tokens.slice(4,9),tokens.slice(9)].forEach((row,i)=>{
       const y=1150+i*103
       ctx.font='900 '+(i===2?88:74)+'px Studio';ctx.fillStyle=i===2?'#ffed70':'white'
       ctx.strokeText(row.join(' '),510,y,839);ctx.fillText(row.join(' '),510,y,839)
     })
   }else if(p.captions&&(track.captionCues?.length||word)){
     if(s.actor!=='None'&&estimatedFaceBottom>1240)throw Error('Caption may cover the actor. Change the framing.')
     const cue=track.captionCues?.find(c=>u>=c.start-.015&&u<c.end-.015)
     if(track.captionCues?.length&&!cue){/* gap between cues: draw nothing */}
     else{
     const label=cue?cue.label:word[0].replace(/[.,;:!?]+$/,'')
     ctx.textAlign='center';ctx.lineJoin='round';ctx.lineWidth=15;ctx.strokeStyle='#161223'
     const CAP=cue?{x:cue.x,y:cue.y,maxWidth:cue.max_width,font:cue.font_px}:{x:510,y:1330,maxWidth:838,font:index===0?108:81}
     ctx.font='900 '+CAP.font+'px Studio';ctx.fillStyle='#ffed70'
     ctx.strokeText(label,CAP.x,CAP.y,CAP.maxWidth);ctx.fillText(label,CAP.x,CAP.y,CAP.maxWidth)}
   }
   ctx.restore()
   return index
 }
}
window.makeFilm=make
if(location.pathname==='/render.html'){
 window.prepare=async ([p,tracks])=>{
   await document.fonts.load('900 78px Studio')
   const canvas=document.querySelector('canvas'), draw=make(canvas,library.modes[p.mode][0])
   window.frame=t=>{draw(p,tracks,t);return canvas.toDataURL('image/jpeg',.96).split(',')[1]}
 }
}


