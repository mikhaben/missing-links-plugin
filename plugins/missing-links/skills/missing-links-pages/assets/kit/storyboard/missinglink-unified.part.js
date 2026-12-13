/* ---- MISSING LINK, UNIFIED (kit part v1, 9 Dec 2026) ----
   The author 9 Dec 09:23 BKK: "We just built a lattice discovery artefact with missing links and also an updated version of the Bayesian system.
   Can you take a look at it and then upgrade this in the next round so we have a unified missing link card?"
   One card = the lattice view + the call + the weighing. Composed from parts that already exist, nothing new to learn:
     - the picture: KD.missinglink (kinds.part.js): what you have on the left, the goal on the right, the red link and its kind of six, the done-when and the check date;
     - the voices and the weighing: Rubric.score (rubric3.part.js), which runs MLEngine v2.1 (ml-engine-v2.1.js) with his own tuning from 'atlas-rubric';
     - the evidence lines: Rubric.EV, word for word from missing-links/evidence-pack.md;
     - the sealed guess and its score: MLEngine.brierPick.
   Pick first: the chance each option works shows only after a pick (his call B, 8 Dec 13:46). No percentage on the face (his call C, 8 Dec 14:01):
   the face says it in words; the numbers sit behind "Show the working", worded "a starting guess, N of 20 checked".
   On a card:  {id, kind:'missinglink', eb, t, why, ml:{have, goal, link, by, closed? (short done-when for the picture, 48 chars), picked?, pickedAt?, done?, seal?:{forecast:{A:.55,..}}},
                gap:{kind, doneWhen}, choices:[[k,label],..], rubric:{people,you,flip}, seal:{fp,at}, sources, tie ...}
   build.js inlines this file after kinds.part.js and calls MLU.wire(SLIDES); it also fails a card with ml:{} that lacks the method (MLU.gate). */
