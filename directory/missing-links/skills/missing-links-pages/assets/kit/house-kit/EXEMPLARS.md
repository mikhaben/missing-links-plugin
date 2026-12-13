# House kit v1: exemplars (2 Dec 2026)

These are candidates for Atlas standards. None of them counts as a standard until the author taps its card at his door. Until then, this kit is the interim standard on the project side.

## The ONE file per kind (start here)
| Kind | File | sha256 | Published page | Version the author approved |
|---|---|---|---|---|
| storyboard | exemplars/audit-storyboard.html | da47779fffcf0352f1779b61aa67f2f07e8fe91acedd6509625b13c668ccbd65 | claude.ai/artifact/V3GbUbqJLrbTRYT7P5XUeQ | 1796220854-27b0 (approved 2 Dec 21:19 Bangkok, every slide Yes) |
| public page (funnel step page) | exemplars/free-page.html | e2fe78e218ae12379e42da62804b09b3f14d6b00d27443b610ae1554696691a2 | claude.ai/artifact/PqFQA2gdCzhYp61feoVMRM (private) | Matches published version 1796207620-7562 byte for byte. It was built from the round 2 storyboard he approved at 10:01Z and predates the kit, so it carries no stamp. |

A new storyboard thread starts from **exemplars/audit-storyboard.html**: copy it, then replace the title, the header name, SLIDES, the plain-text article, the atlas-ring label and the scheduled task id.

## History (earlier approved storyboards in the same look, for reference only)
| Kind | File | sha256 | Published page | Version |
|---|---|---|---|---|
| storyboard | exemplars/labelling-storyboard.html | a3edf174f5bcf6bcfec9acda0887a328a267422f48d00ac9b2da068267541884 | claude.ai/artifact/48LYH6jQAyW4yADQiozWyy | 1796207203-d384 (approved 2 Dec 17:29) |
| storyboard | exemplars/funnel-storyboard.html | d46fde6e791932ae686e24805d73fc85281d8b1b11f0668513069d9f883a89d4 | claude.ai/artifact/92x6hsuLZaudZqkLVcsqSz | approved 2 Dec 15:52; version id not recorded |

## The check
| File | sha256 |
|---|---|
| check.js | cf387bbd702eeb054167e4d5df826bc2ae54cecf6196d8b124cc84ba6096b118 (3 Dec: G0 gates as listed in START-PACK 3-19; G7 text in its shape, G8 label size, G9 labels drawn in with strokes) |
| send-check.js | 0a1e35ba958c5977a1d62024678a23c6e9a200b99c41a96940458689692d86c9 (post-publish: stored declaration must carry comments, db, user, fire_trigger) |
| said-check.js | a04775a299b4d7059632f00915eb1ba904a3984ed26eeae613252e148b59886d (before posting: message names the page title and uses its news.say words) |
| part-colours.css | c71d6c51d8001760af8ae33374e0ff49b156fb36bb5c70449bd8d8faa466e5b6 (colour per part, from Atlas Projection System v18; the author tapped A 3 Dec 04:20Z) |
| decision-slide.css | 2757d9defb88d88719cf658a655f392ebf0f45c35b6567ae7fe2b881749fe15e (decision slide format from decide-by-storyboard; 3 Dec) |
| card-kinds.js | 827880004e8008435adf2c182e93ae6be15c0631f3c62517e6a7a32e16b949c2 (kind band; 3 Dec) |
| blind-pick.js | 608c1ed06c97cf629e78870baf18c248a3ab2d2810d07461117dc73f4cc7456f (pick first, then see ours; 3 Dec) |
| ../atlas-fit/atlas-fit.js | 6b6fd47b2e6426b2a2ecc6e30bba4aa9cb46ae1387376a142ce49e729d3a90f7 (v2: fit every screen; more room = more information; .app/.bar min-width fix; 3 Dec) |
| ../atlas-fit/fit-check.js | a9515611552ff9d4a4329b06bced7d0c858ff3e066804dff21bc7b8076187aaf (sizes; same card after resize; no wrapped dots; widest shows more) |
| ../atlas-close/atlas-close.js | c186772ac00abf540509601804cc2986bcfa0b72a8b99882b98b6469a8a37dae (closing button: next round until all yes; sent() line; 3 Dec) |
| ROUNDS.md | 6c52712ff8fdc4cc4182ce39fd64a7ed8a58c13885bdeb6d0bbc481a5115d0ec (stage rework, publish on the closing tap; skipped slides stay open, batched; 3 Dec) |
| SEND.md | the four Send steps |
| ../atlas-place/atlas-place.js | 05eea2e0c8c76b05b48a63c474500f4fab05fb49c08054746a25b034e0a0a6ae (v2.1: last slide, seen slides; unseen news opens first and blinks, except mid-round (last 15 min) where it waits as a tap-to-see note; 3 Dec) |
| polish-rubric.md | fad5adc2bdfe944b699559483c3d090275b183049b904c04c9bfd8cf73cc5744 |

