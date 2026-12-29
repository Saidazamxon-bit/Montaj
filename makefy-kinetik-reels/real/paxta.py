"""Piyola va choynak uchun paxta gulli ko'k naqsh (o'zimiz chizgan)."""
from PIL import Image,ImageDraw,ImageFilter
import math
W,H=4096,1024;im=Image.new('RGB',(W,H),(10,32,110));d=ImageDraw.Draw(im)
def gold(y,h):d.rectangle([0,y,W,y+h],fill=(196,146,62))
def cotton(x,y,s):
    for a in range(5):
        t=math.pi/2+a*2*math.pi/5;cx=x+math.cos(t)*s*.42;cy=y-math.sin(t)*s*.42;d.ellipse([cx-s*.4,cy-s*.4,cx+s*.4,cy+s*.4],fill=(244,243,238),outline=(150,165,200),width=4)
    for a in range(5):
        t=-math.pi/2+a*2*math.pi/5;d.line([x,y,x+math.cos(t)*s*.75,y-math.sin(t)*s*.75],fill=(120,140,190),width=6)
        px=x+math.cos(t)*s*1.0;py=y-math.sin(t)*s*1.0;d.polygon([(x+math.cos(t+.35)*s*.55,y-math.sin(t+.35)*s*.55),(px,py),(x+math.cos(t-.35)*s*.55,y-math.sin(t-.35)*s*.55)],fill=(196,146,62))
    d.ellipse([x-s*.13,y-s*.13,x+s*.13,y+s*.13],fill=(196,146,62))
n=8
for i in range(n):
    x=(i+.5)*W/n;d.ellipse([x-215,H*.5-300,x+215,H*.5+300],fill=(14,44,142),outline=(196,146,62),width=9);d.ellipse([x-190,H*.5-272,x+190,H*.5+272],outline=(230,232,240),width=5);cotton(x,H*.5,165)
    for s in(-1,1):
        X=i*W/n+(0 if s<0 else W);X=i*W/n
        for y0 in(.2,.8):
            for k in range(6):
                t=k*math.pi/3;d.ellipse([X+math.cos(t)*34-20,H*y0+math.sin(t)*34-20,X+math.cos(t)*34+20,H*y0+math.sin(t)*34+20],fill=(235,236,240))
            d.ellipse([X-15,H*y0-15,X+15,H*y0+15],fill=(196,146,62))
gold(40,22);gold(H-62,22);d.rectangle([0,0,W,30],fill=(240,239,234));d.rectangle([0,H-34,W,H],fill=(240,239,234))
im.filter(ImageFilter.GaussianBlur(1.2)).save(__file__.replace('paxta.py','assets/paxta.png'))
