"""python audio.py <v> : out/<v>/meta.json -> sfx.wav, music.wav (48k stereo)"""
import json,os,sys,wave,numpy as np
from scipy.signal import butter,sosfilt,fftconvolve,lfilter
H=os.path.dirname(os.path.abspath(__file__));O=f'{H}/out/{sys.argv[1]}/';SR=48000
J=json.load(open(O+'meta.json'));D=J['dur'];N=int(D*SR);rng=np.random.default_rng(5)
fx=np.zeros((N+SR*4,2));mu=np.zeros((N+SR*4,2))
def put(b,t,s,g=1,p=0):
    i=int(t*SR)
    if i<0:s=s[-i:];i=0
    n=min(len(s),len(b)-i)
    if n>0:b[i:i+n,0]+=s[:n]*g*min(1,1-p);b[i:i+n,1]+=s[:n]*g*min(1,1+p)
tt=lambda d:np.arange(int(d*SR))/SR
def flt(x,k,f):return sosfilt(butter(2,f,k,fs=SR,output='sos'),x)
nz=lambda d:rng.normal(0,1,int(d*SR));nrm=lambda x:x/max(1e-9,abs(x).max());hz=lambda m:440*2**((m-69)/12);sn=lambda f,t:np.sin(2*np.pi*f*t)
def kit(n):
    with wave.open(f'{H}/../assets/sfx_kit/{n}.wav') as w:
        x=np.frombuffer(w.readframes(w.getnframes()),np.int16)/32768;r=w.getframerate();c=w.getnchannels()
    x=x.reshape(-1,c).mean(1);return nrm(np.interp(np.arange(0,len(x),r/SR),np.arange(len(x)),x))
def pluck(f,d=.6):
    n=int(SR/f);e=np.zeros(int(d*SR));e[:n]=flt(rng.uniform(-1,1,n*3),'low',2600)[n:2*n]
    a=np.zeros(n+2);a[0]=1;a[n]=-.4925;a[n+1]=-.4925;return nrm(lfilter([1],a,e))*np.exp(-tt(d)[:len(e)]/(d*.35))
P={}
def pz(m,d=.55):
    if (m,d) not in P:P[m,d]=pluck(hz(m),d)
    return P[m,d]
def tones(L,d):t=tt(d);return sum(a*sn(f,t)*np.exp(-t/k) for f,a,k in L)
def gliss(f0,f1,d,k=6,v=0):t=tt(d);return np.sin(2*np.pi*np.cumsum(f0+(f1-f0)*t/d+v*sn(17,t))/SR)*np.exp(-t*k)
def two(a,b,g):o=np.zeros(len(b)+int(g*SR));o[:len(a)]+=a;o[int(g*SR):]+=b;return o
t=tt(.42);vib=flt(np.sign(sn(158,t)),'low',900)*np.minimum(1,t/.02)*np.minimum(1,(.42-t)/.04)
def snore():x=tt(1.05);am=np.maximum(0,sn(26,x))**3;return nrm(flt(nz(1.05)*(.35+am)+np.sign(sn(62,x))*am*.6,'band',[130,900])*np.sin(np.pi*x/1.05)**.8)
def sad():return nrm(sum((lambda t0,m,d:np.pad(flt(np.sign(np.sin(2*np.pi*np.cumsum(hz(m)*(1+.012*sn(6,tt(d))-(.06*tt(d) if d>.5 else 0)))/SR)),'low',900)*np.minimum(1,tt(d)/.03)*np.minimum(1,(d-tt(d))/.06),(int(t0*SR),int((1.7-t0-d)*SR)+9))[:int(1.7*SR)])(*q) for q in((0,58,.26),(.28,57,.26),(.56,56,.26),(.84,55,.8))))
def cheer():
    o=np.zeros(int(1.6*SR))
    for i in range(26):
        a=int(rng.uniform(0,1.3)*SR);c=flt(nz(.05),'band',[900,4200])*np.exp(-tt(.05)*70);o[a:a+len(c)]+=c*rng.uniform(.4,1)
    return nrm(o)
