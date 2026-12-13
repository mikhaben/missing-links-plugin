// fit-check.js: does the page fit his folded phone, his open Fold and a laptop, and keep him on his card when the screen changes?
// Usage: node fit-check.js <page.html> [folded WxH] [open WxH] [laptop WxH]   defaults are starting values until his real sizes arrive.
// Fails if: the page scrolls sideways at any size; a button is clipped off screen; the current card changes after a resize;
//   the dots wrap to a second row; or the widest size shows nothing more than the narrowest (the author 3 Dec 06:02Z: more room, more information).
const {chromium}=require('playwright');const fs=require('fs'),os=require('os'),path=require('path');
const [file,...sz]=process.argv.slice(2);
const S=(sz.length?sz:['412x915','840x900','1280x800']).map(s=>s.split('x').map(Number));
(async()=>{
  const tmp=path.join(os.tmpdir(),'fit-'+path.basename(file));
  fs.writeFileSync(tmp,'<!doctype html><html><head><meta charset=utf8><meta name=viewport content="width=device-width,initial-scale=1,viewport-fit=cover"><style>[hidden]{display:none!important}body{margin:0}</style></head><body>'+fs.readFileSync(file,'utf8')+'</body></html>');
  const b=await chromium.launch();const p=await b.newPage({viewport:{width:S[0][0],height:S[0][1]},reducedMotion:'reduce'});
  const errs=[];p.on('pageerror',e=>errs.push(e.message));await p.goto('file://'+tmp);await p.waitForTimeout(500);
  const fails=[];const n=await p.evaluate(()=>{const d=document.getElementById('deck');return d?d.children.length:0});
  const probe=()=>p.evaluate(()=>{const d=document.getElementById('deck'),W=innerWidth;const se=document.scrollingElement;
    const side=se.scrollWidth>W+1;const i=d?Math.round(d.scrollLeft/Math.max(1,d.clientWidth)):0;
    const sec=d?d.children[i]:document.body;const clipped=[...sec.querySelectorAll('button')].filter(x=>{const r=x.getBoundingClientRect();return r.width>0&&r.height>0&&x.closest('[hidden]')===null&&!x.closest('.cart')&&(r.left<-1||r.right>W+1)}).map(x=>(x.textContent||x.getAttribute('aria-label')||'button').trim().slice(0,24));
    const dots=document.querySelector('.dots');const wrap=dots?[...dots.children].some(c=>c.offsetTop>dots.children[0].offsetTop+2):false;
    const more=[...document.querySelectorAll('.tier2,.tier3,.fit-list')].filter(e=>{const r=e.getBoundingClientRect();return r.width>0&&r.height>0}).length;
    return {side,i,clipped,wrap,more}});
  const target=n>3?3:Math.max(0,n-1);
  if(n)await p.evaluate(t=>{const d=document.getElementById('deck');d.style.scrollBehavior='auto';d.scrollLeft=t*d.clientWidth},target);await p.waitForTimeout(400);
  const mores=[];for(const [w,h] of S){await p.setViewportSize({width:w,height:h});await p.waitForTimeout(500);const r=await probe();mores.push(r.more);if(r.wrap)fails.push(w+'x'+h+': dots wrap to a second row');
    if(r.side)fails.push(w+'x'+h+': page scrolls sideways');if(r.clipped.length)fails.push(w+'x'+h+': buttons clipped: '+r.clipped.join(', '));
    if(n&&r.i!==target)fails.push(w+'x'+h+': lost his card (was '+(target+1)+', now '+(r.i+1)+')');}
  if(n&&mores[mores.length-1]<=mores[0])fails.push('the widest size shows nothing more than the narrowest: add tier2/tier3 content per card kind (atlas-fit v2)');
  await b.close();if(errs.length)fails.push('script errors: '+errs.join('; '));
  console.log(fails.length?'FIT FAIL\n  '+fails.join('\n  '):'FIT PASS at '+S.map(s=>s.join('x')).join(', ')+(n?' (stayed on card '+(target+1)+')':''));process.exit(fails.length?1:0)})();
