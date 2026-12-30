"""Sof ma'lumot: har film uchun yorug'lik, stol, kamera va plitalar (bpy kerak emas)."""
# yorug'lik to'plamlari: env kuchi, devor rangi, bokeh ranglari|None, {lampa: (joy, o'lcham, kuch, rang)}, exposure
W_=(1,.62,.32)
NUR=dict(
 tun=dict(env=.10,dev=(.035,.04,.055),bok=1,L=dict(lampa=((-4.2,3.6,4.6),1.3,330,W_),oy=((4.5,5.5,5),3,120,(.42,.58,1)),old=((1.5,-5,6),4,34,(.8,.86,1))),ex=.75),
 kun=dict(env=.75,dev=(.70,.65,.58),bok=0,L=dict(lampa=((-6,4.5,6.5),4,900,(1,.93,.84)),oy=((5,4,6),5,160,(.75,.86,1)),old=((1.5,-5,6),4,60,(1,1,1))),ex=.22),
 neon=dict(env=.03,dev=(.03,.02,.05),bok=((1,.1,.5),(.1,.5,1),(.7,.1,1),(.1,.9,1),(1,.3,.2)),L=dict(lampa=((-4.4,4.2,3.4),2,520,(1,.06,.42)),oy=((4.5,4.5,3.6),2,520,(.05,.42,1)),old=((.5,-5,6),4,40,(.75,.7,1))),ex=.7),
 oltin=dict(env=.10,dev=(.09,.015,.02),bok=((1,.7,.3),(1,.6,.2),(1,.8,.45),(1,.5,.15),(1,.85,.6)),L=dict(lampa=((-3.4,3.6,5.2),1.6,480,(1,.80,.55)),oy=((4.5,4.5,4),2.5,170,(1,.42,.25)),old=((1.5,-5,6),4,60,(1,.92,.85))),ex=.6),
 shamli=dict(env=.012,dev=(.02,.015,.012),bok=None,L=dict(lampa=((-4,4,5),2,14,(1,.6,.3)),oy=((4.5,5.5,5),3,26,(.35,.5,1)),old=((1.5,-5,6),4,5,(.7,.8,1))),sham=110,ex=1.1),
 zulmat=dict(env=.012,dev=(.012,.014,.022),bok=None,L=dict(lampa=((-4,4,5),2,0,(1,.6,.3)),oy=((4.5,5.5,5),3,75,(.30,.45,1)),old=((1.5,-5,6),4,7,(.6,.75,1))),sham=0,ex=1.1),
 qizil=dict(env=.03,dev=(.05,.01,.012),bok=((1,.1,.06),(1,.2,.1),(1,.05,.1),(1,.35,.15),(.9,.1,.05)),L=dict(lampa=((-4.2,4,4.2),2,620,(1,.04,.03)),oy=((4.5,4.5,4),2.5,420,(1,.07,.04)),old=((1.5,-5,6),4,34,(1,.6,.55))),ex=.7),
 moviy=dict(env=.05,dev=(.015,.03,.05),bok=((.2,.6,1),(.1,.9,.8),(.4,.7,1),(.2,1,.6),(.6,.8,1)),L=dict(lampa=((-4.2,4,4.2),2,420,(.10,.55,1)),oy=((4.5,4.5,4),2.5,300,(.12,1,.72)),old=((1.5,-5,6),4,50,(.8,.92,1))),ex=.7),
 kino=dict(env=.02,dev=(.03,.008,.010),bok=((1,.25,.12),(1,.5,.2),(.9,.12,.1),(1,.6,.3),(1,.3,.2)),L=dict(lampa=((-3.8,4.6,4.2),1.6,420,(1,.45,.22)),oy=((4.8,4.2,4),2.2,300,(.9,.05,.08)),old=((1,-5,6),4,46,(.7,.8,1))),ex=.75),
 tong=dict(env=.32,dev=(.50,.36,.26),bok=0,L=dict(lampa=((-6,5,2.6),.8,1500,(1,.58,.28)),oy=((5,4,6),5,110,(.65,.8,1)),old=((1.5,-5,6),4,46,(1,.95,.9))),ex=.15),
 kechasi=dict(env=.03,dev=(.03,.04,.07),bok=0,L=dict(lampa=((-6,5,3.6),2,90,(.35,.5,1)),oy=((5,4,6),5,80,(.35,.5,1)),old=((1.5,-5,6),4,16,(.6,.75,1))),ex=1.0),
)
Y=2.0
T_=(0,-.12,.0425,0,.10)
# kameralar: joy, nishon, fokus, diafragma, linza
STD=((.05,-3.0,2.75),(.02,.12,0),(0,-.1,.08),.42,52);TOP=((0,-.75,5.0),(0,.02,0),(0,0,.05),.8,52);LOW=((-.55,-3.55,1.75),(.0,.35,.12),(0,-.3,.08),.34,52)
BC=((-.18,-3.05,1.35),(0,.1,.98),(0,0,.85),.24,52);BC2=((.5,-3.05,1.2),(0,.1,.98),(0,0,.85),.24,52);CC=((.12,-3.45,1.75),(0,.2,.84),((-.2,.75,.8),(.3,-.75,.5)),.34,52)
B_=(0,0,'tik',1.27,.07);B2=(0,0,'tik',1.27,-.10);C_=(-.26,.75,'tik',1.25,-.10)
F=dict(
 navbat=dict(st='marmar',A=dict(n='kun',cam=STD,ph=None,mov=('tel',[(0,-.12,.0425,0,a) for a in(-.55,0,.55)]),p=dict(chotka=(-.72,1.15,0),idish=(.62,1.6,0),taroq=(1.0,.1,1.35))),
  B=dict(n='kun',cam=BC,ph=B_,p=dict(idish=(.80,1.1,0),chotka=(-.92,.9,0),taroq=(-.7,-.55,.25))),C=dict(n='kun',cam=CC,ph=C_,p=dict(chotka=(.42,-.25,0),idish=(1.05,1.9,0)))),
 chipta=dict(st='qora',A=dict(n='neon',cam=STD,ph=(.05,.50,.0425,0,.10),mov=('chipta',[(0,-.74,.006,0,-.10)]),p=dict(mik=(-.35,2.0,.35))),
  B=dict(n='neon',cam=BC2,ph=B2,p=dict(mik=(.55,1.0,.8))),C=dict(n='neon',cam=CC,ph=C_,p=dict(mik=(.62,-.45,2.5)))),
 konkurs=dict(st='qizil',B=dict(n='oltin',cam=BC,ph=B_,p=dict(quti=(1.0,1.5,.35),konfeti=(0,0,0))),C=dict(n='oltin',cam=CC,ph=C_,p=dict(quti=(1.32,.05,.5),konfeti=(0,0,0))),
  A=dict(n='oltin',cam=STD,ph=T_,p=dict(quti=(-.45,1.95,.35),konfeti=(0,-.2,0)))),
 mafia=dict(st='yongoq',A=dict(n='shamli',n2='zulmat',cam=((-.05,-3.5,2.1),(.0,.35,.22),(.1,-.3,.08),.34,52),ph=(.08,-.35,.0425,0,.12),p=dict(sham=(-.58,1.25,0),karta2=(-.80,-.15,.25),karta3=(.85,.75,-.4))),
  B=dict(n='shamli',cam=BC,ph=B_,p=dict(sham=(.72,.85,0),karta2=(-.85,.35,.3))),C=dict(n='shamli',cam=CC,ph=C_,p=dict(sham=(.55,-.1,0),karta=(-.45,-.75,.25),karta3=(1.1,.9,.5)))),
 kurs=dict(st='yongoq',A=dict(n='tun',cam=STD,ph=T_,soat=(1,0),p=dict(budilnik=(-.55,1.6,.12),kitoblar=(1.25,1.75,-.25),daftar=(1.35,-.2,-.2))),
  B=dict(n='tun',cam=BC2,ph=B2,soat=(1,0),p=dict(kitoblar=(.85,1.7,.2),krujka=(-.95,1.0,2.4))),C=dict(n='tun',cam=CC,ph=C_,soat=(1,5),p=dict(krujka=(.45,-.3,-.5),kitoblar=(1.35,1.9,-.2)))),
 anketa=dict(st='eman',A=dict(n='kun',cam=TOP,ph=(0,0,.0425,0,.06),mov=('varaq',[(0,-.05,.09,0,.0)]),p=dict(krujka=(-1.05,1.35,2.2),qalamlar=(1.32,-.3,.15))),
  B=dict(n='kun',cam=BC,ph=B_,p=dict(taxlam=(1.0,1.3,.2),krujka=(-.95,1.2,2.4))),C=dict(n='kun',cam=CC,ph=C_,p=dict(krujka=(.5,-.3,-.5),taxlam=(1.4,1.6,-.2)))),
 kino=dict(st='qora',A=dict(n='kino',cam=STD,ph=T_,p=dict(popkorn=(-.50,1.6,.2))),
  B=dict(n='kino',cam=BC2,ph=B2,p=dict(popkorn=(.80,1.25,.4))),C=dict(n='kino',cam=CC,ph=(-.05,.55,'yon',1.25,-.06),p=dict(popkorn=(1.12,-.40,.2)))),
 guruh=dict(st='beton',A=dict(n='qizil',n2='moviy',cam=STD,ph=T_,p=dict(klav=(.1,1.35,.08),krujka=(1.25,.35,-.6))),
  B=dict(n='moviy',cam=BC,ph=B_,p=dict(klav=(.2,1.5,.15))),C=dict(n='moviy',cam=CC,ph=C_,p=dict(krujka=(.45,-.3,-.5),klav=(.9,1.7,-.2)))),
 savol=dict(st='eman',A=dict(n='kun',cam=TOP,ph=(-.12,-.1,.0425,0,.08),p=dict(rasm=(.35,1.0,-.12),qalamlar=(1.02,-.55,.2),kubiklar=(-1.12,.75,.3))),
  B=dict(n='kun',cam=BC2,ph=B2,p=dict(kubiklar=(.72,1.1,.4),qalamlar=(-.75,.2,.9))),C=dict(n='kun',cam=CC,ph=C_,p=dict(kubiklar=(.45,-.3,.35),rasm=(.6,1.4,.2)))),
 avtopost=dict(st='yongoq',A=dict(n='kechasi',n2='tong',cam=STD,ph=T_,p=dict(krujka=(-.75,1.15,2.3),daftar=(1.25,.65,-.25))),
  B=dict(n='tong',cam=BC,ph=B_,p=dict(krujka=(.75,1.1,-.4),kitoblar=(-1.35,1.8,.2))),C=dict(n='tong',cam=CC,ph=C_,soat=(9,0),p=dict(krujka=(.45,-.3,-.5),budilnik=(.95,1.6,-.2)))),
)
