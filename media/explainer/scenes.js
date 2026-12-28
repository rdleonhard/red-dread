'use strict';
let TL,SC,DUR;
function setTL(tl){TL=tl;DUR=tl.duration;SC=Object.fromEntries(tl.scenes.map(s=>[s.name,s]))}
// cue: start of the k-th spoken phrase in line i of a scene (phrases split at the narrator's own pauses)
const K=(s,i,k=0)=>{const l=SC[s].lines[i];return k&&l.gaps[k-1]?l.gaps[k-1][1]:l.t0};
// a point f of the way through line i
const Lt=(s,i,f=0)=>{const l=SC[s].lines[i];return l.t0+f*(l.t1-l.t0)};
const TITLE='The Red Dread',URL_='github.com/rdleonhard/red-dread',BY='Robert Donald Leonhard, J.D., LL.M.';
const CREWC=[C.gold,C.sky,C.orange,C.mint,C.lilac,'#FF9FC0','#B8F27A'],CREWT=['fork','straw','scissors','drill','sieve','tongs','ladle'];
const WHITE='rgba(235,248,255,.85)';
function bg(t,d=.5,o={}){const a=['#14607A','#0A3450','#04172A'],b=['#0B3B58','#072640','#03101E'];sea(t,{top:mix(a[0],b[0],d),mid:mix(a[1],b[1],d),bot:mix(a[2],b[2],d),rays:.6,...o})}
function water(t,y,a=.5){const p=()=>{for(let x=0;x<=W+30;x+=30)g.lineTo(x,y+10*Math.sin(x/140+t*1.2)+5*Math.sin(x/57-t*1.7))};g.beginPath();g.moveTo(0,H);p();g.lineTo(W,H);g.closePath();g.fillStyle=rgba('#0E5A78',a);g.fill();g.beginPath();p();stroke('rgba(210,240,248,.55)',5)}
function arrow(x0,y0,x1,y1,col,w=8,k=1){if(k<=0)return;const x=lerp(x0,x1,k),y=lerp(y0,y1,k),a=Math.atan2(y1-y0,x1-x0);line([[x0,y0],[x,y]],col,w);line([[x-26*Math.cos(a-.5),y-26*Math.sin(a-.5)],[x,y],[x-26*Math.cos(a+.5),y-26*Math.sin(a+.5)]],col,w)}
const yuke=(t,x,y,r,o={})=>cell(t,x,y,r,{nuc:1,...o});                       // a eukaryotic cell
const RAFT=(()=>{const p=[];for(let j=-1;j<=1;j++){const n=j?4:5;for(let i=0;i<n;i++)p.push([(i-(n-1)/2)*1.8,j*1.56])}return p.sort((a,b)=>Math.hypot(...a)-Math.hypot(...b))})();
const LINKS=[];RAFT.forEach((a,i)=>RAFT.forEach((b,j)=>{if(j>i&&Math.hypot(a[0]-b[0],a[1]-b[1])<2)LINKS.push([i,j])}));
function raft(t,x,y,r,o={}){const n=o.n??13,sk=o.skip??-1,pk=i=>back(clamp(n-i)),jit=o.jit||0,P=RAFT.map((p,i)=>[p[0]*r+jit*r*.09*Math.sin(t*13+i*2.1),p[1]*r+jit*r*.09*Math.cos(t*11+i*1.7)]);at(x,y,o.s??1,o.rot||0,()=>{
  for(const[i,j]of LINKS){if(i===sk||j===sk)continue;const k=Math.min(pk(i),pk(j));if(k>0)line([P[i],P[j]],C.pinkDD,r*.6*k)}
  P.forEach((p,i)=>{if(i===sk)return;const k=pk(i);if(k<=0)return;const c=o.col?.(i);cell(t,p[0],p[1],r*.94,{nuc:1,s:k,ph:i*1.3+1,col:c||C.pink,rim:c?(RIM[c]||'#D8922A'):C.pinkD,glow:o.lit===i,closed:o.closed,ly:o.ly})})})}
