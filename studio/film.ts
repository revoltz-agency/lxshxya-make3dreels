import {hullEnds,createSea,weatheredSteel,macroLens} from './sea'
import {pier,turnValve} from './deckhand'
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
function world(name,mode,mechanism3d){
 const low=mode==='Draft'||mode==='Performance',cinema=mode==='Cinematic'
 const marine=mechanism3d==='ship-tank-cutaway'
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
 if(name==='Coast'&&!marine){
   box(0,-.19,-9,38,.1,18,dark)
   for(let i=0;i<(low?36:120);i++)box(rand()*14-7,-.13,-rand()*10,rand()*.9,.012,.05,'#7acbc4')
   for(let i=0;i<6;i++)shape(new T.CylinderGeometry(.47-i*.032,.502-i*.032,.48,22),i%2?'#fff2df':'#bd3737',-1.52,i*.48+.24,-4.2)
   box(-1.52,3.06,-4.2,.58,.4,.58,'#334155')
   shape(new T.ConeGeometry(.51,.32,16),'#a02c35',-1.52,3.42,-4.2)
   box(-1.52,3.06,-3.9,.37,.24,.026,'#ffda76')
 }
 if(!marine)box(0,-.21,['Coast','Harbor','Oasis','Islands'].includes(name)?2:0,30,.4,['Coast','Harbor','Oasis','Islands'].includes(name)?6:30,ground)
 for(let i=0;!marine&&i<(low?28:86);i++){
   let z=rand()*5-3.6,x=rand()*9-4.5,r=.04+rand()*.23
   if(Math.abs(x)<.68||name==='City'||(['Coast','Harbor','Oasis','Islands'].includes(name)&&z<-.85))continue
   if(name==='Forest'){
     for(let j=0;j<3;j++)shape(new T.ConeGeometry(.05,r*1.9,4),j===0?'#a6c447':'#427836',x+j*.06,r*.82,z).rotation.z=.32-j*.32
   }else rock(x,0,z,r,rand()>.48?dark:ground).scale.y=.3+rand()*.5
 }
 const shadow=shape(new T.CircleGeometry(.59,32),'#181630',0,.003,0,false)
 shadow.material.transparent=true;shadow.material.opacity=.32;shadow.rotation.x=-pi/2;shadow.scale.y=.45
 if(marine)sunMesh.userData.dynamic=true
 const animate=decorate({scene,name,shape,box,rock,rand,low,cinema,dark,ground})
 if(mechanism3d==='ship-tank-cutaway'){
  // REAL 3D mechanism (not a 2D overlay): hull cutaway built from Three.js
  // geometry inside the scene, so camera parallax/depth/lighting apply.
  // One driver (fill 0..1) moves water, settle, roll, valves, bubbles --
  // parts are never independently keyframed. Original geometry/materials.
  const ship=new T.Group();ship.position.set(.35,.55,-1.9);scene.add(ship)
  const rim=new T.DirectionalLight(0x9fd8ff,1.5);rim.position.set(5,4,-4);scene.add(rim)
  const fill=new T.PointLight(0xffe2b0,18,14);fill.position.set(-3,3,2);scene.add(fill)
  const mat=(c,r=.75,m=.15,extra={})=>new T.MeshStandardMaterial({color:c,roughness:r,metalness:m,flatShading:false,...extra})
  const mesh=(geo,material,x,y,z,parent=ship)=>{const o=new T.Mesh(geo,material);o.position.set(x,y,z);o.castShadow=o.receiveShadow=true;parent.add(o);return o}
  ship.scale.setScalar(.64)
  const stage=pier(scene,mesh,mat),sea=createSea(scene,low)
  const hull=weatheredSteel(rand),hullIn=mat('#1e293b',.8,.2),deck=mat('#8a5a33',.9,0),
        steel=mat('#94a3b8',.35,.8),brass=mat('#c9973f',.35,.85),
        glass=mat('#bfe9ff',.1,.1,{transparent:true,opacity:.13,depthWrite:false}),
        waterM=mat('#0799cf',.21,.03,{transparent:true,opacity:.77,emissive:0x003858,depthWrite:false}),
        foam=mat('#e8f6ff',.6,0)
  hullEnds(mesh,hull,deck,brass,steel)
  mesh(new T.BoxGeometry(4.12,1.5,.14),hullIn,0,.1,-.62)
  mesh(new T.BoxGeometry(4.12,.22,1.35),hull,0,-.62,0)
  mesh(new T.BoxGeometry(4.12,.18,1.45),deck,0,.92,0)
  for(const side of [-1,1])mesh(new T.BoxGeometry(.14,1.5,1.35),hull,side*2.04,.1,0)
  mesh(new T.BoxGeometry(4.4,.12,.12),brass,0,.78,.68) // front rim rail, in-world
  mesh(new T.BoxGeometry(4.4,.12,.12),hull,0,-.48,.68)
  // cabin, mast, container (matte, no emissive/glow planes)
  mesh(new T.BoxGeometry(1.05,.85,.95),mat('#f2e8d5',.85,0),-.9,1.42,-.1)
  mesh(new T.BoxGeometry(1.15,.12,1.05),mat('#bd3737',.7,.1),-.9,1.9,-.1)
  mesh(new T.CylinderGeometry(.045,.045,1.7,10),deck,1.16,1.8,-.56)
  const cord=mat('#3e4447',.93,0)
  for(const x of [-1.87,1.94]){
    const stay=new T.CatmullRomCurve3([new T.Vector3(1.16,2.51,-.56),new T.Vector3((x+1.16)/2,1.62,-.42),new T.Vector3(x,1.04,-.61)])
    mesh(new T.TubeGeometry(stay,16,.012,6,false),cord,0,0,0)
  }
  mesh(new T.BoxGeometry(.64,.05,.06),steel,1.16,2.28,-.56)
  mesh(new T.SphereGeometry(.064,12,8),mat('#ffd799',.3,.28,{emissive:0xff9620}),1.16,2.67,-.56)
  const exhaust=mat('#b33922',.65,.25)
  mesh(new T.CylinderGeometry(.14,.18,.82,20),exhaust,-1.77,1.43,-.22)
  mesh(new T.CylinderGeometry(.16,.16,.16,20),cord,-1.77,1.8,-.22)
  mesh(new T.CylinderGeometry(.16,.16,.085,20),foam,-1.77,1.62,-.22)
  for(let j=0;j<3;j++){
    const x=-1.21+j*.31
    mesh(new T.BoxGeometry(.265,.31,.06),steel,x,1.55,.39)
    mesh(new T.BoxGeometry(.213,.25,.04),mat('#0c3948',.26,.28),x,1.55,.43)
    mesh(new T.BoxGeometry(.18,.024,.015),mat('#87ced5'),x,1.63,.455)
  }
  for(let j=0;j<2;j++)mesh(new T.BoxGeometry(.05,.25,.27),mat('#153149'),-1.43,1.55,-.28+j*.38)
  for(let j=0;j<9;j++)mesh(new T.BoxGeometry(.038,.34,.038),steel,-2+j*.5,1.17,-.64)
  mesh(new T.BoxGeometry(4.1,.04,.04),steel,0,1.33,-.64)
  // cargo crane: tower/jib/trolley/cable, container lowers in drain phase
  const crane=new T.Group();crane.position.set(2.55,.95,-.25);ship.add(crane)
  mesh(new T.BoxGeometry(.16,2.9,.16),brass,0,1.45,0,crane)
  mesh(new T.BoxGeometry(2.5,.14,.14),brass,-1.05,2.88,0,crane)
  mesh(new T.BoxGeometry(.34,.24,.3),brass,-1.2,2.72,0,crane)
  const cable=mesh(new T.CylinderGeometry(.025,.025,1,8),hullIn,-1.2,2.2,0,crane)
  const cargo=new T.Group();cargo.position.set(1.35,3.55,-.05);ship.add(cargo)
  mesh(new T.BoxGeometry(1.25,.72,.95),mat('#c65a2e',.6,.35),0,0,0,cargo)
  for(let i=0;i<5;i++)mesh(new T.BoxGeometry(.07,.66,.03),mat('#a84a24',.6,.35),-.47+i*.24,0,.49,cargo)
  for(let n=0;n<6;n++){
    const brace=mesh(new T.BoxGeometry(.055,.57,.055),brass,-.18,.24+n*.46,0,crane)
    brace.rotation.z=(n%2?1:-1)*.68
  }
  mesh(new T.BoxGeometry(.075,2.9,.12),brass,-.36,1.45,0,crane)
  // depth layers: foreground buoy/waves (occluders), background island+distant ship
  sunMesh.position.set(1.09,3.95,-10);sunMesh.scale.setScalar(.235)
  // Limb darkening and a soft scattering halo, occluded by the cloud bank.
  sunMesh.material.dispose()
  sunMesh.material=new T.ShaderMaterial({
    vertexShader:`varying vec3 n; void main(){n=normalMatrix*normal;
      gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,
    fragmentShader:`varying vec3 n;void main(){
      vec3 N=normalize(n);
      float warmth=clamp(.65*N.z+.32*N.y+.13,0.,1.);
      gl_FragColor=vec4(mix(vec3(1.,.28,.035),vec3(1.,.98,.77),warmth),1.);
      #include <colorspace_fragment>
    }`})
  const glow=document.createElement('canvas');glow.width=glow.height=256
  const hazeCtx=glow.getContext('2d'),falloff=hazeCtx.createRadialGradient(128,128,0,128,128,128)
  falloff.addColorStop(0,'#ffe7a4');falloff.addColorStop(.24,'#ffcd7785');falloff.addColorStop(1,'#ffb55500')
  hazeCtx.fillStyle=falloff;hazeCtx.fillRect(0,0,256,256)
  const halo=new T.Sprite(new T.SpriteMaterial({map:new T.CanvasTexture(glow),blending:T.AdditiveBlending,depthWrite:false}))
  halo.material.opacity=.71;halo.scale.set(12,12,1);sunMesh.add(halo)
  const cloud=mat('#e5f0f3',1,0),cloudBank=new T.Group()
  scene.add(cloudBank)
  for(let i=0;i<17;i++){
    const puff=mesh(new T.SphereGeometry(1,18,12),cloud,(i%8-4)*2+rand()*1.8,1.72+rand()*.9,-10-rand()*3,cloudBank)
    const tuft=mesh(new T.SphereGeometry(1,16,10),cloud,.22,.47,0,puff)
    tuft.scale.set(.54,.88,.81);tuft.castShadow=false
    puff.scale.set(.4+rand()*.62,.09+rand()*.19,.45);puff.castShadow=false
  }
  const skyCanvas=document.createElement('canvas');skyCanvas.width=2;skyCanvas.height=256
  const skyCtx=skyCanvas.getContext('2d'),bank=skyCtx.createLinearGradient(0,0,0,256)
  bank.addColorStop(0,'#102039');bank.addColorStop(.62,'#92aeba')
  skyCtx.fillStyle=bank;skyCtx.fillRect(0,0,2,256)
  const stormSky=new T.CanvasTexture(skyCanvas);stormSky.colorSpace=T.SRGBColorSpace
  const clearSky=scene.background
  const drops=new T.BufferGeometry(),lines=[]
  for(let i=0;i<1700;i++){
    const x=rand()*12-6,y=rand()*8,z=rand()*9-6
    lines.push(x,y,z,x+.045,y+.15+rand()*.15,z)
  }
  drops.setAttribute('position',new T.Float32BufferAttribute(lines,3))
  const rain=new T.LineSegments(drops,new T.LineBasicMaterial({color:0xb5e7ff,transparent:true,opacity:.63,depthWrite:false}))
  scene.add(rain)
  const island=mat('#245351',.96,0)
  for(let i=0;i<32;i++){
    const x=rand()*4-2
    const hill=mesh(new T.DodecahedronGeometry(1,0),island,x-1.48,.04,-8.7-rand()*1.2,scene)
    hill.scale.set(.75,.3+(2-Math.abs(x))*.74*rand(),.9)
    mesh(new T.ConeGeometry(.15,.58,7),mat('#224943'),x-1.48,hill.scale.y+.15,hill.position.z,scene)
  }
  const buoy=mesh(new T.CylinderGeometry(.13,.21,.58,18),mat('#db3e1a',.45,.12),1.15,.04,1.45,scene)
  mesh(new T.CylinderGeometry(.155,.17,.1,18),foam,0,.1,0,buoy)
  mesh(new T.ConeGeometry(1.5,1.1,7),mat('#2e5d4b',.9,0),-3.6,.15,-6.5,scene)
  mesh(new T.BoxGeometry(1.6,.35,.5),mat('#475569',.7,.3),5.4,.05,-9,scene)
  mesh(new T.BoxGeometry(.5,.55,.45),mat('#e2e8f0',.85,0),5.2,.48,-9,scene)
  // hull detail: deck planks, rivet stripe, tank level ticks (materials/depth)
  for(let i=0;i<9;i++)mesh(new T.BoxGeometry(.04,.03,1.4),mat('#6d4525',.95,0),-2+i*.5,1.02,0)
  for(let i=0;i<12;i++)mesh(new T.SphereGeometry(.035,8,6),brass,-2.05+i*.37,-.48,.7)
  // two ballast tanks: glass front, steel frame, water VOLUME inside
  const tanks=[],valves=[],bubbles=[]
  const ripple=new T.MeshBasicMaterial({vertexColors:true,transparent:true,opacity:.78,depthWrite:false,side:T.DoubleSide})
  for(const x of[-1.05,1.05]){
    mesh(new T.BoxGeometry(1.7,1.15,.1),hullIn,x,.08,-.5)
    for(const side of[-1,1])mesh(new T.BoxGeometry(.1,1.15,1.05),steel,x+side*.82,.08,0)
    mesh(new T.BoxGeometry(1.74,.1,1.1),steel,x,.68,0)
    mesh(new T.BoxGeometry(1.74,.1,1.1),hull,x,-.52,0)
    mesh(new T.BoxGeometry(1.62,1.08,.05),glass,x,.08,.54).castShadow=false
    for(let i=0;i<5;i++)mesh(new T.BoxGeometry(i%2?.16:.26,.035,.03),foam,x+.68,-.38+i*.23,.58)
    // The top and four sides share edge heights. No separate foam plate.
    const liquid=new T.BoxGeometry(1.52,1,.92,low?14:40,1,low?8:20)
    const vertices=liquid.attributes.position
    const tint=new T.BufferAttribute(new Float32Array(vertices.count*3),3)
    liquid.setAttribute('color',tint)
    const water=mesh(liquid,[waterM,waterM,ripple,waterM,waterM,waterM],x,-.45,0)
    water.castShadow=false
    const copper=mat('#dd7035',.37,.57)
    const run=new T.CatmullRomCurve3([[-.6,-.44],[-.6,.29],[-.43,.46],[.1,.46],[.24,.31],[.24,.16]].map(([dx,y])=>new T.Vector3(x+dx,y,-.26)))
    mesh(new T.TubeGeometry(run,28,.059,12,false),copper,0,0,0)
    for(const y of [-.28,.07,.24])mesh(new T.CylinderGeometry(.086,.086,.065,16),brass,x-.6,y,-.26)
    const led=new T.PointLight(0x64e7ff,2.05,1.9)
    led.position.set(x,.43,.17);ship.add(led)
    mesh(new T.BoxGeometry(.84,.028,.1),mat('#8be2ff',.25,.05,{emissive:0x50cbee}),x,.575,-.15)
    const ribs=mat('#355972',.45,.52)
    for(let j=0;j<5;j++)mesh(new T.BoxGeometry(.034,1.04,.056),ribs,x-.68+j*.34,.08,-.406)
    const glow=mat('#62e4ff',.24,.09,{emissive:0x22cded})
    for(const side of [-1,1])mesh(new T.BoxGeometry(.024,.91,.035),glow,x+side*.742,.08,-.36)
    const inlet=mesh(new T.CylinderGeometry(.046,.032,1,14),mat('#32bbee',.17,.06,{transparent:true,opacity:.81}),x+.24,0,-.26)
    inlet.castShadow=false
    tanks.push({water,tint,inlet,top:Array.from({length:water.geometry.attributes.position.count},(_,k)=>k).filter(k=>water.geometry.attributes.position.getY(k)>0)})
    // intake pipe down to the sea + valve wheel (torus + spokes) on the front
    const pipe=mesh(new T.CylinderGeometry(.09,.09,1.1,12),steel,x,-1.05,.25)
    const valve=new T.Group()
    const valveHeight=x>0?1.69:.87
    valve.position.set(x-.35,valveHeight,.76);ship.add(valve)
    if(x>0){
      mesh(new T.CylinderGeometry(.074,.085,.7,16),steel,x-.35,1.37,.48)
      mesh(new T.CylinderGeometry(.15,.15,.09,16),brass,x-.35,1.06,.48)
      mesh(new T.CylinderGeometry(.12,.12,.28,18),steel,x-.35,valveHeight,.58).rotation.x=pi/2
      mesh(new T.SphereGeometry(.062,14,10),mat('#f84c14',.38,.2),.21,0,.055,valve)
    }
    mesh(new T.TorusGeometry(.21,.045,10,24),brass,0,0,0,valve)
    for(let k=0;k<3;k++){const spoke=mesh(new T.CylinderGeometry(.032,.032,.4,8),brass,0,0,0,valve);spoke.rotation.z=k*pi/3}
    mesh(new T.CylinderGeometry(.075,.075,.32,12),steel,x-.35,valveHeight,.7).rotation.x=pi/2
    valves.push(valve)
    for(let i=0;i<14;i++){
      const b=mesh(new T.SphereGeometry(.035+(i%3)*.014,10,8),foam,x-.65+(i*37%130)/100,-.4,(i%5-2)*.16)
      bubbles.push({b,x:b.position.x,seed:i*.37})
    }
  }
  // propeller at the stern, in the water plane, spins on x
  mesh(new T.CylinderGeometry(.07,.07,.83,16),steel,-2.64,-.53,0).rotation.z=pi/2
  const prop=new T.Group();prop.position.set(-3.02,-.53,0);ship.add(prop)
  for(let k=0;k<3;k++){const blade=mesh(new T.BoxGeometry(.08,.45,.19),brass,0,.3,0,prop);const holder=new T.Group();holder.rotation.x=k*2*pi/3;prop.add(holder);holder.add(blade);blade.position.set(0,.21,0)}
  mesh(new T.SphereGeometry(.13,14,10),steel,0,0,0,prop)
  const jets=[],drains=[]
  const spray=mat('#abedff',.18,0,{transparent:true,opacity:.72})
  for(const side of [-1,1]){
    const curve=new T.QuadraticBezierCurve3(new T.Vector3(side*1.05,-.46,.8),new T.Vector3(side*1.8,-.3,.95),new T.Vector3(side*2.55,-.96,1.1))
    const stream=mesh(new T.TubeGeometry(curve,16,.051,8,false),spray,0,0,0)
    drains.push(stream)
    mesh(new T.CylinderGeometry(.108,.108,.24,16),steel,side*1.05,-.46,.71).rotation.x=pi/2
  }
  for(let i=0;i<18;i++){const j=mesh(new T.SphereGeometry(.05+(i%3)*.02,8,6),foam,0,0,.8);jets.push({j,seed:i*.53,side:i%2?1:-1})}
  for(let j=0;j<5;j++){
    const port=mesh(new T.CylinderGeometry(.11,.11,.06,20),brass,-1.86+j*.92,.82,.73)
    port.rotation.x=pi/2
  }
  const bootShadow=mesh(new T.CircleGeometry(.25,24),new T.MeshBasicMaterial({
    color:0x180f08,transparent:true,opacity:.55,depthWrite:false}),.14,1.035,.55)
  bootShadow.rotation.x=-pi/2;bootShadow.scale.y=.58;bootShadow.castShadow=false
  const baseAnimate=animate
  const shipAnimate=(u,q=0,index=0,insert='')=>{
    const loaded=insert==='tea'||insert==='payoff'
    const bootX=.14+(insert==='slide'?.25*sin(4*u-.6):0)
    bootShadow.position.x=bootX
    baseAnimate(u)
    bootShadow.visible=[0,2,3].includes(index)&&!['inlet','fill','steady'].includes(insert)
    const storm=index===0
    const dock=stage(index)
    scene.background=storm?stormSky:clearSky
    scene.fog.color.set(storm?'#62768a':haze)
    sunMesh.visible=!storm&&index!==2&&index!==4
    cloud.color.set(storm?'#59667d':'#e5f0f3')
    cloudBank.position.set(.18*u,storm?.92:-.28,0)
    light.intensity=storm?1.55:2.45
    rain.visible=storm
    if(storm){
      const pos=drops.attributes.position
      for(let n=0;n<lines.length;n+=6){
        const y=((lines[n+1]-u*6.3)%8+8)%8-.3,x=lines[n]+(y-lines[n+1])*.25
        pos.setXYZ(n/3,x,y,lines[n+2]);pos.setXYZ(n/3+1,x+.045,y+lines[n+4]-lines[n+1],lines[n+5])
      }
      pos.needsUpdate=true
    }
    // scene-phase driver: 0 tilt/empty 1 high 2 fill 3 full/steady 4 half slosh 5 drain
    const open=Math.min(1,Math.max(0,(q-.05)/.77))
    const turn=open*open*(3-2*open)
    const fill=loaded?.14:insert==='valve'?.11*turn:insert==='inlet'?.11+.29*q:insert==='fill'?.4+.6*q:index<=1?0:index===2?Math.max(0,(q-.12)/.88):index===3?1:index===4?.5:index===5?.5-.36*q:.14
    const slosh=index===4?sin(u*6.4)*.21*Math.exp(-.24*u)+.046*sin(9.7*u):0
    // First standing mode has curved shoulders and zero slope at the walls.
    const waveHeight=(x,z)=>{
      const standing=slosh*sin(pi*x/1.52)
      const swell=.57*sin(8*x+5*z+u*5)+.43*sin(14*z-10*x-u*7)
      return standing+Math.min(.062,fill*.55,(1.07-fill*1.02)*.7)*swell
    }
    ship.position.y=.387-.115*fill+.024*sin(u*1.7)+(storm?.085*sin(u*4.1+.4):0)
    // Reverse angles put the pier in the foreground and leave the cutaway to its right.
    const pierView=index===6
    ship.position.z=pierView?-5.98:-1.9
    ship.position.x=pierView?.13:.68
    ship.rotation.z=(index===0?.22*cos(2.65*u+.51*sin(2.37*u))+.085*cos(5.73*u+.35)-.038*sin(1.24*u):index===3?sin(u*2.4)*.045*(1-fill*.6):sin(u*1.9)*.05*(1-fill*.7))-.105*sin(u*6.4+.75)*(index===4?1:0)
    if(insert==='right')ship.rotation.z=.23*cos(5*u)*Math.exp(-1.4*u)
    if(insert==='prop')ship.position.y+=.04
    if(insert==='steady')ship.rotation.z+=.20*Math.min(1,q*2.3)
    if(insert==='heel')ship.rotation.z-=.13*sin(6.4*u)
    ship.rotation.x=slosh*.12
    for(const{water,tint,inlet,top}of tanks){
      const h=Math.max(.02,fill*1.02)
      const gap=.63-h-waveHeight(.24,-.26)
      inlet.visible=index===2&&(q>.09||insert==='inlet'||insert==='fill')&&gap>0
      inlet.scale.set(1+.09*sin(u*27),Math.max(.001,gap),1)
      inlet.position.y=.16-gap/2
      water.scale.y=h;water.position.y=-.47+h/2
      const vertices=water.geometry.attributes.position
      for(const k of top){
        const x=vertices.getX(k),z=vertices.getZ(k)
        const rippleY=waveHeight(x,z),crest=rippleY*3
        const glitter=Math.pow(Math.max(0,sin(z*30+x*5+u*6+crest*3)),8)
        vertices.setY(k,.5+rippleY/h)
        tint.setXYZ(k,.018+.44*glitter,.55+.19*crest+.22*glitter,.79+.17*crest)
      }
      vertices.needsUpdate=tint.needsUpdate=true
      water.geometry.computeVertexNormals()
      water.visible=fill>.01
    }
    const angle=1.12-((insert==='inlet'||insert==='fill')?1:turn)*4.51
    valves.forEach((v,i)=>v.rotation.z=index===2?(i?angle:0):index===5?u*2.4:1.12)
    const deckPoint=(x,y)=>ship.localToWorld(new T.Vector3(x,y,.71))
    dock.userData.controls={
      angle,boot:deckPoint(bootX,1.04),axis:deckPoint(bootX+1,1.04),
      grip:valves[1].localToWorld(new T.Vector3(.21,0,.055))
    }
    prop.rotation.x=u*(index<=1?7:2.2)
    for(const{b,x,seed}of bubbles){
      const rise=(u*(.42+seed*.029)+seed)%1.04
      b.position.y=-.42+rise;b.position.x=x+.04*sin(u*3+seed*9);b.visible=fill>.05&&rise<fill*1.02-.096+waveHeight(b.position.x-Math.sign(x)*1.05,b.position.z)
    }
    const drop=index===5?Math.min(1,q*1.25):index>5||loaded?1:0, easeDrop=drop*drop*(3-2*drop)
    cargo.position.y=3.04-1.67*easeDrop
    cargo.rotation.z=index===5?sin(u*2.2)*.045*(1-easeDrop):0
    cable.scale.y=Math.max(.25,2.72-(cargo.position.y-.95+.36));cable.position.y=2.72-cable.scale.y/2
    crane.visible=cargo.visible=index>=5||loaded
    cable.visible=index===5&&q<.86
    for(const child of drains)child.visible=index===5&&q>.08&&q<.92
    for(const{j,seed,side}of jets){const on=index===5&&q>.08&&q<.92;j.visible=on;if(on){const t=(u*1.4+seed)%1;j.position.set(side*(1.05+t*1.5),-.46+.32*t-.82*t*t,.8+t*.3);j.scale.setScalar(1-t*.5)}}
    buoy.position.x=index===0?2.03:1.15
    buoy.rotation.z=.16*sin(u*3);buoy.position.y=.04+.045*sin(u*3)
    sea(u,storm,ship)
    dock.userData.tank=ship.localToWorld(new T.Vector3(1.05,.1,.52))
    return dock
  }
  return {scene,shadow,animate:shipAnimate,dispose:()=>{clearSky.dispose();stormSky.dispose();halo.material.map.dispose();hull.map.dispose()}}
 }
 return {scene,shadow,animate}
}

// LEGACY 2D mechanism overlay (original): BELOW the quality floor -- the
// Windows test showed it reads cheap/flat vs the lighthouse benchmark.
// Disabled by default; only drawn when a scene explicitly sets
// mechanismOverlay:true (debug). Production mechanism = real 3D geometry
// in world() above (mechanism3d). Kept so old projects still open.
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
 let lens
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
   // A long edit can revisit a V5 phase with a different lens and performance.
   const insert=track.insert
   if(s.mechanism3d==='ship-tank-cutaway'&&track.phase!=null)index=track.phase
   const key=s.world+mode+(s.mechanism3d||'')
   if(!registry.has(key)){
     if(registry.size>=2){
       const [old,{scene,dispose}]=registry.entries().next().value
       dispose?.()
       scene.traverse(o=>{
         if(o.isReflector)o.dispose()
         o.geometry?.dispose()
         if(Array.isArray(o.material))new Set(o.material).forEach(m=>m.dispose())
         else o.material?.dispose()
         o.shadow?.dispose()
       })
       scene.background.dispose();registry.delete(old)
     }
     registry.set(key,world(s.world,mode,s.mechanism3d))
   }
   const {scene,shadow,animate}=registry.get(key)
   const marine=s.mechanism3d==='ship-tank-cutaway'
   const progress=insert==='load'?q*.48:insert==='out'?.48+q*.52:q
   const dock=animate(u,progress,track.cta?6:index,insert)
   const jump=altitude(s.action,q)
   shadow.material.opacity=.32-.42*jump
   shadow.scale.set(1-jump*.45,.45-jump*.22,1)
   shadow.visible=!marine&&s.actor!=='None'
   const ease=q*q*(3-2*q),pan=ease-.5
   const d=({Wide:6.4,Portrait:3.93,'Push in':5.95-1.38*ease,'Pull back':4.5+1.32*ease,Rise:5.55,Drift:5.5})[s.camera]||5.35
   const theta=pan*(s.camera==='Arc left'?-.58:s.camera==='Arc right'?.58:s.camera==='Drift'?.36:.14)
   // ship shot list: tank macro close-ups (fill/slosh), cargo wide, CTA medium
   const shipShot=marine?[
     {d:11.22,x:.82,y:.92},{d:10.12,x:.52,y:.71},{d:5.12,x:1.04,y:.75},
     {d:7.36,x:.91,y:.64},{d:3.45,x:1.35,y:.42},{d:11.12,x:.83,y:.94},
     {d:8.04,x:.19,y:.46}
   ][track.cta?6:index]:null
   if(shipShot){
     const a=index===1?-.74+.43*ease:pan*([0,3,6].includes(index)?-.035:index%2?.36:-.28),dist=shipShot.d-.27*ease
     const cargoPhase=index===5?Math.min(1,Math.max(0,(q-.29)*3.6)):0
     const cargoPush=cargoPhase*cargoPhase*(3-2*cargoPhase)
     const radius=dist-5.6*cargoPush-(index===0?5.5*ease:index===2?.29*ease:index===3?1.25*ease:0)
     const target=shipShot.x+.72*cargoPush
     camera.position.set(target+radius*sin(a),shipShot.y+(dock.visible?1.35:.65)+.44*ease,-1.9+radius*cos(a))
     camera.lookAt(target,shipShot.y+.12*cargoPush,-1.9)
     // [focus x, height, radius, azimuth, travel] in ship world space.
     const reply=insert==='slide'&&u>=track.words[3][1]
     const lensShot=reply?[.85,1.4,5.78,-.18,.85]:{
       empty:[.62,.74,10.1,-.61,.56],captain:[.81,1.45,4.7,.2,.62],prop:[-1.27,.15,2.94,-1.12,.52],
       inlet:[1.46,.48,2.65,.22,.37],fill:[1.34,.46,3.92,-.28,.61],
       steady:[-1.22,.05,3.18,-1.1,.5],right:[.86,.89,10.7,.17,1.45],
       half:[1.33,.53,4.55,-.35,.84],heel:[.79,.78,9.9,.18,2.32],
       load:[.94,1.15,9.66,.14,2.35],out:[1.56,.48,5.94,.41,1.11],
       tea:[.82,1.56,4.2,.15,.58],payoff:[.93,1.04,7.36,-.22,1.13]
     }[insert]
     if(lensShot){
       const [x,y,r,yaw,travel]=lensShot,arc=yaw+.24*pan,range=r-travel*ease
       camera.position.set(x+range*sin(arc),y+.48+.26*ease,-1.9+range*cos(arc))
       camera.lookAt(x,y,-1.9)
     }
   }else{
     const ty=s.camera==='Portrait'?1.23:1.29
     camera.position.set(d*sin(theta),s.camera==='Rise'?.72+1.4*ease:ty+.16+.07*sin(q*pi),d*cos(theta))
     camera.lookAt(0,ty,0)
   }
   shadow.position.x=['Windmill','Snowmill'].includes(s.world)?.57:0
   if(marine&&mode==='Cinematic'&&index===4&&insert!=='heel'){
     lens??=macroLens(width,h)
     lens(renderer,scene,camera,camera.position.distanceTo(new T.Vector3(1.35,.42,-1.9))-.56+.72*Math.min(1,q*2))
   }else renderer.render(scene,camera)
   ctx.drawImage(renderer.domElement,0,0)
   const word=track.words.find(w=>u>=w[1]-.015&&u<w[2]-.015)
   const ph=track.phones?.find(x=>u>=x[1]&&u<x[2])?.[0]
   const mill=s.world==='Windmill'||s.world==='Snowmill'
   const px=mill?.57:0
   const pos=new T.Vector3(px,jump,0).project(camera)
   ctx.save();ctx.scale(width/1080,width/1080)
   if(!marine&&s.mechanismOverlay===true&&s.mechanism)drawMechanism(ctx,s.mechanism,q,u) // 2D overlay OFF by default (below quality floor); explicit debug opt-in only
   const estimatedFaceBottom=(1-pos.y)*960-190*(1920/(2*d*Math.tan(21*pi/180)*220))
   if(marine&&index===2&&!track.cta&&(!insert||insert==='valve')){
     turnValve(ctx,camera,dock.userData.controls,u,q,actor=>drawChar(ctx,{...costume('Sailor'),...actor}))
   }
   if(marine&&insert!=='steady'&&(dock.visible||index===0||index===3)){
     const onDeck=!track.cta
     const feet=(onDeck?dock.userData.controls.boot:dock.position).clone().project(camera)
     const axis=dock.userData.controls.axis.clone().project(camera)
     const ax=(axis.x-feet.x)*540,ay=(feet.y-axis.y)*960
     const actor=pose({...s,actor:'Sailor',prop:'none',action:index===0?'Gasp':'Point'},u,q,p.talk,ph,word)
     if(track.cta){
       const reach=Math.min(1,u/.42),snap=1-(1-reach)**3+Math.sin(reach*pi)*.14
       Object.assign(actor,{armR:.22+.85*snap+.055*sin(u*7),bendR:15*(1-reach),look:1,
         headRot:.18+.08*sin(5*u),lean:.05*snap,eyes:u<.35?'dot':u>.94&&u<1.05?'shut':'sparkle',
         mouth:u<.3?'smirk':'grin'})
     }else if(index===0){
       const recoil=Math.exp(-((u-.6)**2)/.071),blink=(u>.33&&u<.43)||(u>1.76&&u<1.86)
       Object.assign(actor,{look:u<.55?1:u<1.2?-.1:.8,eyes:blink?'shut':u<.33?'ring':u<1.32?'ring':u<1.77?'wedge':'ring',
         mouth:u<.33?'o':u<1?'open':u<1.86?'teeth':'o',brow:-.48-.5*recoil,
         headRot:-.22+.25*sin(4*u),headDY:-14*recoil,lean:-.10*recoil+.06*sin(4*u),
         armR:.66+1.74*recoil+.7*sin(3*u)**2,armL:.48+1.58*recoil+.4*sin(4*u)**2})
     }
     const footX=(1+feet.x)*540,footY=(1-feet.y)*960
     const scale=track.cta?1.86:Math.hypot(ax,ay)/227
     if(!track.cta&&(index===3||u>1.22)){
       const target=dock.userData.tank.clone().project(camera)
       const dx=(1+target.x)*540-footX-38*scale,dy=(1-target.y)*960-footY+212*scale
       const reach=Math.min(1,Math.max(0,(index===3?u:u-1.22)/.38))
       const weight=reach*reach*(3-2*reach)
       actor.armR+=(Math.atan2(dx,dy)-actor.armR)*weight
       actor.bendR=(actor.bendR||0)*(1-weight)
       actor.lean*=1-weight;actor.headRot+=(Math.atan2(dy,dx)*.34-actor.headRot)*weight
       actor.look=1.55
       if(weight>.5){
         actor.eyes=u>1.78&&u<1.87?'shut':'ring'
         actor.mouth=index===3?'grin':'o'
         actor.armL=.33+.15*sin(4*u)
       }
     }
     const captain=insert==='slide'&&u>=(track.words[3]?.[1]??1)
     if(captain)Object.assign(actor,{eyes:'dot',mouth:ph?'open':'smirk',armR:1.37+.1*sin(6*u),armL:.25,lean:.03,headRot:.05,brow:.14})
     if(insert==='captain')Object.assign(actor,{eyes:'ring',armR:2.42+.23*sin(6*u),bendR:48,armL:.45+.43*sin(q*pi),bendL:42,lean:-.14+.12*sin(4*u),headRot:-.15,mouth:word?(ph==='u'?'o':'open'):'teeth'})
     if(insert==='tea'||insert==='payoff'){
       const sip=insert==='tea'?sin(pi*q)**2:0
       Object.assign(actor,{propR:'mug',handFront:true,armR:1.58+.52*sip+.08*sin(u*5),bendR:38,
         armL:.34+(insert==='payoff'?1.65*sin(pi*q):0),headRot:.15+.17*sip,look:1.1,
         eyes:sip>.83?'arc':'dot',mouth:sip>.83?'o':'grin',lean:.07*sin(3*u)})
     }
     ctx.save();ctx.translate(footX,footY);if(onDeck)ctx.rotate(Math.atan2(ay,ax))
     ctx.scale(scale,scale);ctx.translate(-128,-432)
     drawChar(ctx,{...costume(captain?'Keeper':'Sailor'),...actor})
     ctx.restore()
   }
   if(!marine&&s.actor!=='None'){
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
   if(track.cta&&marine){
     ctx.textAlign='center';ctx.lineJoin='round';ctx.lineWidth=16;ctx.strokeStyle='#142338'
     for(const [label,y,size,color] of [['COMMENT',1090,105,'#ffffff'],['REEL',1255,181,'#ffce36']] as const){
       ctx.font='900 '+size+'px Studio';ctx.fillStyle=color
       ctx.strokeText(label,747,y,500);ctx.fillText(label,747,y,500)
     }
     ctx.fillStyle='rgba(6,21,40,.9)'
     ctx.beginPath();ctx.roundRect(74,1310,932,284,34);ctx.fill()
     ctx.fillStyle='#ffffff';ctx.font='900 64px Studio'
     ctx.fillText('Entire video one prompt',540,1383,842)
     ctx.fillStyle='#ffda69';ctx.font='900 116px Studio'
     ctx.fillText('Rs999',540,1495,830)
     ctx.fillStyle='#ffffff';ctx.font='900 62px Studio'
     ctx.fillText('Windows \u00b7 Kokoro voice.',540,1564,832)
   }else if(track.cta){
     if(!marine&&s.actor!=='None'&&estimatedFaceBottom>1055)throw Error('CTA may cover the actor. Change the final framing.')
     const tokens=track.cta.split(' ')
     ctx.lineJoin='round';ctx.lineWidth=14;ctx.strokeStyle='#141122';ctx.textAlign='center'
     ;[tokens.slice(0,4),tokens.slice(4,9),tokens.slice(9)].forEach((row,i)=>{
       const y=1150+i*103
       ctx.font='900 '+(i===2?88:74)+'px Studio';ctx.fillStyle=i===2?'#ffed70':'white'
       ctx.strokeText(row.join(' '),510,y,839);ctx.fillText(row.join(' '),510,y,839)
     })
   }else if(p.captions&&(track.captionCues?.length||word)){
     if(!marine&&s.actor!=='None'&&estimatedFaceBottom>1240)throw Error('Caption may cover the actor. Change the framing.')
     const firstCue=track.captionCues?.[0]
     const cue=marine&&index===0&&firstCue&&u<firstCue.start
       ?firstCue:track.captionCues?.find(c=>u>=c.start-.015&&u<c.end-.015)
     if(track.captionCues?.length&&!cue){/* gap between cues: draw nothing */}
     else{
     const label=cue?cue.label:word[0].replace(/[.,;:!?]+$/,'')
     ctx.textAlign='center';ctx.lineJoin='round';ctx.lineWidth=15;ctx.strokeStyle='#161223'
     const CAP=cue?{x:cue.x,y:cue.y,maxWidth:cue.max_width,font:cue.font_px}:{x:510,y:1330,maxWidth:838,font:index===0?108:81}
     if(marine){CAP.font=index===0?158:134;CAP.y=1490;CAP.x=540;CAP.maxWidth=880}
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
