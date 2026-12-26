import * as T from '../references/source/node_modules/three/build/three.module.js'
import {Reflector} from '../references/source/node_modules/three/examples/jsm/objects/Reflector.js'

// A displaced reflective surface. All movement is a function of playback time.
export function createSea(scene,low){
 const shader={
  uniforms:{...Reflector.ReflectorShader.uniforms,time:{value:0},storm:{value:0},hull:{value:new T.Vector2()}},
  vertexShader:`
   uniform mat4 textureMatrix;
   uniform float time,storm;
   varying vec4 mirror;
   varying vec3 water;
   void main(){
    vec3 p=position;
    float wave=.5*sin(p.y*4.+time*2.+sin(p.x*2.))+.3*sin(p.x*6.+p.y*7.-time*3.)+.2*sin(p.y*13.+time*4.);
    p.z+=wave*(.043+.155*storm);
    water=vec3(p.x,-p.y,wave);
    mirror=textureMatrix*vec4(p,1.);
    gl_Position=projectionMatrix*modelViewMatrix*vec4(p,1.);
   }`,
  fragmentShader:`
   uniform sampler2D tDiffuse;
   uniform float time,storm;
   uniform vec2 hull;
   varying vec4 mirror;
   varying vec3 water;
   void main(){
    vec2 p=water.xy;
    float r=sin(p.y*36.+sin(p.x*11.+time)*2.+time*3.)+.46*sin(p.y*91.+p.x*23.-time*4.);
    vec2 uv=mirror.xy/mirror.w+vec2(.004*r,.024*water.z+.008*r);
    vec3 reflection=texture2D(tDiffuse,clamp(uv,.001,.999)).rgb;
    float crest=water.z+.105*r;
    vec3 tint=mix(vec3(.005,.075,.16),vec3(.016,.41,.45),.5+.5*crest);
    vec3 col=mix(tint,reflection,.31+.14*water.z)*(1.-.42*storm);
    float wake=length((p-hull)*vec2(.45,1.74));
    float froth=.78*smoothstep(.57-.08*storm,.94,crest)+
      (1.-smoothstep(.0,.32,abs(wake-.96+.08*r)))*smoothstep(-.6,.48,crest);
    float lace=sin(16.*p.y+2.7*sin(7.*p.x+time)+time*2.)+.38*r;
    froth+=.43*smoothstep(.79,1.28,lace)*smoothstep(.14,.72,crest);
    col+=vec3(1.,.74,.38)*smoothstep(.9,1.3,r)*exp(-abs(p.x-.7)*2.)*(1.-storm);
    gl_FragColor=vec4(mix(col,vec3(.76,.94,1.),clamp(froth,0.,.91)),1.);
    #include <tonemapping_fragment>
    #include <colorspace_fragment>
   }`
 }
 const sea=new Reflector(new T.PlaneGeometry(30,26,low?70:210,low?90:260),
  {textureWidth:low?144:480,textureHeight:low?256:848,multisample:0,shader})
 sea.rotation.x=-Math.PI/2;sea.position.y=-.11;scene.add(sea)
 return (u,storm,ship)=>{
  const uniforms=sea.material.uniforms
  uniforms.time.value=u;uniforms.storm.value=Number(storm)
  uniforms.hull.value.set(ship.position.x,ship.position.z)
 }
}

export function weatheredSteel(rand){
 const c=document.createElement('canvas');c.width=c.height=512
 const g=c.getContext('2d')
 g.fillStyle='#496373';g.fillRect(0,0,512,512)
 for(let i=0;i<4;i++){
  const y=i*128
  g.fillStyle='#344658';g.fillRect(0,y,512,4)
  for(let x=14;x<512;x+=38){
   const drip=rand()**2*113
   const rust=g.createLinearGradient(x,y,x,y+drip+12)
   rust.addColorStop(0,'#b64e22');rust.addColorStop(.36,'#9c421acc');rust.addColorStop(1,'#9a482000')
   g.fillStyle=rust;g.fillRect(x-7,y,15,drip+12)
   for(let k=0;k<36;k++){
    const v=rand()
    g.fillStyle=k%3?'#c3612990':'#5a2d1d99'
    g.fillRect(x+(rand()-.5)*(35-25*v),y+drip*v,rand()*5,rand()*14)
   }
   g.fillStyle='#303440';g.beginPath();g.arc(x,y+13,6,0,Math.PI*2);g.fill()
   g.fillStyle='#bcc2ba';g.beginPath();g.arc(x,y+11,4,0,Math.PI*2);g.fill()
  }
 }
 for(let i=0;i<16000;i++){
  g.fillStyle=rand()>.5?'#eac69230':'#1a181c24'
  g.fillRect(rand()*512,rand()*512,rand()*6,2)
 }
 const map=new T.CanvasTexture(c);map.colorSpace=T.SRGBColorSpace;map.anisotropy=4
 return new T.MeshStandardMaterial({map,bumpMap:map,bumpScale:.046,metalness:.28,roughness:.65})
}

