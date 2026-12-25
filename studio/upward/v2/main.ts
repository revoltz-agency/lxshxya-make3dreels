import plan from './plan.json';const series=plan.series;
import * as T from '../../../references/source/node_modules/three/build/three.module.js'
import {RoundedBoxGeometry} from '../../../references/source/node_modules/three/examples/jsm/geometries/RoundedBoxGeometry.js'
import {batch} from '../../landscapes'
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
 ;series.palette.sky.forEach((c,i)=>sky.addColorStop(i/3,c))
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
const lamp=series.palette.lamp,gold=series.palette.gold,iron=series.palette.iron,black='#151325',skin=series.character.skin,purple=series.character.purple,white='#fff1dd'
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
const town=group(scene),houses=group(town),river=group(town),plaza=group(town),crowd=group(town)
const inside=group(scene),outside=group(town)
function home(x,z,i){
 const c=series.palette.homes[i%6],h=3.2+rand()*3.2
 const w=2.78
 box(houses,c,x,h/2,z,w,h,2.9)
 box(houses,white,x,h-.08,z,w+.15,.15,3.02)
 box(houses,'#7a4260',x,.17,z,w+.1,.34,3.04)
 for(let d of [-1,1]){
   box(houses,i%2?'#87325c':'#3c477a',x+d*.742,h+.52,z,1.95,.24,3.31).rotation.z=-d*.661
   for(let y=.97;y<h-.42;y+=1.49){
     const X=x+d*.678
     box(houses,iron,X,y,z+1.48,.804,1,.13)
     box(houses,rand()>.23?lamp:'#57598a',X,y,z+1.556,.654,.852,.04,0,false)
     box(houses,iron,X,y,z+1.585,.056,.92,.017);box(houses,iron,X,y,z+1.583,.69,.064,.018)
     box(houses,white,X,y-.53,z+1.526,.974,.112,.32)
     const side=x-Math.sign(x)*1.41
     box(houses,iron,side,y,z+d*.63,.1,1,.8)
     box(houses,lamp,side-Math.sign(x)*.067,y,z+d*.63,.06,.79,.63,0,false)
     box(houses,iron,side-Math.sign(x)*.106,y,z+d*.63,.06,.86,.07)
   }
 }
 cyl(houses,c,x,h+.46,z,1.97,1.3,0,4).rotation.y=pi/4
 box(houses,'#74374c',x+.72,h+1.03,z-.42,.36,1.52,.45)
}
for(let i=-6;i<=6;i++){home(i*2.98,-14,i+8);if(Math.abs(i)>1)home(i*3.18,-9.8,i+9)}
for(let k of [-1,1])for(let i=0;i<6;i++)home(k*5.36,-6.5+i*3.26,i+(k===1?1:0))
box(town,'#454776',0,-.49,0,42,.6,42)
for(let x=-4;x<=4;x++)for(let j=-10;j<13;j++){
 const p=j===-3||j===-4||j===-5?plaza:town
 box(p,['#7776a1','#716f9b','#777199','#837fa8'][Math.floor(rand()*4)],x*1.05+(j%2)*.24,-.11,j*.8,1.034,.21,.785)
}
for(let i=0;i<45;i++){
 const x=rand()*7-3.5,z=rand()*11-5
 ball(plaza,'#61bce7',x,.005,z,.18+rand()*.39,.008,.08+rand()*.21)
}
for(let k of [-1,1])for(let z of [-6,-1.65,2.9,6.7]){
 const x=3.12*k
 cyl(town,iron,x,1.57,z,.069,3.1);cyl(town,iron,x,.24,z,.19,.48,.12)
 box(town,lamp,x,3.24,z,.41,.59,.41,.06,false);cyl(town,iron,x,3.66,z,.46,.36,.034,6)
 cyl(town,iron,x,2.91,z,.28,.125)
 glow(town,'#ff9c46',x,3.23,z,2.19)
 for(let i=-1;i<=1;i++)ball(town,'#277073',x+.39*k,.45,z+i*.41,.45,.55,.451)
}
const square=group(town)
for(let j=0;j<3;j++){
 const z=-5.61-j*2.36
 for(let i=-8;i<=8;i++){
  const x=i*.5,y=4.8+.072*x*x+j*.39
  ball(square,i%3?'#ffc259':'#ff647d',x,y,z,.083,.128,.086,false)
  box(square,iron,x,y+.13,z,.52,.025,.038).rotation.z=x*.144
  if(i%2===0)glow(square,'#ff9922',x,y,z,.81,.55)
 }
}
for(let k of [-1,1])for(let i=0;i<4;i++){
 const x=k*(2.32+.63*rand()),z=-6.6-i
 cyl(square,iron,x,1.45,z,.137,2.9)
 ball(square,i%2?'#1c7082':'#406194',x,3,z,.99,1.42,.97)
}
batch(houses)
const tower=group(outside,0,0,-7.95)
box(tower,'#ac4d51',0,4.72,0,4,9.44,3.65,.12)
for(const x of [-1.86,1.86])box(tower,'#ffd69b',x,4.52,1.87,.28,9.24,.38)
for(let y of [.27,4.76,5.11,9.09,9.5])box(tower,'#efb677',0,y,0,4.58,.25,4.09)
cyl(tower,iron,0,11,0,3.42,3.15,.42,4).rotation.y=pi/4
cyl(tower,gold,0,13,0,.164,1.53,.02)
box(tower,iron,0,2,1.89,2.88,4.1,.24,.1)
const doors=[]
for(let k of [-1,1]){
 const door=group(tower,1.27*k,0,2.04);doors.push(door)
 box(door,'#3c2b53',-.63*k,1.93,0,1.25,3.87,.18,.034)
 for(let j=0;j<3;j++)box(door,'#73445d',-k*(.22+j*.406),1.93,.1,.37,3.79,.08,.03)
 for(let y of [.55,3.45])box(door,iron,-k*.65,y,.174,1.27,.23,.16)
}
const lock=group(tower,0,1.78,2.45)
tor(lock,'#c5b0b7',0,.33,0,.298,.089)
box(lock,gold,0,-.033,.03,.87,.721,.33,.09)
ball(lock,iron,0,.05,.21,.123,.124,.025,false)
box(lock,iron,0,-.098,.213,.116,.222,.03,.022,false)
for(let k of [-1,1])for(let d of [-1,1])ball(lock,lamp,k*.322,.19*d,.2,.04)


