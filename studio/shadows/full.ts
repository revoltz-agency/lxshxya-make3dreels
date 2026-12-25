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
