"""python kompozit.py <film> kadr t,t.. | <film> bolak i n"""
import cv2,json,sys,os,numpy as np,subprocess,math,functools
H=os.path.dirname(os.path.abspath(__file__));os.chdir(H);cv2.setNumThreads(1);import sahnalar as Z
FN=sys.argv[1];J=json.load(open('filmlar.json'))[FN];SC=Z.F[FN];SH=J['shots'];END,DUR=J['end'],J['dur']
W,HH=1080,1920;f32=np.float32;PW,PH,PT=.745,1.56,.083
rd=lambda p:cv2.imread(p).astype(f32);G=lambda a,s:cv2.GaussianBlur(a,(0,0),s);cl=lambda x:max(0,min(1,x));eo=lambda x:1-(1-cl(x))**4
sm=lambda x:(lambda x:x*x*(3-2*x))(cl(x));fit=lambda a:cv2.resize(a,(W,HH),interpolation=cv2.INTER_CUBIC)
@functools.lru_cache(6)
def plate(j):return np.clip(fit(rd(f'plita/{FN}_{j}.png')),0,255)
@functools.lru_cache(6)
def mask(j):m=fit(rd(f'plita/{FN}_{j}_m.png'))/255;return np.clip(m[...,2:3],0,1),np.clip(m[...,1:2],0,1)
@functools.lru_cache(9)
def meta(j):return json.load(open(f'plita/{FN}_{j}.json'))
def R3(rx,rz):cx,sx,c,s=math.cos(rx),math.sin(rx),math.cos(rz),math.sin(rz);return np.array([[c,-s,0],[s,c,0],[0,0,1]])@np.array([[1,0,0],[0,cx,-sx],[0,sx,cx]])
def quad(j,p,w,h,dz=0,yon=False):
    """p=(x,y,z,rx,rz) tekislik -> 4 burchak piksel (chap-yuqoridan soat yo'nalishida)"""
    P=np.array(meta(j)['P']);x,y,z,rx,rz=p
    if z=='tik':z=PH/2*math.sin(rx)+.04
    M=R3(rx,rz)
    if yon:M=M@R3(0,math.pi/2)
    o=[]
    for a,b in((-w/2,h/2),(w/2,h/2),(w/2,-h/2),(-w/2,-h/2)):v=M@np.array([a,b,dz])+np.array([x,y+Z.Y,z]);q=P@np.array([*v,1]);o.append((q[0]/q[2]*W,q[1]/q[2]*HH))
    return f32(o),(P@np.array([x,y+Z.Y,z,1]))[2]
def telq(j,p):
    if p[2]=='yon':return quad(j,(p[0],p[1],PW/2*math.sin(p[3])+.04,p[3],p[4]),PW-.05,PH-.05,PT/2+.0012,True)
    return quad(j,p,PW-.05,PH-.05,PT/2+.0012)
OB=dict(tel=(PW-.05,PH-.05,PT/2),chipta=(1.5,.63,.0),varaq=(1.48,2.1,0))
@functools.lru_cache(5)
def key(j,base):
    P,A=plate(j),plate(base);s,g=mask(j);w=1-np.clip(cv2.dilate(g,np.ones((5,5)))*1.2,0,1)[...,None]
    r=np.clip((P+5)/(A+5),.15,1.6);r=G(r*w,5)/(G(w,5)[...,None]+1e-4);n=G(w,5)[...,None];k=np.clip(n*30,0,1);r=r*k+(1-k);nm=SC['A']['mov'];p=nm[1][int(j[2:])]
    if nm[0]!='tel':r=1-(.42 if nm[0]=='varaq' else .3)*G(cv2.warpAffine(g[...,0],f32([[1,0,5],[0,1,13]]),(W,HH)),15)[...,None]*f32([.92,1,1.05])
    return quad(base,p,*OB[nm[0]])[0],np.clip(P-(1-g)*A*r,0,255)*(1 if nm[0]=='tel' else (g>.02).astype(f32)),g,s,r
@functools.lru_cache(2)
def uiL(i):return rd(f'ekran/{FN}/{min(int((END+.55)*30),max(0,i)):05d}.jpg')
UQ=f32([[0,0],[1080,0],[1080,2340],[0,2340]])
def wui(u,q):
    s=max(np.linalg.norm(q[0]-q[1]),np.linalg.norm(q[3]-q[2]))/1080;k=max(.3,min(1,s*1.25));v=cv2.resize(u,None,fx=k,fy=k,interpolation=cv2.INTER_AREA);return cv2.warpPerspective(v,cv2.getPerspectiveTransform(f32(UQ*k),q),(W,HH),flags=cv2.INTER_CUBIC,borderMode=cv2.BORDER_REPLICATE)
