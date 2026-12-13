/* ---- voice (kit/storyboard/voice.js, 3 Dec 2026). The author 09:19Z: "At least I should be able to hear the things in voice, right? Right now there's no voiceover in any of the cards".
   Every card can be heard. One speaker in the top bar: tap it once and the card you are on is read aloud, then each card as you arrive; tap again for quiet.
   Where the platform draws its own sound button (Claude phone apps, Safari, Firefox) we use that one instead. No Claude voice here: the device voice
   (speechSynthesis) if it has one; none at all: see v2 below; the text stays on screen, as always.
   v2 (4 Dec 2026, the author 02:27Z "I have yet to hear any voice"): the Claude phone apps give pages no Claude voice, and the Android app's
   web view has no device voice either, so v1 hid the speaker and he never saw why. Now the speaker always shows. Where nothing can speak,
   a tap says so in one line and offers the page link to open in Chrome, where the Claude voice plays.
   v3 (4 Dec 2026, the author 02:54Z on the book page: "Why is there no voice-over here in my Claude app? ... It's not a teaching voice ...
   This is a blackboard and the voice teaches while it draws"). TEACHING VOICE, inside the Claude app too:
   - a card may carry teach:[['what the teacher says', upto], ...] in DRAWING ORDER; upto = the --d time (seconds) of the last stroke that line draws.
   - a page may carry one recorded file per card (voice/<card>.mp3, published beside the page), listed in window.STORY_AUDIO; the scripts that made them are not part of this kit.
     A recording is plain audio, so it plays inside the Claude phone apps, where pages get no live voice.
   - with sound on, a card's strokes wait: each line's strokes start drawing as that line starts speaking, like a teacher at a blackboard.
   - a card with no teach lines is read from its text (below) in the same recorded voice. No recording at all: v2 behaviour.
   What is read: s.say if the card has it; else title, line, why-are-we-doing-this, the question's options and our pick (never on a blind card). */
