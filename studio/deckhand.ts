import * as T from '../references/source/node_modules/three/build/three.module.js'

// Pier and articulated deckhand share the hull's lights and depth buffer.
export function deckhand(scene,mesh,mat){
 const dock=new T.Group(),body=new T.Group(),head=new T.Group()
 scene.add(dock);dock.add(body);body.add(head)
 dock.position.set(-.56,.09,1)
 dock.scale.setScalar(.62)
 const ink=mat('#15192c'),gold=mat('#ffac18'),white=mat('#fff6db'),red=mat('#ee5420'),wood=mat('#9c5630')
 function oval(parent,m,x,y,z,w,h=w,d=w){
  const part=mesh(new T.SphereGeometry(1,28,18),m,x,y,z,parent)
  part.scale.set(w,h,d);return part
 }
 for(let i=0;i<11;i++){
  const plank=mesh(new T.BoxGeometry(1.55,.14,.25),i%3?wood:mat('#b97743'),0,-.08,i*.26-.55,dock)
  for(const x of [-.62,.62])oval(plank,ink,x,.07,0,.025,.01,.025)
 }
 for(const x of [-.7,.7]){
  mesh(new T.CylinderGeometry(.105,.12,1.4,12),wood,x,-.27,.86,dock)
  for(let j=0;j<3;j++)mesh(new T.TorusGeometry(.11,.02,8,18),white,x,.23+j*.04,.86,dock).rotation.x=Math.PI/2
 }
 const ring=mesh(new T.TorusGeometry(.26,.075,12,48),red,.6,.22,.99,dock)
 for(let j=0;j<4;j++)mesh(new T.TorusGeometry(.26,.078,10,8,.34),white,0,0,0,ring).rotation.z=j*Math.PI/2
 body.position.y=.58
 oval(body,gold,0,.26,0,.28,.42,.22)
 mesh(new T.CylinderGeometry(.264,.25,.07,28),white,0,.17,0,body).scale.z=.8
 head.position.y=1.04
 oval(head,white,0,0,0,.51,.49,.46)
 oval(head,gold,0,.31,0,.54,.34,.49)
 oval(head,gold,.05,.29,.13,.6,.075,.55)
 oval(head,ink,0,.37,.018,.54,.09,.49)
 oval(head,white,.04,.395,.51,.08)
 const mouth=oval(head,ink,0,-.18,.433,.1,.06,.024)
 const grin=mesh(new T.TorusGeometry(.116,.021,10,24,2.65),ink,0,-.108,.44,head)
 grin.rotation.z=Math.PI+.25
 const limbs=[-1,1].map(side=>{
  const eye=oval(head,ink,side*.176,.015,.43,.064,.089,.045)
  oval(eye,white,-.22,.36,.85,.27)
  const brow=oval(head,ink,side*.18,.16,.43,.118,.029,.024)
  const arm=new T.Group();body.add(arm);arm.position.set(side*.215,.47,0)
  mesh(new T.CylinderGeometry(.057,.052,.35,14),ink,0,-.17,0,arm)
  const elbow=new T.Group();arm.add(elbow);elbow.position.y=-.34
  mesh(new T.CylinderGeometry(.05,.048,.32,14),ink,0,-.15,0,elbow)
  const hand=oval(elbow,white,0,-.34,0,.105)
  const finger=oval(elbow,white,0,-.45,0,.042,.14,.045)
  mesh(new T.CylinderGeometry(.065,.06,.5,16),ink,side*.132,-.26,0,body)
  oval(body,ink,side*.145,-.5,.04,.12,.074,.17)
  return {side,eye,brow,arm,elbow,finger}
 })
 return (i,u,q,speaking)=>{
  dock.visible=[0,3,6].includes(i)
  if(!dock.visible)return
  const {sin,PI}=Math,cta=i===6,panic=i===0,point=cta||i===1
  const spring=Math.sin(Math.min(1,q*2.8)*PI)**2
  const jump=panic||i===3?.3*spring:0
  ring.position.x=cta?-.42:.6
  body.position.y=.58+jump
  head.rotation.order='YXZ'
  body.rotation.z=(panic?.15:-.095)*sin(q*PI)
  body.scale.y=1+.08*jump-.045*sin(q*PI*6)*(1-q)
  head.rotation.set((cta?.14:-.08)+.07*sin(u*6),.32+.36*sin(PI*q),.1*sin(u*4))
  const happy=cta||i===3
  grin.visible=happy&&!speaking;mouth.visible=!grin.visible
  mouth.scale.y=(panic?.105:.055)+(speaking?.036*sin(19*u):0)
  for(const {side,eye,brow,arm,elbow,finger} of limbs){
   eye.position.x=side*.176+.032*sin(PI*q)
   eye.scale.y=(panic?.11:.079)*(1-.95*Math.exp(-(((q-.61)/.035)**2)))
   brow.rotation.z=side*(panic?-.42:.22)*sin(PI*q)
   brow.position.y=.155+(panic?.052:.026)*sin(PI*q*2)
   const aim=side===1&&point
   finger.visible=aim
   arm.rotation.y=side<0?1.48:0
   arm.rotation.z=side*(aim?(cta?.93:1.56)+.11*sin(u*5):point?.3:1.55+.85*spring+.18*sin(5*u))
   elbow.rotation.z=side*(aim?.08:.62+.3*sin(6*u))
  }
 }
}
