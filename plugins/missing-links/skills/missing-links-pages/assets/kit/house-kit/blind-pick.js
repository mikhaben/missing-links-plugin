/* blind-pick v1 (kit/house-kit/blind-pick.js): he picks first, then sees our pick.
   The author 3 Dec 2026 05:42Z: "If you say 'recommended' then my inclination is to, I guess, defer to you because I don't know enough...
   Also 'recommended' can be like, 'Yeah I genuinely agree.'... But I also want recommendations, right? That's the whole point."
   05:43Z, on the fix (decisions that matter: you tap first, our pick is revealed after, with why): "Whatever this fix is, I want".
   Science: default effect, anchoring, automation bias. Fix: own view first, then the advice.
   Use, after the deck is drawn: BlindPick.init({deck, slides:SLIDES})
   A slide is BLIND when s.matters===true, or s.kind==='decide' and s.matters!==false. OUR default for "matters" (his to correct):
   hard to undo, costs money, goes outside, or sets a rule. Small things keep "our pick" visible; those taps count as DEFERRED.
   Each tap container gets data-mode="blind"|"shown"; read BlindPick.outcome(slideId,pickedKey) -> 'agreed'|'differed'|'deferred'
   and store it with his tap. On a blind slide, after his tap: our pick is revealed with s.why_rec; if he differed, his "say" box opens
   with "What made you pick that? (one line)". */
/* blind-pick v2 = decision card v1.6 (the author 3 Dec 2026 07:03Z: "if I pick something that the AI didn't recommend, I should be able to
   actually go back and change it, right, and be like, 'Actually no, I prefer actually going with the AI this time.'").
   After a differing pick the reveal carries a "Go with your pick instead" button: one tap switches to our pick (it clicks our tile, so the
   page saves and rings as usual) and outcome() then returns 'switched' (picked differently, switched after the reveal). Log it as its own outcome. */
/* blind-pick v2.1 = decision card v1.8 (the author 3 Dec 2026 07:06Z, page comment on a low-stakes card that hid our pick: "Actually I don't know
   what decision I'm expected to make here. For a low-stakes thing I think "recommended" is okay to have recommended there because if it's
   low-stakes and reversible I don't really care. Let's just move forward, type of thing").
   Change: a card is BLIND only when s.matters===true. A Decide card without it shows our pick openly (outcome agreed->'deferred').
   Set matters:true only when the pick is hard to undo, costs money, goes outside, changes his goal, brand or story, or sets a standing rule. */
window.BlindPick=(function(){
  var rec={},mode={},why={},first={};
  function outcome(id,k){if(!(id in rec))return null;if(k!==rec[id])return 'differed';if(first[id]&&first[id]!==rec[id]&&first[id]!=='change')return 'switched';return mode[id]==='blind'?'agreed':'deferred'}
  function init(o){
    var css=document.createElement('style');css.textContent='.goours{all:unset;cursor:pointer;margin-top:6px;display:inline-block;font:700 13px var(--text,system-ui);padding:6px 12px;border-radius:999px;border:1.5px solid var(--ok,#3f6b4a);color:var(--ok,#3f6b4a)}.goours:focus-visible{outline:3px solid var(--seal,#c2412d);outline-offset:2px}.reveal{margin:6px 0 0;padding:8px 10px;border-radius:12px;font-size:13px;line-height:1.4;background:color-mix(in srgb,var(--ok) 10%,var(--card));border:1.5px solid var(--ok)}.reveal.diff{background:color-mix(in srgb,var(--gold) 14%,var(--card));border-color:var(--gold)}';document.head.appendChild(css);
    (o.slides||[]).forEach(function(s){
      var sec=document.getElementById('s-'+s.id);if(!sec||!s.rec)return;var tap=sec.querySelector('.tap');if(!tap)return;
      var blind=s.matters===true;/* v2.1: only cards marked matters:true hide our pick */rec[s.id]=s.rec;mode[s.id]=blind?'blind':'shown';why[s.id]=s.why_rec||'';
      tap.setAttribute('data-mode',mode[s.id]);if(!blind)return;
      var rb=tap.querySelector('button.rec');var badge=rb&&rb.querySelector('.badge');
      if(rb){rb.classList.remove('rec');rb.setAttribute('aria-label',(rb.getAttribute('aria-label')||'').replace(' (recommended)',''))}if(badge)badge.hidden=true;
      tap.addEventListener('click',function(e){var b=e.target.closest('button[data-v]');if(!b)return;if(!first[s.id])first[s.id]=b.getAttribute('data-v');
        setTimeout(function(){if(rb)rb.classList.add('rec');if(badge)badge.hidden=false;
          var k=b.getAttribute('data-v'),own=k==='change',d=k!==s.rec,r=sec.querySelector('.reveal');/* v2.2 fix (the author 3 Dec 10:02Z: tapping Write something else said Same as our pick) */if(!r){r=document.createElement('p');r.className='reveal';r.setAttribute('role','status');tap.after(r)}
          r.classList.toggle('diff',d);r.textContent=(own?'Your own words. Our pick was '+s.rec:d?'You picked differently. Our pick was '+s.rec:'Same as our pick')+(why[s.id]?': '+why[s.id]:'.');if(d&&rb){var sw=document.createElement('button');sw.type='button';sw.className='goours';sw.textContent='Go with our pick ('+s.rec+') instead';sw.onclick=function(){rb.click();sw.remove()};r.appendChild(document.createElement('br'));r.appendChild(sw)}if(!d&&first[s.id]&&first[s.id]!==s.rec&&k===s.rec){r.textContent='Switched to our pick ('+s.rec+'). Counted as switched after the reveal.'}
          if(d){var say=document.getElementById('say-'+s.id),w=document.getElementById('w-'+s.id);if(say){say.hidden=false;if(w){if(!own)w.placeholder='What made you pick that? (one line)';w.focus()}}}},60)},true);
    })}
  return {init:init,first:function(id){return first[id]},outcome:outcome,mode:function(id){return mode[id]}};
})();
