"""python kompozit.py kadr t,t.. | bolak i n   -> kadrlar yoki bolak_i.mp4"""
import cv2,json,sys,os,numpy as np,subprocess,math,functools
import vaqt as V;H=os.path.dirname(os.path.abspath(__file__));os.chdir(H);cv2.setNumThreads(1)
W,HH=1080,1920;CUT1,CUT2,CUT3,END,DUR=8.3,9.15,14.7,18.5,22.4;f32=np.float32
rd=lambda p:cv2.imread(p).astype(f32);G=lambda a,s:cv2.GaussianBlur(a,(0,0),s);cl=lambda x:max(0,min(1,x));sm=V.sm;eo=lambda x:1-(1-cl(x))**4
def quad(j):q=json.load(open(f'plita/{j}.json'));return f32([[x*W,y*HH] for x,y,_ in q['c']]),q
def fit(a):return a if a.shape[1]==W else cv2.resize(a,(W,HH),interpolation=cv2.INTER_CUBIC)
@functools.lru_cache(4)
def plate(j):return fit(rd(f'plita/{j}.png'))
@functools.lru_cache(4)
def mask(j):m=fit(rd(f'plita/{j}_m.png'))/255;return np.clip(m[...,2:3],0,1),np.clip(m[...,1:2],0,1)
@functools.lru_cache(3)
def key(j):
    P,A=plate(j),plate('A0');s,g=mask(j);w=1-np.clip(cv2.dilate(g,np.ones((5,5)))*1.2,0,1)[...,None]
    r=np.clip((P+5)/(A+5),.15,2.2);r=G(r*w,5)/(G(w,5)[...,None]+1e-4);n=G(w,5)[...,None];r=r*np.clip(n*30,0,1)+(1-np.clip(n*30,0,1))
    return quad(j)[0],np.clip(P-(1-g)*A*r,0,255),g,s,r
def ui(t):
    i=min(653,int(round(t*30)));return rd(f'ekran/{i:05d}.jpg')
@functools.lru_cache(2)
def uiL(i):u=rd(f'ekran/{min(653,i):05d}.jpg');return u
UQ=f32([[0,0],[1080,0],[1080,2340],[0,2340]])
def wui(u,q):
    s=max(np.linalg.norm(q[0]-q[1]),np.linalg.norm(q[3]-q[2]))/1080;k=max(.3,min(1,s*1.25));v=cv2.resize(u,None,fx=k,fy=k,interpolation=cv2.INTER_AREA);S=UQ*k;return cv2.warpPerspective(v,cv2.getPerspectiveTransform(f32(S),q),(W,HH),flags=cv2.INTER_CUBIC,borderMode=cv2.BORDER_REPLICATE)
def disk(a,d):
    d=int(round(d))|1
    if d<3:return a
    k=cv2.getStructuringElement(cv2.MORPH_ELLIPSE,(d,d)).astype(f32);return cv2.filter2D(a,-1,k/k.sum())
def light(f,u,s):e=u*s*.97;return f+e+cv2.resize(G(cv2.resize(e,(270,480),interpolation=3),14),(W,HH))*.16
QS=json.load(open('poza.json'));KT=[.1,1.6,4,5.8,7.1,7.6]
def aq(t):
    x=max(0,min(len(QS)-1.001,t*120));i=int(x);a,b=f32(QS[i]),f32(QS[i+1]);return (a+(b-a)*(x-i))*f32([W,HH])
def ripple(A,t):
    b=max([math.exp(-(t-n)*5)*min(1,(t-n)/.05) for n in V.N if t>=n] or [0]);d=t-V.THUD
    if d>0:b=max(b,2.2*math.exp(-d*5))
    if b<.03:return A
    x0,x1,y0,y1=0,560,0,300;yy,xx=np.mgrid[y0:y1,x0:x1].astype(f32);dx=(xx-300)/235;dy=(yy-150)/88;r=np.sqrt(dx*dx+dy*dy);m=np.clip((.9-r)*6,0,1);w=np.sin(r*34-t*70)*2.6*b*m;o=A.copy();o[y0:y1,x0:x1]=cv2.remap(A,xx+w*dx,yy+w*dy,1);return o
