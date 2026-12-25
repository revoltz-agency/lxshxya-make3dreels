import * as T from '../../references/source/node_modules/three/build/three.module.js'
import {RoundedBoxGeometry} from '../../references/source/node_modules/three/examples/jsm/geometries/RoundedBoxGeometry.js'
import {batch} from '../landscapes'
const {sin,cos,PI:pi}=Math, clamp=x=>Math.max(0,Math.min(1,x)), ease=x=>clamp(x)**2*(3-2*clamp(x))
let seed=38
const rand=()=> (seed=seed*16807%2147483647)/2147483647
const scene=new T.Scene(),cam=new T.PerspectiveCamera(48,9/16,.04,110)
function put(p,m,x=0,y=0,z=0){p.add(m);m.position.set(x,y,z);return m}
const group=(p,x=0,y=0,z=0)=>put(p,new T.Group(),x,y,z)
const mat=(color,lit=true)=>lit?new T.MeshStandardMaterial({color,roughness:.72}):new T.MeshBasicMaterial({color,side:T.DoubleSide})
const mesh=(p,g,c,x,y,z,lit=true)=>put(p,new T.Mesh(g,typeof c==='string'?mat(c,lit):c),x,y,z)
function box(p,c,x,y,z,w,h,d,r=0,lit=true){return mesh(p,r?new RoundedBoxGeometry(w,h,d,1,r):new T.BoxGeometry(w,h,d),c,x,y,z,lit)}
const ball=(p,c,x,y,z,w,h=w,d=w,lit=true)=>{const m=mesh(p,new T.SphereGeometry(1,14,10),c,x,y,z,lit);m.scale.set(w,h,d);return m}
const cyl=(p,c,x,y,z,r,h,top=r,n=16,lit=true)=>mesh(p,new T.CylinderGeometry(top,r,h,n),c,x,y,z,lit)
const tor=(p,c,x,y,z,r,t)=>mesh(p,new T.TorusGeometry(r,t,8,56),c,x,y,z)
function canvas(w,h,draw){
 const a=document.createElement('canvas');a.width=w;a.height=h;draw(a.getContext('2d'),w,h)
 const t=new T.CanvasTexture(a);t.colorSpace=T.SRGBColorSpace;return t
}
const gradient=canvas(600,1100,(g,w,h)=>{
 const sky=g.createLinearGradient(0,0,0,h*.84)
 ;['#261962','#7844a0','#ff826a','#ffce80'].forEach((c,i)=>sky.addColorStop(i/3,c))
 g.fillStyle=sky;g.fillRect(0,0,w,h)
 for(let i=0;i<185;i++){g.fillStyle='rgba(255,228,184,'+rand()+')';g.fillRect(rand()*w,rand()*530,1.5,1.5)}
})
const bloom=canvas(128,128,g=>{
 const r=g.createRadialGradient(64,64,0,64,64,64);r.addColorStop(0,'#fff');r.addColorStop(.22,'#ffffff80');r.addColorStop(.6,'#ffffff22');r.addColorStop(1,'#ffffff00');g.fillStyle=r;g.fillRect(0,0,128,128)
})
function glow(p,c,x,y,z,size,o=.6){
 const a=put(p,new T.Sprite(new T.SpriteMaterial({map:bloom,color:c,transparent:true,opacity:o,blending:T.AdditiveBlending,depthWrite:false})),x,y,z);a.scale.setScalar(size);return a
}
function shade(p,x,z,w,d){
 const s=mesh(p,new T.PlaneGeometry(w,d),new T.MeshBasicMaterial({map:bloom,color:'#160931',transparent:true,opacity:.97,depthWrite:false}),x,.014,z);s.rotation.x=-pi/2;return s
}
const lamp='#ffda79',gold='#ef9e3e',iron='#302546',black='#151325',skin='#ffb282',purple='#8d37f7',white='#fff1dd'
scene.background=gradient
scene.fog=new T.FogExp2('#ca7595',.039)
put(scene,new T.HemisphereLight('#ffe7ff','#bb82ef',1.47))
const key=put(scene,new T.DirectionalLight('#ffd2a2',2.08),4,8,5)
const rim=put(scene,new T.DirectionalLight('#b4a6ff',3.1),-4,4,-6)
const fire=put(scene,new T.PointLight('#ff9a37',0,6),0,2,0)
function decal(p,x,y,z,w,h,draw){
 const tex=canvas(512,512,draw)
 const m=mesh(p,new T.PlaneGeometry(w,h),new T.MeshBasicMaterial({map:tex,transparent:true,depthWrite:false,side:T.DoubleSide}),x,y,z)
 return m
}
function skull(g){
 g.fillStyle='#fff8ec';g.beginPath();g.roundRect(84,55,344,298,106);g.fill()
 g.fillRect(152,302,212,107);g.fillStyle='#161326'
 for(const i of [167,344]){g.beginPath();g.arc(i,217,57,0,pi*2);g.fill()}
 g.beginPath();g.moveTo(258,249);g.lineTo(222,302);g.lineTo(290,302);g.fill()
 for(const i of [212,282])g.fillRect(i,358,19,61)
}
function flame(g){
 for(const [scale,col] of [[1,'#7224ff'],[.76,'#c947ff'],[.44,'#fff1ff']]){
   g.save();g.translate(256,478);g.scale(scale,scale)
   g.fillStyle=col;g.beginPath();g.moveTo(0,0)
   g.bezierCurveTo(-190,0,-215,-120,-162,-270);g.lineTo(-84,-177)
   g.bezierCurveTo(-131,-344,8,-341,4,-472)
   g.bezierCurveTo(132,-344,40,-269,123,-198);g.lineTo(179,-296)
   g.bezierCurveTo(244,-123,159,0,0,0);g.fill();g.restore()
 }
}
function character(p,main,coat,hair){
 const root=group(p),body=group(root,0,1.02),head=group(body,0,1.02),arms=[],legs=[],flames=[]
 shade(root,0,0,2.45,1.37)
 box(body,coat,0,.43,0,1.08,1.04,.68,.1)
 box(head,skin,0,.48,0,1.47,1.26,1.14,.2)
 const mouth=ball(head,'#34152d',0,.185,.572,.122,.114,.022,false)
 ball(head,'#ffca98',0,.38,.57,.077,.05,.045)
 box(head,hair,0,1.01,-.024,1.68,.67,1.36,.18)
 for(let k of [-1,1]){
  box(head,hair,k*.72,.696,-.09,.26,.89,1.1,.087)
  box(head,skin,k*.75,.37,.1,.18,.29,.28,.075)
  const arm=group(body,k*.696,.81,0);arms.push(arm)
  box(arm,skin,0,-.58,0,.37,.79,.46,.08)
  box(arm,coat,0,-.113,0,.444,.48,.555,.085)
  const leg=group(root,k*.268,1,0);legs.push(leg)
  box(leg,'#242138',0,-.424,0,.475,.855,.56,.068)
  box(leg,black,0,-.843,.092,.51,.252,.813,.065)
  box(leg,main?purple:white,0,-.942,.092,.522,.111,.82,.036)
  if(main){
   box(arm,black,0,-.603,0,.422,.33,.496,.055)
   box(arm,purple,0,-.746,0,.436,.078,.513,.025)
   const f=decal(arm,0,-.45,.293,.51,.76,flame);flames.push(f)
   const f2=decal(arm,.238*k,-.45,0,.55,.73,flame);f2.rotation.y=pi*k/2;flames.push(f2)
   glow(arm,'#bb48ff',0,-.51,.24,.77,.38)
   box(leg,'#bc7cff',0,-.795,.5,.34,.049,.03)
   ball(head,purple,k*.82,.325,.22,.079)
  }else ball(head,black,k*.305,.53,.57,.054,.11,.032,false)
 }
 if(main){
   // Overlapping swept tufts form the silhouette and obscure both eyes.
   for(let i=0;i<9;i++){
     const x=(i-4)*.178,h=.59+.23*(.5+.5*sin(i*4.9))
     const tuft=box(head,i%3===0?'#110f20':'#0c0c16',x,1.15-h*.47,.58,.35,h,.36,.06)
     tuft.rotation.z=.38+.57*sin(i*1.25);tuft.rotation.x=-.09
   }
   for(let i=0;i<10;i++){
    const x=(i-4.5)*.158
    const tuft=box(head,hair,x,1.26+.124*cos(i*2),.06+.22*sin(i),.32,.456+.18*rand(),.66,.058)
    tuft.rotation.z=-.25+sin(i*2.2)*.62;tuft.rotation.x=rand()*.48
   }
   for(let k of [-1,1]){
     const lock=box(head,'#111020',.736*k,1.272,.24,.258,.642,.33,.04)
     lock.rotation.z=-k*.81
   }
   box(body,'#211831',0,.941,0,1.13,.223,.853,.068)
   for(let i=-3;i<=3;i++){
     const spike=cyl(body,'#dbdae8',i*.174,.92,.508,.079,.241,0,6)
     spike.rotation.x=1.88;spike.rotation.z=-i*.15
   }
   for(let k of [-1,1])cyl(body,'#dcdbec',k*.642,.93,0,.09,.267,0,6).rotation.z=-k*1.83
   decal(body,0,.388,.345,.724,.72,skull)
   decal(body,0,.43,-.345,.73,.79,flame).rotation.y=pi
 }else{
   box(head,coat,0,1.24,.02,1.77,.28,1.46,.12)
   box(head,coat,0,1.09,.617,1.76,.124,.62,.05)
 }
 return {root,body,head,mouth,arms,legs,flames}
}
const hero=character(scene,true,series.character.shirtColor,series.character.hairColor)
const output=document.createElement('canvas'),ctx=output.getContext('2d')
const renderer=new T.WebGLRenderer({antialias:true,preserveDrawingBuffer:true})
renderer.outputColorSpace=T.SRGBColorSpace
function line(text,y,size,color='#ffffff',max=924){
 ctx.save()
 ctx.font='900 '+size+'px Studio';ctx.textAlign='center';ctx.textBaseline='middle'
 ctx.lineJoin='round';ctx.strokeStyle='#19132d';ctx.lineWidth=14
 ctx.shadowColor='#1d1026bb';ctx.shadowBlur=11;ctx.shadowOffsetY=6
 ctx.strokeText(text,540,y,max);ctx.shadowColor='transparent'
 ctx.fillStyle=color;ctx.fillText(text,540,y,max);ctx.restore()
}
window.init=async(w,font)=>{
 const face=await new FontFace('Studio','url('+font+')',{weight:'900'}).load()
 document.fonts.add(face)
 output.width=w;output.height=w*16/9;renderer.setSize(w,w*16/9)
}
import words from './95-words.json'
import series from '../series.json'
const ink='#080610',bone='#fffae1',ember='#ffb73e'
const skyMaterial=canvas(512,1024,(g,w,h)=>{
 const r=g.createLinearGradient(0,0,0,650)
 ;['#514b61','#e88762','#ffb96c','#ffe4ad'].forEach((c,i)=>r.addColorStop(i/3,c))
 g.fillStyle=r;g.fillRect(0,0,w,h)
})
scene.background=skyMaterial
const sun=ball(scene,'#fff6c9',2.58,11.08,-13,1.85,1.85,1.85,false)
glow(scene,'#ff8a31',2.58,11.08,-11,8,.93)
import {brickTex} from '../../references/source/src/lighthouse'
import {plankTex,ironTex} from '../../references/source/src/tex2'
import {stoneTex,brassTex} from '../../references/source/src/tex3'
const surface=(map,reps=1,metalness=0)=>{
 map.wrapS=map.wrapT=T.RepeatWrapping;map.repeat.set(reps,reps);map.anisotropy=8
 return new T.MeshStandardMaterial({map,bumpMap:map,bumpScale:.045,roughness:.83-.48*metalness,metalness})
}
const timber=surface(plankTex('walnut','#945132')),metal=surface(ironTex(),1,.62),brass=surface(brassTex(),1,.53)
const brick=surface(brickTex('lane',[140,92,76]),1.5),stone=surface(stoneTex('trim','#b29978'))
const glass=new T.MeshStandardMaterial({color:'#a5d7f4',transparent:true,opacity:.28,roughness:.04,metalness:.1,depthWrite:false})
const lane=surface(brickTex('cobble',[112,105,108]),6)
mesh(scene,new T.PlaneGeometry(32,32),lane,0,0,0).rotation.x=-pi/2
const hemi=scene.children.find(o=>o.isHemisphereLight)
hemi.color.set('#bad4ff');hemi.groundColor.set('#876182');hemi.intensity=1.08
key.position.set(6,5,2);key.color.set('#ffb567');key.intensity=3.25
rim.color.set('#ffbc82');rim.intensity=5.5
renderer.shadowMap.enabled=true;renderer.shadowMap.type=T.PCFSoftShadowMap
key.castShadow=true;key.shadow.mapSize.set(1536,1536)
Object.assign(key.shadow.camera,{left:-7,right:7,bottom:-7,top:7,far:26})
key.shadow.normalBias=.018;key.shadow.bias=-.00025
scene.fog=new T.FogExp2('#e68e66',.042)
for(let side of [-1,1])for(let n=0;n<4;n++){
 const shop=group(scene,side*4.68,0,-2.9-4.4*n)
 shop.rotation.y=-side*pi/2
 const H=5.6+n%3
 box(shop,brick,0,H/2,-1,4.38,H,2)
 for(let y of [.21,3,H])box(shop,stone,0,y,.08,4.42,.21,.28,.03)
 for(let x of [-1.85,0,1.85])box(shop,timber,x,1.55,.18,.15,2.85,.29)
 for(let x of [-.94,.94])for(let y of [1.53,4.29]){
  box(shop,timber,x,y,.07,1.65,2.06,.14)
  box(shop,y>2?'#ffbc6c':'#bd6c37',x,y,.15,1.46,1.88,.04,0,false)

  for(const k of [-1,1]){
   box(shop,timber,x+k*.74,y,.385,.082,1.96,.106)
   box(shop,timber,x,y+k*.93,.4,1.58,.078,.108)
   for(let z=0;z<4;z++)ball(shop,z%2?'#b45749':'#e98c6c',x+k*(.69-.06*z),y+.18*z,.271,.077,.93-.18*z,.05)
  }
  box(shop,glass,x,y,.34,1.46,1.88,.035)
  box(shop,metal,x,y,.38,.06,1.93,.075)
  box(shop,stone,x,y-.99,.29,1.78,.12,.49)
  box(shop,timber,x,y+.4,.39,1.58,.08,.084)
  if(y<2)for(let j=-2;j<=2;j++)ball(shop,'#e7a254',x+.26*j,.73,.25,.14,.15,.12)
  glow(shop,'#ff9c36',x,y,.45,2.6,.32)
 }
 for(let q=-6;q<=6;q++)box(shop,q%2?'#742c2c':'#ead5b4',q*.32,2.83,.54,.32,.09,1.19).rotation.x=.32
 shade(shop,0,.4,7,2)
}
for(let i=0;i<3;i++){
 const crate=group(scene,-2.02+i*.24,0,-1.3-i*1.1)
 crate.rotation.y=.31*i
 box(crate,timber,0,.54,0,1,1,1,.03)
 for(let j of [-1,1])box(crate,timber,0,.54+j*.39,.53,1.08,.14,.1)
 box(crate,timber,0,.54,.54,.12,1.14,.09).rotation.z=.83
 shade(crate,0,0,2.4,2)
}
const tower=group(scene,1.71,.26,-6.3)
box(tower,brick,0,4,-1.4,2.84,8,2.76)
for(let y of [4.75,5.08,7.59,7.86])box(tower,stone,0,y,-1.35,3.07,.19,3,.034)
cyl(tower,metal,0,8.85,-1.4,2.32,2,0,4).rotation.y=pi/4
for(let x of [-1.14,1.14])box(tower,stone,x,4,.06,.2,7.4,.24)
for(let x of [-.55,0,.55])box(tower,'#ffc574',x,3.33,.03,.28,1.32,.04,0,false)
const clockFace=group(tower,0,6.29,.22)
cyl(clockFace,metal,0,0,0,1.14,.21,1.14,48).rotation.x=pi/2
tor(clockFace,brass,0,0,.123,1.04,.075)
for(let i=0;i<12;i++)box(clockFace,gold,.87*sin(i*pi/6),.87*cos(i*pi/6),.13,.044,.14,.06).rotation.z=-i*pi/6