(function(){
  const slot=document.getElementById('sndslot');if(!slot)return;
  const VOICE=(window.STORY_VOICE||{voice:'buttery',rate:1});
  const plain=h=>{const d=document.createElement('div');d.innerHTML=typeof h==='function'?'':(h||'');return d.textContent.replace(/\s+/g,' ').trim()};
  const script=s=>{if(!s)return'';if(s.say)return s.say;
    if(s.final)return 'Last card. '+plain(s.t)+' Tap the big button when you are ready.';
    const x=[plain(s.t),plain(s.why)];
    if(s.whydo&&s.whydo.why)x.push('Why are we doing this? '+plain(s.whydo.why));
    if(s.tie&&s.tie.why)x.push('Why this, here: '+plain(s.tie.why));
    if(s.dyk)x.push('Did you know? '+plain(s.dyk));
    if(s.aha&&s.aha.saw)x.push('Aha moment. '+plain(s.aha.saw));
    if(s.choices){x.push('Your options. '+s.choices.map(c=>c[0]+': '+plain(c[1])+'.').join(' ')+' Or D, your own words.');
      if(s.rec&&!s.matters)x.push('Our pick is '+s.rec+(s.why_rec?', because '+plain(s.why_rec):'')+'.')}
    return x.filter(Boolean).join(' ').slice(0,1950)};
  const idx=()=>Math.max(0,Math.min(SLIDES.length-1,Math.round(deck.scrollLeft/Math.max(1,deck.clientWidth))));
  let t=null,web=null,on=false,last=-1,own=null;
  const icon=o=>o?'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 9h4l5-4v14l-5-4H4z"/><path d="M16 8.5a5 5 0 0 1 0 7M18.5 6a8.5 8.5 0 0 1 0 12"/></svg>':'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 9h4l5-4v14l-5-4H4z"/><path d="M17 9l5 6M22 9l-5 6"/></svg>';
  function paint(){if(own){own.innerHTML=icon(on);own.setAttribute('aria-pressed',on);own.setAttribute('aria-label',on?'Sound on: tap for quiet':'Hear this card')}}
  function stop(){try{t&&t.stop()}catch(e){};try{web&&web.cancel()}catch(e){}}
  function read(i){const s=SLIDES[i];if(!s)return;last=i;const txt=script(s);if(!txt)return;
    if(t){t.speak([{text:txt,voice:VOICE.voice,rate:VOICE.rate,id:s.id,language:'en'}]).catch(e=>{if(e&&e.code==='not_granted'){on=false;slot.hidden=true}paint()});return}
    if(web){web.cancel();const u=new SpeechSynthesisUtterance(txt);u.lang='en-GB';u.rate=VOICE.rate||1;web.speak(u)}}
  let tm=null;deck.addEventListener('scroll',()=>{if(window.STORY_AUDIO)return;clearTimeout(tm);tm=setTimeout(()=>{if(on&&idx()!==last)read(idx())},350)},{passive:true});
  function noVoice(){const id='sndnote';let n=document.getElementById(id);if(n){n.hidden=!n.hidden;return}
    n=document.createElement('div');n.id=id;n.setAttribute('role','status');
    n.style.cssText='position:fixed;top:52px;left:12px;right:12px;z-index:50;max-width:420px;margin:0 auto;padding:12px 14px;border-radius:14px;background:var(--card,#fbf6ea);color:var(--ink,#1f2a44);border:1.5px solid var(--seal,#c2412d);font:14px/1.45 var(--text,system-ui);box-shadow:0 8px 24px rgba(0,0,0,.18)';
    const u=window.STORY_URL||'';
    n.innerHTML='<b>No voice in the Claude phone app.</b> The app does not let pages speak. Open this page in Chrome on your phone, then tap the speaker.'+(u?'<div style="display:flex;gap:8px;margin-top:8px;flex-wrap:wrap"><button type="button" data-cp style="all:unset;cursor:pointer;font:700 14px var(--text,system-ui);padding:8px 14px;border-radius:999px;background:var(--ink,#1f2a44);color:var(--paper,#fbf7ee)">Copy the link</button><button type="button" data-x style="all:unset;cursor:pointer;font:700 14px var(--text,system-ui);padding:8px 14px;border-radius:999px;border:1.5px solid var(--rule,#d9cfb8)">Close</button></div><input readonly value="'+u.replace(/"/g,'')+'" style="margin-top:8px;width:100%;box-sizing:border-box;font:13px var(--text,system-ui);padding:6px 8px;border:1px solid var(--rule,#d9cfb8);border-radius:8px;background:var(--paper,#fff);color:var(--ink,#1f2a44)" aria-label="Page link">':'');
    document.body.appendChild(n);
    const inp=n.querySelector('input'),cp=n.querySelector('[data-cp]'),x=n.querySelector('[data-x]');
    if(x)x.onclick=()=>{n.hidden=true};
    if(cp)cp.onclick=async()=>{let ok=false;try{await navigator.clipboard.writeText(u);ok=true}catch(e){}
      if(!ok){try{inp.select();ok=document.execCommand('copy')}catch(e){}}
      cp.textContent=ok?'Copied ✓':'Press and hold the link to copy';if(!ok)inp.select()}}
  function mutedButton(){own=document.createElement('button');own.type='button';own.className='snd';slot.appendChild(own);
    own.innerHTML=icon(false);own.setAttribute('aria-label','Voice: why there is none here');own.addEventListener('click',noVoice)}
  function ownButton(){own=document.createElement('button');own.type='button';own.className='snd';slot.appendChild(own);paint();
    own.addEventListener('click',()=>{if(!t&&(!web||!(web.getVoices()||[]).length)){noVoice();return}on=!on;paint();if(on)read(idx());else stop()})}

  /* ---- v3 teaching: recorded voice + strokes that wait on it ---- */
  const AUD=window.STORY_AUDIO||null;
  const hsh=x=>{let h=5381;for(const c of String(x))h=((h*33)^c.charCodeAt(0))>>>0;return h.toString(36)};
  const linesOf=s=>(s.teach&&s.teach.length)?s.teach.map(l=>[String(l[0]),l[1]==null?null:+l[1]]):[[script(s),null]];
  window.__storyLines=()=>SLIDES.map(s=>({id:s.id,h:hsh(linesOf(s).map(l=>l[0]).join('|')),lines:linesOf(s)}));
  /* v4 (4 Dec 03:58Z): a recording is used only while its card's words are unchanged (hash h). A card someone edits after recording, or a new card,
     falls back to the live Claude voice where the viewer has it (browsers), else it simply draws, silent. Shared copies keep their voice files. */
  const fresh=s=>{const m=AUD&&AUD[s.id];return m&&(!m.h||m.h===hsh(linesOf(s).map(l=>l[0]).join('|')))?m:null};
  //SLIDES.map(s=>({id:s.id,lines:(s.teach&&s.teach.length)?s.teach.map(l=>[String(l[0]),l[1]==null?null:+l[1]]):[[script(s),null]]}));
  if(!document.getElementById('tch-css')){const c=document.createElement('style');c.id='tch-css';
    c.textContent='.tch svg [style*="--d"]:not(.go){animation:none!important;opacity:0}.tch svg .go{animation-delay:var(--d2,0s)!important}';document.head.appendChild(c)}
  let A=null,cur=null,done=0,secT=null;
  function strokes(sec){return Array.from(sec.querySelectorAll('svg [style*="--d"]')).map(el=>{if(el.dataset.d0==null)el.dataset.d0=parseFloat(getComputedStyle(el).getPropertyValue('--d'))||0;return el})}
  function reveal(j){const m=cur;if(!m||!secT)return;const from=j?(m.upto[j-1]??-1):-1,to=(j===m.upto.length-1||m.upto[j]==null)?Infinity:m.upto[j];
    strokes(secT).forEach(el=>{const d=+el.dataset.d0;if(d>from&&d<=to){el.style.setProperty('--d2',Math.max(0,d-Math.max(0,from))*0.6+'s');el.classList.add('go')}})}
  function untouch(sec){if(!sec)return;sec.classList.remove('tch');sec.querySelectorAll('svg .go').forEach(el=>el.classList.remove('go'))}
  function teach(i){const s=SLIDES[i],m=s&&fresh(s);last=i;if(!A)return;A.pause();try{t&&t.stop()}catch(e){};untouch(secT);secT=null;cur=null;
    if(!m){if(t&&s){t.speak([{text:script(s),voice:VOICE.voice,rate:VOICE.rate,id:s.id,language:'en'}]).catch(()=>{})}return}
    const sec=document.getElementById('s-'+s.id)||deck.children[i];secT=sec;cur=m;done=0;sec.classList.add('tch');
    if(typeof play==='function')play(sec);reveal(0);done=1;A.src=m.src;A.currentTime=0;
    A.play().catch(()=>{on=false;paint();untouch(sec);if(typeof play==='function')play(sec)})}
  function audTick(){if(!cur)return;while(done<cur.starts.length&&A.currentTime>=cur.starts[done]-0.05){reveal(done);done++}}
  function audioButton(){A=new Audio();A.preload='none';A.addEventListener('timeupdate',audTick);
    A.addEventListener('ended',()=>{if(cur){while(done<cur.starts.length){reveal(done);done++}}});
    own=document.createElement('button');own.type='button';own.className='snd';slot.appendChild(own);paint();
    own.addEventListener('click',()=>{on=!on;paint();if(on)teach(idx());else{A.pause();try{t&&t.stop()}catch(e){};untouch(secT);secT=null;cur=null}});
    deck.addEventListener('scroll',()=>{clearTimeout(tm);tm=setTimeout(()=>{if(on&&idx()!==last)teach(idx())},350)},{passive:true});
    document.addEventListener('click',e=>{if(on&&e.target.closest('[data-replay]'))setTimeout(()=>teach(idx()),0)})}
  (async()=>{
    try{t=await (window.claude&&claude.use?claude.use('tts'):null)}catch(e){t=null}
    if(AUD){audioButton();return}
    if(t){let drawn=false;try{drawn=await (t.soundButton?t.soundButton(slot):false)}catch(e){drawn=false}
      if(drawn){t.onSound(({on:o})=>{on=o;if(o)read(idx());else stop()});return}
      try{t.onState(({state})=>{})}catch(e){}
      ownButton();return}
    if(window.speechSynthesis&&window.SpeechSynthesisUtterance){web=window.speechSynthesis;ownButton();return}
    mutedButton()})();
})();
