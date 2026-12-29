"""Vaqtlar va telefon harakati (sahna, ekran, ovoz, kompozit uchun umumiy)."""
import math,json,os
FPS=30;CUT1=8.30;CUT2=9.15;CUT3=14.7;END=17.9;DUR=21.8;THUD=8.72;TIP=7.62
N=[.15,1.15,1.85]
g=.52;t=2.4
while t<7.5:N.append(round(t,3));t+=g;g=max(.085,g*.90)
sm=lambda x:(lambda x:x*x*(3-2*x))(max(0,min(1,x)))
def buzz(t):
    b=0
    for n in N:
        if n<=t<n+.34:b=max(b,min(1,(t-n)/.03)*min(1,(n+.34-t)/.05))
    return b
TOT=300;_e=[0]
for i in range(1,TOT):_e.append(_e[-1]+buzz(i/FPS)*(.55+.45*min(1,i/FPS/6)))
_k=_e[int(TIP*FPS)]
def phone(t):
    """x,y,z, rx, rz"""
    i=min(TOT-1,int(round(t*FPS)));q=min(1,_e[i]/_k);b=buzz(t)
    y=-.22-1.05*q;x=.02+.05*math.sin(q*9);rz=.10+.10*math.sin(q*7)-.05*q
    if b:x+=b*.006*math.sin(i*2.4);rz+=b*.007*math.sin(i*2.9+1);y+=b*.004*math.sin(i*1.7)
    z=.0425;rx=0
    if t>TIP:
        u=t-TIP;rx=1.32*math.tanh((3.6*u*u+.25*u)/1.32);s=0 if u<.32 else (u-.32)
        # stol qirrasiga suyanib ag'dariladi, keyin faqat o'z o'qi bo'ylab sirg'alib tushadi (stol ichidan o'tmaydi)
        ed=-1.25;d=y-ed-.3*s-13*s*s;y=ed+d*math.cos(rx)-.046*math.sin(rx);z=.0425*math.cos(rx)+d*math.sin(rx)
    return x,y,z,rx,rz
if __name__=='__main__':json.dump(dict(N=N,CUT1=CUT1,CUT2=CUT2,CUT3=CUT3,END=END,DUR=DUR,THUD=THUD),open(os.path.join(os.path.dirname(os.path.abspath(__file__)),'vaqt.json'),'w'));print(len(N))