K={'whoosh':[kit(f'whoosh{i}') for i in(1,2,3)],'pop':[kit('pop1'),kit('pop2')],'boom':[kit('boom1')],'click':[flt(nz(.05),'band',[900,4500])*np.exp(-tt(.05)*130)+.5*sn(320,tt(.05))*np.exp(-tt(.05)*90)],
'ding':[nrm(two(tones([(f,.5,.3),(2*f,.2,.18)],1.1),tones([(f*1.5,.55,.4),(3*f,.15,.2)],1.1),.09)) for f in(1046.5,1174.7,1318.5)],'bell':[nrm(tones([(880,.6,.5),(2210,.3,.3),(3520,.15,.15)],1.2))],
'glass':[nrm(sum(np.pad(tones([(f,.5,.06),(f*2.3,.3,.04)],.3),(int(a*SR),int((.4-a)*SR))) for f,a in((2600,0),(3400,.05),(2100,.11),(4100,.17))))],'sad':[sad()],'cheer':[cheer()],
'thud':[nrm(np.sin(2*np.pi*np.cumsum(45+110*np.exp(-tt(.5)*25))/SR)*np.exp(-tt(.5)*9)+.25*flt(nz(.5),'low',700)*np.exp(-tt(.5)*30))],'stamp':[nrm(np.sin(2*np.pi*np.cumsum(50+200*np.exp(-tt(.5)*35))/SR)*np.exp(-tt(.5)*10)+.5*flt(nz(.5),'band',[500,3000])*np.exp(-tt(.5)*40))],
'suck':[nrm(gliss(f,f*2.6,.16,7)) for f in(420,500,590,660)],'scan':[nrm(np.sin(2*np.pi*np.cumsum(900+500*sn(1.6,tt(1.1)))/SR)*np.sin(np.pi*tt(1.1)/1.1))*.5],'cash':[nrm(two(tones([(1568,.5,.1)],.5),tones([(2093,.6,.25),(4186,.2,.12)],.8),.08))],
'vibr':[vib],'snore':[snore()],'sip':[nrm(flt(nz(.5),'band',[1500,5000])*np.sin(np.pi*tt(.5)/.5)*(.6+.4*sn(24,tt(.5))))*.6]}
def wv():
    x=tt(.36);r=np.abs(sn(82.5,x))**6*flt(nz(.36),'band',[500,3800]);b=sn(165,x)+.5*sn(330,x)+.22*sn(495,x);return nrm((.75*b+1.1*nrm(r))*np.minimum(1,x/.03)*np.minimum(1,(.36-x)/.05)*(1+.12*sn(9,x)))
K['wvib']=[wv(),wv(),wv()]
G={'ding':.42,'whoosh':.7,'vibr':.5,'boom':.9,'suck':.5}
c={}
for e in J['sfx']:
    t,k,g=e[:3];s=K[k][c.get(k,0)%len(K[k])];c[k]=c.get(k,0)+1
    put(fx,t-(np.argmax(abs(s))/SR-.05 if k=='whoosh' else 0),s,g*G.get(k,.7),e[3] if len(e)>3 else 0)
kick=nrm(np.sin(2*np.pi*np.cumsum(48+110*np.exp(-tt(.25)*32))/SR)*np.exp(-tt(.25)*15));snr=nrm(flt(nz(.12),'band',[1100,6500])*np.exp(-tt(.12)*38));hat=nrm(flt(nz(.05),'high',7500)*np.exp(-tt(.05)*100))
def pad(a,d,ms,g):
    x=tt(d);e=np.minimum(1,x/.25)*np.minimum(1,(d-x)/.25)
    for i,m in enumerate(ms):f=hz(m);put(mu,a,(sn(f,x)+.35*sn(2*f*1.002,x)+.12*sn(3*f,x))*e,g,(-.4,0,.4)[i%3])
def seq(a,b,step):
    k=0
    while a+k*step<b-.03:yield k,a+k*step;k+=1