## Stamp on every page built from the kit
`<meta name="atlas-house-kit" content="v1; template-sha256=<sha256 of the template file it was copied from>">`, put on line 2 beside the title. The template itself carries `content="v1"`. check.js G0 fails any page without the stamp.

## Frozen approved versions
claude.ai keeps every version of a page. The approved version is the version id in the table above, and the file in exemplars/ is a byte-for-byte frozen copy of it. When a page changes after approval (the audit page gets a new version each audit), the exemplar here does not change. It is replaced only when the author approves a new one.


## Approved storyboard (look reference) 3 Dec
| exemplars/bi-studio-storyboard.html | 6997b09b635cda93a67822568f3460645e75a660ef3f0f274d0969c2e0bf401b | Brand Intelligence Studio storyboard, version 1796269202-b3a8, approved as drawn by the author card tap 3 Dec 04:55Z. Copy its look and slide shapes; it predates atlas-place v2.1, atlas-close and part colours, so add those (START-PACK 9 to 12) and keep copying the template file for code. |
## Approved storyboard 3 Dec (picture answers)
| exemplars/decide-by-storyboard.html | cce06f53b062e499d3148fa4b8b7c12d2e0932d734473f9f2cd3184b93aa0195 | Decide by storyboard, claude.ai/artifact/3F5oVv7B9c3vN7SMR9ra5g version 1796275022-0b38, approved by the author's closing tap 3 Dec 05:20Z (all six A). Pattern to copy (the author 05:15Z, "lock that sort of formatting"): one-line quote of his words, teal "Did you know?" box (.dyk), question line (.q), answers as 2x2 hand-drawn tiles (.tap.picks, A to C drawn, D = pen for own words, "our pick" badge). Pending: audit thread to fold it into the template and check.js. |
Verified 3 Dec 05:23Z: exemplars/decide-by-storyboard.html is byte-identical to the published v 1796275022-0b38 body (the published file differs only by the platform skeleton wrapper). The author 05:21Z: "That was a wonderful experience. How do we make it into... the standard experience?... Make sure we have this version". Keep byte-unchanged; it is THE decision storyboard reference.

## Approved 3 Dec 05:39Z: card kinds + method name (rounds 2 and 3)
| exemplars/card-kinds-storyboard.html | 928fb413c7f6493026b2d3f439aafe0c31493245e32f5f210e5e3f1f92c30690 | Decide by storyboard v4 1796276199-23b4, approved by the author's closing tap 3 Dec 05:39Z, all eight A. Card kinds (the author 05:34Z): every card carries a top band with kind + mark: DECIDE (red seal, only kind with the seal; band "DECIDE · YOUR BALL"), LEARN (teal, bulb), USE (blue, key), DONE (green, tick), FYI (grey, eye). Helpers KM/KC in the file. Use on every storyboard from the next one. Method name to try on pages: "Drawn Decisions" (nothing filed; no US mark found 3 Dec). |

Note 3 Dec: funnel-storyboard.html, labelling-storyboard.html and free-page.html fail the new G7/G8 drawing gates (labels 4 to 8px). Keep them for history; copy look from audit, decide-by-storyboard, card-kinds or bi-studio instead.
| DECISION-CARD.md | 06a3c4450ed08ff849fb306e58936d7cab9f1c739120d25cb2bf7f047be92634 | Decision card versions v1.0 to v1.4 and CURRENT (the author 3 Dec 06:41Z). |