def disk(a,d):
    d=int(round(d))|1
    if d<3:return a
    k=cv2.getStructuringElement(cv2.MORPH_ELLIPSE,(d,d)).astype(f32);return cv2.filter2D(a,-1,k/k.sum())
def light(f,u,s,dim=.62):f=f*(1-dim*s);e=u*s*.97;return f+e+cv2.resize(G(cv2.resize(e,(270,480),interpolation=3),14),(W,HH))*.14
def layer(f,A,ks,q,S=None):
    o=0;Sm=0
    for k,w in ks:
        if w<.01:continue
        kq,L,g,s,r=key(k,'A0');M=cv2.getPerspectiveTransform(kq,q);wp=lambda a,b=0:cv2.warpPerspective(a,M,(W,HH),flags=cv2.INTER_LINEAR,borderMode=cv2.BORDER_CONSTANT,borderValue=b);g_=wp(g)[...,None];o=o+w*(wp(L)+(1-g_)*f*wp(r,(1,1,1)));Sm=Sm+w*wp(s)[...,None]
    return o,Sm
def buzz(t):
    b=0
    for n in J.get('N',[]):
        if n<=t<n+.34:b=max(b,min(1,(t-n)/.03)*min(1,(n+.34-t)/.05))
    return b
_e=[0]
for i in range(1,900):_e.append(_e[-1]+buzz(i/60))
def en(t):x=max(0,min(898,t*60));i=int(x);return (_e[i]+(_e[i+1]-_e[i])*(x-i))/60
U_=lambda t:uiL(int(round(t*30)))
def shotA(t,s,tb):
    q=SC[s];b='A0'
    if FN=='navbat':
        A=plate(b);E=en(t);B_=buzz(t);rz=.42*math.sin(E*3.3-.35)+B_*.012*math.sin(t*160);p=(.03*math.sin(E*5)+B_*.005*math.sin(t*140),-.12+.05*math.sin(E*2.3),.0425,0,rz);u=(rz+.55)/.55;i=min(1,int(u));w=u-i;o=0
        qd=quad(b,p,*OB['tel'])[0];f,S=layer(A,A,[(f'Am{i}',1-w),(f'Am{i+1}',w)],qd);return light(f,wui(U_(t),telq(b,p)[0]),S,.35)
    qd,_=telq(b,q['ph'])
    if FN=='kurs':
        j=buzz(t)*2.2;f=light(plate(b),wui(U_(t),qd),mask(b)[0]);M=f32([[1,0,j*math.sin(t*150)],[0,1,j*math.cos(t*131)]]);m=cv2.dilate((mask(b)[0][...,0]>.5).astype(f32),np.ones((45,45)));m=G(m,6)[...,None];return f*(1-m)+cv2.warpAffine(f,M,(W,HH),borderMode=cv2.BORDER_REFLECT)*m if j>.05 else f
    if 'n2' in q:
        if FN=='mafia':fl=.93+.05*math.sin(t*17)*math.sin(t*5.3)+.03*math.sin(t*31);w=sm((t-2.45)/.13);f=plate('A0')*(1-w)*fl+plate('An')*w
        elif FN=='guruh':w=sm((t-5.2)/.5);f=plate('A0')*(1-w)*(.80+.20*math.cos(t*6.28*1.3))+plate('An')*w
        else:w=sm((t-.8)/2.3);f=plate('A0')*(1-w)+plate('An')*w
        return light(f,wui(U_(t),qd),mask(b)[0])
    f=light(plate(b),wui(U_(t),qd),mask(b)[0])
    if FN=='chipta':
        p0=q['mov'][1][0]
        if t<4.3:
            n=1 if t<1.45 else 7;o=0
            for k in range(n):
                x=max(0,t+k/n*.016-1.55);fl=.05*math.sin((t)*9)*sm((t-1.0)/.5)*(x==0);p=(p0[0]+.5*x+5.2*x*x,p0[1]+.25*x+1.3*x*x,p0[2]+1.5*x-.4*x*x+.02+abs(fl)*.3 if x or fl else p0[2],-.5*x+.5*math.sin(x*7)*min(1,x*4)+fl,p0[4]-1.6*x)
                qq=quad(b,p,*OB['chipta'])[0];o=o+(layer(f,f,[('Am0',1)],qq)[0] if np.abs(qq).max()<9000 else f)
            f=o/n
        return f
    if FN=='anketa':
        R=np.random.default_rng(4);S=J['S'];off=sm((t-5.25)/.45)
        for i,a in enumerate(S):
            rx,ry,rr=R.uniform(-.22,.22),R.uniform(-.20,.16),R.uniform(-.32,.32)
            if t<a or off>=1:continue
            x=cl((t-a)/.30);h=(1-x)**1.6;o2=(1 if i%2 else -1);v=((off*off)*(4.6+.25*i))*o2
            p=(rx+h*1.6*o2+v,-.05+ry-h*1.0+abs(v)*.12,.09+i*.004+h*1.9,.25*h,rr+h*.9*o2+v*.25);f,_=layer(f,f,[('Am0',1)],quad(b,p,*OB['varaq'])[0])
    return f