function egre(t,x,y,rx,ry,a,w=8){alpha(a,()=>at(x,y,1,0,()=>{smooth(blobPts(rx,ry,t,1.4));g.fillStyle='rgba(235,248,255,.07)';g.fill();g.save();g.setLineDash([w*3.2,w*2.5]);g.lineDashOffset=-t*14;stroke(WHITE,w);g.restore();for(const s of[-1,1]){circ(s*rx*.2,-ry*.66,rx*.055);stroke(WHITE,w*.7)}}))}
function mito(x,y,s,rot=0){if(s<=.01)return;at(x,y,s,rot,()=>{rr(-46,-24,92,48,24,C.orange);stroke('#CF5530',5);g.beginPath();for(let i=0;i<=8;i++)g.lineTo(-30+i*7.5,i%2?-9:9);stroke('#FFD9C4',4)})}
// ================= this film's cast =================
const AS='#B8F27A',FREE=[C.sky,C.mint,C.lilac,C.gold,C.orange,'#B8F27A'];
function rock(t){const q=g.createLinearGradient(0,0,0,H);q.addColorStop(0,'#2A3643');q.addColorStop(1,'#10161D');g.fillStyle=q;g.fillRect(0,0,W,H);const r=rng(4);
  for(let i=0;i<9;i++){const y=60+i*120+r()*40;g.beginPath();for(let x=0;x<=W;x+=60)g.lineTo(x,y+10*Math.sin(x/300+i*2));stroke('rgba(255,255,255,.05)',3+r()*4)}for(let i=0;i<140;i++)circ(r()*W,r()*H,1+r()*2.5,'rgba(255,255,255,.07)')}
function fossil(x,y,s,o={}){if(s<=.01)return;const r=rng((o.seed||1)*13),n=28,P=[],lob=3+Math.floor(r()*4),ph=r()*TAU,el=o.el||1;for(let i=0;i<n;i++){const a=i/n*TAU,k=1+.13*Math.sin(lob*a+ph)+.05*Math.sin(7*a+ph*2);P.push([Math.cos(a)*90*el*k,Math.sin(a)*62*k])}
  at(x,y,s,o.rot||0,()=>{if(o.glow)glow(0,0,170*el,'#E7BE55',o.glow);smooth(P);g.fillStyle=o.col||'#B48E45';g.fill();stroke(o.rim||'#6E5320',7/Math.sqrt(s));
    for(let i=0;i<lob*2;i++){const a=i/(lob*2)*TAU+ph;line([[Math.cos(a)*24*el,Math.sin(a)*16],[Math.cos(a)*70*el,Math.sin(a)*48]],'rgba(110,83,32,.45)',3/Math.sqrt(s))}ell(0,0,26*el,18,'#CDAA5C');o.fn&&o.fn()})}
function asDot(x,y,r,a=1,lab){alpha(a,()=>{glow(x,y,r*3.2,AS,.7);circ(x,y,r,AS);stroke('#5E9E2E',r*.22);if(lab)text('As',x,y+1,r*.95,'#2F5A12',800)})}
function padlock(x,y,s){if(s<=.01)return;at(x,y,s,0,()=>{g.beginPath();g.arc(0,-12,15,Math.PI,TAU);stroke('#F4F8FA',7);rr(-22,-12,44,36,8,C.gold);stroke('#D8922A',4);circ(0,4,5,C.navy)})}
function spike(x,y,ang,L,k=1){if(k<=0)return;at(x,y,1,ang,()=>{g.beginPath();g.moveTo(0,-13);g.lineTo(L*k,0);g.lineTo(0,13);g.closePath();g.fillStyle=AS;g.fill();stroke('#5E9E2E',4)})}
const tumor=(t,x,y,rx,ry,o={})=>mass(t,x,y,rx,ry,o);
const ringB=(t,X,Y,rx,ry,n,k,o={})=>{for(let i=0;i<n;i++){const ki=ease(clamp(k*2-i*(1/n)));if(ki<=0)continue;const a=i/n*TAU+.3,far=1+(1-ki)*.9,x=X+Math.cos(a)*rx*far,y=Y+Math.sin(a)*ry*far;alpha(ki,()=>bact(t,x,y,o.s||.7,CREWC[i%7],{flip:Math.cos(a)>0,ph:i,tool:o.tools?CREWT[i%7]:null,work:o.work||0,hat:o.hat&&i%3===0}))}};

