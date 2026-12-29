// Buvining somsasi: mehrli hikoya
import {X,PI,cl,mix,sm,eo,ei,back,bounce,pr,V,seed,rnd,scene,hemi,sun,sunBox,post,M,lit,grp,add,box,sph,cyl,cap,tor,pln,emo,EM,card,emoji,bubble,person,robot,pack,phone,tex,rr,camKeys} from '../kit.js';
export const dur=28.4,end=24.4,endText='Yaqinlaringizga ham<br>Telegram do‘kon ochib bering';
export const caps=[[0,3.2,'Buvining somsasini|*hech kim* olmasdi'],[3.3,5.8,'Hamma *yonidan*|o‘tib ketardi'],[5.9,8.2,'Kechqurun somsani|*qaytarib* olib ketardi'],[8.3,11.4,'Nevarasi unga|*Telegram do‘kon* ochdi'],[11.5,13.6,'Ertalab *birinchi*|buyurtma keldi'],[13.7,16.8,'Keyin *yana.*|Va *yana*'],[16.9,19.5,'Endi somsa|*yetmay* qolyapti'],[19.6,24.3,'Buvi har kuni|*Telegram botga ham*|somsa qo‘yadi']];
const O=[11.7,13.8,14.2,14.6,14.95,15.3,15.6,15.9,16.2,16.5];
export const music=[[0,8.3,'sad'],[8.4,13.6,'warm'],[13.7,19.5,'groove'],[19.6,28.3,'warm']];
export const sfx=[[3.2,'whoosh',.2],[8.4,'whoosh',.3],[9.2,'pop',.6],[10.5,'click',.6],...O.map(t=>[t,'ding',.45]),...O.map(t=>[t+.2,'whoosh',.18]),[17,'cheer',.4],[21.2,'thud',.4],[21.8,'pop',.6],[22.2,'pop',.5],[22.6,'pop',.5],[24.4,'whoosh',.4]];
let bv,kid,som=[],plate,pas,ph,ords=[],pk=[],crowd=[],hearts=[],leaf=[],robf,sky,sm2,lastUI='',lamp;
let tri;const TRI=()=>{if(tri)return tri;const s=new X.Shape(),R0=.95;for(let i=0;i<3;i++){const a=PI/2+i*2*PI/3,b=a+2*PI/3,A=[Math.cos(a)*R0,Math.sin(a)*R0],B=[Math.cos(b)*R0,Math.sin(b)*R0],l=(k)=>[A[0]+(B[0]-A[0])*k,A[1]+(B[1]-A[1])*k];if(!i)s.moveTo(...l(.14));s.quadraticCurveTo((A[0]+B[0])*.56,(A[1]+B[1])*.56,...l(.86));const C=[Math.cos(b+2*PI/3)*R0,Math.sin(b+2*PI/3)*R0];s.quadraticCurveTo(...B,B[0]+(C[0]-B[0])*.14,B[1]+(C[1]-B[1])*.14)}tri=new X.ExtrudeGeometry(s,{depth:.12,bevelEnabled:true,bevelSize:.22,bevelThickness:.24,bevelSegments:6,curveSegments:10});tri.translate(0,0,-.06);return tri};
const somsa=(p,s=.3)=>{const g=grp(p);const k=grp(g);k.scale.setScalar(s);add(k,TRI(),M('#dd8b2f',.42),0,.42,0,{r:[-PI/2,0,0]});add(k,sph(),M('#eaa548',.45),0,.62,.05,{s:[.62,.34,.55]});for(let i=0;i<8;i++){const a=i*2.4,r=.07*i;add(k,sph(),'#fff2cf',Math.cos(a)*r,.95-r*r*.55,.05+Math.sin(a)*r*.9,{s:[.07,.035,.045],sh:0,r:[0,a,0]})}return g};
const shopUI=(c,W,H,n,tap)=>{c.fillStyle='#fff7ea';c.fillRect(0,0,W,H);c.fillStyle='#2AABEE';c.fillRect(0,0,W,170);c.fillStyle='#fff';c.font='900 52px I';c.textAlign='center';c.fillText('Buvi somsasi',W/2,122);c.fillStyle='#ffe0ad';rr(c,50,220,W-100,420,50);c.fill();c.fillStyle='#d98a35';c.beginPath();c.moveTo(W/2,280);c.quadraticCurveTo(W/2+190,480,W/2+165,560);c.quadraticCurveTo(W/2,610,W/2-165,560);c.quadraticCurveTo(W/2-190,480,W/2,280);c.fill();c.fillStyle='#fff2cf';for(const[x,y]of[[0,400],[-50,470],[55,480],[0,530],[-100,530],[100,535]]){c.beginPath();c.ellipse(W/2+x,y,13,8,.5,0,7);c.fill()}c.fillStyle='#222';c.font='900 64px I';c.fillText('Issiq somsa',W/2,740);c.fillStyle=tap?'#12a45c':'#1BDB7A';rr(c,50,820,W-100,150,50);c.fill();c.fillStyle='#fff';c.font='900 46px I';c.fillText('Buyurtma berish',W/2,914)};
const faceUI=(c,W,H,h)=>{c.fillStyle='#0b1a16';c.fillRect(0,0,W,H);c.fillStyle='#1BDB7A';rr(c,60,330,W-120,430,130);c.fill();c.fillStyle='#0b1a16';rr(c,105,390,W-210,300,90);c.fill();c.strokeStyle=c.fillStyle='#7dffc0';c.lineWidth=20;c.lineCap='round';for(const s of[-1,1]){c.beginPath();if(h)c.arc(W/2+s*85,540,38,PI,0);else c.ellipse(W/2+s*85,520,24,36,0,0,7);h?c.stroke():c.fill()}c.beginPath();c.arc(W/2,580,40,.3,PI-.3);c.stroke()};
export const setup=async()=>{seed(9);await emo('2764','1f514','1f970','1f60b');
 add(scene,pln(60,60),M('#e3b77d',.95),0,0,0,{r:[-PI/2,0,0]});add(scene,box(14,3.6,.5,.1),M('#d9a56b',.95),0,1.8,-3.4);for(let i=0;i<9;i++)add(scene,box(1.45,.3,.7,.08),'#c4884f',-6+i*1.5,3.65,-3.4);
 // eshik va gul
 add(scene,box(1.7,2.7,.2,.1),'#2f8f9d',2.6,1.35,-3.1);add(scene,box(.08,2.4,.05,.01),'#1d6470',2.6,1.35,-2.97);for(const s of[-1,1])add(scene,sph(),'#e7c14c',2.6+s*.16,1.35,-2.95,{s:[.06,.06,.06]});
 // daraxt
 add(scene,cyl(.2,.32,4),'#7a4d2e',-3.4,2,-2);for(let i=0;i<9;i++)add(scene,sph(),i%2?'#6fae4a':'#86c25a',-3.4+rnd()*2.4-1.2,4.4+rnd()*1.3,-2+rnd()*1.6-.8,{s:[.95,.8,.9]});for(let i=0;i<8;i++)add(scene,sph(),'#ff8a3c',-3.4+rnd()*2.8-1.4,3.9+rnd()*1.5,-1.0+rnd()*.3,{s:[.14,.14,.14]});
 // tandir
 add(scene,cyl(.75,1.0,1.1),M('#b9764a',.95),2.9,.55,-1.3);add(scene,tor(.62,.15),M('#a5633b',.95),2.9,1.12,-1.3,{r:[PI/2,0,0]});add(scene,cyl(.5,.5,.05),lit('#ff7a1a'),2.9,1.1,-1.3,{sh:0});
 // stol
 add(scene,box(3.1,.14,1.3,.06),'#9a5f36',0,1.0,.4);for(const x of[-1.35,1.35])for(const z of[-.1,.9])add(scene,cyl(.07,.07,1),'#7a4726',x,.5,z);add(scene,box(3.16,.5,.04,.02),'#e2574c',0,.78,1.07);for(let i=0;i<8;i++)add(scene,cyl(.14,.14,.02),'#fff3d6',-1.35+i*.385,.78,1.1,{r:[PI/2,0,0],sh:0});
 add(scene,cyl(.85,.75,.08),M('#dfe5ea',.3,.5),-.8,1.11,.42);
 for(let i=0;i<10;i++){const g=somsa(scene,.27),l=i<6?0:i<9?1:2,n=[6,3,1][l],a=(i-[0,6,9][l])/n*PI*2+l;g.position.set(-.8+Math.cos(a)*[.52,.25,0][l],1.15+l*.27,.42+Math.sin(a)*[.52,.25,0][l]);g.rotation.y=a;g.b=g.position.clone();som.push(g)}
 bv=person(scene,{scarf:'#4fb3a5',shirt:'#8c5bb5',skirt:1,gray:1,glasses:1,skin:'#e9b08a',apron:'#f5efe2'});bv.position.set(.18,.02,-.7);
 kid=person(scene,{shirt:'#ffb52e',skin:'#e8ab82'});kid.scale.setScalar(.72);
 pas=[['#4b6fb5',0],['#b55a6a',1],['#4f9a78',0],['#7a6ab5',1]].map(([c,l])=>person(scene,{shirt:c,long:l}));
 for(let i=0;i<7;i++){const p=person(scene,{shirt:['#5b8def','#e74c5b','#3bb273','#9b6bd6','#ff9f43','#4bb6d8','#e86fa8'][i],long:i%2,skin:['#e8ab82','#f0bd98'][i%2]});crowd.push(p)}
 ph=phone(scene,.95);for(let i=0;i<10;i++){const b=bubble(scene,[{t:i?'Yana buyurtma!':'1 ta buyurtma!',s:64}],1.75,.58,i%2?'#ffffff':'#d8ffe9');ords.push(b);const p=pack(scene,.42);pk.push(p)}
 plate=grp(scene);add(plate,cyl(.36,.28,.05),'#fff');for(let i=0;i<3;i++){const s=somsa(plate,.17);s.position.set(Math.cos(i*2.1)*.15,.03,Math.sin(i*2.1)*.15)}
 for(let i=0;i<7;i++)hearts.push(emoji(scene,i%3==1?'1f970':'2764',.34));for(let i=0;i<14;i++)leaf.push(Object.assign(add(scene,sph(),i%2?'#c97b2d':'#a8b545',0,0,0,{s:[.1,.02,.06]}),{d:[rnd(),rnd()*3-1,rnd()*6]}))};
