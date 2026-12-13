/* atlas-fit v1 (kit/atlas-fit/atlas-fit.js): every page fits every screen, folded phone first.
   The author 3 Dec 2026 (on his phone): "when I open the Samsung Fold 8, everything breaks"; he wants the
   "Same decision card but now you have more real estate". (Working name "power pages" only: not a title; Microsoft sells Power Pages.)
   Bands by the width the page has, never by device name:
     narrow  < 600px  : one card per screen (the base, no media query)
     middle >= 600px  : open Fold / small tablet: two panes, card + buttons on one side, its picture on the other
     wide   >= 1024px : laptop: same two panes at a reading width, centred
   Resizing (opening or closing the Fold) keeps him on the same card by INDEX, not by pixel offset.
   Use after the deck is drawn: AtlasFit.init({deck, slides:SLIDES}). Works with the kit slide shape: .slide > .in.two > (.phw picture) + (.side card).
   v2 MORE ROOM, MORE INFORMATION. The author 3 Dec 2026 06:02Z (first real open-Fold view, chat left + page right, with an expand button):
   "Opened up there's more information opened up than there is closed because of the real estate. The amount of information that is being
   conveyed to you is dependent on the real estate that is available, not just the same information jammed into multiple surface areas."
   Tiers by the width the PAGE has (the half pane beside chat is narrow; expanded is wide):
     tier 1 (<600)  : the card alone.
     tier 2 (>=600) : + elements with class "tier2" (per card kind, our default: DECIDE what changes with each answer; LEARN the longer why and
                      its source; USE the steps; DONE what it changed; FYI nothing), and the picture beside the card.
     tier 3 (>=1024): + elements with class "tier3", and a card list down the side (built from slides[].t; tap to jump; current marked).
   Blind picks: never put our pick or its why in tier2/3 on a blind slide before he taps.
   Dots never wrap to a second row: they shrink, then scroll. */
window.AtlasFit=(function(){
  var deck,idx=0,tm,lastW=0;
  var CSS='html,body{max-width:100%;overflow-x:clip}'
   +'.slide,.slide .in,.slide .in>*,.side,.phw,.tap,.tap>*{min-width:0}.slide{grid-template-columns:minmax(0,1fr)}.slide .in{box-sizing:border-box}.app{grid-template-columns:minmax(0,1fr)}.bar,.bar>*{min-width:0}'
   +'.slide img,.slide svg{max-width:100%;height:auto}'
   +'.tier2,.tier3,.fit-list{display:none}.dots{flex-wrap:nowrap!important;overflow-x:auto;scrollbar-width:none;min-width:0}.dots::-webkit-scrollbar{display:none}.dots button{flex:0 0 auto}'
   +'@media (min-width:600px){.tier2{display:block}}'
   +'@media (min-width:1024px){.tier3{display:block}.fit-list{display:block;position:fixed;left:0;top:64px;bottom:0;width:220px;overflow:auto;padding:8px 10px;border-right:1px solid var(--rule);background:var(--paper)}'
   +'.fit-list button{display:block;width:100%;text-align:left;padding:6px 8px;margin:0 0 2px;border:0;border-radius:8px;background:none;font:13px/1.3 var(--text,system-ui);color:var(--ink2);cursor:pointer}.fit-list button[aria-current=true]{background:color-mix(in srgb,var(--ink) 8%,transparent);color:var(--ink);font-weight:700}'
   +'body.has-fit-list .slide{box-sizing:border-box;padding-left:232px}body.has-fit-list .slide .in{max-width:min(1200px,100%)}}'
   +'@media (min-width:600px){.slide .in:has(> .side){grid-template-columns:minmax(0,1.15fr) minmax(0,1fr);column-gap:clamp(16px,2.8vw,36px);max-width:1200px;margin-inline:auto;align-items:start}'
   +'.slide .in:has(> .side)>:not(.side):not(.mapbox):not(.phw){grid-column:1/-1}'
   +'.slide .in:has(> .side)>.mapbox,.slide .in:has(> .side)>.phw{grid-column:1;position:sticky;top:8px}.slide .in:has(> .side)>.side{grid-column:2}'
   +'.slide .mapbox svg,.slide .phw svg{max-height:68dvh}.slide .in:not(:has(> .side)){max-width:760px;margin-inline:auto}'
   +'.tap.picks{grid-template-columns:repeat(2,minmax(0,1fr))}}'
   +'@media (min-width:1024px){.slide .in{padding-inline:clamp(16px,3vw,40px)}.slide h2{font-size:clamp(22px,2.2vw,30px)}}';
  function cur(){return Math.round(deck.scrollLeft/Math.max(1,deck.clientWidth))}
  function settle(){clearTimeout(tm);tm=setTimeout(function(){idx=cur();mark()},120)}
  var list;function mark(){if(list)[].forEach.call(list.children,function(b,i){b.setAttribute('aria-current',i===idx)})}
  function keep(){var w=deck.clientWidth;if(!w||w===lastW)return;lastW=w;
    var t=deck.children[idx];if(!t)return;var sb=deck.style.scrollBehavior;deck.style.scrollBehavior='auto';
    deck.scrollLeft=idx*w;requestAnimationFrame(function(){deck.scrollLeft=idx*deck.clientWidth;deck.style.scrollBehavior=sb})}
  function init(o){deck=o.deck;var s=document.createElement('style');s.id='atlas-fit-css';s.textContent=CSS;document.head.appendChild(s);
    lastW=deck.clientWidth;idx=cur();deck.addEventListener('scroll',settle,{passive:true});
    if(window.ResizeObserver)new ResizeObserver(keep).observe(deck);addEventListener('resize',keep);
    if(o.slides&&o.slides.length>3){list=document.createElement('nav');list.className='fit-list';list.setAttribute('aria-label','All cards');
      list.innerHTML=o.slides.map(function(x,i){return '<button data-i="'+i+'">'+(i+1)+'. '+String(x.t||x.id).replace(/<[^>]*>/g,'').slice(0,60)+'</button>'}).join('');
      list.addEventListener('click',function(e){var b=e.target.closest('button[data-i]');if(!b)return;idx=+b.dataset.i;deck.children[idx].scrollIntoView({inline:'start',block:'nearest'});mark()});
      document.body.appendChild(list);document.body.classList.add('has-fit-list');mark()}}
  return {init:init,index:function(){return idx},tier:function(){var w=deck?deck.clientWidth:innerWidth;return innerWidth>=1024?3:innerWidth>=600?2:1}};
})();