// Macro insert only. Pull the focal plane from the valve to the water inside.
export function macroLens(width,height){
 const target=new T.WebGLRenderTarget(width,height,{depthTexture:new T.DepthTexture(width,height),samples:2})
 const quad=new T.Scene(),ortho=new T.OrthographicCamera(-1,1,1,-1,0,2)
 const lens=new T.ShaderMaterial({
  uniforms:{image:{value:target.texture},depth:{value:target.depthTexture},focus:{value:3}},
  vertexShader:'varying vec2 v;void main(){v=uv;gl_Position=vec4(position.xy,0.,1.);}',
  fragmentShader:`varying vec2 v;uniform sampler2D image,depth;uniform float focus;
   void main(){
    float z=4./(80.-texture2D(depth,v).x*79.95);
    float radius=.010*smoothstep(.11,1.5,abs(z-focus));
    vec3 c=texture2D(image,v).rgb;
    for(int i=1;i<=14;i++){
     float a=float(i)*2.4;
     c+=texture2D(image,v+vec2(cos(a),.5625*sin(a))*radius*sqrt(float(i)/14.)).rgb;
    }
    gl_FragColor=vec4(c/15.,1.);
    #include <colorspace_fragment>
   }`
 })
 quad.add(new T.Mesh(new T.PlaneGeometry(2,2),lens))
 return (renderer,scene,camera,focus)=>{
  target.setSize(renderer.domElement.width,renderer.domElement.height)
  lens.uniforms.focus.value=focus
  renderer.setRenderTarget(target);renderer.render(scene,camera)
  renderer.setRenderTarget(null);renderer.render(quad,ortho)
 }
}
// Loft the fore and aft sections around the open ballast bay.
// Each station runs from the keel to the gunwale on each side.
export function hullEnds(mesh,hull,deck,brass,steel){
 const paint=new T.MeshStandardMaterial({color:0xb83e21,roughness:.63})
 for(const side of [-1,1]){
  const bow=side>0
  function point(t,v,face=1){
   const beam=bow?.69*(1-.98*t**2):.69*(1-.28*t**3)
   const length=bow?1.03+.62*v: .52+.58*Math.sin(v*1.77)
   const rise=bow?.39*t**3:.11*t*t
   const floor=-.73+(bow?.42:.68)*t*t
   return new T.Vector3(side*(2.04+t*length),floor+(1.01+rise-floor)*v,
     face*beam*(.38+.62*Math.sin(v*1.57)**.48))
  }
  function patch(sample,material){
   const xyz=[],uv=[],indices=[],n=24
   for(let j=0;j<=n;j++)for(let i=0;i<=n;i++){
    const a=i/n,b=j/n
    xyz.push(...sample(a,b).toArray());uv.push(a,b)
    const k=j*(n+1)+i
    if(i<n&&j<n)indices.push(k,k+1,k+n+1,k+1,k+n+2,k+n+1)
   }
   const geo=new T.BufferGeometry()
   geo.setAttribute('position',new T.Float32BufferAttribute(xyz,3))
   geo.setAttribute('uv',new T.Float32BufferAttribute(uv,2))
   geo.setIndex(indices);geo.computeVertexNormals()
   material.side=T.DoubleSide
   mesh(geo,material,0,0,0)
  }
  for(const face of [-1,1]){
   patch((t,v)=>point(t,v,face),hull)
   const rail=Array.from({length:25},(_,i)=>point(i/24,1,face))
   mesh(new T.TubeGeometry(new T.CatmullRomCurve3(rail),24,.037,8,false),brass,0,0,0)
   patch((t,v)=>point(t,.18+.084*v,face).add(new T.Vector3(0,0,face*.009)),paint)
  }
  patch((t,v)=>point(t,1,2*v-1),deck)
  patch((t,v)=>point(t,0,2*v-1),hull)
  patch((t,v)=>point(1,v,2*t-1),hull)
  for(let i=0;i<7;i++){
   const p=point(.08+i*.13,.78)
   mesh(new T.SphereGeometry(.032,10,8),steel,p.x,p.y,p.z)
  }
 }
}
