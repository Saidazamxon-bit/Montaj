# parda.py <film> <i> <n>: tepadagi soya yozuv almashganda o'chib-yonmasligi uchun tayyor kadrlarni to'g'rilaydi (eski kompozit chiqishi uchun)
import sys,json,subprocess,numpy as np,cv2,sahnalar as Z
FN,i,n=sys.argv[1],int(sys.argv[2]),int(sys.argv[3]);J=json.load(open('filmlar.json'))[FN];SC=Z.F[FN];SH=J['shots'];END=J['end'];T=int(round(J['dur']*30));W,HH=1080,1920;cv2.setNumThreads(1)
cl=lambda x:max(0,min(1,x));eo=lambda x:1-(1-cl(x))**4;sm=lambda x:(lambda x:x*x*(3-2*x))(cl(x))
TOP=np.clip(1-np.arange(HH,dtype=np.float32)/HH/.34,0,1)[:,None,None]**.8;H1=int(HH*.34)+2;a,b=T*i//n,T*(i+1)//n;C='scale=in_color_matrix=bt709:out_color_matrix=bt709'
r=subprocess.Popen(['ffmpeg','-nostdin','-v','error','-i',f'parts/{FN}_{i:02d}.mp4','-vf',C,'-f','rawvideo','-pix_fmt','bgr24','-'],stdout=subprocess.PIPE)
w=subprocess.Popen(f'ffmpeg -v error -y -f rawvideo -pix_fmt bgr24 -s {W}x{HH} -r 30 -i - -c:v libx264 -preset medium -threads 1 -crf 16 -pix_fmt yuv420p -colorspace bt709 -color_primaries bt709 -color_trc bt709 -vf scale=out_color_matrix=bt709 parts/p_{FN}_{i:02d}.mp4'.split(),stdin=subprocess.PIPE)
k=a
while 1:
    d=r.stdout.read(W*HH*3)
    if len(d)<W*HH*3:break
    f=np.frombuffer(d,np.uint8).reshape(HH,W,3).copy();t=k/30;s=[x[0] for x in SH if t>=x[1]][-1];S=.72 if SC[s]['n']=='kun' else .55;g=1
    for x,y,_ in J['caps']:g=g*(1-S*TOP*eo((t-x)/.35)*cl((y-t)/.14))
    m=((1-S*TOP*(1-sm((t-END)/.5)))/g)[:H1]
    if abs(m-1).max()>.004:f[:H1]=np.clip(f[:H1]*m+np.random.default_rng(k).random((H1,W,1),dtype=np.float32),0,255)
    w.stdin.write(f.tobytes());k+=1
w.stdin.close();print('PARDA',FN,i,k-a==b-a,w.wait())
