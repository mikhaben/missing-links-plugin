Missing Links finds the one link that doesn't hold between what a person wants and what happens, closes it, and checks it closed. Build every screen so the person knows at once what it wants from them.

## Content fundamentals

- Write plain, warm and short, in the second person. One idea per screen.
- Keep to 45 words before a tap. Put reasons and lists behind "Tell me more".
- Say "unknown" rather than guess. Make only claims the product can show: name the research where there is some, and say so where there is none.
- Use sentence case for headings and buttons, as in "Quotes wait six hours for approval". Capitals come from the style, not the typing: kind bands (`band`), eyebrows (`eyebrow`) and the receipt's stamps.
- Show no percentage before the person picks. Never put our pick always in first place.
- Match these real lines: "I know what I want. Why am I still stuck?" · "Where did things stop?" · "Answer what you can. A skipped answer is fine." · "Swipe the cards."

## Visual foundations

**Colour.** Ink on parchment. Put the page on `bg`, cards on `card`, quiet fills on `wash`, and draw lines in `rule`. Set text in `ink` and muted text in `ink2`. On an `ink` fill write in `on-ink`; on `seal`, `ok`, `gold` or `c1` write in `on-fill`. The top band is `band`, with `band-ink` and `band-ink2`.

- `seal` is for what matters: a Decide card, the missing link, a Send. One seal per screen. Never use it as decoration.
- `ok` means done, accepted or our pick. `gold` means drifting, a warning, or the person's own input.
- `c0` to `c6` colour the parts of a drawing, one colour a part: stroke in the colour, fill at 13%.
- Both themes ship. Read the token; never type a hex.

**Type.** Set headings, the question line and quotes in the `display` family (Young Serif), never bold. Set everything else in the `text` family (Atkinson Hyperlegible, 400 and 700). Use the styles `hero`, `h1`, `h2`, `h3`, `question`, `body`, `lede`, `small`, `eyebrow` and `band`. `hero`, `h1` and `h2` are fluid: size them with `step-hero`, `step-h1` and `step-h2`.

**Space and shape.** Space on a 4px base, `space-1` to `space-12`. Buttons are pills (`radius-chip`), like chips and kind bands. Give fields `radius-sm`, boxes inside a card `radius-md`, cards `radius-lg`. A card has a 1px line in `rule`; chips, tiles and bands take 1.5px; fields take 2px. Only cards and the receipt carry `shadow`. Use no gradients.

**Layout.** Build for the phone first. One idea per screen, with the one main action in thumb reach and at least `tap-min` tall. Open a page with the top band, then an eyebrow, one heading, a lede, and cards.

**Motion.** Drawings ink themselves in: each stroke over 900ms, each label fading in over 400ms after its own stroke, the whole drawing done within 3.5 seconds. A press scales a button to .98 over 120ms. With reduced motion, show everything at once.

**States.** Focus is a 3px `seal` outline, 2px off the control. Disabled is 45% opacity. A chosen tile fills with `ok` at 16% and takes an `ok` border.

## Iconography

- Icons are line drawings on a 24 grid: no fill, 2px stroke, round caps and joins, in the colour of their kind band. Four bands have one: rings for Decide, a bulb for Learn, a tick for Done, an eye for FYI. Set the other kinds' bands in words alone.
- Drawings are hand-drawn ink, not boxes: 2.2px strokes with round caps, one colour a part.
- Use no emoji as icons, no stock photos and no icon font.
- The mark is three links in a row with the middle one broken: dashed, in `seal`. Take it from the Logos group; never redraw it. Smallest 24px, with clear space of half its height on every side.

## Building

- Components are plain HTML with the classes in `components/bundle.css`. Copy the markup from a component's preview and change the words; the script only declares the namespace.
- Load the tokens first, then the stylesheet, and set `data-theme` to `light` or `dark` on the page.
- Start a page from TopBand and Card, never from a blank file.
- To make **Start Here**, the one page a founder opens, follow `guides/5-start-here.md` and take every word and every tap from `assets/StartHere/` (projected from the start page's release; never invent its steps or words). The Copy carries `assets/StartHere/boot-pack.md` whole.
- The logos are uploads in the Logos group: read them as files, never redraw them.

## Never

- The seal colour on anything but a decision, the missing link or a send.
- Anything on screen the person hasn't been walked through.
- Two brands on one page.

## Layers

Mark where every value comes from, and never use a proposal as a value until someone picks it.

| Mark | Means |
|---|---|
| exists | taken from a shipped thing; say which |
| picked | chosen by the owner |
| proposed | a suggestion; not a value until someone picks it |
| missing | not known yet; say so rather than guess |
