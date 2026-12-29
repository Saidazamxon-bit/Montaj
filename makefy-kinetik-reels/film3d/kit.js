import * as X from 'three';
import {RoomEnvironment} from 'three/examples/jsm/environments/RoomEnvironment.js';
export {X};
export const PI=Math.PI,cl=(x,a=0,b=1)=>Math.max(a,Math.min(b,x)),mix=(a,b,q)=>a+(b-a)*q,sm=x=>{x=cl(x);return x*x*(3-2*x)},eo=x=>1-Math.pow(1-cl(x),4),ei=x=>Math.pow(cl(x),3),back=x=>{x=cl(x);return 1+2.7*Math.pow(x-1,3)+1.7*Math.pow(x-1,2)},
 bounce=x=>{x=cl(x);const n=7.5625,d=2.75;return x<1/d?n*x*x:x<2/d?n*(x-=1.5/d)*x+.75:x<2.5/d?n*(x-=2.25/d)*x+.9375:n*(x-=2.625/d)*x+.984375},pr=(t,a,d)=>cl((t-a)/d);
export const V=(x,y,z)=>new X.Vector3(x,y,z);
let sd=11;export const seed=n=>sd=n,rnd=()=>(sd=(sd*16807)%2147483647)/2147483647;
const $=i=>document.getElementById(i);
export const scene=new X.Scene(),cam=new X.PerspectiveCamera(30,1080/1920,.1,200),hud=$('hud');
const R=new X.WebGLRenderer({canvas:$('c'),preserveDrawingBuffer:true});R.setSize(1080,1920,false);R.shadowMap.enabled=true;R.shadowMap.type=X.PCFShadowMap;R.autoClear=false;
scene.environment=new X.PMREMGenerator(R).fromScene(new RoomEnvironment(),.04).texture;scene.environmentIntensity=.45;
export const hemi=new X.HemisphereLight('#ffffff','#a08a80',.7),sun=new X.DirectionalLight('#fff',2.6);scene.add(hemi,sun,sun.target);
sun.castShadow=true;sun.shadow.mapSize.set(2048,2048);sun.shadow.bias=-.0004;sun.shadow.normalBias=.03;sun.shadow.radius=4;
export const sunBox=(s,x=6,y=11,z=8,tx=0,ty=0,tz=0)=>{sun.position.set(tx+x,ty+y,tz+z);sun.target.position.set(tx,ty,tz);const c=sun.shadow.camera;c.left=c.bottom=-s;c.right=c.top=s;c.near=.1;c.far=60;c.updateProjectionMatrix()};sunBox(8);
export const post={bloom:.4,th:.85,tilt:0,focus:.45,vig:.7,dark:0,blur:0};
// ---- shakllar
const mc={};export const M=(c,r=.65,m=0,o)=>o?new X.MeshStandardMaterial({color:c,roughness:r,metalness:m,...o}):mc[c+r+m]||(mc[c+r+m]=new X.MeshStandardMaterial({color:c,roughness:r,metalness:m}));
export const lit=(c,o={})=>new X.MeshBasicMaterial({color:c,...o});
export const grp=(p=scene,x=0,y=0,z=0)=>{const g=new X.Group();g.position.set(x,y,z);p.add(g);return g};
export const add=(p,g,m,x=0,y=0,z=0,o={})=>{const e=new X.Mesh(g,typeof m=='string'?M(m):m);e.position.set(x,y,z);if(o.r)e.rotation.set(...o.r);if(o.s)e.scale.set(...o.s);e.castShadow=o.sh!==0;e.receiveShadow=true;p.add(e);return e};
const gc={},G=(k,f)=>gc[k]||(gc[k]=f());
export const box=(w,h,d,r=.08)=>G(`b${w},${h},${d},${r}`,()=>{const b=Math.min(r,.06,d/2.2),s=new X.Shape(),R0=Math.max(r-b,.001),a=w/2-b-R0,c=h/2-b-R0;s.absarc(a,c,R0,0,PI/2);s.absarc(-a,c,R0,PI/2,PI);s.absarc(-a,-c,R0,PI,1.5*PI);s.absarc(a,-c,R0,1.5*PI,2*PI);const g=new X.ExtrudeGeometry(s,{depth:Math.max(d-2*b,.001),bevelEnabled:true,bevelSize:b,bevelThickness:b,bevelSegments:3,curveSegments:8});g.translate(0,0,-(d-2*b)/2);return g});
export const sph=()=>G('s',()=>new X.SphereGeometry(1,36,26)),cyl=(a,b,h,n=36)=>G(`c${a},${b},${h},${n}`,()=>new X.CylinderGeometry(a,b,h,n)),cap=(r,l)=>G(`p${r},${l}`,()=>new X.CapsuleGeometry(r,l,8,20)),tor=(r,q,a=2*PI)=>G(`t${r},${q},${a}`,()=>new X.TorusGeometry(r,q,10,36,a)),pln=(w,h)=>G(`l${w},${h}`,()=>new X.PlaneGeometry(w,h));
// ---- rasm va matn teksturalari
const imgs={};export const loadImg=async s=>{if(imgs[s])return imgs[s];const i=new Image();i.src=s;await i.decode();return imgs[s]=i};export const emo=async(...c)=>{for(const x of c)await loadImg(`../assets/emoji/${x}.png`)};
export const EM=(c,st='')=>`<img class=em style="${st}" src="../assets/emoji/${c}.png">`;const E=c=>{const i=imgs[`../assets/emoji/${c}.png`];if(!i)throw Error('emoji '+c);return i};
export const tex=(w,h,f)=>{const c=document.createElement('canvas');c.width=w;c.height=h;const x=c.getContext('2d');f(x,w,h);const t=new X.CanvasTexture(c);t.colorSpace=X.SRGBColorSpace;t.anisotropy=8;t.redraw=g=>{x.clearRect(0,0,w,h);g(x,w,h);t.needsUpdate=true};return t};
// yozuvli taxta: qatorlar [{t,s,c,w}] yoki {e:'1f370',s:120}
export const rr=(c,x,y,w,h,r)=>{c.beginPath();c.roundRect(x,y,w,h,r)};
export const paint=(bg,rows,o={})=>(c,w,h)=>{if(bg){c.fillStyle=bg;rr(c,0,0,w,h,o.rad||0);c.fill()}c.textAlign='center';c.textBaseline='middle';const H=rows.reduce((s,r)=>s+r.s*1.22,0);let y=(h-H)/2;for(const r of rows){const m=y+r.s*.61;if(r.e){c.drawImage(E(r.e),w/2-r.s/2,m-r.s/2,r.s,r.s)}else{c.font=`${r.w||900} ${r.s}px I`;c.letterSpacing='-1px';const parts=r.t.split(/(\{\w+(?:-\w+)*\})/),ws=parts.map(p=>p[0]=='{'?r.s*1.15:c.measureText(p).width),W=ws.reduce((a,b)=>a+b,0);let k=Math.min(1,(w-30)/W);c.save();c.translate(w/2,m);c.scale(k,k);let x=-W/2;parts.forEach((p,i)=>{if(p[0]=='{')c.drawImage(E(p.slice(1,-1)),x+r.s*.05,-r.s*.55,r.s*1.05,r.s*1.05);else{c.textAlign='left';c.fillStyle=r.c||'#111';c.fillText(p,x,0)}x+=ws[i]});c.restore()}y+=r.s*1.22}};
export const card=(p,w,h,bg,rows,x=0,y=0,z=0,o={})=>{const k=o.k||200,t=tex(Math.round(w*k),Math.round(h*k),paint(o.trans?null:null,rows)),g=grp(p,x,y,z);const b=add(g,box(w,h,o.d||.12,o.rad||.12),o.glow?new X.MeshStandardMaterial({color:bg,emissive:bg,emissiveIntensity:o.glow,roughness:.5}):M(bg,.5));const f=add(g,pln(w,h),new X.MeshBasicMaterial({map:t,transparent:true,toneMapped:false}),0,0,(o.d||.12)/2+.006,{sh:0});f.receiveShadow=false;g.tex=t;g.body=b;g.face=f;g.set=(rows)=>t.redraw(paint(null,rows));return g};
export const emoji=(p,c,s,x=0,y=0,z=0)=>{const i=E(c),t=tex(160,160,k=>k.drawImage(i,0,0,160,160));const m=add(p,pln(s,s),new X.MeshBasicMaterial({map:t,transparent:true,alphaTest:.05,side:2}),x,y,z,{sh:0});m.receiveShadow=false;return m};
// xabar pufagi (3D)
export const bubble=(p,rows,w=1.7,h=.62,c='#fff',o={})=>{const g=card(p,w,h,c,rows,0,0,0,{rad:.2,d:.16,...o});const s=new X.Shape();s.moveTo(-.16,0);s.lineTo(.12,0);s.lineTo(-.2,-.24);const e=new X.ExtrudeGeometry(s,{depth:.1,bevelEnabled:false});e.translate(-w/2+.42,-h/2+.02,-.05);add(g,e,g.body.material);return g};
// ---- odam
export const person=(p,o={})=>{const g=grp(p),b=grp(g),skin=M(o.skin||'#e8ab82',.6),sh=M(o.shirt||'#3b82f6',.8),pt=M(o.pants||'#2b3147',.8),hr=M(o.hair||'#1c1512',.7),dk=M('#1a1010',.4);
 const legs=[-1,1].map(s=>{const l=grp(g,s*.19,.5,0);add(l,cap(.13,.22),pt,0,-.26,0);add(l,sph(),M(o.shoe||'#20222c'),0,-.43,.07,{s:[.15,.09,.22]});return l});
 add(b,cap(.4,.42),sh,0,.86,0,{s:[1,1,.82]});if(o.apron){add(b,box(.56,.62,.06,.1),o.apron,0,.8,.33)}if(o.skirt)add(b,cyl(.36,.56,.7),sh,0,.45,0);
 const h=grp(b,0,1.72,0);add(h,sph(),skin,0,0,0,{s:[.52,.52,.49]});for(const s of[-1,1])add(h,sph(),skin,s*.51,-.02,0,{s:[.09,.13,.08]});add(h,sph(),skin,0,-.07,.49,{s:[.075,.07,.08]});
 if(o.scarf){const c=M(o.scarf,.8);add(h,sph(),c,0,.06,-.07,{s:[.59,.58,.55]});add(h,tor(.45,.07),c,0,-.01,.17,{s:[1.05,1.1,1]});add(h,sph(),c,0,-.55,.17,{s:[.13,.1,.1]});add(h,new X.ConeGeometry(.15,.32,16),c,-.12,-.68,.2,{r:[0,0,-.5]});add(h,new X.ConeGeometry(.15,.32,16),c,.12,-.68,.2,{r:[0,0,.5]});for(let i=0;i<9;i++){const a=i/9*PI*2;add(h,sph(),'#fff3d6',Math.cos(a)*.42,.42+.05*Math.sin(a*3),Math.sin(a)*.36-.1,{s:[.035,.035,.035],sh:0})}
   const f=add(h,sph(),skin,0,-.02,.07,{s:[.455,.47,.45]})}
 else if(o.long){add(h,sph(),hr,0,.08,-.1,{s:[.57,.55,.5]});add(h,box(.95,.95,.3,.2),hr,0,-.3,-.28)}
 else add(h,sph(),hr,0,.12,-.09,{s:[.55,.5,.5]}),add(h,sph(),hr,.12,.4,.18,{s:[.34,.16,.26],r:[.3,0,-.2]});
 if(o.doppi){const c=M('#15181f',.8);add(h,cyl(.4,.47,.26,4),c,0,.52,-.02,{r:[0,PI/4,0]});for(let k=0;k<4;k++){const q=grp(h,0,.52,-.02);q.rotation.y=k*PI/2;add(q,tor(.075,.022,PI),'#fff',0,-.06,.315,{r:[-.18,0,0],sh:0})}}
 const eg=[];for(const s of[-1,1]){const e=grp(h,s*.19,.06,.43);add(e,sph(),M('#fff',.25),0,0,0,{s:[.105,.125,.07],sh:0});const pu=add(e,sph(),dk,0,0,.055,{s:[.056,.066,.03],sh:0});add(pu,sph(),lit('#fff'),.35,.4,.8,{s:[.3,.3,.3],sh:0});const l=add(h,tor(.095,.02,PI),dk,s*.19,.06,.47,{r:[0,0,PI],sh:0});const br=add(h,cap(.024,.14),o.gray?M('#cfcac4'):hr,s*.19,.26,.45,{r:[0,0,PI/2],sh:0});eg.push([e,pu,l,br,s])}
 if(o.glasses)for(const s of[-1,1])add(h,tor(.155,.016),M('#c9a24a',.3,.8),s*.19,.05,.51,{sh:0});
 if(o.must)for(const s of[-1,1])add(h,sph(),hr,s*.1,-.15,.47,{s:[.13,.045,.06],r:[0,0,-s*.25]});
 const mo=add(h,tor(.11,.022,PI),M('#7a2f2a'),0,-.2,.46,{sh:0}),oo=add(h,sph(),M('#5a1c1c'),0,-.25,.45,{s:[.07,.09,.04],sh:0});
 if(o.scarf||o.blush)for(const s of[-1,1])add(h,sph(),M('#f08a80'),s*.32,-.13,.36,{s:[.08,.055,.05],sh:0});
 const arm=s=>{const a=grp(b,s*.4,1.14,0);add(a,cap(.105,.36),sh,0,-.26,0);const f=grp(a,0,-.5,0);add(f,sph(),skin,0,-.04,0,{s:[.13,.13,.13]});a.hand=f;return a};const L=arm(-1),Q=arm(1);
 g.b=b;g.h=h;g.L=L;g.R=Q;
 g.pose=(q={})=>{legs.forEach(l=>l.rotation.x=0);const e=q.eye??1,lk=q.look||[0,0];eg.forEach(([a,pu,l,br,s])=>{a.visible=e>.12;a.scale.y=e;l.visible=e<=.12;pu.position.x=lk[0]*.045;pu.position.y=lk[1]*.05;br.position.y=.26+(q.brow||0)*.07;br.rotation.z=PI/2+s*(q.ang||0)});
  const m=q.smile??.6;mo.visible=!q.open;oo.visible=!!q.open;if(q.open)oo.scale.set(.07+.02*q.open,.05+.08*q.open,.04);mo.rotation.z=m>0?PI:0;mo.scale.y=Math.max(.12,Math.abs(m));mo.position.y=m>0?-.18:-.27;
  L.rotation.set((q.L||[0,0])[0],0,-.18-(q.L||[0,0])[1]);Q.rotation.set((q.R||[0,0])[0],0,.18+(q.R||[0,0])[1]);h.rotation.set(...(q.head||[0,0,0]));b.position.y=q.y||0;b.rotation.set(...(q.body||[0,0,0]));b.scale.y=q.sq||1};
 g.walk=(t,sp=9)=>{const s=Math.sin(t*sp);legs[0].rotation.x=s*.6;legs[1].rotation.x=-s*.6;L.rotation.x=-s*.6;Q.rotation.x=s*.6;b.position.y=Math.abs(Math.cos(t*sp))*.05};
 g.pose();return g};