CH=[(48,(60,64,67)),(45,(60,64,69)),(41,(60,65,69)),(43,(59,62,67))];WM=[(41,(60,65,69)),(43,(59,62,67)),(40,(59,64,67)),(45,(60,64,69))];SD=[(45,(60,64,69)),(41,(60,65,69)),(48,(60,64,67)),(40,(56,59,64))]
off=sum(map(ord,sys.argv[1]))%5-2
def groove(a,b):
    q=60/118;mel=[76,None,79,76,74,None,72,74,76,None,72,None,69,72,74,None,77,None,81,79,77,None,76,74,74,71,74,79,77,None,74,None]
    for k,t in seq(a,b,q/2):
        r,cc=CH[(k//8)%4]
        if k%4==0:put(mu,t,pz(r+off,.9),.8);put(mu,t,kick,.6)
        if k%4==2:[put(mu,t,pz(m+off,.4),.28,p) for m,p in zip(cc,(-.4,0,.4))];put(mu,t,snr,.3)
        if mel[k%32]:put(mu,t+(.02 if k%2 else 0),pz(mel[k%32]+off,.5),.5,.12)
        put(mu,t,hat,.1 if k%2 else .05,.3)
def slow(a,b,C,q,drum):
    for k,t in seq(a,b,q/2):
        r,cc=C[(k//8)%4]
        if k%8==0:pad(t,min(4*q,b-t),cc,.09);put(mu,t,pz(r+off,1.6),.7)
        put(mu,t,pz((cc+(cc[1]+12,cc[2]+12,cc[0]+12))[(0,2,1,3,4,2,5,1)[k%8]]+12,1.2),.33,(-.25,.25)[k%2])
        if drum:
            if k%4==0:put(mu,t,kick,.35)
            put(mu,t,hat,.06)
def tick(a,b):
    for k,t in seq(a,b,.25):
        if k%2==0:put(mu,t,nrm(sn(1700 if k%4 else 2200,tt(.05))*np.exp(-tt(.05)*150)),.22,.3)
        if k%4==0:put(mu,t,kick,.55);put(mu,t,pz(40,.5),.5)
def tense(a,b):
    x=tt(b-a);
    for k,t in seq(a,b,60/150/2):
        u=(t-a)/(b-a);put(mu,t,pz((45,52,57,60)[k%4]+int(u*7),.3),.35+.35*u,(-.3,.3)[k%2])
        if k%2==0:put(mu,t,kick,.4+.3*u)
        put(mu,t,hat,.06+.1*u)
    put(mu,a,np.sin(2*np.pi*np.cumsum(180+700*(x/(b-a))**2)/SR)*(x/(b-a))**2,.1)
def tech(a,b):
    q=60/112
    for k,t in seq(a,b,q/4):
        r,cc=CH[(k//16)%4];m=(cc+(cc[0]+12,))[(0,2,1,3,2,1,3,0)[k%8]]+12;x=tt(.16);put(mu,t,flt(np.sign(sn(hz(m+off),x)),'low',1700+700*np.sin(t))*np.exp(-x*20),.17,(-.35,.35)[k%2])
        if k%4==0:put(mu,t,kick,.55)
        if k%8==4:put(mu,t,snr,.28)
        if k%4==2:put(mu,t,hat,.14);put(mu,t,pz(r+off,.4),.75)
        if k%16==0:pad(t,min(4*q,b-t),cc,.06)
for a,b,s in J['music']:{'groove':groove,'sad':lambda a,b:slow(a,b,SD,.72,0),'warm':lambda a,b:slow(a,b,WM,.56,1),'tick':tick,'tense':tense,'tech':tech}[s](a,b)
ir=rng.normal(0,1,(int(.6*SR),2))*np.exp(-tt(.6)*10)[:,None];ir/=np.sqrt((ir**2).sum(0))
for n,b in(('sfx',fx),('music',mu)):
    w=np.stack([fftconvolve(b[:,i],ir[:,i])[:len(b)] for i in(0,1)],1);b=(b+.14*w)[:N];b[-int(.12*SR):]*=np.linspace(1,0,int(.12*SR))[:,None];b=b/abs(b).max()*.85
    with wave.open(O+n+'.wav','wb') as o:o.setnchannels(2);o.setsampwidth(2);o.setframerate(SR);o.writeframes((b*32767).astype('<i2').tobytes())