function clock(p,x,y,z,r){
 const dial=group(p,x,y,z);dial.scale.setScalar(r)
 tor(dial,gold,0,0,.02,1,.092);tor(dial,iron,0,0,.01,1.13,.042)
 cyl(dial,'#ffdf96',0,0,0,.98,.058,.98,60,false).rotation.x=pi/2
 decal(dial,0,0,.041,2,2,g=>{
   g.translate(256,256);g.fillStyle='#43203b';g.font='bold 47px Georgia';g.textAlign='center';g.textBaseline='middle'
   for(let i=0;i<60;i++){g.save();g.rotate(i*pi/30);g.fillRect(-2,-247,i%5?3:6,i%5?12:23);g.restore()}
   for(let i=1;i<=12;i++)g.fillText(String(i),194*sin(i*pi/6),-194*cos(i*pi/6))
   g.strokeStyle='#9c5b4f';g.lineWidth=4;g.beginPath();g.arc(0,0,157,0,2*pi);g.stroke()
 })
 const hands=[0,1,2].map(i=>{
   const h=group(dial,0,0,.073+.041*i),length=[.49,.717,.85][i]
   box(h,i===2?'#de1e36':'#26172f',0,length*.41,0,i===2?.025:.066,length,.035,.009,false)
   if(i===2)ball(h,'#c22738',0,-.15,0,.06,.06,.018)
   return h
 })
 ball(dial,gold,0,0,.2,.082)
 return hands
}
const gateLight=box(tower,'#ffdf86',0,1.97,1.98,2.55,3.88,.04,0,false)
const outerHands=clock(tower,0,7.1,1.95,1.56),innerHands=clock(inside,0,3.38,-1.35,2.22)
box(inside,'#291731',0,3.1,-2.75,24,16,.5)
box(inside,'#583655',0,-.14,0,18,.27,18)
const gears=[]
for(let i=0;i<10;i++){
 const side=i%2?1:-1,r=i<2?1.2:.66+.28*rand(),y=i<2?1.18:1.48+Math.floor(i/2)*1.38
 const gear=group(inside,side*(i<2?1.73:2.45+rand()*.82),y,-1.88-.19*(i%3))
 tor(gear,gold,0,0,0,r,.14);cyl(gear,'#ad6544',0,0,0,.28,.36).rotation.x=pi/2
 for(let j=0;j<16;j++){
  const a=j*pi/8
  box(gear,'#e8a246',r*1.11*sin(a),r*1.11*cos(a),0,.17,.272,.22).rotation.z=-a
  if(j<4)box(gear,'#b36a38',0,0,0,.128,r*2,.18).rotation.z=-a
 }
 batch(gear);gears.push(gear)
}
for(let k of [-1,1]){
 box(inside,iron,3.4*k,4,0,.45,10,.5)
 box(inside,lamp,3.1*k,4,-.08,.08,10,.05,0,false)
 glow(inside,'#ff9024',k*2.17,2.52,-.5,3)
}
const people=[]
for(let i=0;i<5;i++){
 const color=['#ff494e','#23c7b7','#f5b32e','#eb6094','#45a8eb'][i]
 const a=character(crowd,false,color,i%2?'#673137':'#271838'),canopy=group(a.root,0,4.1,0)
 a.root.scale.setScalar(.82)
 a.root.position.set([-1.41,1.45,0,-2.6,2.66][i],0,[-1.2,-1.03,-3.33,-4.46,-4.25][i])
 cyl(a.root,iron,.86,2.88,0,.037,2.76)
 const fabric=group(canopy)
 for(let j=0;j<10;j++){
   const sector=new T.CylinderGeometry(.02,1.56,.69,4,1,true,j*pi/5,pi/5)
   const m=mesh(fabric,sector,j%2?color:white,.86,-.345,0);m.material.side=T.DoubleSide
   const bar=box(fabric,iron,.86+.78*sin(j*pi/5),-.345,.78*cos(j*pi/5),.027,.03,1.7)
   bar.rotation.order='YXZ';bar.rotation.y=j*pi/5;bar.rotation.x=.415
 }
 canopy.position.x=0
 people.push({a,canopy,fabric})
}
const cloud=group(river,0,8,-3)
for(let i=0;i<22;i++){
 const x=rand()*8-4
 ball(cloud,i%3?'#b4afe0':'#8785cb',x,.14+rand()*.98-.12*Math.abs(x),rand()*2-1,1.22,1+rand()*.5,1.18)
}
box(river,'#1a94cb',0,-.079,-3.2,10,.149,2.46)
const ribbons=[]
for(let i=0;i<13;i++){
 const x=i-6
 const path=new T.CatmullRomCurve3([new T.Vector3(x*.71,0,-3.4+i%3*.26),new T.Vector3(x*.37,.32,-3.16),new T.Vector3(x*.185,1.64,-3.06),new T.Vector3(x*.144-.47,4,-3.24),new T.Vector3(x*.25,6.34,-3),new T.Vector3(x*.41,8.1,-3.2)])
 const stream=mesh(river,new T.TubeGeometry(path,40,i%3?.238:.13,7,false),['#99fffa','#16aed7','#5cdff7'][i%3],0,0,0)
 ribbons.push({path,stream,sparks:Array.from({length:10},()=>ball(river,'#dcffff',0,0,0,.017+rand()*.031,.044+rand()*.219,.034,false))})
}
const tear=new T.LatheGeometry([new T.Vector2(0,-.92),new T.Vector2(.54,-.75),new T.Vector2(.73,-.39),new T.Vector2(.68,.05),new T.Vector2(.31,.62),new T.Vector2(0,1.35)],10)
const rain=group(scene),drops=new T.InstancedMesh(tear,new T.MeshStandardMaterial({color:'#79eeff',emissive:'#158ddc',emissiveIntensity:.82,roughness:.22}),600)
rain.add(drops);drops.frustumCulled=false
const particle=new T.Object3D()
const beads=Array.from({length:600},()=>[rand()*13-6.5,rand()*13,rand()*17-10,rand()*.035+.019,rand()*1.95+1.87])
const splash=[]
for(let i=0;i<21;i++){
 const ring=tor(rain,'#9deeff',rand()*5-2.5,.028,rand()*4-1,.25,.012);ring.rotation.x=pi/2;splash.push(ring)
}
const front=Array.from({length:13},(_,k)=>{
 const group1=group(scene)
 mesh(group1,tear,new T.MeshStandardMaterial({color:'#5edaff',emissive:'#287dba',emissiveIntensity:.71,roughness:.21}),0,0,0)
 ball(group1,'#deffff',.24,-.34,.638,.118,.23,.09,false)
 return group1
})
const star=group(scene)
mesh(star,tear,'#ffea65',0,0,0,false)
ball(star,'#fffcdc',.23,-.25,.57,.24,.34,.14,false)
glow(star,'#ff8c0e',0,0,0,8,.9);glow(star,'#ffe643',0,0,0,4,.91)
const trail=Array.from({length:12},()=>ball(scene,'#ffdf35',0,0,0,.03,.03,.03,false))
const cues=plan.episode.shots
function orb(i,u,q){
 switch(i){
 case 5:return [.8-.15*q,.31+1.76*ease(q*1.38),.55]
 case 6:return [.594+.075*sin(u*2),2.39+.138*sin(u*3),.67]
 case 7:return [.97+.075*sin(u*4),2.39+.12*sin(5*u),-1.2-1.19*u]
 case 8:return [.5+.08*sin(u*2),2.14+.095*sin(4*u),-3.98]
 case 9:return [.62-.59*q,1.86+.36*sin(u*2),-4.11-.94*q]
 case 10:return [.52-.12*q,2.17-.29*q,-4.78]
 case 11:return [.4*(1-ease(q*1.65)),1.88-.05*q,-4.78-.5*ease(q*1.52)]
 default:return [0,-8,0]
 }
}
function stage(t){
 const i=Math.min(15,cues.findIndex(x=>x>t)-1),u=t-cues[i],q=u/(cues[i+1]-cues[i]),e=ease(q)
 const interior=i>=12&&i<=14,water=i===3||i===4
 inside.visible=interior;town.visible=!interior;outside.visible=i>=7;square.visible=i<7;river.visible=water;plaza.visible=!water
 crowd.visible=i===1||i===2
 scene.background=interior?new T.Color('#22132c'):gradient
 hero.root.visible=![4,10,11,14].includes(i)
 rain.visible=!interior
 const a=hero,walk=i===7?u*10:0,stride=sin(walk)
 a.root.position.set(0,0,0);a.root.rotation.y=0
 a.body.position.y=1.02+.019*sin(t*3.6)+.065*Math.abs(stride)
 a.body.rotation.z=.026*sin(t*3)
 a.head.rotation.set(-.19,.13*sin(3*t),.05*sin(4*t))
 a.mouth.scale.y=([0,1,5,12,13,15].includes(i)?.117:.048)+.012*sin(t*5)
 a.arms.forEach((b,j)=>{
   const k=j?1:-1
   b.rotation.set(-.22+.74*k*stride,0,k*(.2+.064*sin(t*4)))
   a.legs[j].rotation.x=-k*.59*stride
 })
 a.flames.forEach((f,k)=>f.scale.y=1+.09*sin(15*t+k))
 for(let j=0;j<people.length;j++){
   const {a:b,fabric,canopy}=people[j]
   const flip=ease((t-2.64-j*.29)*3)
   fabric.scale.y=1-2*flip;canopy.rotation.z=.11*sin(t*4+j)+.24*flip
   b.root.rotation.y=(j%2?-1:1)*(.23+.24*sin(t*4))
   b.head.rotation.x=-.59*flip
   b.head.rotation.z=.216*sin(t*3+j)
   b.arms[0].rotation.z=-.31-flip*(1.07+.42*sin(t*4+j));b.arms[1].rotation.z=1.63
   b.arms[0].rotation.x=-.54
 }
 const rtime=Math.min(t,37)
 front.forEach((m,j)=>{
   m.visible=i===0||i===15||i===1
   const x=(j%2?-1:1)*(.54+.14*(j%4)+.18*sin(j*22))
   m.position.set(x,(j*1.97+rtime*(1.63+.25*(j%4)))%4.8,1.18+.39*cos(j*3))
   m.scale.setScalar(.077+.036*sin(j*1.6))
 })
 for(let j=0;j<beads.length;j++){
   const [x,y,z,size,v]=beads[j]
   const Y=(y+rtime*v)%13
   particle.position.set(x+.04*sin(j+Y),Y,z)
   const f=1.55
   particle.scale.set(size,size*f,size)
   particle.rotation.z=.04*cos(Y+j);particle.updateMatrix();drops.setMatrixAt(j,particle.matrix)
 }
 drops.instanceMatrix.needsUpdate=true
 splash.forEach((r,j)=>{r.scale.setScalar(.05+.92*(1-(rtime*1.72+j*.157)%1))})
 for(const [j,h] of outerHands.entries())h.rotation.z= -[.62,4.39,t*.28][j]
 for(const [j,h] of innerHands.entries())h.rotation.z= [(t-37)*.18,(t-37)*.92,Math.floor((t-37)*3)*.47][j]
 gears.forEach((g,k)=>g.rotation.z=(k%2?-1:1)*t*(k<2?.96:1.58))
 lock.visible=t<29.31||t>=37
 gateLight.visible=t>29&&t<30;lock.position.y=1.78-(t<30?ease((t-28.93)*2.48)*1.87:0)
 doors.forEach((d,j)=>d.rotation.y=(j?1:-1)*1.4*(t<30?ease((t-29.17)*1.27):0))
 if(water){
   cloud.scale.setScalar(.34+.82*ease((t-8.1)/3.75))
   cloud.position.y=7.64-.31*q;cloud.children.forEach((m,k)=>m.material.color.set(k%3?"#b4afe0":"#8785cb").lerp(new T.Color("#61beef"),ease((t-9.15)/2.75)*.76))
   for(let j=0;j<ribbons.length;j++){
     const {path,stream,sparks}=ribbons[j],rise=.05+.95*ease((t-7)/2.65)
     stream.scale.y=rise;stream.position.x=.066*sin(t*4+j)
     sparks.forEach((s,k)=>{s.position.copy(path.getPointAt((t*.45+k/6+j*.013)%1));s.position.y*=rise;s.position.z+=.22+.094*sin(k*10+j);s.position.x+=sin(j+k*4+t*2)*.11})
   }
 }
 star.visible=i>=5&&i<=11&&t<28.99
 const pos=orb(i,u,q)
 star.position.set(...pos);star.scale.setScalar((.179+.017*sin(t*6))*(1-ease((t-28.4)*1.71)))
 fire.position.copy(star.position);fire.intensity=star.visible?3.4:0
 trail.forEach((s,j)=>{
  s.visible=star.visible
  const o=orb(i,Math.max(0,u-j*.018),clamp(q-j*.012))
  s.position.set(o[0]+.09*sin(j+t*2),o[1]-.023*j,o[2]+.014*j);s.scale.setScalar(.029*(1-j/13))
 })
 const move=(from,to,aim,end=aim)=>{
   cam.position.fromArray(from).lerp(new T.Vector3(...to),q)
   const target=new T.Vector3(...aim).lerp(new T.Vector3(...end),q)
   cam.lookAt(target)
 }
 switch(i){
 case 0:
  a.head.rotation.x=-.18-.36*ease(u*2.28)
  a.arms[0].rotation.z=-.33-ease(u*2)*.73;a.arms[1].rotation.z=.45+.45*ease(u*2)
  move([1.02,.71,6.67],[-.64,1.87,4.44],[0,1.54,0],[0,2.18,0]);break
 case 1:
  a.root.position.set(0,0,1.12);a.root.scale.setScalar(1)
  a.head.rotation.x=-.37
  move([-1.24,2.62,10.25],[1.12,3.95,9.8],[0,2.08,0],[0,2.42,-.44]);break
 case 2:
  a.root.position.set(-.61,0,.91);a.root.rotation.y=1.16
  move([3.1,2.45,5.45],[1.97,2.63,4.81],[.54,1.88,-.61],[.65,1.89,-.55]);break
 case 3:
  a.root.position.set(-.47,0,.13);a.root.rotation.y=2.42;a.head.rotation.x=-.48
  move([2.4,3.2,7.7],[1.16,1.37,8.8],[0,1.65,-1.67],[0,3.45,-2]);break
 case 4:move([-2.46,3.7,7.83],[1.65,6.54,6.2],[0,4.88,-3],[0,6.76,-3]);break
 case 5:
  a.root.position.x=-.27;a.head.rotation.set(.21-.19*e,.5,.13)
  move([1.29,.44,6.38],[.31,1.48,5.8],[.16,1.56,0],[.06,1.99,0]);break
 case 6:
  a.root.position.x=-.29;a.head.rotation.set(.03,.58,.13);a.arms[1].rotation.z=1.22
  move([1.26,2.02,5.65],[.08,2.68,4.84],[.07,2.27,.25],[.09,2.32,.21]);break
 case 7:
  a.root.position.set(-.32,0,.11-1.17*u);a.root.rotation.y=2.96
  move([-.71,1.19,7.11],[-.97,2.51,4.26],[.14,1.66,-.3],[.15,1.59,-3.2]);break
 case 8:
  a.root.position.set(-.53,0,-2.81);a.root.rotation.y=2.23;a.head.rotation.x=.16*sin(t*4)
  move([2.1,1.43,3.56],[1.1,1.67,2.87],[.1,1.83,-3.19],[0,1.91,-3.3]);break
 case 9:
  a.root.position.set(-.51,0,-3.05);a.root.rotation.y=2.96;a.head.rotation.x=-.5
  move([-1.45,1.22,8.15],[.27,.97,7.12],[0,4.24,-5.2],[0,5.61,-5.7]);break
 case 10:move([.57,2.01,-1.34],[-.31,1.7,-2.07],[0,1.94,-5.34]);break
 case 11:move([-.17,1.75,-2.34],[.23,1.89,-2.98],[0,1.85,-5.29]);break
 case 12:
  a.root.position.set(-.41,0,.27);a.root.rotation.y=2.55;a.head.rotation.x=-.46
  move([1.06,1.25,9.2],[-.86,2.2,8.4],[0,2.97,-.64],[0,3.32,-.53]);break
 case 13:
  a.root.position.set(-.19,0,.16);a.root.rotation.y=.35;a.head.rotation.x=-.38
  move([.74,1.3,5.43],[-.87,1.84,4.88],[0,2.32,0],[0,2.68,0]);break
 case 14:move([-1.26,3.08,6.58],[.13,3.4,5.29],[0,3.4,-1.25]);break
 case 15:
  a.head.rotation.x=-.36;a.arms[1].rotation.z=1.22
  move([1.7,1.88,6.72],[-1.43,2.06,6.31],[0,1.48,0],[0,1.57,0]);break
 }
 return i
}



