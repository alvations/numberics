<!-- SPDX-License-Identifier: Apache-2.0 -->
<!-- Copyright 2026 alvations (Melon Lab) -->

# Link previews: the audit trail (O-20, O-21, 27 to 28 Nov 2026)

What we built, every round, what failed, what fixed it, and where the evidence is. The standing rules are in
`CLAUDE.md` ("Link previews") and `docs/SHARING.md` (procedure and "Never again"); the reviews are the
`REVIEW_SHARE*`, `REVIEW_MARKETING*` and `REVIEW_SOCIAL*` files beside this one; the triage is `TRIAGE_SHARE.md`;
the pictures each round saw are in `docs/reviews/share/`.

## The ask
- **O-20** (owner): "Make sure that when we share the https://alvations.github.io/numberics/ link the preview is
  something meaningful and attractive, iterate on it with the panel ... on twitter, linkedin and other social media."
- Follow-ups, in order: "Is the Free no-ads no sign-up play in your browser really necessary? Check with the panel."
  / "The grey phrases make no sense... put it through the panel properly" / "Have a game studio marketing agent look
  into it too" / "The white too ... rework this properly" / "and also social media marketing agent" / **O-21**: "The
  white copy text now is worse than the original one... This one is actually good... skip the grey one totally" /
  "The resolution ... from linkedin.com/post-inspector is pretty poor" / "[the links are] not auto-rendering into an
  url image post in X" / "Fix all of them for the resolution" / "remember this so that we never make this mistake
  again" / "push the principles and code ... and the asset ... learnings ... audit trail to the repo".

## What is in the repo
| What | Where |
|---|---|
| Image generator (the real board per game, 2x JPEG) | `tools/og.cjs` |
| Tag writer (Open Graph and X, the full set) | `tools/share.cjs` |
| All share copy, one file | `tools/share-copy.json` |
| Network mocks and contact sheet for reviews | `tools/og-mocks.cjs` |
| The published images and their stamp | `og/*.jpg`, `og/STAMP` |
| Guards | `tests/test-share.js`, `tests/test-deploy.js` (and the deploy copies `og/`) |
| Panel briefs, incl. the two marketers and the six-point copy check | `docs/reviews/PERSONAS.md` |
| Each round's pictures | `docs/reviews/share/` |

## Rounds
| Round | Who | What they saw | Outcome |
|---|---|---|---|
| 1 | critic 6/10, craft, first-timer, all-ages 3-1 | A (with "Free · no ads ..." footer) vs B (without): `share/r1-A-*`, `share/r1-B-*` | 4 of 4 for B: the footer was ~7 px on a phone and under X's domain label. Reassurance moved into the description. Bigger home tiles, Two shown past 2048, Six without its working, a staleness stamp: `share/r1-fixed-sheet.png` |
| 2 | critic 7.5/10, first-timer | `share/r2-sheet.png` | "Free, no ads, no sign-up." leads the description; the home card keeps X's corner clear; Six as an empty "8 8 8, make 6" challenge; the stamp covers game code |
| 3 | critic, craft, first-timer, all-ages, mechanics, game studio marketer, social media marketer | V0 grey labels / V1 no line / V2 plain sentence: `share/r3-V*.png` | Owner: "the grey phrases make no sense". Panel: V1 (no second line). The marketers rewrote all copy together; mechanics truth-checked it (fixed Four's two-disc rule, Five's "5 or more", Six's six puzzles a day, Three's joins) |
| 4 | critic 8.5/10 ship, both marketers, a fresh first-timer | `share/r4-marketer-headlines-rejected-by-owner.png` | Three headlines rewritten after the first-timer; sentences break at the full stop; X's corner kept clear |
| O-21 | owner (final gate) | V2 sheet | Original card lines on the image, no grey line, V2 layout: `share/o21-final-1x.png`. The marketers' titles and descriptions stay |
| Resolution | owner | LinkedIn Post Inspector | 1x was soft: now 2x JPEG with 3x board shots: `share/final-2x-sheet.png`, `share/final-2x-two-mock.png` |

## Failures and the patch for each
1. **The footer line on the image** (round 1): unreadable at phone size and under X's label. Patch: removed; the
   reassurance is in the description.
2. **Feature labels as copy** (V0 "Easy, Medium, Hard · power-ups"): menu words a stranger cannot picture; earlier
   rounds checked size and truth, never meaning. Patch: no second line; a test bans menu labels; the six-point copy
   check is in PERSONAS.md for every round.
3. **Rewritten headlines** (round 3 to 4): the owner judged them worse than the original card lines. Patch (O-21): the
   original lines on the image. Lesson: the owner is the final gate on words players read; keep the approved copy
   unless the owner asks for new copy.
4. **Soft image on LinkedIn**: 1200x630 drawn at 1x, then rescaled and recompressed by the network. Patch: 2400x1260
   (2x), boards captured at 3x, JPEG quality 92 (126 to 207 KB; a 2x PNG was 506 to 772 KB, over WhatsApp's ~300 KB).
5. **No card on X**: to stay inside Four's 250 KB page budget the tag block had dropped twitter:title,
   twitter:description, twitter:image, og:type, og:site_name and the image size, relying on X's og: fallback. Patch: the
   full set on every page; the bytes came from moving Four's long comments to `docs/CODE-NOTES.md` (1821 bytes, the
   method `tools/PERF.md` sets), never from dropping a tag. The test requires every tag.
6. **"No preview" right after deploy**: networks cache a link's first preview. Procedure: re-scrape (Facebook Sharing
   Debugger, LinkedIn Post Inspector), test `?v=N`.
7. **Test races found on the way** (not previews): Six's end card could sit under a trophy toast (a real bug, fixed in
   six/game.js); Three's first-flush and tier checks depended on a random dealt tile (tests made deterministic).

## Successes
- Every page has a large-image card with the game's real board; the panel's tap scores rose from round 1 to round 4
  (critic 6 to 8.5).
- One source for all copy, truth-checked against the rules with file:line evidence.
- Guards that would have caught each failure: image size and format, every tag, menu labels, stale images, deploy.

## Commits
- `b01ea5b` (build/v2) and `2368fa2` (main, promoted 28 Nov 12:40Z): link previews at 1x with the trimmed tag set.
- The 2x images and the full tag set: the commit that adds this file (build/v2), then main on promotion.
