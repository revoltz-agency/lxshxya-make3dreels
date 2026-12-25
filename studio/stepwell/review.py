import cv2, numpy as np
from PIL import Image, ImageDraw, ImageFont
cap=cv2.VideoCapture('Stepwell-Grey-08s.mp4')
frames=[0,36,76,110,141,173,205,239]
sheet=Image.new('RGB',(4*360+5*14,2*696+3*14),'#191c20')
draw=ImageDraw.Draw(sheet)
font=ImageFont.truetype('C:/Windows/Fonts/consola.ttf',22)
last=None;deltas=[];i=0
while True:
 ok,f=cap.read()
 if not ok:break
 assert f.shape==(1920,1080,3)
 small=cv2.resize(f,(135,240),interpolation=cv2.INTER_AREA)
 if last is not None:deltas.append(cv2.absdiff(small,last).mean())
 last=small
 if i in frames:
  k=frames.index(i)
  if not i:cv2.imwrite('Stepwell-Grey-First-Frame.png',f)
  shot=Image.fromarray(f[:,:,::-1]).resize((360,640),Image.Resampling.LANCZOS)
  x=14+374*(k%4);y=14+710*(k//4)
  sheet.paste(shot,(x,y))
  draw.text((x+2,y+655),'00:%02d:%02d'%(i//30,i%30),font=font,fill='#f3f2ee')
 i+=1
assert i==240 and min(deltas)>.05
print(i,'frames | smallest frame change',min(deltas))
sheet.save('Stepwell-Grey-Contact-Sheet.jpg',quality=95)
sheet.resize((940,900)).save('proof.jpg',quality=93)
