// Sound cues, taken from the same narration cues that drive the pictures. -> sfx.json
import fs from'fs';import vm from'vm';const D=new URL('.',import.meta.url).pathname;
const src=['lib.js','cast.js','scenes.js'].map(f=>fs.readFileSync(D+f,'utf8').replace("'use strict';",'')).join('\n');
const ctx={Math,console,out:null,tl:JSON.parse(fs.readFileSync(D+'timeline.json'))};vm.createContext(ctx);
vm.runInContext(src+`
setTL(tl);const E=[],a=(t,k,v=1,p=0,n=0)=>E.push({t:+t.toFixed(3),k,v,p,n});            // time, kind, volume, pan, pitch step
TL.scenes.slice(1).forEach(s=>a(s.t0-.5,'wave',1));
const big=(t,p=0)=>{a(t,'pop',1,p,3);a(t+.08,'bloom',.6,p)},many=(t0,n,dt,k,v=.4)=>{for(let i=0;i<n;i++)a(t0+i*dt,k,v,Math.sin(i*2.3)*.7,i%6)};
{a(K('title',0)-.35,'pop',1);a(K('title',1)-.1,'plink',.6,0,2);[.8,1.4,2.0].forEach((t,i)=>a(t,'bubble',.5,.6,i))}
{const s='rise';a(SC.rise.t0+.4,'grow',.9);a(SC.rise.t0+1,'sub',.6);a(Lt(s,1)-.2,'thud',.7);a(Lt(s,1,.12),'pop',.6);a(Lt(s,1,.6),'plink',.5,0,2);many(Lt(s,2)-.1,5,.13,'pop',.55);many(Lt(s,2,.3),10,.35,'drip',.35);a(Lt(s,2,.72),'plink',.6,0,1);many(Lt(s,3,.15),6,.18,'plop',.5);a(Lt(s,4,.4),'sub',.9);big(Lt(s,4,.4))}
{const s='blows';a(Lt(s,0,.35),'swish',.6);many(Lt(s,0,.4),6,.5,'bubble',.35);a(Lt(s,1)-.1,'pop',.7,-.6);a(Lt(s,1,.45),'fall',.5,-.6,3);a(Lt(s,2)-.1,'pop',.7,.6);many(Lt(s,2,.55),7,.22,'tink',.5);a(Lt(s,3,.45),'swish',.7);const h=Lt(s,3,.45)+.85;a(h,'thud',1);a(h+.05,'ding',.5);a(Lt(s,4,.25),'sub',1);many(Lt(s,4,.25),14,.16,'knock',.45);many(Lt(s,4,.4),10,.25,'drip',.5);a(Lt(s,4,.6)+1.2,'fall',.9,0,1)}
{const s='sleep';a(Lt(s,0,.6),'bloom',.7);a(Lt(s,1,.02),'thud',.9);a(Lt(s,1,.3),'tick',.9);a(Lt(s,1,.72),'fall',.7,0,2);a(Lt(s,1,.72)+2.3,'plop',.5);a(Lt(s,2,.2),'pop',.7,.2);many(Lt(s,2,.62),4,.5,'plink',.45);[3,4,5,6].forEach((i,k)=>{a(Lt(s,i)-.1,'pop',.7,(k-1.5)*.5,k);a(Lt(s,i,.4),'plink',.45,(k-1.5)*.5,k*2)});many(Lt(s,6,.6),4,.4,'squeak',.35)}
{const s='red';a(SC.red.t0+.3,'swish',.6);a(Lt(s,1,.2),'pop',.7,-.2,4);a(Lt(s,1,.75),'wobble',.4);a(Lt(s,2)-.1,'pop',.7,.5);a(Lt(s,2,.35),'grow',.5,.5);a(Lt(s,2,.35)+1,'ding',.6,.5);a(Lt(s,3,.2),'sub',.8);a(Lt(s,3,.5),'plink',.6,.3,0);a(Lt(s,3,.6),'tick',.8);a(Lt(s,3,.7),'fall',.6,-.2,2);a(Lt(s,4,.2),'pop',.8,.3,1);a(Lt(s,4,.6),'plink',.5,.3,3)}
{const s='blue';a(Lt(s,0,.05),'swish',.8);a(Lt(s,0,.5),'grow',.7);a(Lt(s,0,.6),'plink',.6,.4,5);many(Lt(s,1),4,.9,'bubble',.3);a(Lt(s,2)-.1,'pop',.7,-.6);many(Lt(s,2,.3),5,.2,'tink',.4);const w=Lt(s,3,.15);a(w,'ding',.9);a(w+.1,'bloom',.9);a(w+.4,'grow',.7);many(w+.6,5,.4,'bubble',.4)}
{const s='test';a(Lt(s,0,.2),'knock',.7);a(Lt(s,0,.2)+.12,'knock',.6,0,1);a(Lt(s,1,.1),'tick',.9,-.5);a(Lt(s,1,.1)+.1,'sub',.6,-.5);a(Lt(s,2)-.1,'pop',.7);a(Lt(s,2,.5),'plink',.5,0,2);a(Lt(s,3,.25),'tick',.8,-.5);a(Lt(s,3,.3),'plink',.6,.5,4);a(Lt(s,4,.5),'plink',.6,.5,2);a(Lt(s,5,.3),'plink',.6,.5,4);a(Lt(s,5,.3)+.3,'ding',.5,.5);a(Lt(s,6,.3),'wobble',.6,.4)}
{const s='tumor';a(Lt(s,0,.55),'plink',.6,0,2);a(Lt(s,1,.1),'grow',1);a(Lt(s,1,.1),'sub',.9);many(Lt(s,1,.15),12,.3,'knock',.4);a(Lt(s,1,.68),'fall',.8,0,1);many(Lt(s,2,.2),5,.25,'pop',.5);a(Lt(s,2,.6),'bloom',.8)}
{const s='close';[0,.22,.55].forEach((f,i)=>{a(Lt(s,0,f),'pop',.8,(i-1)*.6,i*2);a(Lt(s,0,f)+.15,'plink',.5,(i-1)*.6,i*2)});a(Lt(s,1,.1),'grow',.6);big(Lt(s,1,.62))}
{const s=SC.end.t0;a(s+.45,'pop',.8,0,0);a(s+1.3,'plink',.8,0,4);a(s+1.35,'bloom',.6);a(s+.8,'bubble',.5,.6,1)}
out=E.sort((x,y)=>x.t-y.t)`,ctx);
fs.writeFileSync(D+'sfx.json',JSON.stringify({events:ctx.out,scenes:ctx.tl.scenes.map(s=>[s.name,s.t0,s.t1])}));console.log(ctx.out.length,'sound cues');
