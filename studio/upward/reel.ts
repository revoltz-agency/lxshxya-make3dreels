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
const hero=character(scene,true,'#13121f','#0e0e19')
const town=group(scene),houses=group(town),river=group(town),plaza=group(town),crowd=group(town)
const inside=group(scene),outside=group(town)
function home(x,z,i){
 const c=['#ec665a','#258da5','#ffc055','#c05291','#9692ed','#48bfa3'][i%6],h=3.2+rand()*3.2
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

