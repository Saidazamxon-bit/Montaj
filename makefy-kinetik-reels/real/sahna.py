"""Realistik stol sahnasi (Blender/Cycles). O'lchov: 1 birlik = 1 dm."""
import bpy,math,os,random
from mathutils import Vector,Matrix,Euler
R=os.path.dirname(os.path.abspath(__file__));C=bpy.context;D=bpy.data
PW,PH,PT=.745,1.56,.083
def mat(n,c=(.5,.5,.5),r=.5,m=0,**k):
    M=D.materials.new(n);M.use_nodes=True;b=next(x for x in M.node_tree.nodes if x.type=='BSDF_PRINCIPLED');b.inputs['Base Color'].default_value=(*c,1);b.inputs['Roughness'].default_value=r;b.inputs['Metallic'].default_value=m
    for a,v in k.items():b.inputs[a.replace('_',' ')].default_value=v
    return M,b,M.node_tree.nodes,M.node_tree.links
def ob(n,me,M=None,p=(0,0,0),smooth=True):
    o=D.objects.new(n,me);C.collection.objects.link(o);o.location=p
    if M:me.materials.append(M)
    if smooth:
        for f in me.polygons:f.use_smooth=True
    return o
def mesh(v,f):m=D.meshes.new('m');m.from_pydata(v,[],f);m.update();return m
def outline(w,h,r,n=14,e=2.5):
    P=[]
    for cx,cy,a0 in((w/2-r,h/2-r,0),(-w/2+r,h/2-r,90),(-w/2+r,-h/2+r,180),(w/2-r,-h/2+r,270)):
        for i in range(n+1):
            a=math.radians(a0+90*i/n);c,s=math.cos(a),math.sin(a);P.append((cx+math.copysign(abs(c)**(2/e),c)*r,cy+math.copysign(abs(s)**(2/e),s)*r))
    return P
def slab(w,h,t,r,b,seg=5):
    """qirralari silliqlangan plita; markazi z=0"""
    v=[];f=[];rings=[]
    prof=[(b*(1-math.sin(math.pi/2*i/seg)),-t/2+b*(1-math.cos(math.pi/2*i/seg))) for i in range(seg+1)];prof+= [(q,-z) for q,z in reversed(prof)]
    for q,z in prof:
        o=outline(w-2*q,h-2*q,max(r-q,.005));rings.append(len(v));v+=[(x,y,z) for x,y in o]
    n=len(o)
    for a,c in zip(rings,rings[1:]):f+=[(a+i,a+(i+1)%n,c+(i+1)%n,c+i) for i in range(n)]
    f.append(tuple(reversed(range(n))));f.append(tuple(rings[-1]+i for i in range(n)));return mesh(v,f)
def plate(w,h,r):
    o=outline(w,h,r);m=mesh([(x,y,0) for x,y in o],[tuple(range(len(o)))]);u=m.uv_layers.new()
    for l in m.loops:x,y=o[l.vertex_index];u.data[l.index].uv=(x/w+.5,y/h+.5)
    return m
def lathe(prof,n=128):
    v=[(r*math.cos(2*math.pi*i/n),r*math.sin(2*math.pi*i/n),z) for r,z in prof for i in range(n)];f=[(j*n+i,j*n+(i+1)%n,(j+1)*n+(i+1)%n,(j+1)*n+i) for j in range(len(prof)-1) for i in range(n)]
    m=mesh(v,f);u=m.uv_layers.new();L=[0]
    for a,b in zip(prof,prof[1:]):L.append(L[-1]+math.dist(a,b))
    for p in m.polygons:
        for l in p.loop_indices:
            k=m.loops[l].vertex_index;i,j=k%n,k//n;x=i/n
            if x==0 and any(m.loops[q].vertex_index%n==n-1 for q in p.loop_indices):x=1
            u.data[l].uv=(x,L[j]/L[-1])
    return m
def spline(P,n=10):
    o=[]
    for i in range(len(P)-1):
        p0,p1,p2,p3=[Vector(P[max(0,min(len(P)-1,i+k))]) for k in(-1,0,1,2)]
        for s in range(n):t=s/n;o.append(tuple(.5*((2*p1)+(-p0+p2)*t+(2*p0-5*p1+4*p2-p3)*t*t+(-p0+3*p1-3*p2+p3)*t**3)))
    return o+[tuple(P[-1])]