decal(clockFace,0,0,.155,1.64,.84,g=>{
 g.fillStyle='#ffdf91';g.textAlign='center';g.font='900 232px Studio'
 g.fillText('6:59',256,337,470)
})
const shadow=group(scene),jaw=group(shadow),topJaw=group(jaw),lowJaw=group(jaw)
const dark=(p,x,y,z,w,h,d)=>ball(p,'#211733',x,y,z,w,h,d)
dark(shadow,-.36,0,0,.76,.96,.55)
for(const k of [-1,1]){
 const upper=k===1,j=upper?topJaw:lowJaw
 dark(j,.42,k*.19,0,1.055,.24,.482)
 for(let i=0;i<7;i++){
   const x=.03+i*.213
   const tooth=cyl(j,bone,x,k*(.044+.08*(i/7)**2),.358,.1,i%2?.24:.34,0,9,true)
   tooth.rotation.z=upper?pi-.16:.16
 }
}
for(let i=0;i<6;i++){
 const tuft=cyl(shadow,ink,-.76+i*.183,.63+.22*cos(i*1.54),0,.292,.94,0,7,true)
 tuft.rotation.z=.26+sin(i*1.71)*.71
}
const eye=ball(shadow,'#fff3b2',-.38,.39,.534,.242,.094,.052,false)
eye.rotation.z=-.46
ball(shadow,ink,-.294,.362,.59,.037,.072,.029,false)
const neck=Array.from({length:34},()=>dark(scene,0,0,0,.55,.65,.4))
const lampPole=group(scene,.68,0,-.55)
cyl(lampPole,timber,0,1.975,0,.062,3.95)
cyl(lampPole,metal,0,.34,0,.18,.68,.114)
const bulb=group(lampPole,0,4.065,0)
box(bulb,'#fff292',0,0,0,.453,.66,.418,.06,false)
cyl(bulb,metal,0,.436,0,.43,.208,.071,6,false)
cyl(bulb,metal,0,-.351,0,.325,.135,.263,6,false)
for(let k of [-1,1])box(bulb,iron,.216*k,0,.21,.031,.66,.028)
glow(bulb,ember,0,0,.28,1.44,.76)
const baker=character(scene,false,'#ebe4d6','#322f33'),mayor=character(scene,false,'#4e4c56','#554951')
const sign=group(scene)
box(sign,timber,0,0,0,1.87,.775,.164,.07)
decal(sign,0,0,.09,1.77,.675,g=>{
 g.fillStyle='#ffdf9f';g.font='900 214px Studio';g.textAlign='center';g.fillText('BAKERY',256,334,468)
})
for(let i=-1;i<=1;i++)ball(baker.head,white,i*.41,1.57,.04,.458,.463,.5)
const hat=group(scene)
cyl(hat,ink,0,0,0,.927,.154);cyl(hat,ink,0,.401,0,.612,.77,.66)
cyl(hat,gold,0,.188,0,.634,.139)
for(let k of [-1,1])ball(mayor.head,black,.137*k,.277,.589,.184,.075,.033)
box(mayor.body,gold,0,.433,.36,.138,1.23,.047).rotation.z=.766
const car=group(scene)
box(car,'#746e73',0,0,0,2.24,.61,1,.14)
box(car,'#494852',.09,.433,0,1.196,.61,.914,.116)
for(const k of [-1,1]){
 box(car,'#bdd5d9',.086+k*.264,.47,.459,.444,.419,.046,.034)
 ball(car,'#fff798',k*.991,.067,.496,.12,.08,.05,false)
 for(let d of [-1,1]){
  cyl(car,ink,k*.68,-.291,.51*d,.258,.156).rotation.x=pi/2
  cyl(car,'#b8a49e',k*.68,-.291,.61*d,.118,.04).rotation.x=pi/2
 }
}
const crumbs=Array.from({length:15},(_,i)=>box(scene,i%2?ember:ink,0,0,0,.105,.082,.065))
const haze=Array.from({length:52},()=>put(scene,new T.Sprite(new T.SpriteMaterial({map:bloom,color:'#1e1138',depthWrite:false,transparent:true,opacity:.55}))))
glow(shadow,'#ff7615',-.38,.39,.63,1.2,.96)
shade(lampPole,0,0,1.6,1)
shade(scene,-.48,-.19,3.8,2.4)
const pool=shade(scene,0,0,3.2,1.64)
box(bulb,glass,0,0,0,.54,.69,.51,.04)
for(let y of [.72,1,3.55])cyl(lampPole,brass,0,y,0,.112,.068)
for(let k of [-1,1]){
 box(sign,brass,0,k*.347,.09,1.88,.047,.043)
 tor(car,metal,k*.68,-.291,.608,.208,.041)
}
for(let k of [-1,1]){
 const shoe=shade(hero.root,k*.29,.02,.99,1.6)
 shoe.material.opacity=.75
 box(car,metal,0,-.2,k*.51,2.21,.07,.09,.025)
 box(car,brass,k*.42,.16,.53,.19,.046,.06)
 cyl(car,metal,k*.44,.76,0,.033,.91).rotation.x=pi/2
 tor(car,brass,k*.98,.06,.53,.108,.021)
}
const front=group(cam,-1.04,-.93,-3.2)
scene.add(cam)
box(front,timber,0,0,0,.75,.65,.18,.04)
for(let k of [-1,1])box(front,brass,0,k*.273,.1,.72,.05,.038)
cyl(front,metal,-.033,.43,0,.057,1.5)
front.rotation.z=.19
const tray=group(cam,.62,-1.6,-3)
tray.scale.setScalar(.53);tray.position.set(.32,-.83,-1.59)
box(tray,timber,0,0,0,1.35,.37,.57,.025)
for(let q=0;q<6;q++)ball(tray,q%2?'#b34a23':'#df963c',q*.194-.46,.18,0,.123,.122,.121)
for(let k of [-1,1])ball(sign,'#ffb282',k*.612,-.305,.137,.118,.12,.085)
const eyes=[baker,mayor].map(a=>a.head.children.filter(m=>m.position.y===.53))
scene.traverse(o=>{
 if(o.isMesh&&!o.material.transparent&&o.material.isMeshStandardMaterial){
  o.receiveShadow=true;o.castShadow=o.parent!==cam&&o.parent!==front&&o.parent!==tray&&o.geometry.type!=='PlaneGeometry'
 }
})
function pose(t){
 const shot=t>=4&&t<5.49?3:Math.floor(t*.75),u=t-shot*4/3
 const i=shot<2?0:shot<3?1:shot<4?2:3
 const dt=t-[1.46,3.48,5.21,6.99][i]
 const reset=0
 const bite=ease((dt+.16)/.17)-.44*ease((dt-.11)/.31)
 const chew=ease((dt+.04)/.16),flinch=Math.exp(-15*(dt-.1)**2)
 const back=ease((t-.25)/.68)*(1-reset)
 hero.root.visible=!i||reset>0
 hero.root.position.set((.24*back-.07)*(1-reset)-.07*reset,0,-.49*back*(1-reset))
 hero.root.rotation.y=-.21-.44*back*(1-reset)
 hero.body.rotation.set(-.12-.21*flinch,.13,-.09-.13*flinch)
 hero.body.scale.y=1-.11*flinch+.025*sin(7*t)
 hero.head.rotation.set(-.24-.33*back+.13*flinch,-.16-.57*back+.17*sin(5*t),-.12*cos(t*4))
 hero.mouth.scale.y=.075+.07*back+.044*sin(11*t)
 hero.legs.forEach((l,j)=>l.rotation.x=(j?1:-1)*(.12+.48*sin(pi*back)))
 hero.legs.forEach((l,j)=>l.position.y=.99+.12*sin(pi*back)*(j?1:-1))
 hero.arms.forEach((a,j)=>a.rotation.set(-.47-(j?1.53:1.16)*back-.31*flinch,.2*sin(t*4), (j?1:-1)*(.32+.25*sin(t*6+j))))
 hero.flames.forEach((f,j)=>f.scale.y=1+.16*sin(j+16*t))
 const open=Math.max(.036,.36+(.18*sin(t*5)-.55*bite)*(1-reset))
 const h=[4.065,3.36,3.31,1.04][i]+3.025*reset
 const xx=[-.31,-.71,-.81,-.99][i]+.23*bite+.68*reset
 shadow.position.set(xx,h+.075*sin(6*t),-.55)
 shadow.rotation.y=-.17+.14*sin(4*t)
 shadow.scale.set(1+.14*bite,1-.15*bite,1)
 topJaw.rotation.z=open;lowJaw.rotation.z=-open
 neck.forEach((m,n)=>{
  const f=n/33
  m.position.set((xx-.36)*f-1.11*sin(pi*f)+.09*sin(t*3+f*6),h*f,-.58)
  m.scale.set(.32+.39*f,.52,.39)
 })
 haze.forEach((m,n)=>{
  const p=neck[n%34].position,a=t*2+n*2.4
  m.position.set(p.x+.61*cos(a),p.y+.45*sin(a),p.z+.36*sin(n))
  m.scale.setScalar(1.43+.46*sin(n+t*5))
 })
 lampPole.visible=!i||reset>0
 bulb.scale.setScalar(!i?1-chew:reset)
 const flicker=.57+.43*sin(t*41)*sin(19*t)
 bulb.children[0].material.color.setRGB(2*flicker,1.3*flicker,.36*flicker)
 bulb.children[5].material.opacity=flicker
 fire.position.set(.69,4,.05);fire.intensity=bulb.scale.x*8*flicker
 for(const [j,a] of [baker,mayor].entries()){
  a.root.visible=i===j+1
  const run=sin(t*13),duck=ease((dt+.24)/.43)
  a.root.position.set(j?.17+.72*(t-4.64):.36,0,j?.23*cos(t*4):.14)
  a.root.rotation.y=j?.95:-.32
  a.root.scale.setScalar(j?.82:.72)
  a.body.position.y=1+(j?.08-.27*Math.abs(run):-.46*duck)
  a.body.rotation.x=j?.23:.49*duck
  a.body.scale.y=1+(j?.07*run:-.15*duck)
  a.legs.forEach((l,k)=>{
   l.rotation.x=(k?1:-1)*(j?1.03*run:.41*duck)
   l.position.y=.96-(j?.26*Math.abs(run):.03*duck)
  })
  a.arms.forEach((arm,k)=>arm.rotation.set(j?(k?1:-1)*1.17*run:-2.76+.53*duck,.1,(k?1:-1)*(.23+.13*sin(t*6))))
  a.head.rotation.set(-.16-.18*duck,-.27+.28*sin(t*5),.15*run)
  a.mouth.scale.set(.12+.042*run,.06+.12*duck,.032)
  eyes[j].forEach(m=>m.scale.y=.118*(1-.98*Math.exp(-600*(dt+.41)**2)))
 }
 tray.position.x=.34+.09*cos(t*3)
 sign.children.slice(-2).forEach(hand=>hand.visible=t<3.03)
 sign.visible=i===1;hat.visible=i===2;car.visible=pool.visible=i===3
 const gulp=ease((dt+.11)/.29)
 sign.position.set(.22-.6*gulp,2.23+1.13*ease((t-2.72)/.62),.84-.98*ease((t-2.72)/.62))
 hat.position.set(mayor.root.position.x-.77*gulp,2.76+.55*ease((t-4.72)/.42),.23)
 car.position.set(.5-.68*gulp,.505+.62*ease((t-6.39)/.55),.08)
 pool.position.x=car.position.x;pool.visible=car.visible&&gulp<1
 ;[sign,hat,car].forEach((obj,j)=>{
   obj.rotation.z=.15*sin(5*t)-.37*gulp
   obj.scale.setScalar((1-gulp)*[.91,.81,.88][j])
 })

 crumbs.forEach((m,k)=>{
   m.visible=dt>0&&dt<.46
   m.position.set(.47+dt*3.68*cos(k*2.4),h+dt*3.1*sin(k*2.4)-5*dt*dt,.34)
   m.scale.setScalar(.93-clamp(dt*2));m.rotation.z=t*17+k
 })
 const views=[[1.12,1.39,6.47,1.65],[-1.55,1.4,6.64,1.62],[1.63,1.26,6.17,1.48],[-1.55,1.14,6.14,1.43],[1.51,1.11,5.4,1.57],[-1.25,.77,4.73,1.31]]
 const [x,y,z,aim]=views[shot]
 const whip=ease((u-1.12)/.21)
 cam.fov=52;cam.updateProjectionMatrix()
 cam.position.set(x-(x>0?1:-1)*u*.67,y+.12*sin(t*4),z-u*.17+.12*sin(dt*45)*flinch)
 cam.position.lerp(new T.Vector3(...views[0].slice(0,3)),reset)
 cam.lookAt((.09+.23*whip)*(1-reset)+.09*reset,aim*(1-reset)+1.65*reset,0)
 front.position.x=-1.04+.12*sin(4*t)
 front.visible=true
}

