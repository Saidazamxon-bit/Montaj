// Odam va Telegram bot poygasi: ikki qavat, yakunda robot yordamga chiqadi
import {X,PI,cl,mix,sm,eo,ei,back,bounce,pr,V,seed,rnd,scene,hud,hemi,sun,sunBox,post,M,lit,grp,add,box,sph,cyl,cap,tor,pln,emo,EM,card,emoji,bubble,person,robot,pack,camKeys} from '../kit.js';
export const dur=24.6,end=20.6,endText='O‘zingizga yordamchi oching:<br>kod yozmasdan Telegram bot';
export const caps=[[0,2.6,'10 ta mijoz.|Kim *tezroq* javob|beradi?'],[2.75,4.3,'Odam yoki|*Telegram bot?*'],[4.45,7.3,'Odam bittalab *yozadi*'],[7.45,10.4,'Telegram bot|*darrov* javob beradi',1420],[10.55,12.9,'10 ga *3.* Odam yutqazdi'],[13.1,15.4,'Lekin Telegram bot|*yordamga* chiqdi'],[15.55,17.9,'U raqib emas,|*yordamchi*'],[18.05,20.5,'Telegram bot javob beradi,|*siz sotasiz*']];
const Hs=[4.6,6.6,9.0],Bs=[4.0,4.65,5.3,5.95,6.6,7.25,7.9,8.55,9.2,9.85],Fs=[15.4,15.75,16.1,16.45,16.8,17.15,17.5];
export const music=[[0,3.3,'tick'],[3.3,12.6,'groove'],[12.9,20.4,'warm'],[20.6,24.5,'groove']];
export const sfx=[[0,'boom',.5],[2.75,'whoosh',.4],[3.3,'bell',.6],...Bs.map(t=>[t,'ding',.4,.2]),...Hs.map(t=>[t,'pop',.7,-.2]),[7.9,'glass',.6],[10.5,'boom',.5],[10.55,'sad',.6],[13.05,'whoosh',.5],[13.7,'pop',.7],...Fs.map(t=>[t,'ding',.35]),[17.6,'cheer',.4],[20.6,'whoosh',.4]];
const UP=3.95,Q=['Narxi qancha?','Bormi?','Qizili bormi?','Yetkazasizmi?','Qachon olaman?'];let man,rob,qu=[[],[]],tea,b1,b2,score=[],fl,dots,conf=[];
const line=(p,i,cur)=>{const k=i-cur;return[1.0+k*.82-Math.min(0,k)*0,0]};
export const setup=async()=>{await emo('2764','1f3c6','2615','1f389');scene.background=new X.Color('#ffb347');seed(5);
 for(const[y,c,f]of[[UP,'#ff8f70','#c95540'],[0,'#7fd8c4','#2f8f83']]){add(scene,box(5.6,3.7,.2,.12),c,0,y+1.75,-1.7);add(scene,box(5.6,.3,3.6,.1),f,0,y-.15,0);add(scene,box(1.7,.95,.7,.1),'#fff4e0',-1.25,y+.47,.55);add(scene,box(1.8,.12,.85,.05),'#8a5a3b',-1.25,y+.98,.55);for(let i=0;i<3;i++)add(scene,box(.4,.3,.3,.04),['#ffd93b','#ff6b6b','#5b8def'][i],-2.1+i*.55,y+2.45,-1.42);add(scene,box(1.9,.08,.4,.03),'#8a5a3b',-1.55,y+2.25,-1.4)}
 man=person(scene,{doppi:1,must:1,shirt:'#f7f2ea',apron:'#d94f3d'});man.position.set(-1.35,UP+.12,-.15);rob=robot(scene,1.0);rob.position.set(-1.35,.12,-.15);
 const cs=['#e74c5b','#5b8def','#9b6bd6','#ffb03b','#3bb273','#e86fa8','#4bb6d8','#d9743b','#6f7bd9','#c9508f'];for(let f=0;f<2;f++)for(let i=0;i<10;i++){const p=person(scene,{shirt:cs[(i*3+f)%10],long:i%3==1,skin:['#e8ab82','#d9976c','#f0bd98'][i%3],hair:['#1c1512','#4a2c1a','#2b1b14'][(i+f)%3],pants:i%2?'#2b3147':'#5a4636'});p.rotation.y=-.75;p.scale.setScalar(.92);qu[f].push(p)}
 tea=grp(scene);add(tea,cyl(.13,.09,.16),'#fff');add(tea,cyl(.115,.115,.02),'#8a3d10',0,.075,0);
 b1=bubble(scene,[{t:'...',s:90}],1.2,.62);b2=bubble(scene,[{t:'Bor! {2705}',s:76}],1.5,.66,'#d8ffe9');
 for(const[y,c]of[[UP,'#d94f3d'],[0,'#12a45c']]){const g=card(scene,1.35,1.0,c,[{t:'0',s:170,c:'#fff'}],1.75,y+2.95,-1.4,{rad:.2});g.v=-1;score.push(g)}
 fl=[card(scene,1.7,.5,'#fff',[{t:'ODAM',s:76}],-1.3,UP+3.25,-1.45),card(scene,2.1,.5,'#fff',[{t:'TELEGRAM BOT',s:60}],-1.15,2.95,-1.45)];
 for(let i=0;i<60;i++){const m=add(scene,box(.12,.07,.02,.01),['#ffd93b','#ff6b6b','#5b8def','#1be57f'][i%4],0,-9,0);m.d=[rnd()*5-2.5,rnd()*3+2,rnd()*2,rnd()*6];conf.push(m)}};