def tube(P,rad,n=20):
    P=[Vector(p) for p in spline(P,8)];v=[];f=[]
    for i,p in enumerate(P):
        t=(P[min(i+1,len(P)-1)]-P[max(i-1,0)]).normalized();s=t.cross(Vector((0,1,0))).normalized();u=s.cross(t);r=rad(i/(len(P)-1))
        v+=[tuple(p+s*math.cos(a)*r[0]+u*math.sin(a)*r[1]) for a in(2*math.pi*k/n for k in range(n))]
    f=[(i*n+k,i*n+(k+1)%n,(i+1)*n+(k+1)%n,(i+1)*n+k) for i in range(len(P)-1) for k in range(n)];f+=[tuple(reversed(range(n))),tuple(range((len(P)-1)*n,len(P)*n))];return mesh(v,f)
def build(W=1080,H=1920,ui=None):
    bpy.ops.wm.read_factory_settings(use_empty=True);S=C.scene;S.render.engine='CYCLES';S.render.resolution_x=W;S.render.resolution_y=H;S.render.resolution_percentage=100
    c=S.cycles;c.device='CPU';c.samples=32;c.use_adaptive_sampling=True;c.adaptive_threshold=.05;c.use_denoising=True;c.denoiser='OPENIMAGEDENOISE';c.max_bounces=6;c.diffuse_bounces=2;c.glossy_bounces=3;c.transmission_bounces=6;c.caustics_reflective=c.caustics_refractive=False;c.sample_clamp_indirect=4;S.render.use_persistent_data=True;S.view_settings.view_transform='AgX';S.view_settings.look='AgX - Medium High Contrast'
    w=D.worlds.new('w');S.world=w;w.use_nodes=True;n,l=w.node_tree.nodes,w.node_tree.links;bgn=next(x for x in n if x.type=='BACKGROUND');e=n.new('ShaderNodeTexEnvironment');e.image=D.images.load(R+'/assets/apartment.exr');mp=n.new('ShaderNodeMapping');tc=n.new('ShaderNodeTexCoord');mp.inputs['Rotation'].default_value=(0,0,2.2);l.new(tc.outputs['Generated'],mp.inputs[0]);l.new(mp.outputs[0],e.inputs[0]);hs=n.new('ShaderNodeHueSaturation');hs.inputs['Saturation'].default_value=.6;l.new(e.outputs[0],hs.inputs['Color']);l.new(hs.outputs[0],bgn.inputs[0]);bgn.inputs[1].default_value=.10
    # yong'oq yog'ochi
    M,b,n,l=mat('yogoch',r=.42);tc=n.new('ShaderNodeTexCoord');mp=n.new('ShaderNodeMapping');mp.inputs['Scale'].default_value=(.55,7,7);l.new(tc.outputs['Object'],mp.inputs[0])
    n1=n.new('ShaderNodeTexNoise');n1.inputs['Scale'].default_value=1.1;n1.inputs['Detail'].default_value=5;n1.inputs['Distortion'].default_value=1.2;l.new(mp.outputs[0],n1.inputs[0])
    wv=n.new('ShaderNodeMath');wv.operation='MULTIPLY';wv.inputs[1].default_value=9;l.new(n1.outputs[0],wv.inputs[0]);fr=n.new('ShaderNodeMath');fr.operation='PINGPONG';fr.inputs[1].default_value=1;l.new(wv.outputs[0],fr.inputs[0])
    mp2=n.new('ShaderNodeMapping');mp2.inputs['Scale'].default_value=(3,140,140);l.new(tc.outputs['Object'],mp2.inputs[0]);n2=n.new('ShaderNodeTexNoise');n2.inputs['Scale'].default_value=1;n2.inputs['Detail'].default_value=3;l.new(mp2.outputs[0],n2.inputs[0])
    r1=n.new('ShaderNodeValToRGB');q=r1.color_ramp.elements;q[0].color=(.045,.019,.009,1);q[1].color=(.19,.088,.04,1);k=q.new(.55);k.color=(.115,.05,.023,1);l.new(fr.outputs[0],r1.inputs[0])
    r2=n.new('ShaderNodeValToRGB');q=r2.color_ramp.elements;q[0].position=.35;q[0].color=(.35,.33,.3,1);q[1].position=.6;q[1].color=(1,1,1,1);l.new(n2.outputs[0],r2.inputs[0]);mx=n.new('ShaderNodeMixRGB');mx.blend_type='MULTIPLY';mx.inputs[0].default_value=.75;l.new(r1.outputs[0],mx.inputs[1]);l.new(r2.outputs[0],mx.inputs[2]);l.new(mx.outputs[0],b.inputs['Base Color'])
    rr=n.new('ShaderNodeMapRange');rr.inputs[3].default_value=.5;rr.inputs[4].default_value=.3;l.new(n2.outputs[0],rr.inputs[0]);l.new(rr.outputs[0],b.inputs['Roughness']);bp=n.new('ShaderNodeBump');bp.inputs['Strength'].default_value=.12;bp.inputs['Distance'].default_value=.02;l.new(n2.outputs[0],bp.inputs['Height']);l.new(bp.outputs[0],b.inputs['Normal'])
    T=ob('stol',slab(14,7.2,.32,.12,.05),M,(0,2.35,-.16))   # oldingi qirrasi y=-1.25
    ob('pol',mesh([(-20,-20,-7),(20,-20,-7),(20,30,-7),(-20,30,-7)],[(0,1,2,3)]),mat('p',(.03,.025,.022),.6)[0])
    ob('devor',mesh([(-30,17,-8),(30,17,-8),(30,17,20),(-30,17,20)],[(0,1,2,3)]),mat('d',(.035,.04,.055),.9)[0])
    # telefon
    ph=D.objects.new('tel',None);C.collection.objects.link(ph)
    fr_=ob('ramka',slab(PW,PH,PT,.125,.022),mat('ti',(.32,.31,.30),.28,1)[0]);gl=ob('oyna',plate(PW-.018,PH-.018,.117),mat('oyna',(.004,.004,.005),.04,0,Coat_Weight=.6,Coat_Roughness=.02)[0],(0,0,PT/2+.0006))
    for y,h in((.30,.19),(.06,.10),(-.08+.0,.0)):
        if h:ob('t',slab(.012,h,.03,.005,.004,3),fr_.data.materials[0],((PW/2+.003) if h>.15 else -(PW/2+.003),y,0)).parent=ph
    M,b,n,l=mat('ekran',(.004,.004,.005),.04,0,Coat_Weight=.6,Coat_Roughness=.02);im=n.new('ShaderNodeTexImage');im.extension='CLIP';em=n.new('ShaderNodeEmission');em.name='EM';em.inputs[1].default_value=3.2;l.new(im.outputs[0],em.inputs[0]);im.name='UI'
    lp=n.new('ShaderNodeLightPath');inv=n.new('ShaderNodeMath');inv.operation='SUBTRACT';inv.inputs[0].default_value=1;l.new(lp.outputs['Is Camera Ray'],inv.inputs[1]);ml=n.new('ShaderNodeMath');ml.operation='MULTIPLY';ml.inputs[1].default_value=3.2;ml.name='KUCH';l.new(inv.outputs[0],ml.inputs[0]);l.new(ml.outputs[0],em.inputs[1]);ad=n.new('ShaderNodeAddShader');out=next(x for x in n if x.type=='OUTPUT_MATERIAL');l.new(b.outputs[0],ad.inputs[0]);l.new(em.outputs[0],ad.inputs[1]);l.new(ad.outputs[0],out.inputs[0])
    sc=ob('ekran',plate(PW-.05,PH-.05,.101),M,(0,0,PT/2+.0012))
    for o in(fr_,gl,sc):o.parent=ph
    # piyola + choy + choynak
    M,b,n,l=mat('chinni',r=.12,Coat_Weight=1,Coat_Roughness=.03);im=n.new('ShaderNodeTexImage');im.image=D.images.load(R+'/assets/paxta.png');l.new(im.outputs[0],b.inputs['Base Color']);cw=mat('oq',(.83,.81,.76),.12,0,Coat_Weight=1,Coat_Roughness=.03)[0]
    out_=spline([(.22,.05),(.30,.10),(.44,.24),(.53,.42),(.575,.56)]);inn=spline([(.575,.56),(.565,.575),(.552,.56),(.505,.42),(.41,.255),(.27,.13),(.001,.09)]);foot=[(.0,.02),(.19,.02),(.2,0),(.225,0),(.23,.03),(.22,.05)]
    py=D.objects.new('piyola',None);C.collection.objects.link(py)
    for nm,pr,m_ in(('po',out_,M),('pi',inn,cw),('pf',foot,cw)):ob(nm,lathe(pr),m_).parent=py
    tea=mat('choy',(.42,.13,.018),.02,0,Transmission_Weight=.55,IOR=1.33,Coat_Weight=1,Coat_Roughness=.0)[0];tm=lathe([(.001,.40)]+[(.497*i/40,.40) for i in range(1,41)],96);t_=ob('choy',tm,tea);t_.parent=py
    ck=D.objects.new('choynak',None);C.collection.objects.link(ck)
    for nm,pr,m_ in(('co',spline([(.42,.06),(.66,.2),(.84,.55),(.80,.92),(.52,1.22),(.40,1.3)]),M),('cb',spline([(.0,.0),(.40,.0),(.42,.06)]),cw),('cl',spline([(.43,1.3),(.42,1.34),(.3,1.42),(.12,1.47),(.07,1.50),(.10,1.56),(.11,1.62),(.06,1.68),(.001,1.69)]),M)):ob(nm,lathe(pr),m_).parent=ck
    ob('jo',tube([(.72,0,.42),(1.0,0,.55),(1.12,0,.86),(1.32,0,1.16)],lambda t:(.17-.10*t,.17-.10*t)),cw).parent=ck;ob('ban',tube([(-.70,0,1.0),(-1.05,0,1.08),(-1.22,0,.78),(-1.08,0,.45),(-.76,0,.36)],lambda t:(.05,.075)),cw).parent=ck
    # daftar va ruchka
    nb=D.objects.new('daftar',None);C.collection.objects.link(nb);lt=mat('charm',(.018,.02,.026),.55)[0];pg=mat('qogoz',(.75,.70,.6),.8)[0]
    ob('d1',slab(1.3,1.8,.02,.05,.006),lt,(0,0,.012)).parent=nb;ob('d2',slab(1.26,1.76,.11,.03,.004),pg,(-.0,0,.077)).parent=nb;ob('d3',slab(1.3,1.8,.02,.05,.008),lt,(0,0,.142)).parent=nb;ob('d4',slab(.05,1.8,.004,.002,.001,2),mat('rez',(.25,.05,.03),.6)[0],(.5,0,.155)).parent=nb
    pn=ob('ruchka',lathe(spline([(.001,-.72),(.012,-.70),(.03,-.6),(.045,-.5),(.045,.5),(.04,.62),(.001,.64)])),mat('rq',(.6,.42,.2),.22,1)[0]);pn.parent=nb;pn.location=(-.1,.1,.2);pn.rotation_euler=(math.pi/2,0,.5)
    # tungi shahar chiroqlari (bokeh)
    random.seed(5);cs=[(1,.55,.2),(1,.7,.35),(1,.35,.12),(.6,.75,1),(1,.85,.6)]
    for i in range(46):
        bpy_m=D.materials.get(f'ch{i%5}') 
        if not bpy_m:
            bpy_m,b_,n_,l_=mat(f'ch{i%5}',(0,0,0));b_.inputs['Emission Color'].default_value=(*cs[i%5],1);b_.inputs['Emission Strength'].default_value=26
        ob('ch',lathe([(.001,-.05),(.05,0),(.001,.05)],28),bpy_m,(random.uniform(-7,7),16+random.uniform(-1,.5),random.uniform(-1.0,6.5)))
    ob('pol',mesh([(-14,-12,-7.4),(14,-12,-7.4),(14,8,-7.4),(-14,8,-7.4)],[(0,1,2,3)]),mat('pol',(.16,.10,.07),.6)[0])
    def area(n,p,t,sz,e,c):
        L=D.lights.new(n,'AREA');L.size=sz;L.energy=e;L.color=c;o=D.objects.new(n,L);C.collection.objects.link(o);o.location=p;o.rotation_euler=(Vector(t)-Vector(p)).to_track_quat('-Z','Y').to_euler();return o
    area('lampa',(-4.2,3.6,4.6),(0,.4,0),1.3,330,(1,.62,.32));area('oy',(4.5,5.5,5),(0,.5,0),3,120,(.42,.58,1));area('old',(1.5,-5,6),(0,0,0),4,34,(.8,.86,1))
    cd=D.cameras.new('k');cam=D.objects.new('k',cd);C.collection.objects.link(cam);S.camera=cam;cd.lens=52;cd.sensor_fit='VERTICAL';cd.sensor_height=36;cd.dof.use_dof=True;cd.dof.aperture_fstop=.28;cd.dof.aperture_blades=0
    return S
def look(cam,p,t,f=None):
    cam.location=p;cam.rotation_euler=(Vector(t)-Vector(p)).to_track_quat('-Z','Y').to_euler();cam.data.dof.focus_distance=(Vector(f or t)-Vector(p)).length
def setui(path):
    im=D.images.get('uiimg')
    n=D.materials['ekran'].node_tree.nodes['UI']
    if n.image:D.images.remove(n.image)
    n.image=D.images.load(path) if path else None
