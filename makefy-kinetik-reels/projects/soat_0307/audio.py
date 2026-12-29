"""python audio.py -> sfx.wav, music.wav (48k stereo). Hammasi sintez + assets/sfx_kit."""
import json,re,os,wave,numpy as np
from scipy.signal import butter,sosfilt,fftconvolve
H=os.path.dirname(os.path.abspath(__file__));SR=48000
T=json.loads(re.search(r'T=(\{[\s\S]*\})',open(H+'/tl.js').read()).group(1));D=T['dur'];N=int(D*SR);rng=np.random.default_rng(3)
fx=np.zeros((N+SR*4,2));mu=np.zeros((N+SR*4,2))
def put(b,t,s,g=1,p=0):
    i=int(t*SR)
    if i<0:s=s[-i:];i=0
    if i>=len(b):return
    n=min(len(s),len(b)-i);b[i:i+n,0]+=s[:n]*g*min(1,1-p);b[i:i+n,1]+=s[:n]*g*min(1,1+p)
tt=lambda d:np.arange(int(d*SR))/SR
def flt(x,k,f):return sosfilt(butter(2,f,k,fs=SR,output='sos'),x)
def kit(n):
    with wave.open(H+'/../../assets/sfx_kit/'+n+'.wav') as w:
        x=np.frombuffer(w.readframes(w.getnframes()),np.int16)/32768;r=w.getframerate();c=w.getnchannels()
    x=x.reshape(-1,c).mean(1);return np.interp(np.arange(0,len(x),r/SR),np.arange(len(x)),x)/max(1e-6,abs(x).max())
def ding():
    t=tt(1.4);return sum(a*np.sin(2*np.pi*f*t)*np.exp(-t/d) for f,a,d in((1174.7,.5,.35),(2349,.22,.2),(3525,.08,.1)))+np.concatenate([np.zeros(int(.11*SR)),sum(a*np.sin(2*np.pi*f*t)*np.exp(-t/d) for f,a,d in((1760,.55,.5),(3520,.2,.25)))[:-int(.11*SR)]])
def vibr():
    t=tt(.42);x=np.sign(np.sin(2*np.pi*158*t))*.5+np.sin(2*np.pi*158*t);return flt(x,'low',900)*np.minimum(1,t/.02)*np.minimum(1,(.42-t)/.04)*(.75+.25*np.sin(2*np.pi*23*t))
def pluck(f,d=.6,b=.5):
    n=int(SR/f);x=flt(rng.uniform(-1,1,n*3),'low',2500)[n:2*n];o=np.zeros(int(d*SR));buf=list(x);
    for i in range(len(o)):
        v=buf[i%n];o[i]=v;buf[i%n]=.985*(b*v+(1-b)*buf[(i+1)%n])
    o/=abs(o).max()+1e-9;return o*np.exp(-tt(d)[:len(o)]/(d*.35))
P={}
def pz(m,d=.55):
    if m not in P:P[m]=pluck(440*2**((m-69)/12),d)
    return P[m]
def heart():
    t=tt(.5);a=np.sin(2*np.pi*(46*t+1.6*(1-np.exp(-t*30))))*np.exp(-t*13);o=a.copy();k=int(.17*SR);o[k:]+=.7*a[:-k];return o
def tickc(f):
    t=tt(.05);return np.sin(2*np.pi*f*t)*np.exp(-t*160)+flt(rng.normal(0,1,len(t)),'high',4000)*np.exp(-t*300)*.3
def click():
    t=tt(.05);return flt(rng.normal(0,1,len(t)),'band',[900,4500])*np.exp(-t*130)+.5*np.sin(2*np.pi*320*t)*np.exp(-t*90)
W=[kit(f'whoosh{i}') for i in(1,2,3)];BOOM=kit('boom1');POP=kit('pop1');RISE=kit('riser1')
# --- effektlar
for h in T['n']+T['b']+T['q']+[T['buzz']]:
    q=.55 if h in T['b'] else .9;put(fx,h,ding(),.34*q,.1);put(fx,h,vibr(),.2*q,-.1)
for i in range(int(D*2)):
    t=i*.5
    if t<T['pick'] or T['night2']<t<T['end']:put(fx,t,tickc(2100 if i%2 else 1700),.09,.35)
def wh(t,i,g=.4):
    w=W[i%3];put(fx,t-np.argmax(abs(w))/SR+.12,w,g)
for i,t in enumerate([T['pick'],T['m'][0]-.1,T['m'][1],T['m'][2],T['wide'],T['bed']-.1,T['morn']-.1,T['night2']-.1,T['end']]):wh(t+.1,i)
for t in T['k1']+T['k2']+[T['install']]:put(fx,t,click(),.5)
t=tt(.36);er=(np.sign(np.sin(2*np.pi*150*t))+np.sign(np.sin(2*np.pi*159*t)))*(((t%.18)<.13)*1.);put(fx,T['wrong'],flt(er,'low',1400),.16)
put(fx,T['open']-.02,click(),.6);put(fx,T['open']+.03,ding()[::2],.12)
for i,t in enumerate(T['r']):
    put(fx,t,POP,.5);[put(fx,t+.02+k*.11,pz(m+i*2,.8),.55,(-1)**k*.2) for k,m in enumerate((67,55))]
