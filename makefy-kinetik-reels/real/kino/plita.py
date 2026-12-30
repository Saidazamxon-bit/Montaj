"""python plita.py <film[:shot],..|hammasi> <W> <spp>  -> plita/<film>_<nom>.png, _m.png, .json"""
import sys,os,json,time
from buyum import *;import sahnalar as Z
def nur(S,k):
    q=Z.NUR[k];n=S.world.node_tree.nodes;next(x for x in n if x.type=='BACKGROUND').inputs[1].default_value=q['env']
    b=next(x for x in D.materials['d'].node_tree.nodes if x.type=='BSDF_PRINCIPLED');b.inputs['Base Color'].default_value=(*q['dev'],1)
    cs=[(1,.55,.2),(1,.7,.35),(1,.35,.12),(.6,.75,1),(1,.85,.6)]
    if isinstance(q['bok'],tuple):cs=q['bok']
    for i in range(5):
        e=next(x for x in D.materials[f'ch{i}'].node_tree.nodes if x.type=='BSDF_PRINCIPLED');e.inputs['Emission Color'].default_value=(*cs[i],1)
    for o in D.objects:
        if o.name.startswith('ch') and o.data and o.data.materials and o.data.materials[0].name.startswith('ch') and o.data.materials[0].name[2:].isdigit():o.hide_render=not q['bok']
    for a,(p,sz,en,c) in q['L'].items():
        o=D.objects[a];o.location=(p[0],p[1]+Z.Y-.4,p[2]);o.rotation_euler=(Vector((0,Z.Y,0))-o.location).to_track_quat('-Z','Y').to_euler();o.data.size=sz;o.data.energy=en;o.data.color=c
    D.objects['shamL'].data.energy=q.get('sham',0);D.objects['olov'].hide_render=not q.get('sham',0);S.view_settings.exposure=q['ex']
def qoy(o,p):o.location=(p[0],p[1]+Z.Y,0);o.rotation_euler=(0,0,p[2])
def tel(o,p):
    o.rotation_mode='XYZ'
    if p is None:o.location=(0,0,-60);return
    x,y,z,rx,rz=p
    if z=='tik':z=PH/2*math.sin(rx)+.04
    if z=='yon':
        z=PW/2*math.sin(rx)+.04;o.location=(x,y+Z.Y,z);o.rotation_euler=(Euler((0,0,rz)).to_matrix()@Euler((rx,0,0)).to_matrix()@Euler((0,0,math.pi/2)).to_matrix()).to_euler();return
    o.location=(x,y+Z.Y,z);o.rotation_euler=(Euler((0,0,rz)).to_matrix()@Euler((rx,0,0)).to_matrix()).to_euler() if rx else (0,0,rz)
def pmat(S,cam):
    """dunyo -> normallashgan rasm (x,y pastga) 3x4"""
    r=S.render;P=cam.calc_matrix_camera(C.evaluated_depsgraph_get(),x=r.resolution_x,y=r.resolution_y)@cam.matrix_world.inverted();x,y,w=P[0],P[1],P[3];return [[(x[i]+w[i])/2 for i in range(4)],[(w[i]-y[i])/2 for i in range(4)],[w[i] for i in range(4)]]
def niqob(S,path,mv):
    def em(n,c):
        M=D.materials.get(n)
        if M:return M
        M=D.materials.new(n);M.use_nodes=True;N=M.node_tree.nodes;N.clear();e=N.new('ShaderNodeEmission');e.inputs[0].default_value=(*c,1);o=N.new('ShaderNodeOutputMaterial');M.node_tree.links.new(e.outputs[0],o.inputs[0]);M.cycles.emission_sampling='NONE';return M
    K,E,F,EF=em('mK',(0,0,0)),em('mE',(1,0,0)),em('mF',(0,1,0)),em('mEF',(1,1,0));sv=[];hr=[];mo=D.objects[mv] if mv else None
    for o in D.objects:
        if o.type=='LIGHT':hr.append((o,o.hide_render));o.hide_render=True
        for s in o.material_slots:
            if s.material:
                sv.append((s.link,o,s.slot_index,s.material))
    done=set()
    for _,o,i,m in sv:
        k=(o.data.name,i)
        if k in done:continue
        done.add(k);isM=mo and o.parent==mo;scr=m.name=='ekran';o.material_slots[i].material=(EF if isM else E) if scr else F if isM else K
    c=S.cycles;v=S.view_settings;st=(S.world,c.samples,c.use_denoising,v.view_transform,v.exposure,v.look);S.world=None;c.samples=48;c.use_denoising=False;v.look='None';v.view_transform='Raw';v.exposure=0
    S.render.filepath=path;bpy.ops.render.render(write_still=True)
    done=set()
    for _,o,i,m in sv:
        k=(o.data.name,i)
        if k not in done:done.add(k);o.material_slots[i].material=m
    for o,h in hr:o.hide_render=h
    S.world,c.samples,c.use_denoising,v.view_transform,v.exposure,_=st;v.look=st[5]
