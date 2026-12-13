# atlas-place: every page remembers where the author was

The author, 3 Dec 2026 03:37Z: "Can we make it so that when I go to an artefact and I'm on page 4 and then I close the artefact, it remembers where I ended? Because every time I click it, it starts from the beginning and I don't know if I actually went through it."

What it does, per person (his Tuning Compass did this first: "Picked up where you left off"):
- reopens on the last slide he was on, and says so in one line under the top bar ("Picked up where you left off: slide 4 of 11. You have seen 6 of 11.");
- marks every slide he has already seen in the dots (filled grey; green or gold once tapped);
- his taps were already restored from the db `review` collection, so seen and answered both show.

How to add it (check.js G0 fails a deck page without it):
1. Paste `atlas-place.js` inline in the page script, after the deck and dots are drawn (after `paintAll()`).
2. Call `AtlasPlace.init({deck, dots, ids: SLIDES.map(s=>s.id), key: '<short page key>'})`.
3. Capabilities must include `db:{}` and `user:{}` (the SEND.md set has both). The place is stored at `data/users/<his id>/place-<key>`, private to him, with localStorage as a fast first guess.

## v2: what is new opens first (3 Dec)
The author, 3 Dec 2026 04:14Z: "something blinks that says, 'Okay what's new? This is the place that I want you to focus on.'"
- `AtlasPlace.init({..., news:{id:'<slide id>', ver:'<unique per update>', say:'<plain words>', el:'<optional selector>'}})`.
- If he has not seen this `ver`, the page opens on that slide (beating his last place), outlines and blinks the picture (`el`, else the slide's first .fig/figure/.card/svg) for about 6 seconds, and shows "New: <say> (slide N of M)" at the bottom for 12 seconds. Reduced-motion: steady outline, no blink.
- Once he lands on it, `newsSeen` is saved with his place; next time place memory takes over.
- `news:null` when an update adds nothing new. check.js G0 fails a deck with neither, or with atlas-place v1.
- Post the update with the same `say` words and the page's own title; `kit/house-kit/said-check.js` checks both.