// ---- Makefy roboti
export const robot=(p,s=1)=>{const g=grp(p),b=grp(g);g.scale.setScalar(s);const gr=M('#1BDB7A',.35),wt=M('#f4f7f5',.35),dk=M('#0b1a16',.25);
 add(b,box(.95,.72,.6,.24),wt,0,.62,0);add(b,sph(),new X.MeshStandardMaterial({color:'#1BE57F',emissive:'#1BE57F',emissiveIntensity:1.2}),0,.66,.31,{s:[.09,.09,.04]});for(const q of[-1,1]){add(b,cap(.11,.06),gr,q*.25,.18,0)}
 const h=grp(b,0,1.42,0);add(h,box(1.25,.92,.8,.32),gr,0,0,0);add(h,box(1,.64,.1,.24),dk,0,-.01,.4);add(h,cyl(.035,.035,.24),gr,0,.55,0);const an=add(h,sph(),new X.MeshStandardMaterial({color:'#bfffe0',emissive:'#1BE57F',emissiveIntensity:2}),0,.72,0,{s:[.1,.1,.1]});for(const q of[-1,1])add(h,cyl(.16,.16,.12),wt,q*.66,0,0,{r:[0,0,PI/2]});
 const gl=new X.MeshBasicMaterial({color:'#7dffc0'}),ey=[-1,1].map(q=>add(h,sph(),gl,q*.24,.06,.455,{s:[.085,.12,.02],sh:0})),hp=[-1,1].map(q=>add(h,tor(.095,.03,PI),gl,q*.24,.02,.46,{sh:0})),mo=add(h,tor(.1,.024,PI),gl,0,-.13,.46,{r:[0,0,PI],sh:0});
 const arm=q=>{const a=grp(b,q*.52,.88,0);add(a,cap(.085,.3),gr,0,-.22,0);a.hand=grp(a,0,-.46,0);add(a.hand,sph(),wt,0,0,0,{s:[.13,.13,.13]});return a};const L=arm(-1),Q=arm(1);
 g.b=b;g.h=h;g.L=L;g.R=Q;g.pose=(q={})=>{const hap=!!q.happy;ey.forEach(e=>{e.visible=!hap;e.scale.y=.12*(q.eye??1);e.position.x=Math.sign(e.position.x)*.24;});ey.forEach((e,i)=>e.position.x=(i?1:-1)*.24+((q.look||[0])[0])*.07);hp.forEach(e=>e.visible=hap);an.scale.setScalar(.1*(1+.25*Math.sin((q.t||0)*8)));L.rotation.set((q.L||[0,0])[0],0,-.25-(q.L||[0,0])[1]);Q.rotation.set((q.R||[0,0])[0],0,.25+(q.R||[0,0])[1]);h.rotation.set(...(q.head||[0,0,0]));b.position.y=(q.y||0)+.03*Math.sin((q.t||0)*4);b.rotation.set(...(q.body||[0,0,0]));b.scale.set(1,q.sq||1,1)};g.pose();return g};