export const frame=t=>{
 const dusk=sm(pr(t,5.6,1.2))*(1-sm(pr(t,8.1,.5))),gl=t>8.3?1:0;scene.background=new X.Color('#9fd6ee').lerp(new X.Color('#e8794a'),dusk);sunBox(7,mix(5,8,dusk),mix(9,3.2,dusk),7,0,1,0);sun.color.set('#fff0d6').lerp(new X.Color('#ff7a3a'),dusk);sun.intensity=mix(gl?3:2.2,2.0,dusk);hemi.intensity=mix(gl?.8:.55,.3,dusk);scene.environmentIntensity=mix(.45,.22,dusk);post.vig=.6;post.tilt=.0;
 camKeys(t,[[0,[.4,3.0,11.4],[-.1,2.3,0]],[2.9,[.1,2.9,10.4],[-.1,2.3,0],2.9],[3.6,[.6,3.0,12.6],[0,2.4,0],.7],[6.8,[-.1,2.7,10],[-.1,2.25,0],1.4],[8.8,[.35,2.8,10.4],[.15,2.35,0],.6],[12,[.1,2.7,10.4],[.1,2.4,0],.6],[14.6,[.2,3.7,13],[0,2.85,0],1.2],[17.4,[0,4.2,13.6],[0,2.8,0],.8],[20.4,[.4,2.4,8.8],[.25,2.15,0],1.0],[24,[.4,2.3,8.0],[.35,2.1,0],3.2]]);
 // somsa soni
 const left=t<13.7?10:t<16.9?10-Math.floor(pr(t,13.7,3.1)*8):t<19.5?(t<18?2:0):10;som.forEach((s,i)=>{s.visible=i<left;const q=t>19.5&&t<20.2?back(pr(t,19.55+i*.03,.25)):1;s.scale.setScalar(Math.max(.01,q))});
 // buvi
 const pu=Math.sin(pr(t,O.reduce((m,x)=>t>=x?x:m,-9),.3)*PI),bl=Math.sin(t*1.7)>.985;let q;
 if(t<3.3)q={smile:-.5,brow:.7,ang:-.35,look:[Math.sin(t*1.2)*.9,0],head:[0,Math.sin(t*1.2)*.25,0],eye:bl?0:1};
 else if(t<5.9){const x=mix(-1,1,pr(t,3.4,2.2));q={smile:t<4.6?.3:-.7,brow:.8,ang:-.35,look:[x,0],head:[0,x*.5,0],R:t<4.7?[-1.9,.3]:[0,0]}}
 else if(t<8.3)q={smile:-1,ang:-.45,brow:.3,eye:.55,look:[0,-1],head:[.32,0,Math.sin(t)*.04],body:[.06,0,0]};
 else if(t<11.5)q={smile:t>9.3?.9:.2,brow:.6,look:[.9,.1],head:[0,.45,0],eye:bl?0:1};
 else if(t<13.7)q={open:t>11.8&&t<13?1:0,smile:1,brow:1.2,eye:1.15,look:[.6,.6],head:[-.08,.2,0],L:[-2.3*sm(pr(t,11.8,.25)),.3],R:[-2.3*sm(pr(t,11.8,.25)),.3],y:pu*.1};
 else if(t<19.6)q={smile:1,brow:.6,eye:t>17?0:1,L:[-1.3+Math.sin(t*15)*.7,.1],R:[-1.3-Math.sin(t*15)*.7,.1],y:Math.abs(Math.sin(t*8))*.06,look:[0,-.3],head:[0,Math.sin(t*4)*.15,0]};
 else{const g=sm(pr(t,20.3,.8)),w=sm(pr(t,22,.4));q={smile:1,eye:t>22.1?0:1,look:[.8,-.5],head:[.12*g,.42*g,0],R:[-1.25*g+(w?.0:0),.15],L:[-.4,w?.1:0],y:w*Math.abs(Math.sin(t*5))*.03}}
 bv.pose(q);
 // o'tkinchilar
 pas.forEach((p,i)=>{const x=pr(t,3.3+i*.42,1.7);p.visible=x>0&&x<1;const d=i%2?-1:1;p.position.set(mix(-4.6,4.6,x)*d,0,1.75+i*.35);p.rotation.y=d*PI/2;p.pose({smile:0});p.walk(t+i,11)});
 // nevara
 const ki=eo(pr(t,8.35,.7));kid.visible=t>8.3;kid.position.set(mix(4.6,1.55,ki),0,t>19.5?.1:1.2);if(t>13.7&&t<19.5)kid.position.set(1.8,Math.abs(Math.sin(t*9))*.25,1.1);if(t>19.5)kid.position.set(2.05,0,-.7);kid.rotation.y=t<13.7?-.55:-.3;kid.pose({smile:1,eye:t>17&&t<19.5?0:1,look:[-.5,.4],L:t<11.5?[-1.9*sm(pr(t,8.9,.4)),0]:t<19.5?[0,2.6]:[0,0],R:t>13.7&&t<19.5?[0,2.6]:[0,0]});if(ki<1&&t>8.3)kid.walk(t,16);
 // telefon
 const big=back(pr(t,9.1,.4))*(1-sm(pr(t,11.2,.35))),tap=t>10.5&&t<10.75;const ui=t>19.5?(t>21.8?'h':'f'):tap?'t':'s';if(ui!=lastUI){lastUI=ui;ph.tex.redraw((c,W,H)=>ui=='h'||ui=='f'?faceUI(c,W,H,ui=='h'):shopUI(c,W,H,0,ui=='t'))}
 ph.visible=t>9.1;if(t<11.55&&t>9.1){ph.position.set(mix(.95,.62,big),mix(1.4,2.05,big),mix(.9,2.4,big));ph.scale.setScalar(mix(.45,.98,cl(big,0,1.1))*(tap?.96:1));ph.rotation.set(-.03,-.1+Math.sin(t*2)*.05,.03)}else{ph.scale.setScalar(.55+pu*.05);ph.position.set(1.12,1.62,.55);ph.rotation.set(-.15,-.12,pu*.08)}
 // buyurtmalar
 ords.forEach((b,i)=>{const a=O[i],q=t-a;b.visible=q>0&&q<(i?1.5:1.8);if(!b.visible)return;const s=back(cl(q/.22))*(1-cl((q-(i?1.3:1.6))/.2));b.scale.setScalar(Math.max(.01,s));b.position.set(i?((i%3)-1)*.72:.15,2.95+(i?((i*7)%4)*.36:0)+q*.35,1.0+i*.02);const p=pk[i]});
 pk.forEach((p,i)=>{const q=pr(t,O[i]+.15,1.1);p.visible=i>0&&q>0&&q<1;const d=i%2?-1:1;p.position.set(-.3+d*q*4.2,1.5+Math.sin(q*PI)*2.4,.6+q*1.6);p.rotation.set(q*3,q*5,0)});
 crowd.forEach((p,i)=>{const s=i%2?-1:1,q=eo(pr(t,16.6+i*.1,.7)),o=ei(pr(t,19.1,.6));p.visible=t>16.6&&o<1;p.position.set(s*mix(6,.85+Math.floor(i/2)*.62,q)+s*o*6,Math.max(0,Math.sin(t*8+i*2))*.14,2.0+(i%3)*.32);p.rotation.y=PI-s*.5;p.pose({smile:1,R:[0,2.5+Math.sin(t*9+i)*.2]})});
 // likopcha + yurak
 const g=sm(pr(t,20.3,.9));plate.visible=t>19.9;plate.position.set(mix(-.1,.72,g),mix(1.75,1.08,ei(g)),mix(.1,1.0-.05,g));hearts.forEach((h,i)=>{const a=21.8+i*.33,q=((t-a)%2.2)/2.2;h.visible=t>a&&t<24.6;h.position.set(1.0+Math.sin(i*2.3+q*4)*.35,2.1+q*.8,.9);h.scale.setScalar(Math.min(1,q*6)*(1-ei(q)));});
 leaf.forEach((l,i)=>{const q=(t*.16+l.d[0])%1;l.visible=t<8.3;l.position.set(-3+q*6.5,3.6-q*3.5+Math.sin(q*14+i)*.2,l.d[1]);l.rotation.set(q*12,q*7+l.d[2],0)})};
