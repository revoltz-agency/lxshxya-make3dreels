// Original V6 procedural grey model. Metres, Y up. Three stair faces and an arcade.
import * as T from '../../references/source/node_modules/three/build/three.module.js'
import timings from './timing.json'
const pi=Math.PI,{cos,sin}=Math
let seed=3500
const rand=()=> (seed=seed*16807%2147483647)/2147483647
const scene=new T.Scene(),cam=new T.PerspectiveCamera(80,9/16,.16,380)
const sun=new T.DirectionalLight(0xffebce,3.4)
sun.position.set(-29,34,20)
scene.add(sun)
sun.castShadow=true;sun.shadow.mapSize.set(4096,4096)
Object.assign(sun.shadow.camera,{left:-38,right:38,top:38,bottom:-38,near:.2,far:116})
sun.shadow.camera.updateProjectionMatrix();sun.shadow.bias=-.000085;sun.shadow.normalBias=.018
const sky=new T.HemisphereLight(0xfff5e2,0xc3a998,1.26)
scene.add(sky)
const poolLight=new T.PointLight(0x84d9ff,48,16,2)
poolLight.position.set(-1,-22,.9);scene.add(poolLight)
scene.fog=new T.FogExp2(0xffe9c5,.006)
scene.background=new T.Color(0xfff4dc)
const unitBox=new T.BoxGeometry(1,1,1)
const block=new T.MeshStandardMaterial({roughness:.94})
const primitives={
 box:unitBox,sphere:new T.SphereGeometry(.5,12,10),egg:new T.DodecahedronGeometry(.5,0),
 pole:new T.CylinderGeometry(.5,.5,1,12),cone:new T.CylinderGeometry(.3,.5,1,14),tip:new T.ConeGeometry(.5,1,10),
 dome:new T.SphereGeometry(.5,20,10,0,2*pi,0,pi/2),ring:new T.TorusGeometry(.42,.08,8,24)
}
const items={}
const temp=new T.Object3D(),pivot=new T.Object3D()
let matrix=new T.Matrix4()
function local(x,y,z,angle=0){
 pivot.position.set(x,y,z);pivot.rotation.set(0,angle,0);pivot.updateMatrix();matrix=pivot.matrix.clone()
}
function add(type,x,y,z,w,h,d,grey,rx=0,ry=0,rz=0){
 temp.position.set(x,y,z);temp.rotation.set(rx,ry,rz);temp.scale.set(w,h,d);temp.updateMatrix()
 const m=matrix.clone().multiply(temp.matrix)
 const depth=T.MathUtils.smoothstep(-m.elements[13],1,25)
 const color=new T.Color(grey,grey,grey).multiply(new T.Color(1,1,1).lerp(new T.Color(.51,.71,.96),depth))
 ;(items[type]??=[]).push([m,color])
}
const box=(...a)=>add('box',...a),ball=(...a)=>add('sphere',...a),pole=(...a)=>add('pole',...a)
function rod(a,b,width,tone){
 const v=new T.Vector3(...a),v2=new T.Vector3(...b),dir=v2.clone().sub(v)
 const len=dir.length()
 temp.quaternion.setFromUnitVectors(new T.Vector3(0,1,0),dir.normalize())
 const e=temp.rotation.clone();v.lerp(v2,.5)
 pole(v.x,v.y,v.z,width,len,width,tone,e.x,e.y,e.z)
}
const R=24.8,H=2,run=3.1,L=1.55
let count=0
for(let side of [0,1,-1]){
 local(0,0,0,side*pi/2)
 for(let j=0;j<13;j++){
   const n=15-j,B=R-L*j,b=B-L,z=-(B+b)/2,y=-H*j
   // Masonry retaining wall behind the exposed stair profile.
   box(0,y-H*.5-.31,-B-.14,2*B+.5,H+.68,.294,.36)
   box(0,y-H-.38,z,2*B,.76,L+.02,.36)
   // Vertical stone core, lip and narrow shaded mortar courses.
   
   box(0,y-H-.096,-b+.026,2*b,.19,.119,.58)
   box(0,y-H-.217,-b+.012,2*b,.052,.07,.21)
   for(let k=0;k<n;k++){
     const start=-b+run*k
     if(side===0&&j===0&&k===14){box(start+1.55,y-1,z,run,2,L,.57);continue}
     const up=k%2===0
     for(let r=0;r<10;r++){
       const h=(up?r+1:10-r)*.2,x=start+(r+.5)*.31
       const tone=.47+.098*rand()
       box(x,y-2+h/2,z,.31,h,L-.006,tone)
       box(x,y-2+h-.028,z+.008,.337,.063,L+.046,tone*1.17)
       count++
     }
     for(let c=0;c<4;c++){
       const h=.4*c+.16
       const len=run*(1-h/H)
       box(start+(up?run-len/2:len/2),y-H+h,-b+.001,len,.018,.012,.31)
     }
   }
   for(let sign of [-1,1]){
      const h=(sign<0||n%2===0)?0:2
      box(sign*(b+L/2),y-2+h/2-.1,z,L,.2+h,L,.51)
   }
 }
}
if(count!==3500)throw Error('Step count '+count)
local(0,0,0)
// Square paved rim and sun-baked ground.
for(let s=0;s<4;s++){
 local(0,0,0,s*pi/2)
 box(0,-.65,-99,260,1.28,148.4,.66)
 for(let k=-25;k<=25;k++){
   box(k,-.115,-25.44,.986,.23,1.28,.39+.12*rand())
   if(s!==2||Math.abs(k)>2)box(k,.168,-25.05,.993,.336,.49,.46+.06*rand())
 }
 for(let j=0;j<13;j++){
   const b=R-L*(j+1)
   for(let sign of [-1,1])box(sign*(b+.77),-H*(j+1)-.24,-b-.77,1.54,.46,1.54,.49)
 }
}
local(0,0,0)
// Crescent dune crests above the far rim.
for(let i=0;i<18;i++){
 const x=(rand()-.5)*135,z=-49-rand()*38
 const h=rand()*3.5+2.5,w=12+rand()*21
 for(let k=0;k<9;k++){
   const u=(k-4)/4
   ball(x+u*w*.56,-.76,z+u*u*5,w*.63,2*h*(1-u*u*.77),12,.49+.11*rand(),0,-u*.45,0)
 }
}
for(let i=0;i<70;i++){
 const a=i*2.39996,r=62+rand()*93
 ball(cos(a)*r,-1.15,sin(a)*r,22+rand()*54,6+rand()*12,14+rand()*27,.55+.17*rand(),0,rand(),.05*rand())
}
for(let i=0;i<580;i++){
 const x=(rand()-.5)*154,z=-(28+rand()*59)
 const s=rand()**3
 add('egg',x,.025,z,s*1.9+.1,s*.81+.05,s*1.1+.06,.29+.34*rand(),0,rand())
}
function thorn(x,z,h){
 local(x,0,z)
 pole(0,.34*h,0,h*.085,h*.7,h*.085,.19,0,0,.14)
 for(let k=0;k<10;k++){
   const a=k*2.4,w=h*(.22+.31*rand()),b=h*(.67+.42*rand())
   rod([0,h*.41,0],[cos(a)*w,b,sin(a)*w],.034*h,.18)
   add('egg',cos(a)*w,b,sin(a)*w,h*.53,h*.28,h*.65,.22+.14*rand())
 }
}
for(const a of [[-13,-31,4],[11,-30,3],[4,-46,2],[-29,-13,4],[29,-5,3],[32,11,5],[-34,-45,4]])thorn(...a)
function chhatri(x,z,s){
 local(x,0,z)
 box(0,.22,0,3.7*s,.44,3.7*s,.43)
 box(0,.54,0,3.36*s,.21,3.36*s,.58)
 for(let i of [-1,1])for(let k of [-1,1]){
   pole(i*1.23*s,1.63*s,k*1.23*s,.28*s,2.88*s,.28*s,.43)
   for(let q of [.82,2.86])box(i*1.23*s,q*s,k*1.23*s,.51*s,.21*s,.51*s,.5)
 }
 box(0,3.16*s,0,3.71*s,.21*s,3.71*s,.4)
 box(0,3.32*s,0,4.24*s,.13*s,4.24*s,.55)
 pole(0,3.52*s,0,3.3*s,.35*s,3.3*s,.37)
 add('dome',0,3.65*s,0,3.16*s,3.18*s,3.16*s,.53)
 add('tip',0,5.48*s,0,.6*s,1.02*s,.6*s,.41)
 ball(0,6*s,0,.22*s,.25*s,.22*s,.44)
}
chhatri(-21,-26.9,1.23);chhatri(21,-26.9,1.23);chhatri(-27,-4,1);chhatri(27,3,1)
for(let side of [-1,1])chhatri(side*8.3,-29,1.2)
local(0,0,-31)
for(let j=-4;j<=4;j++){
 box(j*2,1.64,0,.34,3.28,2.16,.43)
 box(j*2,3.15,0,.83,.34,2.23,.53)
}
box(0,3.48,0,17.37,.38,2.69,.46)
box(0,3.77,0,17.88,.21,2.99,.59)
// Fourth wall, shaded galleries.
local(0,0,0)
for(let j=0;j<13;j++){
 const w=(15-j)*3.1,z=w/2+.39,y=-j*2
 box(0,y-1,z+.82,w+3.1,2.07,1,.24)
 box(0,y-.14,z,w+3.1,.28,1.36,.55)
 box(0,y-1.09,z,.34,2,.61,.39)
 for(let i=1;i<=Math.floor(w/3.4);i++)for(const k of [-1,1])box(k*i*1.7,y-1,z,.34,2,.61,.44)
}
// Water court. Three dressed stone levels, people seated on the middle ledge.
for(let j=0;j<13;j++){
  const w=(15-j)*3.1,z=w/2+.39
  for(let i=-12;i<=12;i++){
   box(i*w/25,-2*j+.016,z,w/25-.018,.048,1.27,.39+rand()*.14)
  }
}
for(let side=0;side<4;side++){
 local(0,0,0,side*pi/2)
 for(let j=0;j<3;j++){
   const s=4.65-.48*j
   box(0,-26.62-j*.27,-s+.24,2*s,1.24,.48,.44)
   for(let k=0;k<12;k++)box((k-5.5)*s/6,-26.027-j*.27,-s+.24,s/6-.012,.058,.49,.57+.09*rand())
 }
}
local(0,0,0);box(0,-27.14,0,7.1,.35,7.1,.18)
function sitter(x,z,angle,scale,wrapped,robe){
 local(x,-26,z,angle)
 const s=scale
 // Hips rest on the stone, shins descend onto the lower tread.
 ball(0,.134*s,0,.43*s,.27*s,.33*s,robe)
 add('cone',0,.435*s,-.037,.47*s,.59*s,.37*s,robe,.13)
 ball(0,.68*s,0,.53*s,.226*s,.325*s,robe)
 pole(0,.782*s,.01,.134*s,.194*s,.134*s,.32)
 ball(0,.92*s,.045,.245*s,.32*s,.26*s,.32,.1)
 ball(0,.905*s,.173,.052*s,.069*s,.048*s,.31)
 if(wrapped){
   for(let n=0;n<3;n++)ball(0,(1+n*.044)*s,.038,.362*s,.149*s,.342*s,.83-.08*n,.12,.1,n%2?.21:-.12)
   box(-.129*s,.86*s,-.084,.083*s,.45*s,.13*s,.75,0,0,-.123)
 }else{
   ball(0,.998*s,.021,.28*s,.225*s,.267*s,.17)
   ball(0,.938*s,-.085,.365*s,.414*s,.234*s,robe)
 }
 for(let k of [-1,1]){
   const a=[k*.133*s,.132*s,0],b=[k*.163*s,.115*s,.45*s],c=[k*.166*s,-.279*s,.57*s]
   rod(a,b,.198*s,robe);rod(b,c,.145*s,robe)
   ball(c[0],c[1],c[2]+.06,.14*s,.101*s,.28*s,.26)
   const elbow=[k*.266*s,.385*s,.148*s],hand=[k*.156*s,.244*s,.41*s]
   rod([k*.209*s,.66*s,0],elbow,.13*s,robe);rod(elbow,hand,.095*s,.33)
   ball(...hand,.102*s,.087*s,.15*s,.35)
 }
}
sitter(-1.42,-4.29,.17,.94,true,.62);sitter(-.39,-4.31,-.27,.89,false,.29);sitter(1.46,-4.31,-.57,1,true,.39)
sitter(-4.3,-1.97,1.4,1.02,true,.48);sitter(4.32,-.82,-1.52,.99,false,.68)
local(0,0,0)
for(let x of [-2.02,.99,2.06]){
 ball(x,-25.81,-4.37,.38,.403,.38,.34)
 pole(x,-25.6,-4.37,.168,.16,.168,.3)
 add('ring',x,-25.51,-4.37,.24,.24,.24,.51,pi/2)
}
for(const [type,list] of Object.entries(items)){
 const inst=new T.InstancedMesh(primitives[type],block,list.length)
 list.forEach(([m,c],i)=>{inst.setMatrixAt(i,m);inst.setColorAt(i,c)})
 inst.castShadow=true;inst.receiveShadow=true;scene.add(inst)
}
const water=new T.Mesh(new T.PlaneGeometry(7.02,7.02),new T.ShaderMaterial({
 uniforms:{u:{value:0}},
 vertexShader:'varying vec2 v;void main(){v=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',
 fragmentShader:`varying vec2 v;uniform float u;
 void main(){
 vec2 p=v*7.-3.5;
 float r=length(p-vec2(.38,1.73)),r2=length(p-vec2(-1.6,.35));
 float w=sin(p.y*39.+sin(p.x*8.+u*1.2)*.75+u*2.)*.009+.008*sin(p.x*11.+p.y*63.+u);
 float foam=pow(max(0.,sin(r*26.-u*4.)),12.)*exp(-r*1.56)+.65*pow(max(0.,sin(r2*34.-u*3.)),9.)*exp(-r2*2.1);
 float edge=smoothstep(0.,.47,3.48-max(abs(p.x),abs(p.y)));
 vec3 col=vec3(.064,.145,.186)*(.46+.54*edge)+w+foam*vec3(.16,.25,.28);
 col+=vec3(.017,.037,.044)*smoothstep(-.2,.6,cos(p.x*2.+w*12.));
 gl_FragColor=vec4(col,1.);}
 `
}))
water.position.y=-26.76;water.rotation.x=-pi/2;scene.add(water)