// ---- telefon
export const phone=(p,w,rows,o={})=>{const h=w*2.08,g=grp(p);add(g,box(w,h,w*.1,w*.14),M('#23262f',.3,.7));const t=tex(540,1124,(c,W,H)=>{(o.draw||(()=>{}))(c,W,H)});const s=new X.Mesh(new X.ShapeGeometry((()=>{const s=new X.Shape(),a=w*.46-w*.11,b=h/2-w*.04-w*.11,r=w*.11;s.absarc(a,b,r,0,PI/2);s.absarc(-a,b,r,PI/2,PI);s.absarc(-a,-b,r,PI,1.5*PI);s.absarc(a,-b,r,1.5*PI,2*PI);return s})(),12),new X.MeshBasicMaterial({map:t}));{const q=s.geometry.attributes.position,u=s.geometry.attributes.uv;for(let i=0;i<q.count;i++)u.setXY(i,q.getX(i)/(w*.92)+.5,q.getY(i)/(h-w*.08)+.5)}s.position.z=w*.05+.004;g.add(s);g.tex=t;g.scr=s;return g};
// ---- somsa, quti
export const pack=(p,s=.5,c='#d9a066')=>{const g=grp(p);add(g,box(s,s*.72,s,.04),c);add(g,box(s*.18,s*.74,s*1.02,.01),'#1BDB7A');const f=add(g,pln(s*.3,s*.3),new X.MeshBasicMaterial({map:G('tick',()=>tex(96,96,k=>k.drawImage(E('2705'),0,0,96,96))),transparent:true}),s*.28,0,s*.515,{sh:0});return g};
// ---- post
const RT=(w,h,s=0)=>new X.WebGLRenderTarget(w,h,{type:X.HalfFloatType,samples:s}),A=RT(1080,1920,4),b1=RT(540,960),b2=RT(540,960),g1=RT(270,480),g2=RT(270,480);
const oc=new X.OrthographicCamera(-1,1,1,-1,0,1),qs=new X.Scene(),qm=new X.Mesh(new X.PlaneGeometry(2,2));qs.add(qm);const vs='varying vec2 v;void main(){v=uv;gl_Position=vec4(position.xy,0.,1.);}';
const bm=new X.ShaderMaterial({uniforms:{m:{},d:{value:new X.Vector2()},th:{value:0}},vertexShader:vs,depthTest:false,fragmentShader:'varying vec2 v;uniform sampler2D m;uniform vec2 d;uniform float th;void main(){vec3 s=vec3(0.);float w=0.;for(int i=-9;i<=9;i++){float f=float(i)/9.;float k=exp(-f*f*2.4);s+=min(max(texture2D(m,v+d*f).rgb-th,0.),4.)*k;w+=k;}gl_FragColor=vec4(s/w,1.);}'});
const fm=new X.ShaderMaterial({uniforms:{A:{value:A.texture},b:{value:b2.texture},g:{value:g2.texture},p:{value:new X.Vector4()},q:{value:new X.Vector4()}},vertexShader:vs,depthTest:false,fragmentShader:`varying vec2 v;uniform sampler2D A,b,g;uniform vec4 p,q;
vec3 sh(vec3 x){return mix(x,.72+.28*(1.-exp(-(x-.72)/.28)),step(.72,x));}
void main(){float k=max(q.y,p.y*smoothstep(.17,.3,abs(v.y-p.z)));vec3 c=mix(texture2D(A,v),texture2D(b,v),k).rgb+texture2D(g,v).rgb*p.x;vec2 e=v-.5;c*=1.-p.w*dot(e,e);c=sh(c);float l=dot(c,vec3(.3,.6,.1));c=max(mix(vec3(l),c,1.12),0.);c=mix(c*12.92,1.055*pow(c,vec3(1./2.4))-.055,step(.0031308,c));gl_FragColor=vec4(c*(1.-q.x),1.);}`});
const ps=(m,t)=>{qm.material=m;R.setRenderTarget(t);R.render(qs,oc)},bl=(s,x,y,r,th)=>{bm.uniforms.th.value=th;bm.uniforms.m.value=s;bm.uniforms.d.value.set(r/1080,0);ps(bm,x);bm.uniforms.th.value=0;bm.uniforms.m.value=x.texture;bm.uniforms.d.value.set(0,r/1920);ps(bm,y)};
export const draw=()=>{R.setRenderTarget(A);R.clear();R.render(scene,cam);bl(A.texture,b1,b2,14+post.blur*20,0);bl(b2.texture,g1,g2,70,post.th);fm.uniforms.p.value.set(post.bloom,post.tilt,post.focus,post.vig);fm.uniforms.q.value.set(post.dark,post.blur,0,0);ps(fm,null)};
// kamera kalitlari: [t,[x,y,z],[tx,ty,tz],davom]
export const camKeys=(t,k,sh=.03)=>{let i=0;while(i<k.length-1&&t>=k[i+1][0])i++;const a=k[Math.max(0,i-1)],b=k[i],q=i?sm(pr(t,b[0],b[3]??1)):1;const f=n=>a[n].map((v,j)=>mix(v,b[n][j],q)),c=f(1),l=f(2);cam.position.set(c[0]+Math.sin(t*.8)*sh,c[1]+Math.sin(t*1.1+1)*sh,c[2]);cam.lookAt(...l)};
export const S={};                                 // film moduli
export const boot=async m=>{Object.assign(S,m);await Promise.all([700,800,900].map(w=>document.fonts.load(w+' 40px I')));await emo('2705');await m.setup();window.META={dur:m.dur,sfx:m.sfx,music:m.music};let ci=-1;$('e0').innerHTML=m.endText;
 window.film=async t=>{post.dark=0;post.blur=0;const e=eo(pr(t,m.end,.45));m.frame(Math.min(t,m.end+99));post.blur=Math.max(post.blur,e);post.dark=Math.max(post.dark,e*.66);draw();
  const i=m.caps.findIndex(c=>t>=c[0]&&t<c[1]),el=$('cap');if(i!==ci){ci=i;if(i<0)el.innerHTML='';else{const c=m.caps[i];el.style.top=(c[3]||210)+'px';let on=0;el.innerHTML=c[2].split('|').map(l=>'<span class=l>'+l.split(' ').map(w=>{if(w[0]=='*'){on=1;w=w.slice(1)}const off=w.includes('*');w=w.replace('*','');const r=`<span class=w>${on?`<em>${w}</em>`:w}</span>`;if(off)on=0;return r}).join('')+'</span>').join('')}}
  if(i>=0){const c=m.caps[i];[...el.querySelectorAll('.w')].forEach((w,j)=>{const z=i==0,a=c[0]+j*.05,q=z?1:back((t-a)/.22);w.style.transform=`scale(${.6+.4*q}) translateY(${(1-q)*30}px)`;w.style.opacity=z?1:cl((t-a)/.08)});el.style.opacity=cl((c[1]-t)/.07)}
  $('end').style.display=t>=m.end?'':'none';hud.style.opacity=1-e;[0,1,2,3].forEach(i=>{const a=m.end+.05+i*.13,q=back((t-a)/.35),e=$('e'+i);e.style.opacity=cl((t-a)/.1);e.style.transform=`translateY(${(1-q)*70}px) scale(${.85+.15*q+(i==3&&t>m.end+1?.03*Math.sin((t-m.end)*6):0)})`})}};