@functools.lru_cache(1)
def noise():
    r=np.random.default_rng(3);o=0
    for k,a in((5,1),(10,.55),(20,.2)):o=o+a*cv2.resize(r.random((k*2,k)).astype(f32),(512,1024),interpolation=cv2.INTER_CUBIC)
    o=(o-o.min())/(o.max()-o.min());return np.vstack([o,o[::-1]])
def steam(f,t,cx,cy,w,h,a,rate=1):
    N=noise();yy,xx=np.mgrid[0:h,0:w].astype(f32);v=1-yy/h
    s1=cv2.remap(N,(xx*.42+40*np.sin(v*3+t*.9)+60)%511,(yy*.42+t*95*rate)%2047,1);s2=cv2.remap(N,(xx*.6+200-35*np.sin(v*4-t*.7))%511,(yy*.5+t*140*rate+500)%2047,1)
    c=(xx/w-.5+.07*np.sin(v*4+t*.8)*v)/(.16+.16*v);d=np.clip(s1*s2*3.4-.62,0,1)*np.exp(-c*c*1.6)*np.clip(v*7,0,1)*(1-v)**1.1;d=G(d,5)[...,None]*a;x,y=int(cx-w/2),int(cy-h);x0=max(0,x);x1=min(W,x+w);y0=max(0,y);R=f[y0:y+h,x0:x1];D=d[y0-y:,x0-x:x1-x];f[y0:y+h,x0:x1]=R+(255-np.minimum(R,255))*D*f32([.95,.93,.92]);return f
def pt(j,x,y,z):q=np.array(meta(j)['P'])@np.array([x,y+Z.Y,z,1]);return q[0]/q[2]*W,q[1]/q[2]*HH
def shotB(t,s,tb):
    f=plate('B0')
    if FN=='mafia':f=f*(.95+.04*math.sin(t*17)*math.sin(t*5.3)+.03*math.sin(t*29))
    return light(f,wui(U_(t),telq('B0',SC[s]['ph'])[0]),mask('B0')[0])
def shotC(t,s,tb):
    u=U_(t);L=END-tb;x=sm((t-tb-L*(.52 if FN not in('kino','chipta','anketa') else .82))/.8)*2;i=min(1,int(x));w=x-i;o=0;KS=['C0','Ch','C1']
    for n,a in((KS[i],1-w),(KS[i+1],w)):
        if a<.01:continue
        q,d=telq(n,SC[s]['ph']);m=meta(n);fo=m['f'];coc=(.052/m['n'])*abs(d-fo)/d*(.052/(fo-.052))/.036*HH;o=o+a*light(plate(n),disk(wui(u,q),coc),mask(n)[0])
    if FN=='mafia':o=o*(.95+.04*math.sin(t*17)*math.sin(t*5.3)+.03*math.sin(t*29))
    if 'krujka' in SC[s]['p']:k=SC[s]['p']['krujka'];cx,cy=pt('C0',k[0],k[1],.8);o=steam(o,t,cx,cy,520,600,.5)
    return o
def cam(f,z,cx,cy,dx,dy,r=0):
    M=cv2.getRotationMatrix2D((cx,cy),r,z);M[:,2]+=(dx,dy);return cv2.warpAffine(f,M,(W,HH),flags=cv2.INTER_CUBIC,borderMode=cv2.BORDER_REFLECT)
