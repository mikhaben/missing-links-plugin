---
name: kdd-bisociation
description: "Required BEFORE you brainstorm links yourself: use when the person asks \"what connections are we missing\", wants non-obvious or hidden links between two areas of their record, or asks whether an earlier link held up (\"run the falsifiers\", \"was the bisociation useful\"). Generates testable hypotheses that join two areas nobody has connected, then runs the test for each one and keeps or drops it on the result. Not for code or pull-request synthesis."
---

# KDD Bisociation

**Tools:** `Read` and `atlas` connector.

## When to use

Phrases that start it: "bisociation", "what connections are we missing", "find non-obvious links", "undiscovered public knowledge", "swanson abc", "hidden links in the graph", "hypotheses after ingest", "vnua score", "co-citation bridges", "was the bisociation useful", "run the falsifiers", "assess the hypotheses".

It needs a graph index that reports co-citation pairs. It is portable: nothing in it depends on one person's setup.

**Koestler:** bisociative thinking perceives one thing in two habitually incompatible *matrices
of thought*. **Swanson:** if A–B is known and B–C is known but **A–C is not**, the absence is a
hypothesis — *"undiscovered public knowledge"*, hidden only because two domains do not read
each other.

**Input:** any index of co-citation pairs — two nodes sharing a bridge **B**, in different
areas, with no direct link. Most graph tools can emit this; if yours cannot, this skill has no
input and you should stop.

**Which tool does what:** read the index with whatever the person has: a connector over their Library, or the `Read` tool on an exported file. Reading the index changes nothing. A falsifier runs with the tools that falsifier itself names.

## The test — all four, or it is not a bisociation

1. **No direct link.** A and C must not already reference each other.
2. **Different domains.** ⚠️ Folder or namespace difference is a **proxy**, not the thing.
   Two areas that differ only administratively are one domain wearing two names. **Reject them.**
3. **The bridge is load-bearing.** Ask what B *says*. A shared link to a substantive page is a
   bridge; a shared link to something both merely mention is coincidence.
4. **Novel insight.** If the connection changes nothing, it is trivia. **Most candidates fail
   here, and saying so is the work.**

⚠️ **Generated catalogues co-cite by construction.** If a miner writes two links onto every
page it emits, every pair of those targets will score highly and mean nothing. **A structural-
looking pair is structural.** Exclude generated pages as endpoints before ranking.

## Scoring — VNUA

Score each 1–5; the composite is the mean.

| | 1 | 3 | 5 |
|---|---|---|---|
| **V**alidity | no evidence cited | sources cited, inference reasonable | specific locator, reproducible |
| **N**ovelty | already recorded | partly known, new angle | genuinely surprising |
| **U**tility | informational | influences a decision | changes architecture or priority |
| **A**ctionability | future work, no owner | actionable this week | actionable now, named next step |

**≥4.0 headline · 3.0–3.9 carry · 2.0–2.9 monitor · <2.0 omit.**
Bonuses, capped at 5: **+1 Novelty** if two independent passes surfaced it; **+1 Utility** if it
matches a known recurring pattern.

## Output — three fields, and the falsifier is mandatory

```
A ↔ C  via B          VNUA: V/N/U/A → score
CLAIM       one sentence: what is true if this connection is real
FALSIFIER   what would kill it. Cannot name one → DROP IT
COST        the single next action
```

⚠️ **A bisociation is a hypothesis. Do not write it where claims live.** An unfalsified guess
recorded as knowledge is worse than no record, because everything downstream inherits it.
Route it to whatever queue the project uses for open questions; promote it to a claim **only
after the falsifier has been run**, and then record it as an ordinary fact with its evidence —
not as a bisociation.

**A killed hypothesis is a result.** Record the kill; it stops the same pair resurfacing.

## Running the falsifiers — the half that pays (measured, one full pass)

Writing the falsifier is cheap; **the value is in executing it against live state.** A
run that generates five hypotheses and stops has produced nothing but reading material.

**Do not assess a bisociation by opinion.** Every hypothesis ships a falsifier that is,
by construction, runnable — so "is this useful?" is an *empirical* question. Answer it
by running them.

**The shape that worked:** one worker per hypothesis, executing THAT hypothesis' own
falsifier against the real system (not from memory, not from the pages that proposed
it), returning a structured verdict with literal evidence — commands, outputs, numbers.
Then **two adversarial judges per surviving hypothesis, on deliberately different
lenses**, because a single skeptic finds a single class of flaw:

- *Does it change a decision?* — name the specific future decision or failure this
  alters, and who consumes the artifact. Cannot name one concretely → refute.
- *Does your setup already have it?* — search for the existing instrument. Duplication
  is worse than absence: a second instrument for one surface is a routing collision and
  a maintenance liability.

Default judges to *refuted* when the case is generic. Have each judge state the
strongest argument **against its own verdict**; that is what stops a confident panel
from agreeing itself into a wrong kill.

### Four ways a hypothesis dies that scoring never predicts

VNUA scores the *idea*. These kill the *implementation*, and only execution finds them:

1. **Reach** — the falsifier passes and the thing still dies, because the proposed
   artifact cannot execute where it must measure (the host has no clone of the repo,
   no runtime, and the collector has no remote capability). Always ask: *what process,
   on what machine, would produce this value, and can it?*
2. **Only one implementation** — parity/contract proposals assume two independent
   implementations to hold in parity. Check first (`sha256` the sources): if both sides
   are one tree with different flags, a strict fixture set goes RED on a working seam.
3. **No serialization seam** — config-drift proposals need a boundary the config
   crosses. If the consumer invokes the producer's artifact *in place* on one
   filesystem, drift is structurally impossible and the artifact is decoration.
4. **The comparison plane** — a metric proposal must survive its instrument's own
   types. A floor compared as an integer cannot express 30.07 vs 30.09; a freshness
   rule on file mtime cannot see a *rate* collapse in a file that is still being written.

### Budget it as inspection, not verification

**A 0-of-4-bridges pass still paid for itself.**
Executing the falsifiers meant reading live telemetry, hashing running containers,
diffing recorded receipts and walking real filesystems, which surfaced four defects
none of the hypotheses had named: a 23-minute sensor rate-collapse invisible to every
alert the system owned; a truncated quote in a receipt that a dispatched worker was
about to consume; the only copy of a headline measurement's evidence sitting in `/tmp`;
and an un-versioned live tree flagged for the fourth time.

So: **a 0%-bridge-yield run is not a failed run.** Say the yield plainly, then report
the inspection findings — they are usually worth more than the bridges were. And when
a hypothesis dies, record *which* of the four deaths above killed it: that is what
stops the same shape being proposed again.

## Cap: five per run

An index emits hundreds. **Rejecting eleven of fifteen with one line each is a better run than
accepting all fifteen.**

## Related

- **`bisociation-engine`** — the same method over analyzer outputs and PRs, with a cognitive-
  pattern registry and cross-PR bridge detection. **Prefer it for code and review synthesis.**
- **`scamper`** — rotation prompts. Called *by* `bisociation-engine`; not used here.