const MLU=typeof document==='undefined'?null:(function(){
  var K6=['knowledge','connection','awareness','capability','execution','feedback'];
  var KEY='atlas-mlu';
  function keys(s){return (s.choices||[]).map(function(c){return c[0]})}
  function label(s,k){var x=(s.choices||[]).find(function(c){return c[0]===k});return x?x[1]:k}
  function picks(){try{return JSON.parse(localStorage.getItem(KEY)||'{}')||{}}catch(e){return {}}}
  function picked(s){return picks()[s.id]||(s.ml&&s.ml.picked)||null}/* a change made on this phone wins over the pick the page was built with */
  function pc(x){return Math.round(x*100)}
  function sc(s){return window.Rubric&&Rubric.score?Rubric.score(s):null}
  /* plain words for a chance, never a number on the face */
  function chanceWords(p){return p>=.7?'good chance':p>=.58?'better than even':p>.42?'about even':p>.3?'less likely':'unlikely'}
  function says(s,r){var K=keys(s),f=K.filter(function(c){return r.L[c]>0}),g=K.filter(function(c){return r.L[c]<0}),b=[];
    if(f.length)b.push('points to '+f.join(' and '));if(g.length)b.push('away from '+g.join(' and '));return b.length?b.join(', '):'picks no side here'}
  function who(r){return r.kind==='you'?'You':r.kind==='x'?'Your note':String(r.who).split(' ').pop()}
  function ev(k){var E=window.Rubric&&Rubric.EV;return E&&E[k]?'<p class="mlu-ev">'+esc(E[k][0])+' <small>('+esc(E[k][1])+')</small></p>':''}
  function rec(W,i){var v=W.voices[i];return v&&v.real?v.real+' checked':'no checked calls yet'}
  /* the face: the call, the voices in words, then (after a pick) the chance each option works in words, the sealed guess opened */
  function html(s){var M=s.ml||{},g=s.gap||{},K=keys(s),S=sc(s),pk=picked(s);
    var pic='<div class="mapbox mlu-pic">'+KD.missinglink({have:M.have,goal:M.goal,link:M.link,kind:g.kind,doneWhen:M.closed||g.doneWhen,by:M.by})+RP+'</div>';
    var call=pk?'<p class="mlu-pk"><b>You picked '+esc(pk)+'</b> '+esc(label(s,pk))+(M.pickedAt?'<small> · '+esc(M.pickedAt)+'</small>':'')+'</p>'+(M.done?'<p class="mlu-done">'+esc(M.done)+'</p>':'')
      :(window.MLC&&MLC(s)?'<p class="mlu-pq">Pick under Your choice, at the top. The chance each option works shows after your pick.</p>':'<p class="mlu-pq">Pick first. The chance each option works shows after your pick.</p><div class="mlu-ch">'+K.map(function(k){return '<button type="button" data-mlu="'+s.id+'|'+k+'"><b>'+k+'</b> '+esc(label(s,k))+'</button>'}).join('')+'</div>');
    var voices='',chance='',seal='',work='';
    if(S){var RF=window.Rubric&&Rubric.rowFace;
      /* EACH VOICE SHOWS ITS PRINCIPLE, AND YOU TUNE IT (the author 9 Dec 11:16: "you see the people but you don't see their actual principle", and where is the old thumbs tuning):
         the face is rubric3's own row (name, where it points, the line word for word, 👍 count more / 👎 count less) plus its words box. Same voices, same engine v2.1. */
      voices='<div class="mlu-vs">'+S.rows.map(function(r,i){return RF?RF(s,r).replace(/<\/div>$/,'<small class="mlu-rec">'+esc(rec(S.W,i))+'</small></div>'):'<div class="rv3"><div class="rv3h"><b>'+esc(r.kind==='p'?r.who:who(r))+'</b><span class="rv3s">'+says(s,r)+'</span></div><p class="rv3l">'+esc(r.line||'')+'</p><small>'+esc(rec(S.W,i))+'</small></div>'}).join('')+'</div>'
        +(Rubric.talkHTML?'<div class="mlu-talk">'+Rubric.talkHTML(s)+'</div>':'')+'<p class="mlu-n">👍 counts a voice more on this call, 👎 counts it less. Or say it in words in the box. The weighing redoes itself at once; it changes the lean, never your pick.</p>'+'<div id="rub-'+s.id+'" class="mlu-save"><div class="rub-b"><button type="button" class="rub-sv" data-rsave="'+s.id+'">Save my voices</button><button type="button" class="rub-rs" data-rreset="'+s.id+'">Back to how they started</button></div><p class="rub-st" role="status"></p></div>';
      if(pk){var srt=K.slice().sort(function(a,b){return S.ws[b]-S.ws[a]});
        chance='<p class="mlu-h">Chance each option works by its check date</p><div class="mlu-wk">'+srt.map(function(k){return '<p class="'+(k===pk?'on':'')+'"><b>'+k+'</b> '+chanceWords(S.ws[k])+(k===pk?' <small>your pick</small>':'')+'</p>'}).join('')+'</div>';
        var sl=M.seal&&M.seal.forecast;if(sl&&s.seal){var top=K.slice().sort(function(a,b){return (sl[b]||0)-(sl[a]||0)})[0];
          seal='<p class="mlu-sl">My sealed guess named '+esc(top)+' first; you picked '+esc(pk)+'.'+(top===pk?' It held.':' It missed.')+'</p>'}}
      work=working(s,S,pk)}
    var lean=pk&&S&&Rubric.leanLine?'<p class="mlu-lean">'+esc(Rubric.leanLine(s,S))+'</p>':'';
    return pic+'<div class="mlu" id="mlu-'+s.id+'"><p class="mlu-h">The call · '+esc((g.kind||'').toUpperCase())+' LINK</p>'+call+'<p class="mlu-h">Your voices <small>their rule, word for word; yours to tune</small></p>'+voices+lean+chance+seal
      +'<details class="rub-more mlu-more"><summary>Show the working</summary><div class="mlu-lt">'+work+'</div></details></div>'}
  /* behind the tap: the engine's numbers, the walk, the sealed guess and its score */
  function working(s,S,pk){var K=keys(s),M=s.ml||{},W=S.W,E=window.MLEngine,g=E.pickGuess(S.ws,K),sl=M.seal&&M.seal.forecast,n=M.checked||0;
    var per=S.rows.map(function(r,i){var v=W.voices[i];return '<tr><td>'+esc(who(r))+'</td><td>'+['Not here','Some','Close'][r.b]+', starts '+Math.round(E.CFG.LEVEL_MEAN[r.b]*10)+' in 10</td><td>'+(v.real?v.real+' checked':'none checked')+'</td><td>×'+v.f.toFixed(2)+'</td></tr>'}).join('');
    var ch=K.map(function(k){return '<tr'+(k===pk?' class="on"':'')+'><td>'+k+'</td><td>'+esc(label(s,k))+'</td><td>'+pc(S.ws[k])+'%</td><td>'+pc(g[k])+'%</td>'+(sl?'<td>'+(sl[k]!=null?pc(sl[k])+'%':'–')+'</td>':'')+'</tr>'}).join('');
    var bE=pk?E.brierPick(g,pk):null,bS=pk&&sl?E.brierPick(sl,pk):null,base=E.brierPickBase(K.length);
    return '<p class="mlu-n">Arithmetic on the voices above, not Claude’s opinion. Each option starts from an even first guess ('+pc(W.p0)+'%); each voice moves it by what its yes is worth; voices that agree count half, then a quarter. A starting guess, '+n+' of 20 checked.</p>'+ev('pick')+ev('count')+ev('agree')
      +'<table class="mlu-t"><tr><th>Voice</th><th>Level</th><th>Record</th><th>Its yes</th></tr>'+per+'</table>'
      +'<table class="mlu-t"><tr><th></th><th>Option</th><th>Works</th><th>Pick guess</th>'+(sl?'<th>Sealed</th>':'')+'</tr>'+ch+'</table>'
      +(pk?'<p class="mlu-n">Score of a guess of your pick (0 is perfect, '+base.toFixed(3)+' is guessing evenly): '+(bS!=null?'sealed guess '+(s.seal&&s.seal.fp?s.seal.fp+' ':'')+bS.toFixed(3)+'; ':'')+'engine guess '+bE.toFixed(3)+'.'+(M.sealNote?' '+esc(M.sealNote):'')+'</p>':'')
      +ev('num')+(s.rubric&&s.rubric.flip?'<p class="mlu-n"><b>What would flip it:</b> '+esc(s.rubric.flip)+'</p>':'')+'<p class="mlu-n">Engine: Missing Links weighing engine v2.1 (8 Dec). Tune the voices on any open call card.</p>'}
  function paint(s){var el=document.getElementById('s-'+s.id);if(!el)return;var box=el.querySelector('.mapbox.mlu-pic'),m=el.querySelector('.mlu');if(!box||!m)return;var op=!!(m.querySelector('.mlu-more')||{}).open,t=document.createElement('div');t.innerHTML=html(s);box.replaceWith(t.firstChild);m.replaceWith(t.lastChild);var d=el.querySelector('.mlu-more');if(d)d.open=op;
    var pk=picked(s);el.querySelectorAll('.tap.mlc button.pick').forEach(function(b){var on=b.dataset.v===pk;b.classList.toggle('mine',on);var bg=b.querySelector('.mlpk');if(on&&!bg){bg=document.createElement('span');bg.className='mlpk';bg.textContent='Your pick';(b.querySelector('.rwh')||b).appendChild(bg)}else if(!on&&bg)bg.remove()})}
  /* a tap on the Your choice rows (template MLC) is his pick too: the page's own tap record keeps it; here the chance and lean open, and a change moves the badge */
  document.addEventListener('click',function(e){var b=e.target.closest&&e.target.closest('.tap.mlc button.pick[data-s][data-v]');if(!b)return;var s=SLIDES.find(function(x){return x.id===b.dataset.s});if(!s)return;var P=picks();P[s.id]=b.dataset.v;try{localStorage.setItem(KEY,JSON.stringify(P))}catch(x){}setTimeout(function(){paint(s)},0)});
  document.addEventListener('click',function(e){var b=e.target.closest&&e.target.closest('[data-mlu]');if(!b)return;var a=b.dataset.mlu.split('|'),s=SLIDES.find(function(x){return x.id===a[0]});if(!s)return;
    var P=picks();P[a[0]]=a[1];try{localStorage.setItem(KEY,JSON.stringify(P))}catch(x){}paint(s);
    try{if(window.AtlasRing&&AtlasRing.send)AtlasRing.send({kind:'pick',text:'Slide '+a[0]+': picked '+a[1]+' ('+label(s,a[1])+')',data:{slide:a[0],pick:a[1],engine:'ml-engine v2.1'}})}catch(x){}});
  /* wire: every card with ml:{} gets the unified face */
  function wire(S){(S||[]).forEach(function(s){if(s&&s.ml&&!s.full)s.full=function(){return html(s)}});return S}
  var c=document.createElement('style');c.textContent='.slide .mlu{margin:6px 0 2px;padding:9px 10px 10px;border-radius:14px;border:1.5px solid var(--ink,#222);background:var(--card,#fffdf6);display:grid;gap:6px}'
    +'.slide .mlu-h{margin:2px 0 0;font:800 11.5px var(--text,system-ui);letter-spacing:.06em;text-transform:uppercase;color:var(--seal,#c2412d)}'
    +'.slide .mlu-pk{margin:0;font-size:15px;line-height:1.35}.slide .mlu-pk small,.slide .mlu-wk small{color:var(--ink2,#666);font-size:12px}'
    +'.slide .mlu-done,.slide .mlu-sl,.slide .mlu-pq{margin:0;font-size:13.5px;line-height:1.38}.slide .mlu-done{color:var(--ok,#3f6b4a);font-weight:700}'
    +'.slide .mlu-vs{display:grid;gap:5px}.slide .mlu-vs .rv3 small{color:var(--ink2,#666);font-size:12px}.slide .mlu-h small{font:600 10.5px var(--text,system-ui);letter-spacing:0;text-transform:none;color:var(--ink2,#666);margin-left:4px}.slide .mlu-lean{margin:0;font:400 16px/1.35 var(--display,serif)}.slide .mlu-talk{display:grid}.slide .mlu-save .rub-b{display:flex;gap:8px;flex-wrap:wrap}.slide .mlu-save .rub-b button{all:unset;cursor:pointer;font:700 13.5px var(--text,system-ui);padding:8px 13px;border-radius:999px}.slide .mlu-save .rub-sv{background:var(--ink,#222);color:var(--paper,#fbf7ee)}.slide .mlu-save .rub-rs{border:1.5px solid var(--rule,#d8ccb4)}.slide .mlu-save .rub-st{margin:4px 0 0;font-size:12.5px;color:var(--ink2,#666)}.slide .mlu-save .rub-st:empty{display:none}'
    +'.slide .mlu-wk{display:grid;gap:3px}.slide .mlu-wk p{margin:0;font-size:14px;padding:3px 8px;border-radius:8px;background:var(--paper,#fbf7ee)}.slide .mlu-wk p.on{outline:2px solid var(--seal,#c2412d)}'
    +'.slide .mlu-ch{display:grid;gap:6px}.slide .mlu-ch button{text-align:left;min-height:44px;padding:8px 10px;border-radius:10px;border:1.5px solid var(--ink,#222);background:var(--paper,#fbf7ee);font:600 14px var(--text,system-ui);color:var(--ink,#222)}'
    +'.slide .mlu-lt{display:grid;gap:6px}.slide .mlu-n,.slide .mlu-ev{margin:0;font-size:12.5px;line-height:1.38;color:var(--ink2,#666)}'
    +'.slide .mlu-t{width:100%;border-collapse:collapse;table-layout:fixed;font-size:12px}.slide .mlu-t td,.slide .mlu-t th{padding:3px 4px;border-bottom:1px solid var(--rule,#d8ccb4);text-align:left;vertical-align:top;overflow-wrap:anywhere}.slide .mlu-t tr.on td{font-weight:800}';
  document.head.appendChild(c);
  return {html:html,wire:wire,paint:paint,chanceWords:chanceWords};
})();
/* build-time gate (node only): a unified card carries the method, like a decide card */
if(typeof module!=='undefined')module.exports={gate:function(s,words){var f=[],M=s.ml||{},g=s.gap||{},K=(s.choices||[]).map(function(c){return c[0]});
  if(['knowledge','connection','awareness','capability','execution','feedback'].indexOf(g.kind)<0)f.push(s.id+': unified missing link needs gap.kind, one of the six');
  if(!g.doneWhen||words(g.doneWhen)<6)f.push(s.id+': unified missing link needs gap.doneWhen (6+ words)');
  if(!M.have||!M.goal||!M.link)f.push(s.id+': unified missing link needs ml.have, ml.goal and ml.link (the lattice view)');
  if(!M.by||!/\b\d{1,2} (Jan|Feb|Mar|Apr|May|Jun|Jul|Aug|Sep|Oct|Nov|Dec)\b|after |today/i.test(M.by))f.push(s.id+': unified missing link needs ml.by, the check date');
  if(String(M.closed||g.doneWhen||'').length>48)f.push(s.id+': the picture\'s "Closed when" line is over 48 characters and clips at 412px: give ml.closed, a short form of gap.doneWhen');
  if(K.length<2)f.push(s.id+': unified missing link needs choices');
  if(!s.rubric||!(s.rubric.people||[]).length)f.push(s.id+': unified missing link needs rubric voices (the weighing)');
  if(!s.seal||!/^[0-9a-f]{12,64}$/.test(String(s.seal.fp||''))||!s.seal.at)f.push(s.id+': unified missing link needs seal:{fp,at}, sealed before he sees the card');
  if(M.picked&&K.indexOf(M.picked)<0)f.push(s.id+': ml.picked must be one of the choices');
  if(M.seal&&M.seal.forecast){var t=0;for(var k in M.seal.forecast){if(K.indexOf(k)<0)f.push(s.id+': ml.seal.forecast key '+k+' is not a choice');t+=M.seal.forecast[k]}if(Math.abs(t-1)>.011)f.push(s.id+': ml.seal.forecast must sum to 1')}
  return f}};