const path=new T.CatmullRomCurve3([
 [5.4,14,28.6],[4.5,11.8,26.7],[2.9,8.7,23.5],[.72,4.4,17.8],[-1.9,-2.45,11.35],[-3.2,-11.6,6.15],[-2.52,-18.75,3.7],[-1.15,-21.85,2.95],[.78,-23.27,2.62]
].map(a=>new T.Vector3(...a)),false,'catmullrom',.49)
const keys=[[-37,87,-10,17],[-40,88,-9,20],[-48,89,-7,26],[-59,91,-3,32],[-64,92,8,26],[-61,91,19,17],[-47,85,21,10],[-34,77,10,8],[-22,71,-7,7.7]]
function at(t,i){
 const k=Math.min(7,Math.floor(t)),u=t-k
 const a=keys[Math.max(0,k-1)][i],b=keys[k][i],c=keys[k+1][i],d=keys[Math.min(8,k+2)][i]
 return b+.5*u*(c-a+u*(2*a-5*b+4*c-d+u*(3*(b-c)+d-a)))
}
const render=new T.WebGLRenderer({antialias:false,preserveDrawingBuffer:true})
render.shadowMap.enabled=true;render.shadowMap.type=T.PCFShadowMap
render.shadowMap.autoUpdate=false;render.shadowMap.needsUpdate=true
const post=new T.Scene(),ortho=new T.OrthographicCamera(-1,1,1,-1,0,1)
const target=new T.WebGLRenderTarget(1080,1920,{type:T.HalfFloatType,depthTexture:new T.DepthTexture(1080,1920)})
const uniforms={pic:{value:target.texture},depth:{value:target.depthTexture},time:{value:0},focus:{value:0},heat:{value:0}}
const filter=new T.ShaderMaterial({uniforms,vertexShader:`varying vec2 v;void main(){v=uv;gl_Position=vec4(position.xy,0.,1.);}`,
 fragmentShader:`varying vec2 v;uniform sampler2D pic,depth;uniform float time,focus,heat;
 float z(vec2 p){return .16*380./(380.-texture2D(depth,p).r*(380.-.16));}
 void main(){
 vec2 p=v;
 float s=z(p);
 float wav=sin(v.y*206.+time*7.+sin(v.x*13.+time)*2.)*.45+sin(v.y*90.-time*4.6+v.x*11.)*.6;
 float air=smoothstep(23.,65.,s)*heat*smoothstep(.4,.8,p.y);
 p+=vec2(.0023,.0015)*air*wav;
 s=z(p);
 float blur=clamp(abs(1.-focus/s)*.0036,.00028,.006);
 vec3 col=texture2D(pic,p).rgb;
 float total=1.;
 for(int i=0;i<12;i++){
  float t=float(i)+.5;vec2 off=vec2(1.7778*cos(t*2.39996),sin(t*2.39996))*sqrt(t/12.)*blur;
  vec2 q=p+off;float d=z(q);float w=.13+.87*(1.-smoothstep(.02,.17,abs(s-d)/s));
  total+=w;col+=w*texture2D(pic,q).rgb;
 }
 col/=total;
 float occ=0.;
 for(int j=0;j<8;j++){
  float a=float(j)*2.39996;
  float dz=s-z(p+vec2(cos(a)*1.78,sin(a))*(.002+float(j)*.001));
  occ+=smoothstep(.0005,.005,dz/s)*(1.-smoothstep(.015,.064,dz/s));
 }
 col*=1.-occ*.069;
 col+=vec3(.65,.39,.12)*heat*(.13*pow(v.y,4.)+.33*exp(-8.*distance(v,vec2(.81,.945))));
 float disc=length((v-vec2(.765,.942)-vec2(.02,-.034)*time)*vec2(.5625,1.)); col+=vec3(1.,.87,.58)*heat*(1.-smoothstep(.028,.0289,disc))*smoothstep(113.,157.,s)*1.45; col*=1.-.30*dot(v-.5,v-.5);
 col=mix(col,vec3(.27,.39,.56),.025*(1.-heat));
 col=col/(.89+col*.33);
 gl_FragColor=vec4(col,1.);
 #include <colorspace_fragment>
 }`})
