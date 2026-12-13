# atlas-close: the closing button tells the truth

The author, 3 Dec 2026 04:25Z: "When I'm providing feedback and then it says 'Approve the storyboard,' it sounds like I'm hesitant about approving it because there are changes that I wanted. I'm not technically approving it. I think it means, actually, in this case, unless everything is yes, it shouldn't be 'Approve the storyboard.' It should be 'Do the next round, given the feedback provided,' until we are basically all at yes"

- While any asked slide is Change or unanswered, the closing button reads **"Do the next round with my feedback"** and sends kind `next-round`.
- Only when every asked slide is Yes does it read **"Approve the storyboard"** and send kind `approve`.
- Optional `head` and `note` elements get one plain line each (no counts).

How to add it (check.js G0 fails a deck whose closing button says approve without it):
1. Paste `atlas-close.js` inline after the deck script.
2. `AtlasClose.init({btn:document.getElementById('approve'), ids:SLIDES.filter(s=>!s.final).map(s=>s.id), ans, head:<final slide h2>, note:<small line under the button>})`.
3. Call `AtlasClose.paint()` at the end of `paintAll()` (every time a tap lands).
4. In the click handler use `const k=AtlasClose.kind()` for the db verdict and the AtlasRing kind, and text `k==='approve'?'<page> approved':'Next round, with my feedback'`. A next round is not an approval: the thread makes the next round and republishes with `news:` on the changed slides.
5. After the tap, call `AtlasClose.sent()`. Slides redrawn in a new round must ask again: skip earlier answers with a `REDONE[slideId]=<time>` map in the db loader (see Projection storyboard v21). Rounds timing is in `kit/house-kit/ROUNDS.md`.

**Which slides to pass (the author 3 Dec 06:37Z, START-PACK 22):** pass only DECIDE slide ids. LEARN, USE, DONE and FYI cards close with Got it + Add a comment (`KindClose` in card-kinds.js); their `got`/`comment` taps count as settled, and a comment never turns Approve into Next round.

**v2 (decision card v1.5, the author 3 Dec 07:02Z):** the closing slide is a review. Pass `slides:SLIDES` and `review:<element>`; it lists every card with what he did and his comment in full, plus `slide.plan` (what we will do) when the page knows it. A comment or change on any card makes it a next round. v1 is kept as atlas-close-v1.js for history only.
