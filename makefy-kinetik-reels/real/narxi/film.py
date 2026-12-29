"""python film.py <ish,ish..> [W] [spp]   ish: A<t> | A0 (telefonsiz) | B | C<fokus 0..1>  -> plita/*.png + .json"""
import sys,os,json,time;H=os.path.dirname(os.path.abspath(__file__));sys.path[:0]=[H,H+'/..']
from sahna import *;from vaqt import *;from bpy_extras.object_utils import world_to_camera_view as wc
def quad(S,O):
    cam=O['k'];W=O['tel'].matrix_world;w,h=(PW-.05)/2,(PH-.05)/2;out=[]
    for a,b in((-w,h),(w,h),(w,-h),(-w,-h)):p=wc(S,cam,W@Vector((a,b,PT/2+.0012)));out.append((p.x,1-p.y,p.z))
    return out
def putphone(ph,t):
    x,y,z,rx,rz=phone(t);ph.rotation_mode='XYZ';ph.location=(x,y,z);ph.rotation_euler=(Euler((rx,0,0)).to_matrix()@Euler((0,0,rz)).to_matrix()).to_euler()
def pose(S,j):
    O=D.objects;ph,py,ck,nb,cam=[O[k] for k in('tel','piyola','choynak','daftar','k')];cd=cam.data;cd.lens=52;ph.rotation_mode='XYZ'
    if j[0]=='A':
        py.location=(-.52,1.18,0);py.rotation_euler=(0,0,.3);ck.location=(.72,2.75,0);ck.rotation_euler=(0,0,2.75);nb.location=(1.30,.55,0);nb.rotation_euler=(0,0,-.28)
        look(cam,(.05,-3.35,2.75),(.03,-.42,0),(0,-.75,.08));cd.dof.aperture_fstop=.36
        if j=='A0':ph.location=(0,0,-60)
        else:putphone(ph,float(j[1:]))
    elif j[0]=='B':
        ck.location=(.62,1.75,0);ck.rotation_euler=(0,0,2.6);py.location=(-.82,1.15,0);nb.location=(2.4,.9,0);a=1.27;ph.rotation_euler=(a,0,.07);ph.location=(0,.0,PH/2*math.sin(a)+.04);look(cam,(-.18,-3.05,1.35),(0,.1,.98),(0,0,.85));cd.dof.aperture_fstop=.24
    else:
        q=float(j[1:]);py.location=(.30,-.35,0);py.rotation_euler=(0,0,.5);ck.location=(1.15,2.3,0);ck.rotation_euler=(0,0,2.6);nb.location=(-2.6,1.9,0);a=1.25;ph.rotation_euler=(a,0,-.10);ph.location=(-.26,.75,PH/2*math.sin(a)+.04);look(cam,(.12,-3.45,1.75),(.0,.2,.84),(-.2,.75,.8));f0=cd.dof.focus_distance;look(cam,(.12,-3.45,1.75),(.0,.2,.84),(.3,-.75,.5));cd.dof.focus_distance=f0+(cd.dof.focus_distance-f0)*q;cd.dof.aperture_fstop=.34
    C.view_layer.update();return dict(c=quad(S,O),f=cd.dof.focus_distance,n=cd.dof.aperture_fstop)
def niqob(S,path):
    """R=ekran, G=butun telefon (fokus xiraligi bilan)"""
    def em(n,c):
        M=D.materials.get(n)
        if M:return M
        M=D.materials.new(n);M.use_nodes=True;N=M.node_tree.nodes;N.clear();e=N.new('ShaderNodeEmission');e.inputs[0].default_value=(*c,1);o=N.new('ShaderNodeOutputMaterial');M.node_tree.links.new(e.outputs[0],o.inputs[0]);return M
    K,E,F=em('mK',(0,0,0)),em('mE',(1,1,0)),em('mF',(0,1,0));sv=[];ph=D.objects['tel']
    for o in D.objects:
        if o.type=='LIGHT':sv.append((o,o.hide_render));o.hide_render=True
        for s in o.material_slots:
            if s.material:sv.append((s,s.material));s.material=E if s.material.name=='ekran' else F if o.parent==ph else K
    c=S.cycles;v=S.view_settings;st=(S.world,c.samples,c.use_denoising,v.view_transform,v.exposure,v.look);S.world=None;c.samples=64;c.use_denoising=False;v.look='None';v.view_transform='Raw';v.exposure=0
    S.render.filepath=path;bpy.ops.render.render(write_still=True)
    for o,m in sv:
        if hasattr(o,'hide_render'):o.hide_render=m
        else:o.material=m
    S.world,c.samples,c.use_denoising,v.view_transform,v.exposure,_=st;v.look=st[5]
if __name__=='__main__':
    W=int(sys.argv[2]) if len(sys.argv)>2 else 1080;S=build(W,W*16//9);S.cycles.samples=int(sys.argv[3]) if len(sys.argv)>3 else 48;S.view_settings.exposure=.75;S.render.image_settings.file_format='PNG';os.makedirs(H+'/plita',exist_ok=True)
    for j in sys.argv[1].split(','):
        P=pose(S,j);T={'A':0 if j=='A0' else float(j[1:] or 0),'B':11.5,'C':16.9}[j[0]] if j[0]=='A' else (11.5 if j=='B' else 16.9)
        if j[0]=='A' and j!='A0':
            P['b']=None
        f=f'{H}/ekran/{int(round(T*FPS)):05d}.jpg';setui(f if os.path.exists(f) else f'{H}/ekran/00024.jpg');a=time.time();S.render.filepath=f'{H}/plita/{j}.png';bpy.ops.render.render(write_still=True);j!='A0' and niqob(S,f'{H}/plita/{j}_m.png');json.dump(P,open(f'{H}/plita/{j}.json','w'));print('SEC',j,round(time.time()-a,1),flush=True)
