from pathlib import Path
def fix(name,pairs):
 p=Path(name);s=p.read_text(encoding='utf-8-sig')
 for a,b in pairs:
  assert a in s,a
  s=s.replace(a,b)
 p.write_text(s,encoding='utf8')
fix('reel.ts',[
('const arm=group(body','const arm=group(body'),
('tuft.rotation.z=.24+.31*sin(i*1.25)','tuft.rotation.z=.38+.57*sin(i*1.25)'),
('box(head,hair,x,1.22+.064*cos(i*2)','box(head,hair,x,1.26+.124*cos(i*2)'),
('   box(body,\'#211831\'',"""   for(let k of [-1,1]){
     const lock=box(head,'#111020',.736*k,1.272,.24,.258,.642,.33,.04)
     lock.rotation.z=-k*.81
   }
   box(body,'#211831'"""),
('batch(houses)',"""const square=group(town)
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
batch(houses)""")])
fix('scene.part',[
('canopy.position.x=-.36','canopy.position.x=0'),
("outside.visible=!water;","outside.visible=i>=7;square.visible=i<7;"),
("a.mouth.scale.y=.117+.021*sin(t*5)","a.mouth.scale.y=([0,1,5,12,13,15].includes(i)?.117:.048)+.012*sin(t*5)"),
("const f=t>=37?1:1.55","const f=1.55"),
("const star=group(scene)","""const front=Array.from({length:13},(_,k)=>{
 const group1=group(scene)
 mesh(group1,tear,new T.MeshStandardMaterial({color:'#5edaff',emissive:'#287dba',emissiveIntensity:.71,roughness:.21}),0,0,0)
 ball(group1,'#deffff',.24,-.34,.638,.118,.23,.09,false)
 return group1
})
const star=group(scene)"""),
(" const rtime=Math.min(t,37)",""" const rtime=Math.min(t,37)
 front.forEach((m,j)=>{
   m.visible=i===0||i===15||i===1
   const x=(j%2?-1:1)*(.54+.14*(j%4)+.18*sin(j*22))
   m.position.set(x,(j*1.97+rtime*(1.63+.25*(j%4)))%4.8,1.18+.39*cos(j*3))
   m.scale.setScalar(.077+.036*sin(j*1.6))
 })"""),
("case 6:return [.75+.25*sin(u*2),2.2+.18*sin(u*3),.49]","case 6:return [.594+.075*sin(u*2),2.39+.138*sin(u*3),.67]"),
("case 7:return [.62+.22*sin(u*4),1.83+.19*sin(5*u),-1.2-1.19*u]","case 7:return [.71+.12*sin(u*4),2.094+.19*sin(5*u),-1.2-1.19*u]"),
("case 8:return [.58+.08*sin(u*2),1.85+.095*sin(4*u),-3.98]","case 8:return [.5+.08*sin(u*2),2.14+.095*sin(4*u),-3.98]"),
("return [.62-.16*q,2.17-.29*q,-4.78]","return [.52-.12*q,2.17-.29*q,-4.78]"),
("return [.46*(1-ease(q*1.46)),1.88-.08*q,-4.78-.6*ease(q*1.5)]","return [.4*(1-ease(q*1.65)),1.88-.05*q,-4.78-.5*ease(q*1.52)]"),
("move([1.02,.71,5.4],[-.64,1.87,3.81],[0,1.54,0],[0,2.21,0])","move([1.02,.71,6.67],[-.64,1.87,4.44],[0,1.54,0],[0,2.18,0])"),
("move([3.1,2.45,4.37],[1.97,2.63,3.63]","move([3.1,2.45,5.45],[1.97,2.63,4.81]"),
("a.head.rotation.set(.54-.51*e","a.head.rotation.set(.33-.29*e"),
("move([1.29,.44,5.18],[.31,1.48,4.76],[.16,1.24,0],[.06,1.99,0])","move([1.29,.44,6.38],[.31,1.48,5.8],[.16,1.56,0],[.06,1.99,0])"),
("move([1.26,2.02,3.76],[.08,2.68,3.46],[.11,2.27,.25],[.09,2.32,.21])","move([1.26,2.02,5.65],[.08,2.68,4.84],[.07,2.27,.25],[.09,2.32,.21])"),
("move([2.2,1.19,5.65],[.47,2.51,3.06]","move([-.71,1.19,6.72],[-1.19,2.51,3.77]"),
("move([2.7,1.43,1.15],[1.1,1.67,1.22]","move([2.1,1.43,3.56],[1.1,1.67,2.87]"),
("move([1.15,2.01,-2.19],[-.52,1.7,-3.15]","move([.57,2.01,-1.34],[-.31,1.7,-2.07]"),
("move([-.53,1.75,-3.37],[.23,1.89,-2.43]","move([-.17,1.75,-2.34],[.23,1.89,-2.98]"),
("move([1.7,1.88,5.58],[-1.43,2.06,5.48]","move([1.7,1.88,6.72],[-1.43,2.06,6.31]"),
("new T.TubeGeometry(path,40,i%3?.167:.092","new T.TubeGeometry(path,40,i%3?.238:.13"),
("const stream=mesh(river","const stream=mesh(river"),
("sparks:Array.from({length:6},()=>ball(river,'#dcffff',0,0,0,.039,.23,.044,false))","sparks:Array.from({length:10},()=>ball(river,'#dcffff',0,0,0,.017+rand()*.031,.044+rand()*.219,.034,false))"),
("s.position.z+=.19","s.position.z+=.22+.094*sin(k*10+j);s.position.x+=sin(j+k*4+t*2)*.11"),
("a.root.position.set(-.68,0,.13)","a.root.position.set(-.47,0,.13)"),
("a.root.position.set(-.5,0,.27)","a.root.position.set(-.41,0,.27)"),
("move([1.06,1.25,7.6],[-.86,2.2,7.12]","move([1.06,1.25,9.2],[-.86,2.2,8.4]"),
("lock.visible=t<29.31","lock.visible=t<29.31"),
("const innerA", "const innerA") if False else ('const doors=[]','const doors=[]') if False else ('const outerHands=',"""const gateLight=box(tower,'#ffdf86',0,1.97,1.98,2.55,3.88,.04,0,false)
const outerHands="""),
("lock.position.y=1.78","gateLight.visible=t>29&&t<30;lock.position.y=1.78")])
fix('finish.part',[(" if(t>=37&&t<37.24)",""" if(t>=29.72&&t<30.16){
   ctx.fillStyle='rgba(255,222,157,'+clamp(t<30?(t-29.72)/.28:(30.16-t)/.16)+')';ctx.fillRect(0,0,1080,1920)
 }
 if(t>=37&&t<37.24)""")])

