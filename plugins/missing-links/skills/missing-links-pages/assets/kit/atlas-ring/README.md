# atlas-ring: every tap reaches Claude

The author, 2 Dec 2026 12:33 Bangkok: "I type something and click send. If... you didn't get a notification that something was sent, then we need to rebuild it in a way that the artefact is responsive."

**Rule for every artifact in this project:** any Send, tap or comment the author makes goes through `AtlasRing.send()` (atlas-ring.js beside this file, pasted inline). The page then shows a receipt under the control: "✓ Claude has it · 12:34", or an honest "not reached" line.

## Hops and delays
1. **Artifact comment sent to Claude** (`comments.sendToClaude`). It wakes the session that published the artifact, in seconds, and the author sees the comment thread in the page's comment panel. It needs `comments:{}` and the author as an editor (he owns the pages).
2. **Fallback: scheduled-task ping** (`fire_trigger` via the Claude Code Remote connector). This wakes the owning thread in seconds. Each thread makes its own poke-only scheduled task and passes its id in `AtlasRing.config({trigger})`.
3. **Record:** a row in the artifact's db collection `taps`, for later reads.

If both 1 and 2 fail, the receipt says so, so the author never assumes it landed.

## Checklist for a publishing thread
- Paste atlas-ring.js into the page. Call `AtlasRing.config({label:'<page name>', trigger:'<your trig_ id>'})`.
- Declare `comments:{}`, `db:{}`, and `mcp` with `{server:"Claude Code Remote",tools:["fire_trigger"]}`.
- Call `send()` straight from the click handler.
- After publishing, keep your session subscribed to the artifact (the publish result says so), so the comment wakes you.

## Classic mode (v2, 4 Dec 2026)
For a classic claude.ai project (no scheduled task, and a comment makes the phone app leave the page): `AtlasRing.config({label:'<page>', classic:true})`, no trigger. Taps are kept in db `taps` (`held:true`) and nothing is sent until the closing tap (`send({..., close:true})`, or kind approve / next-round / accept / question), which sends one comment carrying every kept tap. No comment road = saved only, as before. A trigger id wins over `classic` (v1 behaviour exactly); check.js G0 fails a page that sets both. Details: kit/house-kit/SEND.md, "Classic mode".