post.add(new T.Mesh(new T.PlaneGeometry(2,2),filter))
const out=document.createElement('canvas'),g=out.getContext('2d')
window.init=async(width,font)=>{
 const f=await new FontFace('Studio','url('+font+')',{weight:'900'}).load()
 document.fonts.add(f)
 out.width=width;out.height=width*16/9;render.setSize(width,out.height)
 target.setSize(width,out.height)
}
window.frame=t=>{
 if(t<0||t>=8)throw Error('Grey approval draft stops at 8 seconds')
 cam.position.copy(path.getPoint(t/8))
 if(cam.position.y<0 && Math.max(Math.abs(cam.position.x),Math.abs(cam.position.z))>24.8-1.55*Math.ceil(-cam.position.y/2))throw Error('Camera intersects masonry');cam.fov=at(t,1);cam.updateProjectionMatrix()
 cam.rotation.order='YXZ';cam.rotation.set(at(t,0)*pi/180,-at(t,2)*pi/180,.019*sin(t*1.63),'YXZ')
 const h=1-T.MathUtils.smoothstep(t,2.1,5.8)
 sky.color.set(0xfff6e4).lerp(new T.Color(0xbbdfff),1-h)
 sky.groundColor.set(0xc3a998).lerp(new T.Color(0x819ab6),1-h)
 scene.fog.color.set(0xffe9c5).lerp(new T.Color(0x91c2ef),1-h)
 uniforms.heat.value=h;uniforms.time.value=t;uniforms.focus.value=at(t,3)
 water.material.uniforms.u.value=t
 render.setRenderTarget(target);render.render(scene,cam)
 render.setRenderTarget(null);render.render(post,ortho)
 g.drawImage(render.domElement,0,0)
 g.save();g.scale(out.width/1080,out.height/1920)
 if(t<3){
   const last=t>=timings[1]-.045
   g.font='900 '+(last?113:88)+'px Studio';g.textAlign='center';g.textBaseline='middle'
   g.lineWidth=16;g.lineJoin='round';g.strokeStyle='#14181c';g.fillStyle='#fff'
   const write=(s,y)=>{g.strokeText(s,515,y,894);g.fillText(s,515,y,894)}
   if(last)write('With stairs.',1430)
   else{write('India built an',1384);write('air conditioner.',1484)}
 }
 g.restore()
 return out.toDataURL('image/jpeg',.97).split(',')[1]
}