yz=functools.lru_cache(12)(lambda n:cv2.imread(f'yozuv/{n}.png',-1).astype(f32))
def over(f,n,a,dy=0):
    p=yz(n)
    if dy:p=cv2.warpAffine(p,f32([[1,0,0],[0,1,dy]]),(W,HH))
    m=p[...,3:]/255*a;return f*(1-m)+p[...,:3]*m
_y,_x=np.mgrid[0:HH,0:W].astype(f32);TOP=np.clip(1-_y/HH/.34,0,1)[...,None]**.8;VIG=(1-.28*np.clip(((_x/W-.5)**2*1.6+(_y/HH-.5)**2*1.5)*1.7,0,1))[...,None]
SHK=[a for a,k,g in [e[:3] for e in J['sfx']] if k in('boom',)]
def frame(t):
    hx=2.2*math.sin(t*1.3)+1.4*math.sin(t*2.9+1);hy=2*math.sin(t*1.1+2)+1.2*math.sin(t*3.3);hr=.10*math.sin(t*.9);n=0
    while n<2 and t>=SH[n][2]:n+=1
    s,a,b=SH[n];b=b if n<2 else DUR;u=(t-a)/(b-a)
    for k in SHK:
        d=t-k
        if 0<d<.6:hx+=9*math.exp(-d*11)*math.sin(d*85);hy+=12*math.exp(-d*11)*math.cos(d*95)
    if s=='A' and FN=='mafia':f=cam(shotA(t,s,a),1.03+.45*sm((t-3.2)/1.5)+.02*u,690,1120,hx,hy,hr)
    elif s=='A' and FN in('kino','guruh'):f=cam(shotA(t,s,a),1.24+.22*sm((t-a)/4),540,840,hx,hy,hr)
    elif s=='A':f=cam(shotA(t,s,a),1.03+.05*u if FN=='mafia' else 1.18-.09*sm(u) if n==0 else 1.05+.06*u,560,900,hx,hy,hr)
    elif s=='B':f=cam(shotB(t,s,a),1.02+.07*u,540,1010,hx,hy+52,hr)
    else:f=cam(shotC(t,s,a),1.02+.06*u,600,1050,hx,hy+66,hr)
    day=SC[s]['n']=='kun';e=sm((t-END)/.5)
    if e:f=cv2.resize(G(cv2.resize(f,(270,480),interpolation=3),1+9*e),(W,HH),interpolation=cv2.INTER_CUBIC)*e*(.27 if day else .42)+f*(1-e)
    if t>a and n and t-a<.10:f=f*(1+.5*(1-(t-a)/.10))
    f=np.clip(f,0,300)*VIG
    f=f*(1-(.72 if day else .55)*TOP*(1-e))
    for i,(x,y,_) in enumerate(J['caps']):
        q=eo((t-x)/.35)*cl((y-t)/.14)
        if q>0:f=over(f,f'{FN}_{i}',q,(1-eo((t-x)/.4))*34)
    for i in range(4):
        q=eo((t-END-.2-.16*i)/.45)
        if q>0:f=over(f,f'e{i}' if i else FN+'_e',q,(1-q)*46)
    g=np.random.default_rng(int(t*30)).normal(0,2.2,(HH//2,W//2)).astype(f32);return np.clip(f+cv2.resize(g,(W,HH))[...,None],0,255).astype(np.uint8)
if __name__=='__main__':
    if sys.argv[2]=='kadr':
        for x in sys.argv[3].split(','):cv2.imwrite(f'/tmp/s/{FN}_{float(x):05.2f}.jpg',frame(float(x)))
    else:
        i,n=int(sys.argv[3]),int(sys.argv[4]);T=int(round(DUR*30));a,b=T*i//n,T*(i+1)//n;os.makedirs('parts',exist_ok=True)
        p=subprocess.Popen(f'ffmpeg -v error -y -f rawvideo -pix_fmt bgr24 -s {W}x{HH} -r 30 -i - -c:v libx264 -preset medium -threads 1 -crf 17 -pix_fmt yuv420p -colorspace bt709 -color_primaries bt709 -color_trc bt709 -vf scale=out_color_matrix=bt709 parts/{FN}_{i:02d}.mp4'.split(),stdin=subprocess.PIPE)
        for k in range(a,b):p.stdin.write(frame(k/30).tobytes())
        p.stdin.close();print('OK',FN,i,p.wait(),flush=True)