for i,t in enumerate(T['tap']):
    put(fx,t,click(),.6);x=tt(.7);f=(1046.5,1318.5,1568)[i];put(fx,t+.07,(np.sin(2*np.pi*f*x)+.4*np.sin(4*np.pi*f*x))*np.exp(-x*7),.2)
put(fx,T['install']+.1,ding(),.3)
def snore(d,up):
    x=tt(d);f=62 if up else 48;am=np.maximum(0,np.sin(2*np.pi*(26 if up else 20)*x))**3;n=rng.normal(0,1,len(x));return flt(n*(.35+am)+np.sign(np.sin(2*np.pi*f*x))*am*.6,'band',[130,900 if up else 520])*np.sin(np.pi*x/d)**.8
put(fx,T['bed']+.15,snore(1.05,1),.42,-.4);put(fx,T['bed']+1.4,snore(1.0,0),.3,-.4);put(fx,T['bed']+2.7,snore(1.0,1),.42,-.4)
t=tt(.5);put(fx,T['eyes'],np.sin(2*np.pi*np.cumsum(260+520*t/.5+45*np.sin(2*np.pi*17*t))/SR)*np.exp(-t*6),.42)  # boing
for b in(32.45,33.6,33.85):put(fx,b,POP,.28,-.2)
for i in range(4):put(fx,T['end']+.12+i*.16,POP,.3)
# --- musiqa: tanglik
def drone(a,b,g):
    x=tt(b-a);e=np.minimum(1,x/1.2)*np.minimum(1,(b-a-x)/.05);gr=.45+.55*x/(b-a)
    for f,p in((55,0),(82.4,-.3),(110.6,.3),(116.5,.2),(164.8,-.2)):put(mu,a,np.sin(2*np.pi*f*x+np.sin(2*np.pi*.23*x+f))*e*gr*(.35+.15*np.sin(2*np.pi*.31*x+f)),g,p)
    n=flt(rng.normal(0,1,len(x)),'band',[300,900]);put(mu,a,n*e*gr*.12,g)
drone(0,T['r'][0]-.03,.2);drone(T['m'][1]-.05,T['r'][1]-.03,.26);drone(T['m'][2]-.05,T['r'][2]-.03,.3);drone(T['night2'],T['end']-.05,.2)
put(mu,0,BOOM,.45);put(mu,T['night2'],BOOM,.45)
for h in T['n'][1:]+[T['q'][1]]:put(mu,h,BOOM,.35)
t0=2.9;
while t0<T['r'][2]-.1:
    ok=not any(r-.05<t0<m for r,m in zip(T['r'],T['m'][1:]+[99]))
    if ok:put(mu,t0,heart(),.75)
    t0+=np.interp(t0,[3,12,18],[.95,.62,.5])
for i in range(4):put(mu,T['night2']+.5+i*.95,heart(),.6)
put(mu,T['open']+.0-len(RISE)/SR,RISE,.22)
# --- musiqa: hazil (pitsikato, 116 bpm)
def groove(a,b):
    q=60/116;ch=[(48,(64,67,72)),(45,(64,69,72)),(41,(65,69,72)),(43,(62,67,71))];mel=[76,None,79,76,74,None,72,74, 76,None,72,None,69,72,74,None, 77,None,81,79,77,None,76,74, 74,71,74,79,77,None,74,None]
    k=0
    while a+k*q/2<b-.02:
        t=a+k*q/2+(.03 if k%2 else 0);r,c=ch[(k//8)%4]
        if k%4==0:put(mu,t,pz(r,.9),.75);xx=tt(.2);put(mu,t,np.sin(2*np.pi*(50*xx+2.2*(1-np.exp(-xx*35))))*np.exp(-xx*17),.6)
        if k%4==2:[put(mu,t,pz(m,.4),.26,p) for m,p in zip(c,(-.4,0,.4))];put(mu,t,flt(rng.normal(0,1,int(.09*SR)),'band',[1200,6000])*np.exp(-tt(.09)*45),.22)
        m=mel[k%32]
        if m:put(mu,t,pz(m,.5),.5,.12)
        put(mu,t,flt(rng.normal(0,1,int(.04*SR)),'high',7000)*np.exp(-tt(.04)*110),.1 if k%2 else .05,.3);k+=1
groove(T['wide']+.2,T['night2']);groove(T['end']+.05,T['buzz']-.05)
# xona aks-sadosi
ir=rng.normal(0,1,(int(.7*SR),2))*np.exp(-tt(.7)*9)[:,None];ir/=np.sqrt((ir**2).sum(0))
for n,b in(('sfx',fx),('music',mu)):
    w=np.stack([fftconvolve(b[:,c],ir[:,c])[:len(b)] for c in(0,1)],1);b=(b+.16*w)[:N];b[-int(.05*SR):]*=np.linspace(1,0,int(.05*SR))[:,None];b=b/abs(b).max()*.85
    with wave.open(f'{H}/{n}.wav','wb') as o:o.setnchannels(2);o.setsampwidth(2);o.setframerate(SR);o.writeframes((b*32767).astype('<i2').tobytes())