def shotA(t):
    A=ripple(plate('A0'),t)
    if t>=CUT1+.09:return A
    u=uiL(int(round(t*30)));on=1;mv=np.abs(aq(t+.016)-aq(t)).max();n=1 if mv<.4 else 3 if mv<4 else 21;o=0
    if t<7.62:
        i=max([k for k in range(6) if KT[k]<=t] or [0]);j=min(5,i+1);ya,yb,y=[V.phone(x)[1] for x in(KT[i],KT[j],t)];w=cl((ya-y)/(ya-yb)) if i!=j else 0;KS=[(f'A{KT[i]:g}',1-w),(f'A{KT[j]:g}',w)]
    else:KS=[(f'A{(229+2*min(11,max(0,round((t*30-229)/2))))/30:.4f}',1)]
    for z in range(n):
        q=aq(t+z/n*.013);f=0;S=0
        for k,w in KS:
            if w<.01:continue
            kq,L,g,s,r=key(k);M=cv2.getPerspectiveTransform(kq,q);wp=lambda a,b=0:cv2.warpPerspective(a,M,(W,HH),borderMode=cv2.BORDER_CONSTANT,borderValue=b)
            G_=wp(g)[...,None];f=f+w*(wp(L)+(1-G_)*A*wp(r,(1,1,1)));S=S+w*wp(s)[...,None]
        U=wui(u,q)
        o=o+light(f*(1-.55*sm((t-7.5)/.3)*S),U*on,S)
    return o/n
@functools.lru_cache(1)
def noise():
    r=np.random.default_rng(3);o=0
    for k,a in((5,1),(10,.55),(20,.2)):o=o+a*cv2.resize(r.random((k*2,k)).astype(f32),(512,1024),interpolation=cv2.INTER_CUBIC)
    o=(o-o.min())/(o.max()-o.min());return np.vstack([o,o[::-1]])
def steam(f,t,cx,cy,w,h,a):
    N=noise();yy,xx=np.mgrid[0:h,0:w].astype(f32);v=1-yy/h
    s1=cv2.remap(N,(xx*.42+40*np.sin(v*3+t*.9)+60)%511,(yy*.42+t*95)%2047,1);s2=cv2.remap(N,(xx*.6+200-35*np.sin(v*4-t*.7))%511,(yy*.5+t*140+500)%2047,1)
    c=(xx/w-.5+.07*np.sin(v*4+t*.8)*v)/(.16+.16*v);d=np.clip(s1*s2*3.4-.62,0,1)*np.exp(-c*c*1.6)*np.clip(v*7,0,1)*(1-v)**1.1;d=G(d,5)[...,None]*a;x,y=int(cx-w/2),int(cy-h);x0=max(0,x);x1=min(W,x+w);R=f[y:y+h,x0:x1];D=d[:,x0-x:x1-x];f[y:y+h,x0:x1]=R+(255-np.minimum(R,255))*D*f32([.95,.93,.92]);return f
def shotB(t):
    q,_=quad('B');m=mask('B')[0];return light(plate('B')*(1-.62*m),wui(uiL(int(round(t*30))),q),m)
def shotC(t):
    x=sm((t-16.8)/.8)*4;i=min(3,int(x));w=x-i;o=0;u=uiL(int(round(t*30)))
    for k,a in((i,1-w),(i+1,w)):
        if a<.01:continue
        n='C%g'%(k/4);q,J=quad(n);d=sum(c[2] for c in J['c'])/4;fo=J['f'];coc=(.052/J['n'])*abs(d-fo)/d*(.052/(fo-.052))/.036*HH;o=o+a*light(plate(n)*1.0,disk(wui(u,q),coc),mask(n)[0])
    return steam(o,t,745,1200,560,620,.6)
