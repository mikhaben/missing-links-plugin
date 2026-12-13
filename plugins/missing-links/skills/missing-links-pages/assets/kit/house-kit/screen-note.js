/* screen-note v1 (kit/house-kit/screen-note.js), 4 Dec 2026.
   The author 01:00Z: "I should also be able to comment on all of the screens ... It might be something about the screen itself.
   Feedback might just be a comment or a thought ... on all of the artefacts". And: "I should be able to attach screenshots."
   A small "Note on this screen" button sits at the foot of every screen (inline, never floating over buttons). It opens a sheet: words + a screenshot (pick, take, or paste).
   The note rings the owning thread through AtlasRing (kind 'note', with the screen id and the picture's url).
   Needs: atlas-ring.js loaded first. Declare capabilities {comments:{}, db:{}, user:{}, assets:{}, mcp:{... fire_trigger}}.
   Without assets (not an editor, or not declared) the picture button hides and words still go.
   Use: paste inline after atlas-ring.js; call ScreenNote.init() once (optional {where:()=>'screen-id'}). */
window.ScreenNote=(function(){
  var assets,where,css='.snb{display:inline-block;margin:16px 0 4px;border:1.5px dashed var(--ink2,#8a8577);background:transparent;color:var(--ink,#1f2a44);border-radius:999px;padding:7px 12px;font:700 12.5px system-ui,sans-serif;cursor:pointer}'
  +'.sns{position:fixed;inset:auto 0 0 0;z-index:61;background:var(--card,#fbf8f0);color:var(--ink,#1f2a44);border-top:2px solid var(--ink2,#8a8577);padding:14px 16px calc(14px + env(safe-area-inset-bottom,0px));box-shadow:0 -6px 24px rgba(0,0,0,.18);display:grid;gap:10px;max-width:720px;margin:0 auto}'
  +'.sns[hidden]{display:none}.sns h3{margin:0;font:700 15px system-ui,sans-serif}.sns textarea{width:100%;box-sizing:border-box;min-height:84px;font:15px system-ui,sans-serif;padding:10px;border-radius:10px;border:1.5px solid var(--ink2,#8a8577);background:transparent;color:inherit}'
  +'.sns .row{display:flex;gap:8px;flex-wrap:wrap;align-items:center}.sns button,.sns label.pic{all:unset;cursor:pointer;font:700 14px system-ui,sans-serif;padding:10px 14px;border-radius:999px;border:1.5px solid var(--ink2,#8a8577)}'
  +'.sns .go{background:var(--ink,#1f2a44);color:var(--card,#fbf8f0);border-color:transparent}.sns img{max-height:120px;max-width:100%;border-radius:8px;border:1px solid var(--ink2,#8a8577)}.sns .st{font:13px system-ui,sans-serif;opacity:.8;margin:0}';
  function screenId(){if(where)try{return where()}catch(e){}
    var best=null,bv=0;document.querySelectorAll('.slide,section[id]').forEach(function(s){var r=s.getBoundingClientRect();
      var w=Math.max(0,Math.min(r.right,innerWidth)-Math.max(r.left,0))*Math.max(0,Math.min(r.bottom,innerHeight)-Math.max(r.top,0));if(w>bv){bv=w;best=s}});
    return best&&best.id||'page'}
  async function init(o){o=o||{};where=o.where;
    var st=document.createElement('style');st.textContent=css;document.head.appendChild(st);
    var hosts=[].slice.call(document.querySelectorAll('.slide'));if(!hosts.length)hosts=[document.querySelector('main')||document.body];
    var s=document.createElement('div');s.className='sns';s.hidden=true;s.setAttribute('role','dialog');s.setAttribute('aria-label','Note on this screen');
    s.innerHTML='<h3>A note on this screen</h3><textarea placeholder="A comment, a thought, anything about this screen"></textarea>'
      +'<div class="row"><label class="pic" hidden>📷 Add screenshot<input type="file" accept="image/*" hidden></label><img alt="Your screenshot" hidden></div>'
      +'<div class="row"><button class="go" type="button">Send</button><button class="x" type="button">Close</button></div><p class="st" aria-live="polite"></p>';
    document.body.appendChild(s);
    var ta=s.querySelector('textarea'),pic=s.querySelector('.pic'),fi=s.querySelector('input'),im=s.querySelector('img'),stEl=s.querySelector('.st'),blob=null,sid='page';
    function setPic(f){if(!f||!/^image\//.test(f.type))return;blob=f;im.src=URL.createObjectURL(f);im.hidden=false}
    fi.onchange=function(){setPic(fi.files&&fi.files[0])};
    ta.addEventListener('paste',function(e){var it=[].slice.call((e.clipboardData||{}).items||[]).find(function(x){return x.type&&x.type.indexOf('image/')===0});if(it){setPic(it.getAsFile());e.preventDefault()}});
    hosts.forEach(function(host){var b=document.createElement('button');b.className='snb';b.type='button';b.textContent='✎ Note on this screen';b.setAttribute('aria-label','Add a note or screenshot about this screen');
      b.onclick=function(){sid=host.id||screenId();var h=host.querySelector('h1,h2,h3');s.hidden=false;stEl.textContent='About: '+(h&&h.textContent.trim()||document.title);ta.focus()};
      var inner=host.querySelector('.inner,.content,.card')||host;inner.appendChild(b)});
    s.querySelector('.x').onclick=function(){s.hidden=true};
    s.querySelector('.go').onclick=async function(e){var words=ta.value.trim();if(!words&&!blob){stEl.textContent='Write a word or add a picture first.';return}
      var btn=e.currentTarget,img=null;
      if(blob&&assets){stEl.textContent='Uploading the picture…';try{var a=await assets.upload(blob);img={id:a.id,url:a.url}}catch(err){stEl.textContent='The picture did not upload ('+(err&&err.code||'error')+'). Sending the words.'}}
      var r=await window.AtlasRing.send({kind:'note',text:words,data:{slide:sid,screen:sid,img:img&&img.url,img_id:img&&img.id},el:document.getElementById(sid)||btn,statusEl:stEl});
      if(r&&(r.told||r.saved)){ta.value='';blob=null;im.hidden=true;fi.value=''}};
    try{assets=await claude.use('assets')}catch(e){assets=null}
    if(assets)pic.hidden=false}
  return {init:init};
})();
