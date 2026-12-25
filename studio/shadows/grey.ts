import words from './words.json'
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
 const reset=ease((t-7.41)/.55)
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
window.frame=time=>{
 if(time>=8)throw Error('Grey gate')
 const t=time>=239/30?0:time
 pose(t)
 renderer.render(scene,cam);ctx.drawImage(renderer.domElement,0,0)
 ctx.save();ctx.filter='blur(6px)';ctx.drawImage(renderer.domElement,0,1180,177,740,0,1180,177,740);ctx.restore()
 ctx.save();ctx.filter='blur(7px)';ctx.drawImage(renderer.domElement,366,1704,714,216,366,1704,714,216);ctx.restore()
 ctx.save();ctx.scale(output.width/1080,output.width/1080)
 const w=words.find(([s,a,b])=>t>=a&&t<b)
 if(w){
  const pop=1+.16*Math.exp(-((t-w[1]-.058)**2)/.00175)
  line(w[0],1608,Math.round(88*pop),'#fff8d4',825)
 }
 ctx.restore()
 return output.toDataURL('image/jpeg',.955).split(',')[1]
}
