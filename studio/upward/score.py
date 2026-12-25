import numpy as np
def score():
    R=24000
    rng=np.random.default_rng(485)
    mix=np.zeros((R*40,2))
    def add(a,x,pan=0):
     j=round(a*R);x=x[:len(mix)-j];mix[j:j+len(x)]+=x[:,None]*np.sqrt([1-pan,1+pan])
    def sec(n):return np.arange(round(n*R))/R
    def hiss(u,lo,hi):
     hz=np.fft.rfftfreq(len(u),1/R);n=rng.normal(size=len(u))
     v=np.fft.irfft(np.fft.rfft(n)*np.minimum(1,(hz/lo)**2)/(1+(hz/hi)**4),len(u))
     return v/v.std()
    def chime(a,f,level,length=1.3,pan=0):
     u=sec(length)
     tone=sum(np.sin(2*np.pi*f*u*k)*v*np.exp(-u*k*3.6/length) for k,v in [(1,1),(2.01,.52),(2.76,.29),(4.13,.19),(5.4,.13)])
     add(a,level*tone*(1-np.exp(-u*240))*np.minimum(1,(length-u)*12),pan)
    u=sec(37)
    for p in [-.8,.8]:
     add(0,hiss(u,550,4100)*.004*(1+.3*np.sin(u*2+p)),p)
    for j in range(72):
     u=sec(.18);f=rng.uniform(550,1250)
     add(rng.uniform(.05,28),.021*np.sin(2*np.pi*f*(u+3*u*u))*np.exp(-u*36),rng.uniform(-1,1))
    for a in [2.4,2.9,3.3,6.82,9.31,16.82,21.81,26.87,29.46,34.8]:
     u=sec(.42);add(a,.024*hiss(u,200,1700)*np.sin(np.pi*u/.42)**3)
    for a in [2.78,3.07,3.36,25.3,28.9,29.19]:
     u=sec(.2);add(a,.075*(np.sin(2*np.pi*136*u)+hiss(u,400,3100)*.48)*np.exp(-u*27))
    u=sec(5.2);add(6.9,.027*hiss(u,90,640)*np.sin(np.pi*u/5.2)**1.6)
    for j,a in enumerate(np.arange(0,37,2.5)):
     u=sec(min(2.85,37-a));f=[146.83,123.47,98,110,130.81,146.83][j%6]
     env=np.minimum(1,u*4)*np.minimum(1,(u[-1]-u)*4)
     add(a,.026*env*(np.sin(np.pi*f*u)+.57*np.sin(2*np.pi*1.5*f*u)+.32*np.sin(2*np.pi*2.005*f*u)))
     if j<12:
      for k,v in enumerate([2,3,4,3]):chime(a+k*.625,f*v,.018 if k else .027,1.12,(-1)**k*.3)
    for a in [12.3,14.55,17.21,19.78,22.28,27.51,28.4]:
     for j,f in enumerate([880,1318,1760]):chime(a+j*.075,f,.023,1.22,.23)
    for j,a in enumerate(np.arange(22,37,.5)):
     u=sec(.13);x=(.052 if a>29 else .022)*(.5*hiss(u,700,3200)+np.sin(2*np.pi*(1100 if j%2 else 740)*u))*np.exp(-u*64)
     add(a,x[::-1] if a>=30 else x,(-1)**j*.38)
    for a in [29.98,37]:
     u=sec(1.25);add(a,.115*np.sin(2*np.pi*(46*u+7*(1-np.exp(-10*u))))*np.exp(-u*3))
    for i,f in enumerate([174.61,349.23,522.4,695.2]):
     chime(37+i*.009,f,.186/(i+1),3.4)
    return mix
