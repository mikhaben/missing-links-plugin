/* atlas-close v1 (kit/atlas-close/atlas-close.js): the closing button tells the truth.
   The author, 3 Dec 2026 04:25Z: "When I'm providing feedback and then it says 'Approve the storyboard,' it sounds like I'm hesitant
   about approving it because there are changes that I wanted. I'm not technically approving it... unless everything is yes,
   it shouldn't be 'Approve the storyboard.' It should be 'Do the next round, given the feedback provided,' until we are basically all at yes"
   Use: AtlasClose.init({btn, ids:[ids of slides that ask Yes/Change], ans, head?, note?});  call AtlasClose.paint() wherever ans changes (in paintAll).
   In the click handler: const k=AtlasClose.kind();  // 'approve' only when every asked slide is yes, else 'next-round'
   send k as the kind, and say it in the text: k==='approve'?'Storyboard approved':'Next round, with my feedback'.
   After a next-round tap, call AtlasClose.sent() so the line under the button says round 2 is being finished (kit/house-kit/ROUNDS.md). */
window.AtlasClose=(function(){
  var o={};
  function st(){var y=0,c=0,n=0;(o.ids||[]).forEach(function(id){var a=o.ans&&o.ans[id];if(!a)n++;else if(a.v==='change')c++;else y++});return {yes:y,change:c,open:n,all:y===(o.ids||[]).length}}
  function kind(){return st().all?'approve':'next-round'}
  function paint(){if(!o.btn)return;var s=st();
    if(o.btn.classList.contains('done'))return;
    o.btn.textContent=s.all?(o.approveText||'Approve the storyboard'):'Do the next round with my feedback';
    o.btn.setAttribute('data-kind',s.all?'approve':'next-round');
    if(o.head)o.head.textContent=s.all?'Everything is yes. Approve, and I build it.':'Not yet all yes, so this is a next round, not an approval.';
    if(o.note)o.note.textContent=s.all?'':(s.change?'Your changes go into the next round. ':'')+(s.open?'Some slides have no answer yet; that is fine. ':'')+'Approve appears when every slide is yes.'}
  function init(x){o=x||{};paint()}
  function sent(){if(o.note)o.note.textContent=kind()==='approve'?'Approved. I build it now.':'Your notes were already being worked on. The next round opens on this link in a minute or two.'}
  return {init:init,paint:paint,kind:kind,state:st,sent:sent};
})();