function dna(x0,y,len,t,o={}){const L=len*(o.k??1),n=Math.floor(L/22),amp=o.amp||20,ph=i=>i*.55-t*(o.sp??1.5);if(n<1)return;
  for(let i=0;i<=n;i++){const x=x0+i*22;line([[x,y+amp*Math.sin(ph(i))],[x,y-amp*Math.sin(ph(i))]],'rgba(244,248,250,.45)',3)}
  const run=(a,b,c1,c2,w)=>{for(const s of[1,-1]){g.beginPath();for(let i=a;i<=b;i++)g.lineTo(x0+i*22,y+s*amp*Math.sin(ph(i)));stroke(s>0?c1:c2,w)}};run(0,n,C.sky,C.lilac,7);
  if(o.gold){const a=Math.round(o.gold[0]*len/22),b=Math.min(n,Math.round(o.gold[1]*len/22));if(b>a)run(a,b,C.gold,'#FFE27A',9)}}
const BLUE='#5BB8FF',BROM=PO[0].c,JB='#BFE9F2';
function dsea(t,d=.5,red=1){bg(t,d);if(red>0){const q=g.createLinearGradient(0,0,0,600);q.addColorStop(0,rgba(RED,.22*red));q.addColorStop(1,rgba(RED,0));g.fillStyle=q;g.fillRect(0,0,W,600)}}
const AX=[130,340,550,760,960,1170,1380,1590,1800];
function canopy(t,k=1,L=190,o={}){if(k<=0)return;AX.forEach((x,i)=>{if(o.skip===i)return;redAlga(t,x+(o.dx||0),-14,(L+28*Math.sin(i*2.3))*k,{ph:i*1.9,glow:.6})})}
function panel(x,y,r,a=1){alpha(a,()=>{circ(x,y,r,'rgba(4,23,42,.6)');g.beginPath();g.arc(x,y,r,0,TAU);stroke('rgba(244,248,250,.45)',4)})}
function beam(x,y0,y1,w0,w1,col,a){if(a<=0||y1<=y0)return;const q=g.createLinearGradient(0,y0,0,y1);q.addColorStop(0,rgba(col,.55*a));q.addColorStop(1,rgba(col,.1*a));g.beginPath();g.moveTo(x-w0,y0);g.lineTo(x+w0,y0);g.lineTo(x+w1,y1);g.lineTo(x-w1,y1);g.closePath();g.fillStyle=q;g.fill()}
function zz(t,x,y,a=1){for(let i=0;i<3;i++){const f=((t*.4+i/3)%1);text('z',x+f*50,y-f*70,26+f*26,C.ink,800,'center',a*Math.sin(f*Math.PI))}}
function rings(t,x,y,col,a=1,R=90){for(let i=0;i<3;i++){const f=((t*.6+i/3)%1);g.beginPath();g.arc(x,y,18+f*R,0,TAU);stroke(rgba(col,a*(1-f)),5)}}
function hydra(t,x,y,s,k=0){at(x,y,s,0,()=>{const h=130*(1-.5*k),c='#9FD9A0',d='#4E9E5C';for(let i=0;i<5;i++){const a=-Math.PI/2+(i-2)*.42,L=78*(1-.6*k);g.beginPath();g.moveTo(0,-h);g.quadraticCurveTo(Math.cos(a)*L*.5+8*Math.sin(t*2+i),-h+Math.sin(a)*L*.5,Math.cos(a)*L,-h+Math.sin(a)*L);stroke(d,6)}
  rr(-15,-h,30,h,15,c);stroke(d,5);ell(0,2,30,8,d);eyes(0,-h*.62,13,3.4,t,{ph:2})})}