import shots from './95-shots.json'
// Shared additions to the approved street and rigs.
const pupils=[],fringe=hero.head.children.filter(m=>m.position.z===.58)
for(const k of [-1,1]){
 const socket=group(hero.head,k*.287,.49,.571);pupils.push(socket)
 ball(socket,bone,0,0,0,.145,.159,.045)
 ball(socket,black,-.03,.02,.04,.092,.115,.025)
 ball(socket,white,-.054,.066,.068,.031)
 box(socket,black,0,.18,.04,.31,.058,.054,.02).rotation.z=k*.21
 for(const side of [-1,1]){
  tor(car,metal,k*.68,-.291,.62*side,.127,.021)
  for(let q=0;q<6;q++)cyl(car,brass,k*.68+.078*sin(q*pi/3),-.291+.078*cos(q*pi/3),.64*side,.016,.04).rotation.x=pi/2
  box(car,glass,k*.264+.086,.47,side*.488,.44,.413,.04)
  box(car,metal,k*.26+.09,.47,side*.516,.39,.025,.025).rotation.z=.12
 }
 glow(car,'#ffbb44',k*.99,.067,.58,.61,.74)
 box(car,metal,k*.82,-.18,.57,.46,.067,.085,.02)
}
const extras=group(scene)
const loaf=group(extras),basket=group(extras),lantern=bulb.clone()
extras.add(lantern);lantern.children[0].material=mat('#fff1a2',false)
lantern.children[5].material=lantern.children[5].material.clone()
tor(lantern,brass,0,.59,0,.136,.031)
ball(loaf,'#c5742f',0,0,0,.55,.27,.27)
for(let j=-1;j<=1;j++)ball(loaf,'#ffe1a6',j*.21,.16,.15,.045,.132,.072).rotation.z=-.45
box(basket,timber,0,0,0,1.65,.42,.67,.06)
for(let j=-1;j<=1;j++){
 const roll=loaf.clone();basket.add(roll);roll.position.set(.47*j,.26,0);roll.scale.setScalar(.74);roll.rotation.z=1.17
}
const board=group(extras)
box(board,timber,0,0,0,2.82,1.96,.19,.08)
box(board,'#133139',0,0,.087,2.59,1.72,.067)
decal(board,0,0,.134,2.4,1.52,g=>{
 g.textAlign='center'
 ;['NEVER','STAND IN','SUNSET'].forEach((s,i)=>{
  g.fillStyle=i?'#fff5d2':'#ff935e';g.font='900 '+(i===1?89:119)+'px Studio';g.fillText(s,256,134+165*i,496)
 })
})
for(let k of [-1,1])for(let j of [-1,1])ball(board,brass,1.33*k,.89*j,.111,.055)
const awning=group(extras)
for(let j=-6;j<=6;j++){
 box(awning,j%2?'#923c38':'#ffddb2',j*.39,0,0,.39,.13,2.9).rotation.x=.21
 cyl(awning,j%2?'#923c38':'#ffddb2',j*.39,-.32,1.39,.19,.14).rotation.x=pi/2
}
const hand=group(extras)
ball(hand,'#211733',0,0,0,.23,.22,.213)
cyl(hand,'#211733',0,.27,0,.108,.66,.043).rotation.z=-.05
for(let j=0;j<3;j++)ball(hand,'#362344',-.11+j*.117,-.032,.16,.081,.117,.091)
const wrist=cyl(extras,'#211733',0,0,0,.119,1,.145)
const beast=group(extras),fangs=group(beast),claws=[]
const midnight='#0d1028'
ball(beast,midnight,0,.13,0,1.71,1.78,1.07)
ball(fangs,midnight,0,-.64,.46,1.37,.53,.81)
ball(beast,'#040413',0,-.24,.96,1.1,.61,.26,false)
for(let k of [-1,1]){
 cyl(beast,midnight,k*1.27,1.45,0,.52,2.45,0).rotation.z=-k*.46
 const e=ball(beast,'#88ffff',k*.65,.51,1.03,.446,.119,.085,false);e.rotation.z=k*.39
 glow(beast,'#25bdff',k*.65,.52,1.16,1.54,.83)
 const paw=group(beast,k*1.7,-.76,.84);claws.push(paw)
 ball(paw,midnight,0,0,0,.59,.71,.51)
 for(let j=-1;j<=1;j++)cyl(paw,'#8197cc',j*.31,-.62,.19,.018,.92,.16).rotation.x=-.52
 for(let j=0;j<6;j++)cyl(k>0?beast:fangs,'#b7edff',(j-2.5)*.3,k>0?.02:-.68,1.19,.127,.36+.17*(j%2),.006,6).rotation.z=k>0?pi:0
}
const shield=group(extras)
const flare=glow(shield,'#ffc049',0,0,.1,6,.58)
for(let r of [1.96,2.11,2.22])tor(shield,mat('#ffdc7b',false),0,0,0,r,.021)
for(let q=0;q<12;q++){
 let a=q*pi/6
 box(shield,mat('#fff2a6',false),2.09*sin(a),2.09*cos(a),0,.14,.14,.09).rotation.z=.78
}
const cracks=group(shield)
for(let j=0;j<7;j++)box(cracks,mat('#482041',false),j%2*.13,2.24-j*.245,.13,.067,.34,.08).rotation.z=j%2?.51:-.51
const goldLight=put(extras,new T.PointLight('#ffae38',0,8),0,2,1)
const motes=Array.from({length:36},()=>ball(extras,'#fff0a3',0,0,0,.025,.025,.025,false))
const shaft=mesh(extras,new T.CylinderGeometry(.078,.26,1,12),new T.MeshBasicMaterial({color:'#fff199',transparent:true,opacity:.48,depthWrite:false}))
const source=new T.Vector3(1.71,6.55,-5.7)
const beacon=glow(extras,'#ffdc66',source.x,source.y,source.z,4,.88)
extras.traverse(o=>{if(o.material?.isMeshStandardMaterial&&!o.material.transparent)o.castShadow=o.receiveShadow=true})
const night=canvas(256,512,g=>{const x=g.createLinearGradient(0,0,0,512);x.addColorStop(0,'#070b29');x.addColorStop(.64,'#573564');x.addColorStop(1,'#aa6881');g.fillStyle=x;g.fillRect(0,0,256,512)})
const lit=scene.children.filter(o=>o.isSprite)
const copyShadow=shadow.clone(),other=shadow.clone()
extras.add(copyShadow,other)
function play(t){
 const idx=shots.findIndex(([_,s,e])=>s<=t&&t<e)
 const [id,s,e]=shots[idx],p=(t-s)/(e-s),q=p*2%1,cut=+(p>=.5),a=t-s
 const has=(list)=>list.split(' ').includes(id)
 const dusk=idx>=shots.findIndex(x=>x[0]==='dark')
 const reveal=idx>=shots.findIndex(x=>x[0]==='reveal')
 const feeding=has('bread roll more lamp bulb glow')
 const rule=has('rules board'),clock=has('clock beam mirror'),fight=has('shield awake crack fade')
 const eat=has('bread roll more lamp bulb gulp')
 const charge=has('glow gulp charge spark shield awake crack fade')
 const end=has('choice vote')
 const nod=sin(t*5),flap=sin(a*7),lift=ease(p*2),snap=eat?ease((p-.52)/.11):0
 const jump=Math.exp(-110*(p-.68)**2)
 scene.background=dusk?night:skyMaterial
 scene.fog.color.set(dusk?'#302958':'#e68e66')
 key.intensity=dusk?1.19:3.25;key.color.set(dusk?'#b3c8ff':'#ffb567')
 rim.color.set(dusk?'#669aff':'#ffbc82')
 sun.visible=!dusk;lit.forEach(o=>o.visible=!dusk)
 extras.visible=true
 sign.visible=hat.visible=car.visible=pool.visible=lampPole.visible=false
 fire.intensity=0
 tower.visible=!reveal||end
 const crowd=has('hide toe watch gulp sleep awake')
 const cast=rule?mayor:feeding||has('sleep awake')?baker:hero
 const close=has('boy offer shake give refuse point watch dark guard charge choice')&&cut
 const point=has('point clock beam mirror watch')
 for(const [j,c] of [hero,baker,mayor].entries()){
  const lead=c===cast
  c.root.visible=lead||crowd
  if(!c.root.visible)continue
  const little=has('toe hide'),run=has('boy hide watch'),nap=id==='sleep'?lift:id==='awake'?1-lift:0
  const x=lead?(end?0:rule?-.31:.45):j===2?1.44:-1.37
  const scale=lead?(c===baker?.75:.85):.56
  c.root.position.set(x+.09*nod+(run?.65*(lift-1):0),0,lead?.08:-1.1)
  c.root.scale.setScalar(scale)
  c.root.rotation.y=(point?-.86:rule?.26:-.34)+.16*nod
  c.body.position.y=1-.15*jump-.41*nap+.046*sin(8*t)
  c.body.rotation.set(.13*flap+.39*nap,.1*nod,.1*nod-.2*jump)
  c.body.scale.y=1-.12*jump-.14*nap
  c.head.rotation.set((point||reveal?-.28:-.08)+.14*nod+.54*nap,close?.35+.12*nod:has('shake')?.61*flap:-.23*flap,.084*flap)
  c.mouth.scale.set(.119+.045*nod,.079+.053*sin(13*t)+.065*jump,.027)
  c.legs.forEach((leg,k)=>{
   leg.position.y=.99
   leg.rotation.x=(k?1:-1)*(run?.53*sin(t*11):.1*nod+.12)
  })
  c.arms.forEach((arm,k)=>{
   const reach=feeding||rule||has('offer give refuse choice vote')
   arm.rotation.set(reach?-1.38-.39*flap:run?.82*sin(t*11+k*pi):-.47-.47*nod-(point&&!k?1.91:0),0,(k?1:-1)*(.21+.13*flap+.31*jump))
  })
  if(j)eyes[j-1].forEach(m=>m.scale.y=.115*(1-.97*nap)*(1-.94*Math.exp(-800*(p-.34)**2)))
 }
 hero.flames.forEach((m,j)=>m.scale.y=1+.17*sin(j+t*18))
 pupils.forEach(m=>{m.visible=true;m.scale.y=1-.96*Math.exp(-800*(p-.79)**2)})
 fringe.forEach((m,j)=>m.position.y=1.18+.044*sin(j+t*4))
 awning.visible=has('hide toe')
 awning.position.set(-.63,3.71,-.53)
 board.visible=rule;board.position.set(.13,id==='rules'?1.2+1.86*lift:2.64,.89);board.rotation.z=.06*nod
 const refusal=has('shake refuse')
 loaf.visible=has('bread roll more offer shake')
 basket.visible=has('bread more')
 lantern.visible=has('lamp bulb glow give refuse choice vote')
 const fly=eat?ease((p-.21)/.4):0
 for(const obj of [loaf,lantern]){
  obj.position.set((end?.45:-.15)-.18*fly+.79*(refusal?lift:0),1.52+1.35*fly+.33*sin(fly*pi)+.13*nod+(end?.24:0),.84-.94*fly)
  obj.scale.setScalar((1-snap)*(obj===loaf?.83:.85))
  obj.rotation.z=fly*4.3+.11*flap
 }
 basket.position.set(.52,1.11+.13*nod,.69);basket.scale.setScalar(id==='more'?1-snap:.74)
 basket.rotation.z=.12*flap
 const show=!rule&&!has('hide toe sleep awake')
 shadow.visible=show
 const sx=point?-.69:reveal?-.83:-.88,sy=reveal?2.68:2.84
 shadow.position.set(sx+.14*nod,sy+.17*flap,-.44)
 shadow.scale.setScalar(reveal?.67:.76)
 shadow.rotation.set(0,-.24+(refusal?.49*flap:0),point?.61:reveal?.75:.05*nod)
 const gap=eat?.49-.45*snap:has('spark guard')?.45+.1*nod:.13+.088*flap
 topJaw.rotation.z=gap;lowJaw.rotation.z=-gap
 hand.visible=point||refusal;hand.position.set(-.48,point?3.51:1.86,.49)
 hand.rotation.z=point?-.68+.1*flap:-1.19+.15*flap
 wrist.visible=hand.visible
 const elbow=new T.Vector3(-1.18,2.24,-.35)
 wrist.position.lerpVectors(elbow,hand.position,.5);wrist.scale.y=elbow.distanceTo(hand.position)
 wrist.quaternion.setFromUnitVectors(new T.Vector3(0,1,0),hand.position.clone().sub(elbow).normalize())
 neck.forEach((m,j)=>{
  const f=j/33;m.visible=show
  m.position.set(.28*(1-f)+(sx-.22)*f-1.14*sin(f*pi),sy*f,-.53)
  m.scale.set(.26+.24*f,.41,.31)
 })
 haze.forEach((m,j)=>{m.visible=show;const v=neck[j%34].position;m.position.set(v.x+.41*cos(j+t*2),v.y+.44*sin(j+t*3),-.52)})
 ;[copyShadow,other].forEach((m,j)=>{
  m.visible=has('glow watch gulp guard shield')
  m.position.set(j?1.72:-1.77,3.42+.23*sin(j*3+t*4),-1.51)
  m.scale.set(j?-.52:.52,.52,.52);m.rotation.z=(j?-1:1)*.28
  m.children[0].children[0].rotation.z=gap
 })
 beast.visible=(reveal||id==='dark')&&!end
 beast.children.forEach(m=>{m.visible=id!=='dark'||m===beast.children[1]})
 beast.position.set(id==='dark'?-1.06:.22*sin(t*2),id==='dark'?2.12+lift*2.54:4.56+.28*nod,-3.54+(fight?-.69*lift:lift*.46))
 beast.rotation.z=.1*flap
 fangs.position.y=-.24*(1+nod)
 claws.forEach((m,j)=>m.rotation.z=(j?-1:1)*(.48+.37*flap))
 shield.visible=fight;shield.position.set(0,2.26,-1.53);shield.rotation.z=t*.57
 shield.scale.setScalar(.92*(id==='shield'?.08+.92*lift:id==='fade'?1-.89*p:1))
 cracks.visible=has('crack fade');cracks.scale.y=id==='crack'?lift:1
 flare.material.opacity=.39+.11*nod
 beacon.visible=shaft.visible=has('beam mirror gulp watch clock')
 const tip=new T.Vector3(-.47,2.89,-.16)
 shaft.position.lerpVectors(source,tip,.5);shaft.scale.y=source.distanceTo(tip)
 shaft.quaternion.setFromUnitVectors(new T.Vector3(0,1,0),tip.clone().sub(source).normalize())
 shaft.material.opacity=(.46+.21*nod)*(1-snap)
 goldLight.position.set(end?.45:-.53,end?1.83:2.44,.91)
 goldLight.intensity=(charge?6:lantern.visible?2.9:0)*(1+.27*nod)
 motes.forEach((m,j)=>{
  m.visible=charge||beacon.visible||end
  const f=(j/36+t*.54)%1
  if(beacon.visible)m.position.lerpVectors(source,tip,f)
  else m.position.set(.3+1.68*cos(j*7+t),.11+f*4.71,.44*sin(j+t))
  m.scale.setScalar(.017+.042*sin(f*pi))
 })
 crumbs.forEach((m,j)=>{
  m.visible=eat&&p>.61&&p<.83
  const d=(p-.61)*3
  m.position.set(d*2*cos(j*2.4),sy+d*2*sin(j*2.4)-d*d*4,.44);m.scale.setScalar(1-d)
 })
 const side=(idx%2?1:-1)*(cut?-1:1),sweep=side*(1.34-.74*q)
 let target=[0,1.65,0],view=[sweep,1.22+.13*nod,6.38-.44*q]
 if(close){view=[-.84+.92*q,1.97,3.94-.28*q];target=[.41,2.18,.15]}
 if(clock&&(cut||id==='clock')){view=[-.23+q*1.12,5.11,-.92-q*.77];target=[1.71,6.52,-6.25]}
 if(has('board')||rule&&cut){view=[.78-q,1.91,6.22-.31*q];target=[.12,id==='rules'?2.76:2.42,.64]}
 if(id==='toe'&&cut){view=[-1.45+q,.48,2.22];target=[.53,.36,.07]}
 if(has('roll bulb give spark bread lamp')&&cut){view=[-1.61+q,1.64,4.41];target=[-.46,2.44,0]}
 if(reveal&&!close&&!end){view=[sweep,1.16+.27*q,7.4-.76*q];target=[0,2.21,-.4]}
 if(id==='dark'&&cut){view=[1.5-q,1.44,6.28-.66*q];target=[-.42,2.37,-.13]}
 if(has('reveal teeth')&&cut){view=[-.52+q,3.55,2.32-.53*q];target=[id==='dark'?-1:0,4.53,-3.22]}
 if(has('sleep awake')&&cut){view=[-.56+q,1.22,4.63-.51*q];target=[.35,1.42,.05]}
 if(id==='shake'&&cut){view=[.71-q,2.19,3.19-.28*q];target=[-.94,2.68,-.33]}
 if(has('guard charge')&&!cut){view=[-2.18+q,1.05,5.52-.57*q];target=[-.74,2.91,-1.03]}
 if(end&&!close){view=[sweep,1.35,6.22-.59*q];target=[0,1.33,0]}
 cam.position.set(...view);cam.lookAt(...target)
 front.position.x=-1.08+.1*nod;tray.position.x=.31+.11*flap
 front.visible=tray.visible=!close&&!clock&&!reveal
}