if __name__=='__main__':
    W=int(sys.argv[2]);S=build(W,W*16//9);buyumlar();S.cycles.samples=int(sys.argv[3]);S.cycles.transmission_bounces=8;S.render.image_settings.file_format='PNG';os.makedirs(H+'/plita',exist_ok=True);O=D.objects;cam=O['k'];PT_={}
    ish=[(f,s) for f in Z.F for s in 'ABC'] if sys.argv[1]=='hammasi' else [x for a in sys.argv[1].split(',') for x in ([(a.split(':')[0],a.split(':')[1])] if ':' in a else [(a,s) for s in 'ABC'])]
    def kadr(nm,mv=None,nq=True):
        fp=f'{H}/plita/{nm}'
        if os.path.exists(fp+'.json') and '-f' not in sys.argv:return
        a=time.time();S.render.filepath=fp+'.png';bpy.ops.render.render(write_still=True)
        if nq:niqob(S,fp+'_m.png',mv)
        json.dump(dict(P=pmat(S,cam),f=cam.data.dof.focus_distance,n=cam.data.dof.aperture_fstop),open(fp+'.json','w'));print('SEC',nm,round(time.time()-a,1),flush=True)
    for f,s in ish:
        fd=Z.F[f];q=fd[s];stol(fd['st']);nur(S,q['n']);u=f'{H}/ui/{f}_{s}.jpg';setui(u if os.path.exists(u) else f'{H}/../narxi/ekran/00345.jpg')
        for b in B:O[b].location=(0,0,-60)
        for b,p in q['p'].items():qoy(O[b],p)
        if 'soat' in q:soatqoy(*q['soat'])
        cp,ct,cf,fs,ln=q['cam'];o3=lambda p:(p[0],p[1]+Z.Y,p[2]);cam.data.lens=ln;cam.data.dof.aperture_fstop=fs;foc=cf if isinstance(cf[0],tuple) else (cf,)
        tel(O['tel'],q.get('ph'));C.view_layer.update()
        for i,fo in enumerate(foc):look(cam,o3(cp),o3(ct),o3(fo));C.view_layer.update();kadr(f'{f}_{s}{i}')
        if len(foc)==2:
            d0=(Vector(o3(foc[0]))-Vector(o3(cp))).length;cam.data.dof.focus_distance=(d0+cam.data.dof.focus_distance)/2;kadr(f'{f}_{s}h')
        if f=='mafia' and s=='C':
            r=S.render;old=(r.resolution_x,r.resolution_y);r.resolution_x,r.resolution_y=int(W*1.6),int(W*.6);l0=tuple(O['tel'].location);tel(O['tel'],None);qoy(O['karta'],(-.55,.1,.3));qoy(O['karta2'],(-1.3,.5,-.5));look(cam,o3((.0,-3.6,1.25)),o3((-.1,.2,.72)),o3((.55,-.1,1.2)));cam.data.lens=60;C.view_layer.update();kadr('film',nq=False);r.resolution_x,r.resolution_y=old;tel(O['tel'],q['ph'])
        if 'n2' in q:nur(S,q['n2']);kadr(f'{f}_{s}n',nq=False)
        if 'mov' in q:
            nm,ps=q['mov']
            for i,p in enumerate(ps):
                if nm=='tel':tel(O['tel'],p)
                else:
                    O[nm].location=(p[0],p[1]+Z.Y,p[2]);O[nm].rotation_euler=(0,0,p[4])
                    if nm=='varaq':tel(O['tel'],None)
                C.view_layer.update();kadr(f'{f}_{s}m{i}',nm)
