"""Kino filmlari uchun qo'shimcha buyumlar (hammasi o'zimiz modellashtirgan). 1 birlik = 1 dm."""
import sys,os;H=os.path.dirname(os.path.abspath(__file__));sys.path[:0]=[H,H+'/..']
from sahna import *
from bpy_extras.object_utils import world_to_camera_view as wc
def emp(n):e=D.objects.new(n,None);C.collection.objects.link(e);return e
def add(e,n,me,m,p=(0,0,0),r=(0,0,0),smooth=True):o=ob(n,me,m,p,smooth);o.parent=e;o.rotation_euler=r;return o
def texm(n,f,r=.55,**k):
    M,b,N,l=mat(n,r=r,**k);im=N.new('ShaderNodeTexImage');im.image=D.images.load(f'{H}/tex/{f}.png');l.new(im.outputs[0],b.inputs['Base Color']);return M
def sheet(w,h,bend=0,n=24,c=0):
    """ozgina egilgan qog'oz"""
    v=[];f=[]
    for j in range(n+1):
        for i in range(n+1):
            x,y=i/n-.5,j/n-.5;v.append((x*w,y*h,bend*((2*x)**2)*(1+.5*y)+c*max(0,x+y-.55)**2+.004))
    f=[(j*(n+1)+i,j*(n+1)+i+1,(j+1)*(n+1)+i+1,(j+1)*(n+1)+i) for j in range(n) for i in range(n)];m=mesh(v,f);u=m.uv_layers.new()
    for l in m.loops:k=l.vertex_index;u.data[l.index].uv=((k%(n+1))/n,(k//(n+1))/n)
    return m
def ball(r,seg=16):return lathe([(max(.0005,r*math.sin(math.pi*i/seg)),-r*math.cos(math.pi*i/seg)) for i in range(seg+1)],2*seg)
def stol(k):
    T=D.objects['stol'].data
    if k=='yongoq':M=D.materials['yogoch']
    else:
        M=D.materials.get('st_'+k)
        if not M:
            M,b,n,l=mat('st_'+k,r=.35);tc=n.new('ShaderNodeTexCoord');mp=n.new('ShaderNodeMapping');l.new(tc.outputs['Object'],mp.inputs[0]);N=n.new('ShaderNodeTexNoise');l.new(mp.outputs[0],N.inputs[0]);R_=n.new('ShaderNodeValToRGB');q=R_.color_ramp.elements;l.new(N.outputs[0],R_.inputs[0]);l.new(R_.outputs[0],b.inputs['Base Color'])
            if k=='marmar':N.inputs['Scale'].default_value=.55;N.inputs['Detail'].default_value=9;N.inputs['Distortion'].default_value=2.4;q[0].position=.44;q[0].color=(.80,.79,.77,1);q[1].position=.56;q[1].color=(.78,.77,.75,1);e=q.new(.5);e.color=(.36,.36,.38,1);b.inputs['Roughness'].default_value=.12;b.inputs['Coat Weight'].default_value=.6
            if k=='qora':q[0].color=(.008,.008,.010,1);q[1].color=(.02,.02,.024,1);b.inputs['Roughness'].default_value=.09;b.inputs['Coat Weight'].default_value=.8
            if k=='eman':mp.inputs['Scale'].default_value=(.5,8,8);N.inputs['Scale'].default_value=1.2;N.inputs['Detail'].default_value=8;N.inputs['Distortion'].default_value=1;q[0].position=.3;q[0].color=(.40,.25,.13,1);q[1].position=.7;q[1].color=(.62,.44,.27,1);b.inputs['Roughness'].default_value=.42
            if k in('beton','movut'):
                c=(.055,.057,.062) if k=='beton' else (.010,.055,.030);N.inputs['Scale'].default_value=2.2 if k=='beton' else 60;N.inputs['Detail'].default_value=10;q[0].position=.3;q[0].color=(*[x*.6 for x in c],1);q[1].position=.75;q[1].color=(*[x*1.6 for x in c],1);b.inputs['Roughness'].default_value=.55 if k=='beton' else .95
                bp=n.new('ShaderNodeBump');bp.inputs['Strength'].default_value=.2 if k=='beton' else .5;bp.inputs['Distance'].default_value=.02;N2=n.new('ShaderNodeTexNoise');N2.inputs['Scale'].default_value=14 if k=='beton' else 110;N2.inputs['Detail'].default_value=6;l.new(tc.outputs['Object'],N2.inputs[0]);l.new(N2.outputs[0],bp.inputs['Height']);l.new(bp.outputs[0],b.inputs['Normal'])
            if k=='qizil':q[0].color=(.17,.012,.016,1);q[1].color=(.24,.02,.024,1);b.inputs['Roughness'].default_value=.3
    T.materials.clear();T.materials.append(M)
def buyumlar():
    rnd=random.Random(7)
    chrome=mat('xrom',(.8,.8,.82),.08,1)[0];gold=mat('oltin',(.86,.58,.22),.2,1)[0];blk=mat('qoraP',(.012,.012,.014),.35)[0];wht=mat('oqP',(.82,.81,.78),.3,Coat_Weight=.5)[0]
    glass=mat('shisha',(1,1,1),.0,0,Transmission_Weight=1,IOR=1.45)[0]
    # sartarosh cho'tkasi
    e=emp('chotka');add(e,'c1',lathe(spline([(.001,0),(.20,0),(.22,.04),(.20,.20),(.13,.34),(.12,.46),(.19,.60),(.20,.66),(.001,.66)])),mat('zirk',(.09,.025,.012),.12,Coat_Weight=1)[0]);add(e,'c2',lathe([(.205,.62),(.212,.63),(.212,.70),(.205,.71)]),chrome)
    hb=mat('soch',(.62,.55,.45),.8)[0];v=[];f=[]
    for i in range(1500):
        a=rnd.uniform(0,6.283);q=math.sqrt(rnd.random());r0=.17*q;r1=.30*q*rnd.uniform(.96,1.04);h=1.22+.16*math.sqrt(max(0,1-q*q))+rnd.uniform(-.02,.02);c,s=math.cos(a),math.sin(a);w=.005;k=len(v)
        for r,z,ww in((r0,.69,w),((r0+r1)/2*1.1,.97,w),(r1,h,w*.3)):v+=[(r*c-ww*s,r*s+ww*c,z),(r*c+ww*s,r*s-ww*c,z)]
        f+=[(k,k+1,k+3,k+2),(k+2,k+3,k+5,k+4)]
    add(e,'c3',mesh(v,f),hb);add(e,'c4',lathe([(.16,.69),(.23,.97),(.24,1.15),(.001,1.25)]),mat('soch2',(.38,.32,.25),.9)[0])
    # taroq
    e=emp('taroq');cm=mat('taroqm',(.015,.013,.012),.22,Coat_Weight=.6)[0];add(e,'t1',slab(1.8,.14,.045,.03,.012),cm,(0,.17,.03))
    for i in range(50):add(e,'t2',slab(.016 if i>18 else .022,.27,.03,.004,.003,2),cm,(-.86+i*.035,-.02,.03))
    # ko'k suyuqlikli idish
    e=emp('idish');gt=D.materials.new('yupqa');gt.use_nodes=True;n=gt.node_tree.nodes;l=gt.node_tree.links;n.clear();a_=n.new('ShaderNodeBsdfTransparent');b_=n.new('ShaderNodeBsdfGlossy');b_.inputs['Roughness'].default_value=.02;fz=n.new('ShaderNodeLayerWeight');fz.inputs[0].default_value=.25;mx=n.new('ShaderNodeMixShader');o=n.new('ShaderNodeOutputMaterial');l.new(fz.outputs[0],mx.inputs[0]);l.new(a_.outputs[0],mx.inputs[1]);l.new(b_.outputs[0],mx.inputs[2]);l.new(mx.outputs[0],o.inputs[0]);add(e,'i1',lathe([(.42,.02),(.43,.05),(.43,1.3),(.45,1.33),(.42,1.35)]),gt);add(e,'i2',lathe([(.001,.075),(.385,.075),(.385,.95),(.001,.95)]),mat('kok',(.02,.30,.85),.05,0,Transmission_Weight=.35,IOR=1.33,Coat_Weight=1)[0]);add(e,'i3',lathe([(.001,1.36),(.46,1.36),(.47,1.42),(.40,1.47),(.10,1.5),(.08,1.62),(.001,1.65)]),chrome)
    for a,b in((.12,.3),(-.14,-.2)):add(e,'i4',slab(.12,1.55,.03,.05,.01),cm,(a,b*.3,.9),(math.pi/2,.1*b,b))
    # chipta, karta, varaq, rasm
    add(emp('chipta'),'ch1',sheet(1.5,.63,.05),texm('chm','chipta'));add(emp('karta'),'k1',sheet(.64,.9,.012),texm('km','karta',.3,Coat_Weight=.4));add(emp('karta2'),'k2',sheet(.64,.9,.012),texm('ko','orqa',.3,Coat_Weight=.4));add(emp('karta3'),'k3',sheet(.64,.9,.012),D.materials['ko']);add(emp('varaq'),'v1',sheet(1.48,2.1,.02,c=.5),texm('vm','varaq',.7));add(emp('rasm'),'r1',sheet(2.1,1.48,.015,c=.3),texm('rm','rasm',.8))
    e=emp('taxlam')
    for i in range(16):add(e,'tx',sheet(1.48,2.1,.004),D.materials['vm'],(rnd.uniform(-.03,.03),rnd.uniform(-.03,.03),i*.022),(0,0,rnd.uniform(-.05,.05)))
    # mikrofon
    e=emp('mik');gm=mat('tor',(.55,.55,.57),.28,1)[0];n=gm.node_tree.nodes;l=gm.node_tree.links;vx=n.new('ShaderNodeTexVoronoi');vx.inputs['Scale'].default_value=34;tc=n.new('ShaderNodeTexCoord');l.new(tc.outputs['Object'],vx.inputs[0]);bp=n.new('ShaderNodeBump');bp.inputs['Strength'].default_value=1;bp.inputs['Distance'].default_value=.02;l.new(vx.outputs[0],bp.inputs['Height']);l.new(bp.outputs[0],next(x for x in n if x.type=='BSDF_PRINCIPLED').inputs['Normal'])
    ax=(0,math.pi/2,0);add(e,'m1',lathe(spline([(.001,-1.1),(.115,-1.1),(.125,-1.05),(.15,0),(.20,.42),(.21,.46)])),blk,(0,0,.25),ax);add(e,'m2',ball(.27,24),gm,(.62,0,.27),ax);add(e,'m3',lathe([(.27,.55),(.285,.57),(.285,.65),(.27,.67)]),chrome,(0,0,.26),ax)
    # sovg'a qutisi
    e=emp('quti');bx=mat('qm',(.55,.02,.035),.35,Coat_Weight=.3)[0];rb=mat('lenta',(.86,.62,.25),.3,.6)[0];add(e,'q1',slab(1.3,1.3,1.0,.04,.02),bx,(0,0,.5));add(e,'q2',slab(1.4,1.4,.26,.04,.02),bx,(0,0,1.05))
    for r in(0,math.pi/2):add(e,'q3',slab(.2,1.312,1.012,.004,.002,2),rb,(0,0,.5),(0,0,r));add(e,'q4',slab(.2,1.412,.272,.004,.002,2),rb,(0,0,1.05),(0,0,r))
    def loop(a,sz):
        v=[];f=[];N=28
        for i in range(N+1):
            t=i/N*2*math.pi;x=.02+sz*(1-math.cos(t))*.55;z=sz*.62*math.sin(t)*(.55+.45*(1-math.cos(t))/2)
            for w in(-.1,.1):ww=w*(.45+.55*(1-math.cos(t))/2);v.append((x*math.cos(a)-ww*math.sin(a),x*math.sin(a)+ww*math.cos(a),1.3+z*.8+x*.28))
        for i in range(N):f.append((2*i,2*i+1,2*i+3,2*i+2))
        return mesh(v,f)
    for a in(.5,.5+math.pi,2.2,2.2+math.pi):add(e,'q5',loop(a,.52),rb)
    add(e,'q6',ball(.12),rb,(0,0,1.28))
    e=emp('konfeti');cs=[mat(f'kf{i}',c,.25,.7)[0] for i,c in enumerate(((.9,.62,.2),(.8,.05,.1),(.85,.85,.88),(.1,.3,.8)))]
    for i in range(90):add(e,'kf',sheet(.09,.05,.02,3),cs[i%4],(rnd.uniform(-2.2,2.2),rnd.uniform(-1.1,3),.012+rnd.random()*.015),(rnd.uniform(-.25,.25),rnd.uniform(-.25,.25),rnd.uniform(0,6)))
    # sham
    e=emp('sham');wx=mat('mum',(.80,.70,.52),.4,Subsurface_Weight=.6)[0];add(e,'s1',lathe(spline([(.001,0),(.52,0),(.56,.05),(.54,.09),(.30,.08),(.001,.08)])),gold);add(e,'s2',lathe(spline([(.27,.08),(.27,.6),(.265,1.0),(.245,1.04),(.21,1.0),(.10,.975),(.001,.97)])),wx);add(e,'s3',lathe([(.012,.97),(.012,1.10),(.001,1.12)],12),blk)
    M=D.materials.new('olov');M.use_nodes=True;n=M.node_tree.nodes;l=M.node_tree.links;n.clear();em=n.new('ShaderNodeEmission');em.inputs[1].default_value=9;tc=n.new('ShaderNodeTexCoord');sp=n.new('ShaderNodeSeparateXYZ');rp=n.new('ShaderNodeValToRGB');q=rp.color_ramp.elements;q[0].color=(.1,.15,.9,1);q[1].color=(1,.42,.06,1);k=q.new(.25);k.color=(1,.62,.2,1);l.new(tc.outputs['Generated'],sp.inputs[0]);l.new(sp.outputs[2],rp.inputs[0]);l.new(rp.outputs[0],em.inputs[0]);o=n.new('ShaderNodeOutputMaterial');l.new(em.outputs[0],o.inputs[0]);M.cycles.emission_sampling='NONE'
    add(e,'olov',lathe(spline([(.001,1.05),(.045,1.09),(.062,1.17),(.045,1.30),(.018,1.42),(.001,1.48)]),24),M);L=D.lights.new('shamL','POINT');L.energy=0;L.color=(1,.55,.2);L.shadow_soft_size=.06;o=D.objects.new('shamL',L);C.collection.objects.link(o);o.parent=e;o.location=(0,0,1.3)
    # kitoblar, ko'zoynak, budilnik, krujka
    e=emp('kitoblar');pg=D.materials['qogoz'];z=0
    for i,(c,h,w,d,r) in enumerate((((.03,.06,.14),.34,1.55,2.15,.05),((.28,.05,.03),.26,1.45,2.0,-.12),((.05,.12,.08),.30,1.35,1.9,.16))):
        m=mat(f'kit{i}',c,.5)[0]
        for dz in(.012,h-.012):add(e,'kb',slab(w,d,.024,.03,.006),m,(0,0,z+dz),(0,0,r))
        add(e,'kb',slab(.024,d,h,.01,.004,3),m,(-w/2*math.cos(r),-w/2*math.sin(r),z+h/2),(0,0,r));add(e,'kb',slab(w-.06,d-.08,h-.05,.01,.002,2),pg,(0,0,z+h/2),(0,0,r));z+=h
    e=emp('budilnik');fc=texm('sif','siferblat',.5);bd=mat('budm',(.05,.16,.15),.2,Coat_Weight=1)[0];add(e,'b1',lathe(spline([(.001,-.17),(.40,-.17),(.50,-.12),(.52,0),(.52,.12),(.50,.16),(.46,.16),(.455,.10)])),bd,(0,0,.66),(math.pi/2,0,0));d=add(e,'b2',plate(.93,.93,.4649),fc,(0,-.10,.66),(math.pi/2,0,0));add(e,'b3',lathe([(.46,.14),(.505,.145),(.515,.165),(.49,.18),(.462,.165)]),chrome,(0,0,.66),(math.pi/2,0,0))
    for nm,w,h in(('soat',.036,.25),('daqiqa',.024,.36)):
        o=add(e,nm,slab(w,h,.008,.008,.002,2),blk,(0,-.112,.66),(math.pi/2,0,0));
        for v_ in o.data.vertices:v_.co.y+=h/2-.03
    add(e,'b5',ball(.03),blk,(0,-.115,.66))
    for sx in(-1,1):add(e,'b6',lathe(spline([(.001,.20),(.12,.17),(.19,.06),(.20,0),(.185,0),(.001,.02)])),chrome,(sx*.33,0,1.10),(0,sx*.55,0));add(e,'b7',tube([(sx*.30,0,.26),(sx*.36,0,.12),(sx*.42,0,0)],lambda t:(.035,.035)),chrome)
    add(e,'b8',tube([(-.2,0,1.27),(-.12,0,1.42),(.12,0,1.42),(.2,0,1.27)],lambda t:(.022,.022)),chrome)
    e=emp('krujka');cr=mat('krm',(.72,.70,.66),.22,Coat_Weight=.6)[0];add(e,'kr1',lathe(spline([(.001,.0),(.32,.0),(.38,.03),(.42,.14),(.43,.90),(.425,.93),(.40,.92),(.395,.85),(.385,.16),(.30,.07),(.001,.06)])),cr);add(e,'kr2',tube([(.40,0,.76),(.62,0,.80),(.74,0,.58),(.64,0,.32),(.40,0,.24)],lambda t:(.055,.075)),cr);add(e,'kr3',lathe([(.001,.78)]+[(.393*i/20,.78) for i in range(1,21)]),mat('kofe',(.055,.022,.009),.03,Coat_Weight=1)[0])
    # popkorn
    e=emp('popkorn');b=add(e,'p1',lathe([(.50,.0),(.68,1.35),(.695,1.37),(.67,1.36),(.49,.03),(.001,.03)],96),texm('pm','popcorn',.5))
    b.data.uv_layers[0]
    kc=mat('pk',(.86,.76,.50),.7,Subsurface_Weight=.3)[0];ks=[]
    for q in range(5):
        v=[];f=[]
        for j in range(7):
            c=Vector((rnd.uniform(-1,1),rnd.uniform(-1,1),rnd.uniform(-1,1))).normalized()*.062;m=ball(rnd.uniform(.05,.075),7);k=len(v);v+=[tuple(c+Vector(x.co)*(1+.14*math.sin(37*x.co.x+q)+.1*math.sin(51*x.co.y+j))) for x in m.vertices];f+=[tuple(k+i for i in p.vertices) for p in m.polygons]
        ks.append(mesh(v,f));ks[-1].materials.append(kc)
        for p in ks[-1].polygons:p.use_smooth=True
    def kern(p):o=D.objects.new('pk',ks[rnd.randrange(5)]);C.collection.objects.link(o);o.parent=e;o.location=p;o.rotation_euler=[rnd.uniform(0,6) for _ in range(3)]
    for i in range(230):
        a=rnd.uniform(0,6.283);q=math.sqrt(rnd.random());kern((.62*q*math.cos(a),.62*q*math.sin(a),1.22+.34*(1-q*q)+rnd.uniform(-.05,.06)))
    for p in((-.95,-.35),(-.75,-.75),(.85,-.55),(1.05,-.2),(-1.2,-.7),(.6,-.95)):kern((*p,.07))
    # klaviatura, qalamlar, kubiklar
    e=emp('klav');add(e,'kl0',slab(3.0,1.15,.10,.09,.02),mat('klm',(.30,.30,.32),.35,.9)[0],(0,0,.05));kk=slab(.175,.175,.05,.03,.012,3);kk.materials.append(mat('klk',(.02,.02,.023),.5)[0]);kp=kk.copy();ks_=slab(1.1,.175,.05,.03,.012,3);ks_.materials.append(kk.materials[0])
    for j in range(5):
        for i in range(14):
            if j==0 and 4<=i<=9:continue
            o=D.objects.new('kk',kk);C.collection.objects.link(o);o.parent=e;o.location=(-1.33+i*.2047,-.42+j*.21,.118)
    o=D.objects.new('kk',ks_);C.collection.objects.link(o);o.parent=e;o.location=(-1.33+6.5*.2047,-.42,.118)
    e=emp('qalamlar');wd=mat('qy',(.72,.50,.30),.6)[0]
    for i,c in enumerate(((.75,.04,.04),(.9,.42,.03),(.9,.72,.05),(.05,.42,.12),(.04,.2,.7),(.3,.06,.45))):
        m=mat(f'qa{i}',c,.3,Coat_Weight=.5)[0];p=(-.42+i*.17,rnd.uniform(-.06,.06),.042);r=(-math.pi/2,0,rnd.uniform(-.06,.06));add(e,'qa',lathe([(.001,-.85),(.04,-.85),(.04,.72)],6),m,p,r,False);add(e,'qa',lathe([(.04,.72),(.014,.90)],12),wd,p,r);add(e,'qa',lathe([(.014,.90),(.002,.95)],12),m,p,r)
    e=emp('kubiklar')
    for i,(c,p,r) in enumerate((((.75,.08,.05),(0,0,.22),.2),((.05,.25,.6),(.52,.08,.22),-.3),((.9,.62,.08),(.24,.03,.66),.5))):add(e,'ku',slab(.42,.42,.42,.04,.03),mat(f'kum{i}',c,.4,Coat_Weight=.2)[0],p,(0,0,r))
    for q in range(5):
        M=D.materials.get(f'ch{q}')
        if M:M.cycles.emission_sampling='NONE'
    D.materials['ekran'].cycles.emission_sampling='FRONT'
B=['piyola','choynak','daftar','chotka','taroq','idish','chipta','karta','karta2','karta3','varaq','rasm','taxlam','mik','quti','konfeti','sham','kitoblar','budilnik','krujka','popkorn','klav','qalamlar','kubiklar']
def soatqoy(h,m):
    e=D.objects;e['soat'].rotation_euler=(math.pi/2,(h%12+m/60)*math.pi/6,0);e['daqiqa'].rotation_euler=(math.pi/2,m*math.pi/30,0)