const duration=shots.at(-1)[2]
window.frame=t=>{
 if(t<8){
   extras.visible=false
   pupils.forEach(m=>m.visible=false)
   pose(t)
 }else play(t)
 renderer.render(scene,cam);ctx.drawImage(renderer.domElement,0,0)
 if(front.visible){
  ctx.save();ctx.filter='blur(6px)'
  for(const [x,y,w,h] of [[0,1180,177,740],[366,1704,714,216]])ctx.drawImage(renderer.domElement,x,y,w,h,x,y,w,h)
  ctx.restore()
 }
 ctx.save();ctx.scale(output.width/1080,output.width/1080)
 if(t>=8){
  const lower=ctx.createLinearGradient(0,1410,0,1760)
  lower.addColorStop(0,'#100b2200');lower.addColorStop(.6,'#100b2288');lower.addColorStop(1,'#100b2200')
  ctx.fillStyle=lower;ctx.fillRect(0,1410,1080,350)
 }
 const w=words.find(([s,a,b])=>t>=a&&t<b)
 if(t>=duration-3.034){
  const g=ctx.createLinearGradient(0,1180,0,1770);g.addColorStop(0,'#130d2300');g.addColorStop(.52,'#10091cee');g.addColorStop(1,'#10091caa')
  ctx.fillStyle=g;ctx.fillRect(0,1180,1080,740)
  line('LIGHT or RUN?',1400,112+5*sin(7*t),'#ffdf83',827)
  line('Majority writes Part 2.',1515,63,'#ffffff',821)
  if(t>=duration-2.034)line('Made with 1 prompt. Comment VIRAL',1624,41,'#f2e6fc',827)
 }else if(w){
  const pop=1+.16*Math.exp(-((t-w[1]-.058)**2)/.00175)
  line(w[0],1608,Math.round(88*pop),'#fff8d4',825)
 }
 ctx.restore()
 return output.toDataURL('image/jpeg',.955).split(',')[1]
}
