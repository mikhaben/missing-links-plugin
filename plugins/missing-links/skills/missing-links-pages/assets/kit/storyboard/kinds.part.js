/* ---- KINDS PART (kit addition, 8 Dec 2026; the author 22:10 BKK "Execute" on: each kind designed once, cards combined into a storyboard on request) ----
   Each card kind's picked look (Card Looks, 6 Dec 19:31-19:35) as ONE reusable drawing that takes data. Lifted from the canonical card pages
   (score-card, alert-card, opportunity-card, set-up-card, you-card) with their hand-set numbers turned into fields; clash and missinglink are new.
   On a card:  vis:()=>KD.score({...})   (or full:()=>KD.clash({...}) for a wide picture). Every field is optional except the ones named first.
   Kinds the template already lays out itself need no part: decide, connect, send, review (s.review), fyi, done (stamp + proof), action/use (s.button), learn (any drawing draws on).
   build.js inlines this file into every page; compose.js combines cards from any page into one storyboard. */
const KD={
 /* SCORE · bullet graph + trend (Stephen Few). d={count,goal,label?,speed?,trend:[..weeks],next?,note?,bands?:[poor,ok,good] summing to goal or more} */
 score:d=>{const g=d.goal||10,x0=24,W=286,u=W/g,bd=d.bands||[Math.round(g*.5),Math.round(g*.3),g-Math.round(g*.5)-Math.round(g*.3)];let f=0,b=T(24,30,esc(d.count+' of '+g),.1,{z:20,c:'h',a:'start'})+(d.speed?T(124,30,esc(d.speed),.15,{z:20,c:'h',a:'start'}):'');
  bd.forEach((w,i)=>{b+=`<rect class="fill" x="${x0+f*u}" y="52" width="${w*u}" height="30" style="fill:var(--c5);fill-opacity:${[.34,.2,.09][i]||.09};--d:${.2+i*.05}s"/>`;f+=w});
  b+=`<rect class="fill" x="${x0}" y="61" width="${Math.min(d.count,g)*u}" height="12" rx="2" style="fill:var(--seal);--d:.5s"/>`+Q(`M${x0+g*u} 50 V86`,.6,'ink')+T(x0+g*u,40,'goal',.8,{z:10.5,c:'h'});
  [0,Math.round(g/2),g].forEach((v,i)=>{b+=T(x0+v*u,100,String(v),.7+i*.05,{z:10.5})});
  const tr=d.trend||[];if(tr.length>1){const mx=Math.max(...tr,g/2,1),step=Math.min(48,300/(tr.length+(d.next!=null?1:0))),px=i=>x0+i*step,py=v=>178-v*(60/mx);
   b+=Q('M'+tr.map((v,i)=>px(i).toFixed(1)+' '+py(v).toFixed(1)).join(' L'),1,'c5')+F(px(tr.length-1),py(tr[tr.length-1]),4,1.3,'sfill');
   if(d.next!=null)b+=`<path class="ink" pathLength="1" d="M${px(tr.length-1)} ${py(tr[tr.length-1])} L${px(tr.length)} ${py(d.next)}" style="stroke:var(--seal);stroke-dasharray:3 4;--d:1.4s"/>`+T(px(tr.length)+8,py(d.next)+4,esc(d.next+'?'),1.5,{z:11,c:'h',a:'start'})}
  if(d.note)b+=T(24,204,esc(d.note),1.6,{z:10.5,a:'start'});
  return svg('0 0 360 220',b,esc(d.label||(d.count+' of '+g+(d.speed?', '+d.speed:''))))},
 /* ALERT · safety sign (ANSI Z535). d={level:'CAUTION'|'WARNING'|'NOTICE', tag?, ifIgnored, toAvoid, left:n, of?:n, unit?} */
 alert:d=>{const lv=d.level||'CAUTION',col={CAUTION:'#f2c230',WARNING:'#e8792b',NOTICE:'#3b6fd4'}[lv]||'#f2c230',n=d.of||Math.max(d.left||1,3);let b=`<rect x="14" y="10" width="332" height="40" rx="6" style="fill:${col}"/>`+P('M38 42 L52 18 L66 42 Z',.1)+Q('M52 27 V35',.2,'ink')+F(52,39,1.6,.25,'ifill')+T(80,38,esc(lv),.3,{z:21,a:'start'})+T(340,36,esc(d.tag||'know now · act soon'),.35,{z:10.5,a:'end'});
  b+=B(14,50,332,112,.4,'')+T(28,78,'If ignored',.5,{z:10.5,a:'start'})+T(118,78,esc(d.ifIgnored),.55,{z:13,c:'h',a:'start'})+T(28,108,'To avoid',.6,{z:10.5,a:'start'})+T(118,108,esc(d.toAvoid),.65,{z:13,c:'h',a:'start'});
  b+=T(28,140,'Time left',.7,{z:10.5,a:'start'});const w=Math.min(56,186/n-6);for(let i=0;i<n;i++){b+=QF(118+i*(w+6),128,w,18,.8+i*.08,i<(d.left||0)?(i<(d.left||0)-1?'c4':'seal'):'rule')}
  b+=T(118+n*(w+6)+4,142,esc(d.unit||'ends'),1.2,{z:10.5,c:'h',a:'start'});
  return svg('0 0 360 178',b,esc(lv+': if ignored, '+d.ifIgnored+'; to avoid, '+d.toAvoid+'; '+(d.left||0)+' '+(d.unit||'left')))},
 /* OPPORTUNITY · effort against payoff (impact/effort matrix). d={name, sub?, quad:'quick win'|'big bet'|'filler'|'money pit'} */
 opportunity:d=>{const Qd={'quick win':[66,72],'big bet':[236,72],'filler':[66,150],'money pit':[236,150]},[x,y]=Qd[d.quad||'quick win']||Qd['quick win'];let b=B(40,22,290,170,.1,'l')+Q('M185 22 V192',.2,'rule')+Q('M40 107 H330',.2,'rule');
  b+=T(48,40,'quick win',.4,{z:10.5,a:'start'})+T(322,40,'big bet',.45,{z:10.5,a:'end'})+T(48,184,'filler',.5,{z:10.5,a:'start'})+T(322,184,'money pit',.55,{z:10.5,a:'end'})+T(40,14,'payoff ↑',.6,{z:10.5,a:'start'})+T(40,210,'effort →',.65,{z:10.5,a:'start'});
  const right=x>185;b+=QO(x,y,11,.9,'seal')+F(x,y,5,.95,'sfill')+T(right?x-18:x+18,y-2,esc(d.name),1,{z:12.5,c:'h',a:right?'end':'start'})+(d.sub?T(right?x-18:x+18,y+14,esc(d.sub),1.1,{z:10.5,a:right?'end':'start'}):'');
  return svg('0 0 360 226',b,esc('Effort against payoff: '+d.name+' sits in '+(d.quad||'quick win')+(d.sub?'; '+d.sub:'')))},
 /* SET-UP · steps and owners, a proof beside each tick. d={steps:[{t, who, why?, proof?, state:'done'|'next'|'later'}], after?} who 'only you' draws in seal */
 setup:d=>{const S=d.steps||[];let b='';S.forEach((s,i)=>{const y=26+i*44,t=.2+i*.25,st=s.state||'later',you=/you/.test(s.who||'');
   if(i<S.length-1)b+=Q(`M30 ${y+11} V${y+33}`,t+.1,'rule');
   b+=QO(30,y,10,t,st==='done'?'ok':st==='next'?'seal':'rule')+(st==='done'?TICK(30,y,t+.1,'ok'):'')+(st==='next'?F(30,y,4,t+.1,'sfill'):'');
   b+=T(48,y+4.5,esc(s.t),t+.1,{z:12,c:st==='later'?'':'h',a:'start'})+QF(178,y-10,78,20,t+.15,you?'seal':'c3')+T(217,y+4,esc(s.who||''),t+.2,{z:10,c:'h'});
   if(s.why)b+=T(262,y+4,esc(s.why),t+.25,{z:10,a:'start'});else if(s.proof)b+=T(262,y+4,esc('proof: '+s.proof),t+.25,{z:10,a:'start'})});
  const H=26+S.length*44;if(d.after)b+=Q(`M30 ${H} a10 10 0 1 1 8 -4`,1.4,'c3')+Q(`M38 ${H-10} l0 7 l-7 0`,1.5,'c3')+T(52,H,esc(d.after),1.6,{z:11,c:'h',a:'start'});
  return svg(`0 0 360 ${H+16}`,b,esc(S.length+' steps: '+S.map(s=>s.t+' ('+(s.who||'')+', '+(s.state||'later')+')').join('; ')))},
 /* YOU · trait radar (PrinciplesYou / Tuning Compass). d={traits:[[name,0-100],...] 5-12 of them, low?:50, note?} */
 you:d=>{const D=d.traits||[],cx=180,cy=112,R=78,n=D.length,lo=d.low==null?50:d.low,pt=(i,v)=>{const a=-Math.PI/2+i*2*Math.PI/n;return[cx+Math.cos(a)*R*v/100,cy+Math.sin(a)*R*v/100]};let b=QO(cx,cy,R,.05,'rule')+QO(cx,cy,R/2,.05,'rule');
  D.forEach((x,i)=>{const [a,c]=pt(i,100);b+=Q(`M${cx} ${cy} L${a.toFixed(1)} ${c.toFixed(1)}`,.1,'rule')});
  b+=`<path class="ink" pathLength="1" d="M${D.map((x,i)=>pt(i,x[1]).map(v=>v.toFixed(1)).join(' ')).join(' L')} Z" style="stroke:var(--c3);stroke-width:2.2;fill:var(--c3);fill-opacity:.18;--d:.4s"/>`;
  D.forEach((x,i)=>{const [px,py]=pt(i,x[1]),[lx,ly0]=pt(i,120),ly=ly0+(ly0<cy-55?-7:ly0>cy+55?6:0),low=x[1]<lo;b+=F(px,py,low?4.5:3,.8+i*.06,low?'sfill':'ifill')+T(lx.toFixed(1),(ly+4).toFixed(1),esc(x[0]),1+i*.06,{z:10.5,c:low?'h':'',a:Math.abs(lx-cx)<8?'middle':lx>cx?'start':'end'})});
  if(d.note)b+=F(26,226,4.5,1.8,'sfill')+T(36,230,esc(d.note),1.9,{z:10.5,a:'start'});
  return svg('0 0 360 240',b,esc('Radar of '+n+' traits: '+D.map(x=>x[0]+' '+x[1]).join(', ')))},
 /* CLASH · evidence grid (analysis of competing hypotheses, Heuer). d={q, ex:['explanation',..2-3], facts:[['fact',[true|false|null,..one per ex]],..], win:index} */
 clash:d=>{const E=d.ex||[],Fs=d.facts||[],cw=340/Math.max(E.length,1),cx=i=>10+cw*i+cw/2,RH=46;let b=T(10,20,esc(d.q||''),.05,{z:13,c:'h',a:'start'});
  /* each fact gets its own line, its marks sit under the columns below it, so no text runs under a column (8 Dec, app thread at 412px) */
  if(d.win!=null)b+=`<rect class="fill" x="${10+cw*d.win+3}" y="30" width="${cw-6}" height="${40+Fs.length*RH}" rx="8" style="fill:var(--seal);fill-opacity:.1;--d:.1s"/>`;
  E.forEach((e,i)=>{const w=String(e).split(' '),h=Math.ceil(w.length/2);b+=T(cx(i),46,esc(w.slice(0,h).join(' ')),.15+i*.05,{z:10.5,c:i===d.win?'h':''})+T(cx(i),59,esc(w.slice(h).join(' ')),.17+i*.05,{z:10.5,c:i===d.win?'h':''})});
  Fs.forEach(([f,m],r)=>{const y=86+r*RH,t=.4+r*.2;b+=T(14,y,esc(f),t,{z:10.5,a:'start'})+Q(`M10 ${y+30} H350`,t,'rule');(m||[]).forEach((v,i)=>{const x=cx(i),my=y+18;b+=v===true?TICK(x,my-2,t+.1,'ok'):v===false?Q(`M${x-5} ${my-7} L${x+5} ${my+3} M${x+5} ${my-7} L${x-5} ${my+3}`,t+.1,'seal'):T(x,my+3,'–',t+.1,{z:12})})});
  const H=86+Fs.length*RH;if(d.win!=null)b+=T(10,H+4,esc('Fits every fact: '+E[d.win]),1.2+Fs.length*.2,{z:11,c:'h',a:'start'});
  return svg(`0 0 360 ${H+16}`,b,esc((d.q||'')+' Explanations across: '+E.join(', ')+'. Facts down: '+Fs.map(f=>f[0]).join('; ')+(d.win!=null?'. Fits every fact: '+E[d.win]:'')))},
 /* wire: a card may carry kd:{...} (plain data, e.g. from JSON) instead of a drawing; wire turns it into the kind's picture. build.js calls KD.wire(SLIDES). */
 wire:S=>{(S||[]).forEach(s=>{if(s&&s.kd&&typeof KD[s.kind]==='function'&&!s.vis&&!s.full)s.full=()=>'<div class="mapbox">'+KD[s.kind](s.kd)+RP+'</div>'});return S},
 missinglink:d=>{const K6=['knowledge','connection','awareness','capability','execution','feedback'],ki=K6.indexOf(d.kind);let b=QF(8,30,108,64,.1,'c3')+T(62,22,'what you have',.12,{z:10});
  const wr=(x,y,s,t,o)=>{const w=String(s).split(' '),h=Math.ceil(w.length/2);return T(x,y,esc(w.slice(0,h).join(' ')),t,o)+T(x,y+15,esc(w.slice(h).join(' ')),t+.02,o)};
  b+=wr(62,58,d.have,.2,{z:11,c:'h'})+QF(244,30,108,64,.3,'c6')+T(298,22,'your goal',.32,{z:10})+wr(298,58,d.goal,.4,{z:11,c:'h'});
  b+=`<ellipse class="ink" pathLength="1" cx="140" cy="62" rx="16" ry="9" style="stroke:var(--ink);stroke-width:3;--d:.5s"/>`+`<ellipse class="ink" pathLength="1" cx="220" cy="62" rx="16" ry="9" style="stroke:var(--ink);stroke-width:3;--d:.55s"/>`;
  b+=Q('M162 56 C168 50 174 50 176 56',.7,'seal')+Q('M184 68 C186 74 192 74 198 68',.75,'seal')+Q('M172 44 l-4 -7 M180 42 v-8 M188 44 l4 -7',.85,'seal');
  b+=T(180,112,esc(d.link),.9,{z:13,c:'h'});
  K6.forEach((k,i)=>{const x=8+(i%3)*116,y=126+Math.floor(i/3)*30,on=i===ki,t=1+i*.05;b+=on?QF(x,y,110,24,t,'seal'):B(x,y,110,24,t,'l');b+=T(x+55,y+16,k,t+.05,{z:10.5,c:on?'h':''})});
  if(d.doneWhen)b+=T(8,206,esc('Closed when: '+d.doneWhen),1.4,{z:10.5,a:'start'});if(d.by)b+=T(8,224,esc(d.by),1.5,{z:10.5,a:'start'});
  return svg(`0 0 360 ${d.by?236:d.doneWhen?218:206}`,b,esc('You have '+d.have+'; your goal is '+d.goal+'; the missing link is '+d.link+', a '+(d.kind||'')+' link'+(d.doneWhen?'; closed when '+d.doneWhen:'')))}
};
