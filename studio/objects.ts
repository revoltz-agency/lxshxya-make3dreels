// Optional custom props are painted in local mitten coordinates.
export function drawObject(g,p,x,y){
 const ink='#24162b',gold='#ffca4e'
 g.save();g.translate(x-12,y-29);g.lineWidth=4;g.strokeStyle=ink;g.lineCap='round'
 function oval(x,y,w,h,color,angle=0){
   g.beginPath();g.ellipse(x,y,w,h,angle,0,Math.PI*2);g.fillStyle=color;g.fill();g.stroke()
 }
 function line(x,y,X,Y,c=ink,w=4){
   g.beginPath();g.moveTo(x,y);g.lineTo(X,Y);g.strokeStyle=c;g.lineWidth=w;g.stroke();g.strokeStyle=ink;g.lineWidth=4
 }
 function poly(a,c){
   g.beginPath();a.forEach(([x,y])=>g.lineTo(x,y));g.closePath();g.fillStyle=c;g.fill();g.stroke()
 }
 const star=()=>poly(Array.from({length:10},(_,i)=>{let r=i%2?13:29;return [r*Math.sin(i*Math.PI/5),-r*Math.cos(i*Math.PI/5)]}),gold)
 switch(p){
 case 'apple':case 'pear':case 'orange':case 'peach':case 'lemon':
   oval(0,0,p==='lemon'?29:24,p==='pear'?29:24,{apple:'#f54144',orange:'#ff9617',pear:'#bad430',peach:'#ff997e',lemon:'#ffdb40'}[p])
   if(p==='peach')line(0,-15,5,14,'#d04b42',3)
   line(0,-20,2,-34);oval(12,-30,12,6,'#71b73f',-.38);line(-13,-5,-10,-11,'#fff2cb',5);break
 case 'cherry':
   line(-13,7,0,-34);line(17,2,0,-34);oval(-13,7,16,16,'#ef3153');oval(17,2,16,16,'#c62455');break
 case 'carrot':case 'strawberry':case 'radish':
   if(p==='radish')oval(0,2,20,23,'#e65370')
   else poly([[-22,-17],[22,-17],[p==='carrot'?4:12,19],[0,p==='carrot'?35:27],[-11,17]],p==='carrot'?'#ff9421':'#fc4851')
   for(let i=-1;i<=1;i++)oval(i*9,-25,6,14,'#71b73f',i*.6)
   if(p==='strawberry')for(let i=-1;i<=1;i++)line(i*8,0,i*8,3,gold,3)
   break
 case 'balloon':case 'lollipop':
   line(12,28,0,-32);g.translate(0,p==='balloon'?-77:-46);oval(0,0,26,p==='balloon'?34:26,'#f95677')
   if(p==='lollipop')oval(0,0,13,13,'#fff5c8')
   else line(-16,-7,-13,-14,'white',5)
   break
 case 'icecream':poly([[-20,-8],[20,-8],[6,35]],'#ffbe68');oval(0,-20,24,23,'#ff9ea7');oval(1,-45,8,8,'#ca3044');break
 case 'compass':oval(0,0,28,28,gold);oval(0,0,22,22,'#fff4d0');poly([[8,-20],[5,5],[-8,20],[-5,-5]],'#ef5555');break
 case 'magnifier':case 'racket':
   line(12,29,-3,-3,ink,10);oval(-10,-25,25,p==='racket'?32:25,'#a6e5fe')
   if(p==='racket')for(let i=-1;i<=1;i++){line(-10+i*10,-49,-10+i*10,-1,ink,2);line(-28,-25+i*12,8,-25+i*12,ink,2)}
   break
 case 'wand':line(12,30,-4,-34,ink,9);g.translate(-5,-42);star();break
 case 'star':star();break
 case 'key':line(12,30,-7,-16,ink,13);line(12,30,-7,-16,gold,7);oval(-10,-20,17,17,gold);oval(-10,-20,6,6,ink);line(5,12,-6,16,gold,7);break
 case 'gem':poly([[-30,-8],[-16,-23],[16,-23],[30,-8],[0,25]],'#50c4fa');line(-30,-8,30,-8);line(0,25,-9,-8);line(0,25,9,-8);break
 case 'envelope':poly([[-32,-20],[32,-20],[32,20],[-32,20]],'#ffebbb');poly([[-32,-20],[0,3],[32,-20]],'#fff9e8');oval(0,3,7,7,'#ca303c');break
 case 'rainbow':for(const [i,c] of ['#e95768','#ffcb46','#6fb873','#629ae9'].entries()){g.beginPath();g.arc(0,12,33-6*i,Math.PI,2*Math.PI);g.strokeStyle=c;g.lineWidth=7;g.stroke()}break
 case 'snowflake':for(let i=0;i<6;i++){g.rotate(Math.PI/3);line(0,0,0,-32,'#14698d',8);line(0,0,0,-32,'white',4);for(let j of [-1,1])line(0,-19,j*9,-26,'#b2eeff',5)}break
 }
 g.restore()
}