const output=document.createElement('canvas'),ctx=output.getContext('2d')
const renderer=new T.WebGLRenderer({antialias:true,preserveDrawingBuffer:true})
renderer.outputColorSpace=T.SRGBColorSpace
const jets=group(town)
for(let k of [-1,1]){
 const x=k*1.07
 const pond=ball(jets,'#26ceff',x,.03,.86,.55,.027,.36)
 for(let j=0;j<3;j++){
   const ring=tor(jets,'#a5f9ff',x,.075,.86,.2+j*.112,.014)
   ring.rotation.x=-Math.PI/2
 }
 for(let j=0;j<7;j++){
   const a=j*2*pi/7
   const curve=new T.CatmullRomCurve3([new T.Vector3(x+.29*sin(a),.04,.86+.28*cos(a)),new T.Vector3(x+.13*sin(a),.22,.86+.12*cos(a)),new T.Vector3(x,.49,.86)])
   mesh(jets,new T.TubeGeometry(curve,7,.019,5,false),'#82eeff',0,0,0,false)
 }
 for(let j=0;j<4;j++){
   const drop=group(jets,x,0,.86)
   mesh(drop,tear,'#35e5ff',0,0,0)
   ball(drop,'white',.22,-.26,.613,.132,.31,.083,false)
   cyl(drop,'#87eaff',0,-2.31,0,.017,3.11,.17,8,false)
   for(let d of [-1,1])ball(drop,'#a7fcff',d*.4,-1.53,.15,.073,.39,.075,false)
   drop.userData.jet=[k,j]
 }
}
function lift(t){
 jets.visible=t<2.5
 if(!jets.visible)return
 for(const obj of jets.children){
   if(!obj.userData.jet)continue
   const [k,j]=obj.userData.jet
   const phase=(t*2.42+j*1.22+(k===1?.96:.61))%4.88
   obj.position.set(k*(1.06+.067*sin(t*8+j)),phase,.86)
   obj.scale.setScalar(.184*ease(phase*2.15))
 }
}
const observations={checked:0,collisions:0,staticCamera:0}
let lastPose='',signature=''
function rigKey(){
 const list=[]
 hero.root.traverse(m=>{
   if(m.isMesh)list.push([m.geometry.uuid,m.material.uuid,m.material.color.getHex()])
 })
 return JSON.stringify(list)
}
function faces(){
 const boxes=[]
 for(const actor of [hero,...people.map(x=>x.a)]){
   if(!actor.root.visible||actor!==hero&&!crowd.visible)continue
   const points=[]
   for(const x of [-.76,.76])for(const y of [-.12,1.18])for(const z of [-.58,.58]){
     points.push(new T.Vector3(x,y,z).applyMatrix4(actor.head.matrixWorld).project(cam))
   }
   const xx=points.map(p=>540*(1+p.x)), yy=points.map(p=>960*(1-p.y))
   boxes.push([Math.min(...xx),Math.min(...yy),Math.max(...xx),Math.max(...yy)])
 }
 return boxes
}
function wordsAt(rows,y,sz,active,accent=false){
 const g=ctx
 g.save()
 g.textAlign='left';g.textBaseline='middle';g.lineJoin='round';g.lineWidth=15;g.strokeStyle='#120921'
 g.font='900 '+sz+'px Reel'
 const text=rows.join(' '), width=g.measureText(text).width
 const scale=Math.min(1,852/width)
 const left=506-width*scale/2
 g.translate(left,y);g.scale(scale,scale)
 let x=0
 for(let j=0;j<rows.length;j++){
   let s=rows[j]
   g.fillStyle=j===active||accent?'#ffec57':'#ffffff'
   g.strokeText(s,x,0);g.fillText(s,x,0)
   x+=g.measureText(s+' ').width
 }
 g.restore()
}
function titles(t,idx){
 const boxes=faces()
 const safe=(lo,hi)=>!boxes.some(([x,y,r,b])=>x<950&&r>60&&y<hi&&b>lo)
 if(idx===15){
   if(!safe(1060,1470))throw Error('CTA covers face at '+t)
   const wash=ctx.createLinearGradient(0,960,0,1580)
   wash.addColorStop(0,'#10082200');wash.addColorStop(1,'#100822fd')
   ctx.fillStyle=wash;ctx.fillRect(0,960,1080,960)
   const c=series.cta.split(' ')
   wordsAt(c.slice(0,4),1124,77,-1)
   wordsAt(c.slice(4,9),1215,78,-1)
   ctx.fillStyle='#7224e3';ctx.beginPath();ctx.roundRect(92,1298,827,132,33);ctx.fill()
   wordsAt(c.slice(9),1363,85,-1,true)
   return
 }
 const relevant=plan.chunks.filter(chunk=>chunk[0][3]===idx)
 const chunk=relevant.filter(x=>x[0][1]<=t+.012).at(-1)||relevant[0]
 if(!chunk||t>chunk.at(-1)[2]+.38)return
 const active=chunk.findIndex(w=>t>=w[1]-.012&&t<w[2]-.012)
 const pos=[1290,1390,1170,321,440].find(y=>safe(y-77,y+77))
 if(!pos)throw Error('Caption intersects projected face at '+t)
 if(chunk.length>5)throw Error('Caption too long')
 wordsAt(chunk.map(w=>w[0]),pos,idx===0?109:80,active)
}
window.init=async(w,font)=>{
 const face=await new FontFace('Reel','url('+font+')',{weight:'900'}).load()
 document.fonts.add(face)
 output.width=w;output.height=w*16/9;renderer.setSize(w,w*16/9)
 signature=rigKey()
}
window.inspect=()=>observations
window.frame=t=>{
 const idx=stage(t)
 lift(t)
 renderer.render(scene,cam)
 const cameraKey=cam.matrixWorld.elements.join(',')
 if(cameraKey===lastPose)observations.staticCamera++
 lastPose=cameraKey
 if(rigKey()!==signature)throw Error('Hero changed at '+t)
 observations.checked++
 ctx.drawImage(renderer.domElement,0,0)
 ctx.save();ctx.scale(output.width/1080,output.width/1080)
 const shadow=ctx.createRadialGradient(540,849,358,540,938,1237)
 shadow.addColorStop(0,'#17092d00');shadow.addColorStop(1,'#15052088')
 ctx.fillStyle=shadow;ctx.fillRect(0,0,1080,1920)
 if(t>=29.76&&t<30.12){
   ctx.fillStyle='rgba(255,222,157,'+.78*clamp(t<30?(t-29.76)/.24:(30.12-t)/.12)+')';ctx.fillRect(0,0,1080,1920)
 }
 if(t>=37&&t<37.24){ctx.fillStyle='rgba(255,234,193,'+(.52*(1-(t-37)/.24))+')';ctx.fillRect(0,0,1080,1920)}
 titles(t,idx)
 ctx.restore()
 return output.toDataURL('image/jpeg',.958).split(',')[1]
}
