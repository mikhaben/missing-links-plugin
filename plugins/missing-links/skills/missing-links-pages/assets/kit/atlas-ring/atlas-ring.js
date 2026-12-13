/* atlas-ring v2 (4 Dec 2026; v1 2 Dec 2026). Paste inline into any Atlas artifact.
   Every tap or comment reaches Claude in seconds, and the viewer sees that it did.
   Order: (1) send to Claude as an artifact comment, which wakes the session that published the page;
          (2) else ping a scheduled task bound to the owning thread (Claude Code Remote fire_trigger);
          (3) always keep a row in db collection "taps" as the record.
   Declare: capabilities {comments:{}, db:{}, mcp:{servers:[{server:"Claude Code Remote",tools:["fire_trigger"]}]}}
   Use:     AtlasRing.config({label:'Studio', trigger:'trig_...'});
            button.onclick = e => AtlasRing.send({kind:'comment', text:words, data:{...}, el:e.currentTarget, statusEl:someP});
   Call send() straight from the click handler (comments need a recent viewer gesture).
   CLASSIC MODE (v2, 4 Dec 2026): for a classic claude.ai project, where there is no scheduled task to poke and a comment
   to Claude makes the phone app leave the page after every tap. Declare it, with no trigger:
            AtlasRing.config({label:'Studio', classic:true});
   Then every tap is kept in the page's record (db "taps", held:true) and NOTHING is sent, until the closing tap:
   send({..., close:true}) (or a kind in cfg.closeKinds) sends ONE comment to Claude carrying every kept tap.
   No comment road at the close = saved only, as before. With a trigger id set, classic is ignored: v1 behaviour exactly. */
window.AtlasRing=(function(){
  var cfg={label:'Atlas',trigger:null,classic:false,closeKinds:['approve','next-round','accept','question']},cm,mcp,db,held=[],loaded=null;
  async function use(n){try{return await claude.use(n)}catch(e){return null}}
  function visible(){return document.querySelector('section[id^="stage-"]:not([hidden])')||document.body}
  function hm(at){return new Date(at).toLocaleTimeString([],{hour:'2-digit',minute:'2-digit'})}
  function receipt(r){var t=hm(r.at);
    if(r.held)return r.saved?'Kept on this page · '+t+'. Nothing is sent yet: it all goes to Claude in one message when you tap the last card.':'Noted on this screen · '+t+' (not saved). It goes to Claude with your last tap at the end.';
    if(r.closing&&!r.told)return (r.saved?'Saved '+t+'. ':'Not sent. ')+'Claude was not reached. Say this in the chat: "'+(r.say||'')+'"';/* classic: nothing checks the record later */
    if(r.closing&&r.told)return '✓ Claude has it · '+t+(r.carried?' · with your '+r.carried+' earlier tap'+(r.carried>1?'s':''):'');
    return r.told?'✓ Claude has it · '+t:r.saved?'Saved '+t+'. Claude was not reached; it reads this at its next check.':'Not sent. Please say it in the thread.'}
  function classic(){return !!cfg.classic&&!cfg.trigger}
  function isClose(o){return !!o.close||(cfg.closeKinds||[]).indexOf(o.kind)>-1}
  function key(x){return x.at+'|'+x.kind+'|'+(x.text||'')}
  /* the kept taps since the last close that reached Claude: from the page record (survives a reload) plus this screen's unsaved ones */
  function load(){if(!loaded)loaded=(async function(){db=db===undefined?await use('db'):db;if(!db)return;
    try{var qs=await db.collection('taps').get(),rows=[],last='';
      qs.docs.forEach(function(d){var x=d.data()||{};if(x.closing&&x.told&&x.at>last)last=x.at;if(x.held)rows.push(x)});
      var seen={};held.forEach(function(x){seen[key(x)]=1});
      rows.filter(function(x){return x.at>last&&!seen[key(x)]}).forEach(function(x){held.push({kind:x.kind,text:x.text||'',at:x.at,saved:true,screen:x.screen||x.slide||'',img:x.img||''})});
      held.sort(function(a,b){return a.at<b.at?-1:a.at>b.at?1:0})}catch(e){}})();return loaded}
  function bundle(o,line){var n=held.length;if(!n)return line;
    var head=line.split('\n')[0],rest=line.slice(head.length),out=head+'\nEarlier taps on this page ('+n+', oldest first):',i;
    for(i=0;i<n;i++){var x=held[i],l='\n'+(i+1)+'. '+hm(x.at)+' '+x.kind+(x.kind==='note'&&x.screen?' on '+x.screen:'')+(x.text?': '+x.text:(x.img?': (screenshot only)':''))+(x.img?' [screenshot '+x.img+']':'');
      if((out+l).length>3700){out+='\n… and '+(n-i)+' more in the page record (db taps).';break}out+=l}
    return (out+rest).slice(0,3900)}
  async function send(o){
    var r={at:new Date().toISOString(),told:false,saved:false,via:null};
    var line=(cfg.label+' · '+o.kind+(o.text?': '+o.text:'')+(o.data?'\n'+JSON.stringify(o.data):'')).slice(0,3900);
    if(o.statusEl)o.statusEl.textContent='Sending…';
    if(classic()){load();
      if(!isClose(o)){r.held=true;var e0={kind:o.kind,text:o.text||'',at:r.at,saved:false,screen:(o.data&&(o.data.screen||o.data.slide))||'',img:(o.data&&o.data.img)||''};held.push(e0);
        db=db===undefined?await use('db'):db;
        if(db){try{await db.collection('taps').add(Object.assign({},o.data||{},{kind:o.kind,text:o.text||'',at:r.at,told:false,via:null,held:true}));r.saved=e0.saved=true}catch(e){}}
        if(o.statusEl)o.statusEl.textContent=receipt(r);
        return r}
      r.closing=true;await load();line=bundle(o,(cfg.label+' · closing · '+o.kind+(o.text?': '+o.text:'')+(o.data?'\n'+JSON.stringify(o.data):'')));}
    cm=cm===undefined?await use('comments'):cm;
    if(cm){try{if(await cm.canSendToClaude()==='available'){var an=await cm.anchorFor(o.el||visible());await cm.sendToClaude({anchor:an,text:line});r.told=true;r.via='comment'}}catch(e){r.err=e&&e.code}}
    if(!r.told&&cfg.trigger){mcp=mcp===undefined?await use('mcp'):mcp;if(mcp){try{await mcp.callTool('Claude Code Remote','fire_trigger',{trigger_id:cfg.trigger,text:line});r.told=true;r.via='trigger'}catch(e){r.err=r.err||(e&&e.code)}}}
    db=db===undefined?await use('db'):db;
    if(db){try{await db.collection('taps').add(Object.assign({kind:o.kind,text:o.text||'',at:r.at,told:r.told,via:r.via},r.closing?{closing:true,carried:held.length}:{},o.data||{}));r.saved=true}catch(e){}}
    if(r.closing){r.carried=held.length;if(r.told)held=[];else r.say=o.text||(o.kind==='approve'?'Approve':o.kind==='next-round'?'Next round, with my feedback':o.kind)}
    if(o.statusEl)o.statusEl.textContent=receipt(r);
    return r}
  return {config:function(c){for(var k in c)cfg[k]=c[k];if(classic())setTimeout(load,0)/* read kept taps early, so the closing tap sends without waiting */},send:send,receipt:receipt,held:function(){return held.slice()}};
})();