def cam(f,z,cx,cy,dx,dy,r=0):
    M=cv2.getRotationMatrix2D((cx,cy),r,z);M[:,2]+=(dx,dy);return cv2.warpAffine(f,M,(W,HH),flags=cv2.INTER_CUBIC,borderMode=cv2.BORDER_REFLECT)
yz=functools.lru_cache(12)(lambda n:cv2.imread(f'yozuv/{n}.png',-1).astype(f32))
def over(f,n,a,dy=0,z=1):
    p=yz(n);
    if dy or z!=1:p=cv2.warpAffine(p,f32([[z,0,540*(1-z)],[0,z,960*(1-z)+dy]]),(W,HH))
    m=p[...,3:]/255*a;return f*(1-m)+p[...,:3]*m
CAP=[(-1,2.25),(2.4,5.3),(5.45,9.05),(9.3,12.55),(12.7,14.6),(14.9,18.3)]
gy=np.mgrid[0:HH,0:W][0].astype(f32)[...,None]/HH;TOP=np.clip(1-gy/.34,0,1)**.8
_y,_x=np.mgrid[0:HH,0:W].astype(f32);VIG=(1-.30*np.clip(((_x/W-.5)**2*1.6+(_y/HH-.5)**2*1.5)*1.7,0,1))[...,None]
def frame(t):
    hx=2.2*math.sin(t*1.3)+1.4*math.sin(t*2.9+1);hy=2*math.sin(t*1.1+2)+1.2*math.sin(t*3.3);hr=.10*math.sin(t*.9)
    if t<CUT2:
        d=t-V.THUD;k=math.exp(-d*11) if d>0 else 0;f=cam(shotA(t)*1.12,1.15-.12*sm((t-1)/7),570,640,hx+9*k*math.sin(d*85),hy+17*k*math.cos(d*95),hr)
    elif t<CUT3:f=cam(shotB(t),1.02+.07*(t-CUT2)/(CUT3-CUT2),540,1010,hx,hy+52,hr)
    else:
        f=cam(shotC(t),1.02+.06*(t-CUT3)/(DUR-CUT3),600,1050,hx,hy+66,hr);e=sm((t-END)/.5)
        if e:f=cv2.resize(G(cv2.resize(f,(270,480),interpolation=3),1+9*e),(W,HH),interpolation=cv2.INTER_CUBIC)*e*.42+f*(1-e)
    f=np.clip(f,0,300)*VIG
    for i,(a,b) in enumerate(CAP):
        q=eo((t-a)/.35)*cl((b-t)/.14)
        if q>0:f=f*(1-.55*TOP*q);f=over(f,i,q,(1-eo((t-a)/.4))*34)
    for i in range(4):
        q=eo((t-END-.2-.16*i)/.45)
        if q>0:f=over(f,f'e{i}',q,(1-q)*46,1+(.02*math.sin((t-END)*4) if i==3 and 0 else 0))
    g=np.random.default_rng(int(t*30)).normal(0,2.3,(HH//2,W//2)).astype(f32);return np.clip(f+cv2.resize(g,(W,HH))[...,None],0,255).astype(np.uint8)
if __name__=='__main__':
    if sys.argv[1]=='kadr':
        for x in sys.argv[2].split(','):cv2.imwrite(f'/tmp/s/k_{float(x):05.2f}.jpg',frame(float(x)))
    else:
        i,n=int(sys.argv[2]),int(sys.argv[3]);T=int(DUR*30);a,b=T*i//n,T*(i+1)//n;os.makedirs('parts',exist_ok=True)
        p=subprocess.Popen(f'ffmpeg -v error -y -f rawvideo -pix_fmt bgr24 -s {W}x{HH} -r 30 -i - -c:v libx264 -preset medium -threads 1 -crf 16 -pix_fmt yuv420p -colorspace bt709 -color_primaries bt709 -color_trc bt709 -vf scale=out_color_matrix=bt709 parts/{i:02d}.mp4'.split(),stdin=subprocess.PIPE)
        for k in range(a,b):p.stdin.write(frame(k/30).tobytes())
        p.stdin.close();print('OK',i,p.wait(),flush=True)
