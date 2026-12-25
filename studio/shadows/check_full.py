import cv2,sys,numpy as np,json
from PIL import Image,ImageDraw,ImageFont
from pathlib import Path
n=int(sys.argv[1])
base=f'Shadows-Full-{n}s'
shots=json.loads(Path(str(n)+'-shots.json').read_text())
target=['hook','car','bread','board','offer','point','beam','dark','reveal','guard','shield','vote'] if n==55 else ['hook','sign','hat','car','more','lamp','board','hide','boy','shake','clock','gulp','dark','reveal','sleep','shield','awake','crack','choice','vote']
frames={round((s+(e-s)*(.72 if name in ['boy','reveal','shake','vote'] else .29))*30) if s else 0:name for name,s,e in shots if name in target}
cap=cv2.VideoCapture(base+'.mp4')
assert cap.get(cv2.CAP_PROP_FPS)==30
sheet=Image.new('RGB',(4*300,568*(len(frames)//4)),'#15121f')
draw=ImageDraw.Draw(sheet);font=ImageFont.truetype('C:/Windows/Fonts/arialbd.ttf',18)
last=None;deltas=[];i=j=0
while True:
 ok,f=cap.read()
 if not ok:break
 assert f.shape==(1920,1080,3)
 small=cv2.resize(f,(108,192),interpolation=cv2.INTER_AREA)
 if last is None:
  first=small
  if n==55:cv2.imwrite('Shadows-Full-First-Frame.png',f)
 else:deltas.append(cv2.absdiff(last,small).mean())
 last=small
 if i in frames:
  x,y=j%4*300+6,j//4*568+5
  sheet.paste(Image.fromarray(cv2.cvtColor(cv2.resize(f,(288,512),interpolation=cv2.INTER_AREA),cv2.COLOR_BGR2RGB)),(x,y))
  draw.text((x+8,y+524),f'{i//1800:02}:{i//30%60:02}.{round(i%30*100/30):02}   /   {frames[i].upper()}',font=font,fill='#ffdf94')
  j+=1
 i+=1
print(i,j,'minimum change',min(deltas),'loop MAE',cv2.absdiff(first,last).mean())
assert i==30*n and j==len(target) and cv2.absdiff(first,last).mean()<4
sheet.save(base+'-Contact-Sheet.jpg',quality=95)
sheet.thumbnail((720,1700));sheet.save(str(n)+'-proof.jpg',quality=88)