function larva(t,x,y,s,o={}){at(x,y,s,0,()=>{ell(0,0,34,44,'#F6B48F');stroke('#C97850',5);for(let i=-4;i<=4;i++){const a=o.still?0:Math.sin(t*14+i)*8;line([[i*8,0],[i*9+a,-13]],'#FFE2CC',3)}line([[-33,0],[33,0]],'#C97850',4);eyes(0,-20,16,4,t,{ph:3,closed:o.closed})})}
function seaEye(t,x,y,s){at(x,y,s,0,()=>{g.beginPath();g.moveTo(-95,0);g.quadraticCurveTo(0,-78,95,0);g.quadraticCurveTo(0,78,-95,0);g.closePath();g.fillStyle='#F4F8FA';g.fill();stroke(C.ink,6);circ(0,0,38,'#59D99A');stroke('#2E8E63',5);circ(0,0,15,C.navy);circ(-10,-12,7,'rgba(255,255,255,.8)')})}
// ================= 1 title =================
function s_title(t){dsea(t,.5);canopy(t,1,180);rain(t,0,150,1770,230,900,14,1,.8,3);jelly(t,960,850,.95,{ph:1,ly:-.6});
  const a=pop(t,K('title',0)-.35,.6);at(W/2,440,.7+.3*a,0,()=>label(TITLE,0,0,132,C.ink,a));
  label("Leonhard's conjecture",W/2,570,64,C.gold,ramp(t,K('title',1)-.15,.5));label(BY,W/2,650,36,'#D5E6EE',ramp(t,K('title',1)+.5,.7));
}
// ================= 2 the rise =================
function s_rise(t){const s='rise';dsea(t,.5,ramp(t,SC.rise.t0+.5,3));canopy(t,ease(ramp(t,SC.rise.t0+.4,3.4)),190);
  const rk=env(t,Lt(s,1)-.2,Lt(s,2)-.3,.5,.4);if(rk>0)alpha(rk,()=>{rr(610,400,700,330,30,'#2A3643');stroke('#56687A',5);for(let i=0;i<4;i++){g.beginPath();for(let x=630;x<=1290;x+=30)g.lineTo(x,450+i*70+7*Math.sin(x/90+i*2));stroke('rgba(255,255,255,.07)',5)}
    steroid(960,530,.42*pop(t,Lt(s,1,.12),.5),{});label('780 to 717 million years ago',960,680,44,C.ink,ramp(t,Lt(s,1,.6),.4))});
  const ap=ramp(t,Lt(s,2)-.1,1.6);if(ap>0){AX.forEach((x,i)=>{if(i%2)return;apoth(t,x+80,170+16*Math.sin(i),.6*pop(ap,i*.08,.5),{ph:i,flask:PO[(i/2|0)%4].c,flip:i%4===2})});rain(t,0,150,1770,240,900,16,1,ramp(t,Lt(s,2,.3),2),3);rain(t,1,150,1770,240,900,9,1,ramp(t,Lt(s,2,.5),2),5)}
  label('the Apothecary',960,340,76,REDL,env(t,Lt(s,2,.72),Lt(s,3)-.2,.35,.4));
  const an=Lt(s,3,.15);[[250,0],[520,1],[1090,2],[1400,3],[1660,4]].forEach(([x,k],i)=>walker(t,x,880,1.1*pop(t,an+i*.18,.45),k,{ph:i}));jelly(t,800,760,.85*pop(t,an+.3,.45),{ph:2,ly:-.6});
  const b=pop(t,Lt(s,4,.4),.5);at(960,520,.8+.2*b,0,()=>label('the Red Dread',0,0,120,REDL,clamp(b)));
}
// ================= 3 two blows =================
function s_blows(t){const s='blows';dsea(t,.5);canopy(t,1,190,{skip:4});redAlga(t,960,-14,360,{ph:1,glow:.8});
  const hv=ramp(t,Lt(s,4,.25),2.5);rain(t,0,300,1620,240,900,14,1,.7,3);rain(t,2,500,1420,300,900,26,1.15,hv,8);rain(t,3,500,1420,300,900,18,1.1,hv,9);
  for(let i=0;i<7;i++)crumb(i%3,620+i*110,300+18*Math.sin(t+i*2),.9,i,env(t,Lt(s,0,.3),Lt(s,3),.5,.5));
  const r1=ease(ramp(t,Lt(s,0,.35),3.5)),r2=ease(ramp(t,Lt(s,3,.45),.9)),hit=Lt(s,3,.45)+.85,th=t>Lt(s,4,.25)?1:0,dead=ramp(t,Lt(s,4,.6),2.4);
  const jy=lerp(lerp(880,640,r1),432,r2)+90*dead+(t>hit&&t<hit+.5?26*Math.sin((t-hit)*20):0),jx=960+th*(1-dead)*16*Math.sin(t*31);
  jelly(t,jx,jy,1.15,{ph:1,ly:-.6,col:mix('#9CC8F0',GREY,dead),closed:dead>.5,rot:th*(1-dead)*.25*Math.sin(t*23),a:.9-.35*dead});
  const fl=env(t,hit,hit+.45,.08,.3);if(fl>0)glow(960,372,240,'#FFFFFF',.9*fl);
  label('first blow: contact',1480,400,50,C.ink,ramp(t,hit,.3));label('second blow: it keeps moving',1480,520,42,C.orange,ramp(t,Lt(s,4,.3),.3));
  const pa=1-ramp(t,Lt(s,3)-.4,.5),p1=ramp(t,Lt(s,1)-.1,.5)*pa,p2=ramp(t,Lt(s,2)-.1,.5)*pa;
  if(p1>0){panel(340,610,190,p1);alpha(p1,()=>{coral(t,330,750,.4,{});const tc=ramp(t,Lt(s,1,.45),1);at(430,560,1,.45+.1*Math.sin(t),()=>{ell(0,0,26,118,'#5DBB6A');stroke('#2F8A44',5)});circ(388,640,30*tc,'rgba(255,255,255,.9)');label('dies where it is touched',340,850,40,C.ink,1)})}
  if(p2>0){panel(1580,610,190,p2);alpha(p2,()=>{redAlga(t,1580,440,170,{ph:3,glow:0});const fr=ramp(t,Lt(s,2,.2),1.6),n=1+Math.floor(7*ramp(t,Lt(s,2,.55),1.6));for(let i=0;i<4;i++)crumb(2,lerp(1420,1560,fr)+i*8,520+i*22,.8,i,1-fr*.6);
    for(let i=0;i<n;i++)flask(1490+(i%4)*60,680+(i>3?58:0),.8,BROM);label('eight times more',1580,850,40,C.ink,ramp(t,Lt(s,2,.6),.4))})}
}
// ================= 4 sleep =================
function s_sleep(t){const s='sleep';dsea(t,.5);const A=1-ramp(t,Lt(s,3)-.5,.5),B=ramp(t,Lt(s,3)-.3,.5);canopy(t,1,170+20*A,{skip:A>0?4:-1});rain(t,0,300,1620,240,620,12,1,.7,3);
  if(A>0)alpha(A,()=>{redAlga(t,960,-14,360,{ph:1,glow:.8});const hit=Lt(s,1,.02),stop=Lt(s,1,.3),sk=ease(ramp(t,Lt(s,1,.72),2.4)),jy=lerp(432,800,sk)+(t>hit&&t<stop?22*Math.sin((t-hit)*22):0),st=t>stop;
    const fl=env(t,hit,hit+.4,.08,.3);if(fl>0)glow(960,372,220,'#FFFFFF',.8*fl);jelly(t,960,jy,1.3,{ph:1,still:st,closed:st,ly:-.6});if(st&&sk>.9)zz(t,1040,jy-70);
    label('sleep',1420,440,110,C.ink,ramp(t,Lt(s,0,.6),.4)*(1-ramp(t,Lt(s,2)-.3,.4)));
    const bk=pop(t,Lt(s,2,.2),.5);if(bk>0){bact(t,1075,jy-95,.75*bk,C.gold,{ph:2,flip:1});label('inherited bacteria',1400,jy-110,46,C.gold,clamp(bk))}
    const me=ramp(t,Lt(s,2,.62),.4);if(me>0){rings(t,1075,jy-95,C.lilac,me,130);label('melatonin',520,jy-60,64,C.lilac,me)}});
  if(B>0)alpha(B,()=>{const X=[285,735,1185,1635],Y=480,pk=i=>pop(t,Lt(s,3+i)-.1,.5);
    X.forEach((x,i)=>{const k=pk(i);if(k<=0)return;panel(x,Y,168*k,1)});
    if(pk(0)>.5){jelly(t,285,Y+20,1.1,{still:1,closed:1,ph:1});zz(t,345,Y-50);label('a jellyfish sleeps',285,Y+225,34,C.ink,1)}
    if(pk(1)>.5){const f=(t*.35)%1,pa=f>.45;circ(660,Y-95,22,'#FFE9A8');circ(671,Y-102,20,'#0A2238');larva(t,740,Y-30+50*ease(clamp((f-.45)/.5)),1.1,{still:pa,closed:pa});rings(t,740,Y-110,C.lilac,.7,50);label('longer pauses at night',735,Y+225,34,C.ink,1)}
    if(pk(2)>.5){bact(t,1185,Y+10,1.1,C.gold,{ph:2});rings(t,1185,Y+10,C.lilac,1,120);label('bacteria make melatonin',1185,Y+225,34,C.ink,1)}
    if(pk(3)>.5){const back=ramp(t,Lt(s,6,.6),.6),f=(t*(.25+.55*back))%1;hydra(t,1635,Y+95,1.15,Math.sin(Math.min(f*3,1)*Math.PI));for(let i=0;i<4;i++)bact(t,1560+i*50,Y-110+((i*37)%30),.34*back,CREWC[i],{ph:i,bob:0});label('Hydra and its bacteria',1635,Y+225,34,C.ink,1)}});
}
// ================= 5 seeing red =================
function s_red(t){const s='red';dsea(t,.5);canopy(t,1,190);rain(t,0,300,1620,240,560,10,1,.6,3);
  const up=ease(ramp(t,SC.red.t0+.3,3)),sl=t>Lt(s,3,.6),sk=ease(ramp(t,Lt(s,3,.7),2.4)),jx=760,jy=lerp(lerp(860,600,up),830,sk);
  beam(760,225,jy-50,40,120,RED,env(t,Lt(s,3,.2),Lt(s,4,.5),.6,.8));jelly(t,jx,jy,1.2,{ph:1,ly:-.6,still:sl,closed:sl});if(sl&&sk>.9)zz(t,jx+75,jy-70);
  const ek=pop(t,Lt(s,1,.2),.5);if(ek>0){bact(t,jx+88,jy-78,.6*ek,C.mint,{ph:4,eyes:0});at(jx+100,jy-98,ek,0,()=>{circ(0,0,15,'#FFFFFF');stroke(C.ink,3);circ(2,-5,7,C.navy)})}
  label('primitive eyes',jx-10,jy-190,48,C.mint,env(t,Lt(s,1,.3),Lt(s,3,.5),.4,.4));
  const p=env(t,Lt(s,2)-.1,Lt(s,3)-.3,.5,.4);if(p>0){panel(1480,600,190,p);alpha(p,()=>{alga(t,1480,620,2.7,{ph:2});const f=ramp(t,Lt(s,2,.35),1);for(let i=-2;i<=2;i++){line([[1480+i*26,430],[1480+i*26,560]],rgba(C.gold,.8),5);if(f>0)line([[1480+i*26,560],[lerp(1480+i*26,1480,f),lerp(560,686,f)]],rgba(C.gold,.8),5)}if(f>.9)glow(1480,688,40,C.gold,.9);label('one cell, working as a lens',1480,840,40,C.ink,1)})}
  label('see red, and sleep',1380,480,68,REDL,ramp(t,Lt(s,3,.5),.4));
  const ck=ramp(t,Lt(s,4,.2),.5);if(ck>0)alpha(ck,()=>{[RED,GREY,GREY,GREY,GREY].forEach((c,i)=>{circ(1200+i*90,640,34*(i?1:pop(t,Lt(s,4,.2),.5)),c);stroke('rgba(244,248,250,.6)',4)});label('the first colour told apart',1380,740,42,C.ink,1)});
}
// ================= 6 blue =================
function s_blue(t){const s='blue',k0=ease(ramp(t,Lt(s,0,.05),7));dsea(t,.8,1-k0);canopy(t,1,190,{dx:k0*2300});rain(t,0,300,1620,240,560,10,1,.6*(1-k0),3);
  const wake=Lt(s,3,.15),bm=ramp(t,Lt(s,0,.5),wake-Lt(s,0,.5)),up=ease(ramp(t,wake+.3,2.6)),jy=lerp(810,560,up),aw=t>wake;
  beam(960,-10,lerp(0,jy+40,bm),70,190,BLUE,.9);jelly(t,960,jy,1.3,{ph:1,still:!aw,closed:!aw,ly:-.6});if(!aw)zz(t,1040,jy-70);if(aw)glow(960,jy,220,BLUE,.35);
  label('blue reaches deepest',1420,330,52,BLUE,env(t,Lt(s,0,.6),Lt(s,2)-.3,.4,.4));
  const p=env(t,Lt(s,2)-.1,Lt(s,3)-.2,.5,.4);if(p>0){panel(360,560,190,p);alpha(p,()=>{coral(t,360,700,.42,{});for(let i=0;i<5;i++){const a=-Math.PI/2+(i-2)*.5;const x=360+Math.cos(a)*105,y=600+Math.sin(a)*105;glow(x,y,34,BLUE,.6+.3*Math.sin(t*3+i));circ(x,y,9,BLUE)}label('blue-light receptors',360,800,40,C.ink,1)})}
  label('blue: wake up',1420,520,68,BLUE,ramp(t,wake,.4));
}
// ================= 7 the test =================
function s_test(t){const s='test';bg(t,.6);glow(480,-10,260,C.gold,.5);redAlga(t,480,-14,330,{ph:1,glow:.5,w:70});
  const on=ramp(t,Lt(s,1,.1),1),st=t>Lt(s,3,.25);beam(480,330,900,60,250,RED,on*.9);
  jelly(t,480,720,1.35,{ph:1,col:JB,still:st,closed:st});
  label('the light beneath a red seaweed',1000,250,44,REDL,env(t,Lt(s,1,.1),Lt(s,2)-.2,.4,.4));
  const e=env(t,Lt(s,2)-.1,Lt(s,4)-.3,.5,.4);if(e>0)alpha(e,()=>{panel(960,520,150,1);seaEye(t,960,510,.95);label('one pigment',960,720,42,C.ink,1)});
  const row=(y,k,bac,still,txt,col)=>{if(k<=0)return;alpha(k,()=>{jelly(t,1190,y,.5,{ph:y,col:JB,still,closed:still,a:1});for(let i=0;i<3;i++)bact(t,1130+i*50,y-52-((i%2)*10),.26*bac,CREWC[i],{ph:i,bob:0});text(txt,1275,y+4,40,col||C.ink,700,'left')})};
  row(450,ramp(t,Lt(s,3,.3),.4),1,1,'with its bacteria: goes still');row(590,ramp(t,Lt(s,4,.5),.4),0,0,'without them: no response');row(730,ramp(t,Lt(s,5,.3),.4),1,1,'bacteria returned: still again');
  label('still without them? the claim fails',1480,850,40,C.orange,ramp(t,Lt(s,6,.3),.4));
}
// ================= 8 the end of the Great Tumor =================
function s_tumor(t){const s='tumor';dsea(t,.5);const gr=ease(ramp(t,Lt(s,1,.1),3)),dec=ease(ramp(t,Lt(s,1,.68),3)),e=ease(ramp(t,Lt(s,1,.15),3.6)),rf=ramp(t,Lt(s,2,.2),2);
  if(rf>0)[[400,.5],[690,.62],[960,.72],[1230,.6],[1520,.52]].forEach(([x,sc],i)=>coral(t,x,900,sc,{grow:ease(clamp(rf*1.6-i*.12))}));
  if(e<1)alpha(clamp((1-e)*4),()=>tumor(t,960,700,430*(1-.8*e),190*(1-.8*e),{closed:e>.2}));
  canopy(t,1,(190+330*gr)*(1-.6*dec));
  label('the Great Tumor',960,480,72,C.pinkL,env(t,Lt(s,0,.55),Lt(s,1),.4,.4));label('the coral reef',960,420,72,C.gold,ramp(t,Lt(s,2,.6),.4));
}
// ================= 9 close =================
function s_close(t){const s='close';const dr=ramp(t,Lt(s,1,.1),1.5);dsea(t,.5,dr);canopy(t,dr,170);
  const k=i=>pop(t,Lt(s,0,[0,.22,.55][i]),.5),Y=600;
  if(k(0)>0){at(420,Y,k(0),0,()=>jelly(t,0,0,1.3,{still:1,closed:1,ph:1}));if(k(0)>.9)zz(t,500,Y-80);label('sleep',420,Y+170,56,C.ink,clamp(k(0)))}
  if(k(1)>0){glow(960,Y-10,170,RED,.6);circ(960,Y-10,78*k(1),RED);stroke(REDD,7);label('red',960,Y+170,56,REDL,clamp(k(1)))}
  if(k(2)>0){beam(1500,Y-170,Y+80,26,110,BLUE,clamp(k(2)));circ(1500,Y-170,20*k(2),BLUE);label('blue',1500,Y+170,56,BLUE,clamp(k(2)))}
  const b=pop(t,Lt(s,1,.62),.5);at(960,330,.8+.2*b,0,()=>label('the Red Dread',0,0,104,REDL,clamp(b)));
}
function s_end(t){const T=t-SC.end.t0;dsea(t,.5,.6);redAlga(t,150,-14,300,{ph:1,glow:.5});redAlga(t,1770,-14,330,{ph:3,glow:.5});jelly(t,960,830,1.1,{still:1,closed:1,ph:1});zz(t,1030,770);
  const a=pop(T,.45,.6);at(W/2,250,.8+.2*a,0,()=>label('An open call to test it.',0,0,120,C.ink,a));
  const b=pop(T,1.3,.5);alpha(clamp(b),()=>at(W/2,410,.85+.15*b,0,()=>{g.font=F(700,50);const w=g.measureText(URL_).width+110;rr(-w/2,-52,w,104,52,C.gold);text(URL_,0,3,50,C.navy,700)}));
  label(BY,W/2,535,38,'#D5E6EE',ramp(T,2.0,.7));
}
const FN={title:s_title,rise:s_rise,blows:s_blows,sleep:s_sleep,red:s_red,blue:s_blue,test:s_test,tumor:s_tumor,close:s_close,end:s_end};
const WIPE=.95;
function waveClip(f){const y=lerp(H+90,-90,f);return()=>{g.beginPath();g.moveTo(-40,H+10);for(let x=-40;x<=W+40;x+=40)g.lineTo(x,y+34*Math.sin(x/170+f*7)+16*Math.sin(x/71-f*5));g.lineTo(W+40,H+10);g.closePath()}}
function draw(t){g.setTransform(1,0,0,1,0,0);g.globalAlpha=1;
  const i=TL.scenes.findIndex((s,n)=>t<s.t1||n===TL.scenes.length-1),s=TL.scenes[i],nx=TL.scenes[i+1],pv=TL.scenes[i-1];
  const paint=n=>{g.save();FN[n](t);g.restore()};
  let a=s.name,b=null,f=0;
  if(nx&&t>nx.t0-WIPE/2){a=s.name;b=nx.name;f=ease((t-nx.t0+WIPE/2)/WIPE)}
  else if(pv&&t<s.t0+WIPE/2){a=pv.name;b=s.name;f=ease((t-s.t0+WIPE/2)/WIPE)}
  paint(a);
  if(b){g.save();waveClip(f)();g.clip();paint(b);g.restore();const wy=lerp(H+90,-90,f);g.beginPath();for(let x=-40;x<=W+40;x+=40)g.lineTo(x,wy+34*Math.sin(x/170+f*7)+16*Math.sin(x/71-f*5));stroke('rgba(210,240,248,.9)',14);
    const q=rng(7);for(let k=0;k<26;k++){const x=q()*W,yy=lerp(H+90,-90,f)+34*Math.sin(x/170+f*7)-10-q()*120*Math.sin(f*Math.PI);circ(x,yy,5+q()*13);stroke('rgba(220,245,252,.8)',4)}}
  // tag and caption for the line being spoken
  const all=TL.scenes.flatMap(z=>z.lines);
  const runs=[];for(const z of TL.scenes)z.lines.forEach((l,i)=>{const r=runs[runs.length-1];if(r&&r.tag===l.tag&&l.t0-r.t1<2.6){r.t1=l.t1;r.sc=z.t1}else runs.push({tag:l.tag,t0:i?l.t0:z.t0+.42,t1:l.t1,sc:z.t1})})
  runs.forEach((r,n)=>{const nx=runs[n+1],end=Math.min(r.sc-.05,nx&&nx.t0-r.t1<2.6?nx.t0-.08:r.t1+.9);if(r.tag)chip(r.tag,Math.min(ramp(t,r.t0-.1,.28),1-ramp(t,end-.2,.2)))});
  all.forEach((l,n)=>{const e=Math.min(l.t1+.35,(all[n+1]?.t0??1e9)-.02);if(t>=l.t0-.06&&t<e)caption(l.cap,Math.min(ramp(t,l.t0-.06,.12),1-ramp(t,e-.1,.1)))});
  const fi=ramp(t,0,.7),fo=1-ramp(t,DUR-.9,.85),k=Math.min(fi,fo);if(k<1){g.fillStyle=`rgba(2,10,18,${1-k})`;g.fillRect(0,0,W,H)}
}
