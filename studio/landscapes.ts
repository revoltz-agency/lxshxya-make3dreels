import * as T from '../references/source/node_modules/three/build/three.module.js'
const pi=Math.PI
export const palettes={
 Snowmill:['#41498e','#e88493','#ffeaad','#bdd8ef','#414c77'],
 Windmill:['#3f91ba','#ffd28a','#fff0b6','#84ac58','#276850'],
 Meadow:['#387fab','#ffd59a','#fff9bb','#7ea548','#39575a'],
 Alpine:['#407ca9','#f8bac9','#fff0b0','#ecf6ff','#6776a4'],
 Aurora:['#101634','#164269','#91ffdc','#93b1de','#253e68'],
 Village:['#38336c','#d26781','#ffce89','#728fac','#343568'],
 Castle:['#5e56b3','#f0a39c','#ffde80','#7ca760','#534575'],
 Desert:['#27779f','#fac27b','#fff4ad','#edac62','#aa4f39'],
 Canyon:['#373c89','#e89362','#ffeb85','#cd6748','#962f3a'],
 Oasis:['#1993ae','#f9cc8f','#ffecab','#e9b774','#9f5533'],
 Volcano:['#372b52','#ab4242','#ffc25b','#58394d','#36293b'],
 Harbor:['#1b5278','#f19462','#ffdb81','#a77958','#174761'],
 Bamboo:['#14636c','#cce3a0','#fffabd','#519250','#124a42'],
 Mars:['#37234d','#cc665c','#ffcab0','#bc5638','#823d43'],
 Moon:['#070d28','#232655','#83d8ff','#838da1','#455374'],
 Glacier:['#075ca1','#8edce9','#ffefff','#a1dcf2','#3374a9'],
 Islands:['#148cc5','#ffbf85','#fff8b2','#f7d18b','#20657b']
}
// Bake static geometry once into two vertex-coloured batches. Moving parts remain independent.
export function batch(scene){
 for(const lit of [true,false]){
   const pos=[],color=[],normal=[]
   for(const obj of [...scene.children]){
     if(!obj.isMesh||obj.userData.dynamic||obj.material.transparent||!!obj.material.isMeshStandardMaterial!==lit)continue
     obj.updateMatrix()
     const geo=obj.geometry.index?obj.geometry.toNonIndexed():obj.geometry
     geo.applyMatrix4(obj.matrix)
     const {r,g,b}=obj.material.color
     for(let i=0;i<geo.attributes.position.count;i++)color.push(r,g,b)
     for(const v of geo.attributes.position.array)pos.push(v)
     for(const v of geo.attributes.normal.array)normal.push(v)
     scene.remove(obj);obj.geometry.dispose();obj.material.dispose()
   }
   if(!pos.length)continue
   const geo=new T.BufferGeometry()
   for(const [key,a] of [['position',pos],['color',color],['normal',normal]])geo.setAttribute(key,new T.Float32BufferAttribute(a,3))
   const mesh=new T.Mesh(geo,lit?new T.MeshStandardMaterial({vertexColors:true,flatShading:true}):new T.MeshBasicMaterial({vertexColors:true,side:T.DoubleSide}))
   mesh.castShadow=mesh.receiveShadow=lit;scene.add(mesh)
 }
}
export function decorate(c){
 const {scene,name,shape,box,rock,rand,low,cinema,dark,ground}=c
 const updates=[]
 const is=(...names)=>names.includes(name)
 const cyl=(x,y,z,r,h,col,top=r,n=10)=>shape(new T.CylinderGeometry(top,r,h,n),col,x,y,z)
 const glow=(x,y,z,w,h,col)=>shape(new T.BoxGeometry(w,h,.03),col,x,y,z,false)
 const alpine=is('Aurora','Village','Alpine','Glacier','Snowmill')
 const grass=is('Windmill','Castle','Meadow')
 const wet=is('Harbor','Islands','Oasis')
 if(alpine||grass||wet||is('Canyon','Desert','Moon','Mars','Bamboo','Volcano')){
   for(let row=0;row<2;row++)for(let i=-5;i<=5;i++){
     const z=-18+row*7+rand(), x=3.1*i+rand(),h=(alpine?4.2:grass?2.1:3)+rand()*3-row*1.6
     const col=row?dark:'#80789a'
     if(is('Canyon'))cyl(x,h*.43-1,z,2.7,h*1.3,col,1.35,7)
     else if(grass||is('Desert','Oasis','Islands'))rock(x,-1,z,3.7,col).scale.set(1.55,h*.24,1)
     else {
       cyl(x,h/2-1,z,3.9,h,col,0,7)
       if(alpine)cyl(x,h*.85-.97,z,1.18,h*.30,'#ebf7ff',0,7)
     }
   }
 }
 function pine(x,z,h){
   cyl(x,h*.17,z,.075,h*.36,'#553244')
   for(let j=0;j<3;j++){
     const r=h*(.245-.046*j),y=h*(.39+.19*j)
     cyl(x,y,z,r,.48*h,j===0?'#123643':'#17545a',0,7)
     if(alpine)cyl(x,y+h*.06,z,r*.8,h*.39,name==='Aurora'?'#86a3d6':'#ddecff',0,7)
   }
 }
 if(is('Aurora','Village','Alpine','Windmill','Meadow','Castle')){
   for(let i=0;i<(low?12:28);i++){
     const x=(1.4+rand()*5)*(i%2?1:-1),z=-1.7-rand()*6
     if((name==='Windmill'||name==='Village')&&x<0)continue
     pine(x,z,(grass?.63:1)*(1+rand()*2.7))
   }
 }
 if(is('Windmill','Snowmill')){
   const x=-.59,z=-6.45
   cyl(x,1.46,z,.87,2.92,'#ffdda9',.52,18)
   cyl(x,3.1,z,.77,.92,'#b63431',0,16)
   box(x,.52,z+.74,.47,1,.21,'#50333c')
   box(x,1.6,z+.65,.24,.39,.08,'#493440')
   const blades=new T.Group();scene.add(blades);blades.position.set(x,2.72,z+.98);blades.scale.setScalar(.89)
   for(let k=0;k<4;k++){
     const arm=new T.Group();blades.add(arm);arm.rotation.z=k*pi/2
     arm.add(box(0,.93,0,.075,1.86,.08,'#63352a'),box(.17,1.19,0,.29,1.31,.043,'#fff6ce'))
     for(let j=0;j<5;j++)arm.add(box(.17,.57+j*.31,.03,.32,.026,.03,'#b15c42'))
   }
   blades.add(rock(0,0,.07,.19,'#702e24'));updates.push(t=>blades.rotation.z=.48-t*.66)
 }
 if(is('Village','Harbor')){
   for(let i=0;i<7;i++){
     let x=(i-3)*1.7,z=-4-rand()*1.55,h=1.1+rand()*1.12
     box(x,h/2,z,1.45,h,1.26,['#864741','#427284','#b17655'][i%3])
     for(const j of [-1,1]){
       box(x+j*.39,h+.28,z,1.08,.16,1.55,alpine?'#edf3ff':'#632933').rotation.z=-j*.65
       for(let l=0;l<2;l++)glow(x+j*.36+l*.16,h*.68,z+.65,.13,.36,'#ffd570')
     }
     box(x,.38,z+.65,.31,.76,.08,'#422731');box(x-.51,h+.39,z,.23,.75,.25,'#633b47')
   }
 }
 if(name==='Castle'){
   box(0,1,-5,8,2,1,'#a08c99')
   for(let i=-7;i<=7;i++)box(i*.56,2,-5,.35,.55,1,'#e9c1a6')
   for(const x of [-2.15,0,2.15]){
     const h=x?3.25:4.3
     cyl(x,h/2,-5,.7,h,'#e3c8b3');cyl(x,h+.64,-5,.88,1.5,'#444e8a',0)
     box(x,h-.62,-4.31,.18,.48,.05,'#543245')
     box(x,h+1.68,-5,.04,.71,.04,'#432641');box(x+.24,h+1.9,-5,.48,.25,.04,'#ed3e32')
   }
 }
 if(wet){
   box(0,-.07,-4,30,.08,6,'#168599')
   for(let i=0;i<(low?28:93);i++)box(rand()*12-6,-.025,-1-rand()*5,.12+rand()*.58,.015,.045,'#8de4d6')
   if(name==='Harbor')for(let i=0;i<12;i++)box(0,-.04,1.94-i*.29,2,.08,.27,i%2?'#a37355':'#936047')
   else for(let side of [-1,1]){
     const x=side*1.6,z=-.9
     cyl(x,1.4,z,.12,2.8,'#875236',.068)
     for(let i=0;i<8;i++){
       const a=i*pi/4
       const leaf=rock(x+.59*Math.cos(a),2.71,z+.59*Math.sin(a),.8,i%2?'#38893b':'#24673c')
       leaf.scale.set(1,.11,.34);leaf.rotation.order='YXZ';leaf.rotation.y=-a;leaf.rotation.z=-.23
     }
   }
 }
 if(name==='Bamboo')for(let i=0;i<45;i++){
   const x=(rand()-.5)*12,z=-2-rand()*6
   if(Math.abs(x)<.9)continue
   cyl(x,3,z,.1,6,i%2?'#377343':'#7c9943')
   for(let l=0;l<6;l++)cyl(x,l+.2,z,.12,.066,'#a2b953')
   for(let j=0;j<3;j++)rock(x+.22,rand()*4,z,.46,'#3a8039').scale.set(1,.12,.29)
 }
 if(name==='Volcano'){
   cyl(-1.6,1.77,-6,4.4,4,'#513348',.94)
   cyl(-1.6,3.8,-6,.98,.11,'#ff5d13')
   for(let i=0;i<7;i++)glow(-1.6+i*.12,3.65-i*.26,-5+i*.23,.19,.45,'#ff8533').rotation.z=.37
 }
 if(name==='Desert'||name==='Canyon')for(let i=0;i<10;i++){
   let x=(1.22+rand()*4)*(i%2?1:-1),z=-1-rand()*5
   cyl(x,.93,z,.13,1.86,'#378260')
   for(let j of [-1,1]){
     box(x+.15*j,.77+j*.12,z,.34,.15,.16,'#368263')
     cyl(x+j*.32,1+j*.12,z,.09,.6,'#438967')
   }
 }
 if(grass||name==='Forest')for(let i=0;i<(low?60:cinema?300:165);i++){
    const x=rand()*6-3,z=rand()*4-2.6
    if(Math.abs(x)<.54||Math.abs(x)<.9&&z>0)continue
    const y=.08+rand()*.19
    cyl(x,y*.46,z,.042,y,'#497744',0,4).rotation.z=rand()*.65
    if(i%3===0)rock(x,y,z,.05,['#fffad3','#ffb520','#ff6844'][i%5%3])
 }
 // Airborne snow, embers and pollen use one draw call.
 if(alpine||grass||is('Volcano','Bamboo','Forest')){
   const count=low?42:cinema?280:136, data=new Float32Array(count*3)
   for(let i=0;i<count;i++){data[3*i]=rand()*9-4.5;data[3*i+1]=rand()*6;data[3*i+2]=-rand()*5+.8}
   const geometry=new T.BufferGeometry(),coords=new T.BufferAttribute(data.slice(),3)
   geometry.setAttribute('position',coords)
   const motes=new T.Points(geometry,new T.PointsMaterial({color:alpine?'#fffaff':'#ffe086',size:alpine?.075:.046,transparent:true,opacity:.8}))
   scene.add(motes)
   updates.push(t=>{
     for(let i=0;i<count;i++){
       coords.setX(i,data[3*i]+.22*Math.sin(t+i))
       coords.setY(i,(data[3*i+1]+6000+t*(alpine?-.63:name==='Volcano'?1:.16))%6)
     }
     coords.needsUpdate=true
   })
 }
 batch(scene)
 return t=>updates.forEach(fn=>fn(t))
}

