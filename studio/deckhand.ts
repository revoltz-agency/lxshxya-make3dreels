import * as T from '../references/source/node_modules/three/build/three.module.js'

// 3D pier for the 2D sailor.
export function pier(scene,mesh,mat){
 const dock=new T.Group()
 scene.add(dock)
 dock.position.set(-.385,.09,1)
 dock.scale.setScalar(.62)
 const ink=mat('#15192c'),white=mat('#fff6db'),red=mat('#ee5420'),wood=mat('#9c5630')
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
 const shade=mesh(new T.CircleGeometry(.32,28),new T.MeshBasicMaterial({color:0x23192d,transparent:true,opacity:.4}),0,.003,0,dock)
 shade.rotation.x=-Math.PI/2;shade.scale.y=.52
 return index=>{
  dock.position.x=index===6?-.435:-.385
  dock.visible=index===6
  ring.position.x=index===6?-.51:.68
  return dock
 }
}

// Projected deck coordinates, in the 1080 x 1920 composition.
export function turnValve(ctx,camera,anchors,u,q,paint){
 const screen=v=>{
  const p=v.clone().project(camera)
  return new T.Vector2((1+p.x)*540,(1-p.y)*960)
 }
 const foot=screen(anchors.boot),axis=screen(anchors.axis).sub(foot)
 const roll=axis.angle(),scale=axis.length()/254
 const target=screen(anchors.grip).sub(foot).rotateAround(new T.Vector2(),-roll).divideScalar(scale)
 const lean=.12+.085*Math.sin(anchors.angle),dip=5-6*Math.cos(anchors.angle)
 // Undo the rig's hip transform before solving the right arm in local space.
 const hand=new T.Vector2(target.x,target.y+132-dip).rotateAround(new T.Vector2(),-lean)
 const dx=hand.x-38,dy=hand.y+80,reach=Math.hypot(dx,dy)
 const pose={
  lean,bodyY:dip,armR:Math.atan2(dx,dy),reachR:reach,
  bendR:Math.min(44,Math.sqrt(Math.max(0,138**2-reach**2))*.45),
  armL:.6+.32*Math.sin(anchors.angle+.4)+.06*Math.sin(u*6),bendL:38,
  look:1.45,headRot:.24+.07*Math.sin(anchors.angle),
  mouth:q<.64?'teeth':'grin',eyes:Math.abs(q-.61)<.025?'shut':'ring',
  brow:.35-.65*q,handFront:true
 }
 ctx.save();ctx.translate(foot.x,foot.y);ctx.rotate(roll)
 ctx.scale(scale,scale);ctx.translate(-128,-432)
 paint(pose)
 ctx.restore()
}