const nd=(a,t)=>a.filter(x=>t>=x).length;
export const frame=t=>{sunBox(7,4,8,9,0,3.4,0);sun.intensity=2.3;post.vig=.5;
 camKeys(t,[[0,[.2,5.4,20.5],[0,4.95,0]],[4.3,[-.2,6.6,15.2],[0,6.1,0],.7],[7.4,[.2,1.9,14.6],[0,1.5,0],.6],[10.4,[0,5.4,20.5],[0,4.95,0],.6],[13.8,[-.3,6.7,14.6],[-.1,6.3,0],.8],[18,[.1,6.6,13.6],[-.2,6.2,0],2]],.04);
 const nh=nd(Hs,t)+nd(Fs,t),nb=nd(Bs,t);
 [[UP,[...Hs,...Fs]],[0,Bs]].forEach(([y,ev],f)=>qu[f].forEach((p,i)=>{const c=ev.filter(x=>t>=x),last=c[c.length-1]??-9,mv=sm(pr(t,last+.12,.4)),cur=c.length-1+mv,k=i-cur;let x=.35+Math.max(k,0)*.62,z=.75-Math.max(k,0)*.2+((i%2)*.35);const out=ev[i]!==undefined?pr(t,ev[i]+.05,.9):0;p.visible=out<1&&(k<5.2);p.position.set(x,y,z);
  const imp=f==0&&t>5&&t<13;p.pose({smile:out>0?1:imp?-.6:.5,ang:imp?.3:0,eye:Math.sin(t*1.3+i*9)>.985?.05:1,head:[0,imp?Math.sin(t*2.3+i)*.2:0,0],look:[-.5,0],R:out>0?[-2.7,0]:[0,0]});
  if(out>0){p.position.x=mix(x,x+3.6,ei(out));p.position.z=1.5;p.rotation.y=mix(-.75,1.4,cl(out*3));p.walk(t,16);p.visible=p.position.x<3.4}else{p.rotation.y=-.75;if(mv<1&&t>last)p.walk(t,14);if(imp)p.b.position.y+=Math.max(0,Math.sin(t*7+i))*.03}}));
 // odam
 const spill=pr(t,7.5,.4),help=t>14.2,typing=t>3.3&&t<10.4;
 man.pose(t<3.3?{smile:.7,look:[.6,-.1],R:[-.6,0]}:typing?{smile:-.3,brow:spill>0?1:0,ang:-.35,look:[.4,-.8],L:[-1.25+Math.sin(t*17)*.16,-.25],R:[-1.25+Math.cos(t*15)*.16,-.25],head:[.22,.1,Math.sin(t*6)*.04],open:spill>0&&t<9?.7:0}:help?{smile:1,eye:t>16.6?.05:1,look:[-.5,0],L:[-.3,1.6*sm(pr(t,17.6,.4))],R:[-.4,sm(pr(t,17.6,.4))*2.4],head:[0,-.35,0],y:t>17.6?Math.abs(Math.sin(t*7))*.12:0}:{smile:-1,ang:-.35,look:[0,-1],head:[.35,0,0],body:[.12,0,0]});
 const ty=UP+1.12;tea.position.set(-.62,ty,.62);tea.rotation.set(0,0,0);if(spill>0){tea.position.x=mix(-.62,-.15,spill);tea.position.y=ty-ei(spill)*1.0;tea.rotation.z=-spill*1.8}
 // robot: pastda, keyin yuqoriga sakraydi
 const j=pr(t,13.05,.75),x2=mix(-1.35,-2.05,0);rob.position.set(-1.35,.12,-.15);if(j>0){rob.position.set(mix(-1.35,-.45,sm(j)),mix(.12,UP+.12,eo(j))+Math.sin(j*PI)*1.1,mix(-.15,-.3,j)+Math.sin(j*PI)*2.6)}man.position.x=mix(-1.35,-2.0,sm(pr(t,13.2,.5)));
 const lb=Bs.concat(Fs).reduce((m,x)=>t>=x?Math.max(m,x):m,-9),pu=Math.sin(pr(t,lb-.05,.3)*PI);rob.pose({t,happy:t>10.2||pu>.2,L:[-.9-pu*.9,.1],R:t>17.6?[-.4,2.4]:[-.9-pu*1.1,.1],y:t>17.6?Math.abs(Math.sin(t*7+1))*.12:pu*.06,sq:j>0&&j<1?1.08:1,head:[0,t>14.2&&t<18?-.2:0,0]});
 // pufaklar
 const pop=(b,a,d,x,y,c)=>{const q=back(pr(t,a,.18))*(1-pr(t,a+d,.12));b.visible=q>.02;b.position.set(x,y,1.3);b.scale.setScalar(Math.max(.01,q)*(c||1))};
 b1.visible=false;if(t>3.5&&t<10.4){const lh=Hs.reduce((m,x)=>t>=x?x:m,0),w=t-lh;b1.visible=true;b1.position.set(.15,UP+2.6,.9);b1.scale.setScalar(.95+.05*Math.sin(t*9));const s='.'.repeat(1+Math.floor(t*3)%3);if(b1.s!=s){b1.s=s;b1.set([{t:s,s:110}])}}
 b2.visible=false;if(t>=lb&&t<lb+.42){pop(b2,lb,.34,j>=1?.1:-.3,(j>=1?UP:0)+2.65)}
 [nh,nb].forEach((n,i)=>{const s=score[i];if(s.v!=n){s.v=n;s.set([{t:String(n),s:170,c:'#fff'}])}const l=(i?Bs:[...Hs,...Fs]).reduce((m,x)=>t>=x?x:m,-9);s.scale.setScalar(1+.25*Math.sin(pr(t,l,.25)*PI))});
 conf.forEach(m=>{const q=t-(t>17?17.5:10),y0=t>17?UP+1.5:1.5;if(q<0||q>2.6){m.position.y=-20;return}m.position.set(m.d[0]*Math.min(1,q*2.5),y0+m.d[1]*q*1.6-2.6*q*q,.8+m.d[2]);m.rotation.set(q*m.d[3],q*5,0)})};
