<!-- SPDX-License-Identifier: Apache-2.0 -->
<!-- Copyright 2026 alvations (Melon Lab) -->

# Link previews, round 4: the critic (final share copy)

Brief 1, memory kept (`REVIEW_SHARE1.md`, `REVIEW_SHARE2.md`, `REVIEW_SHARE3.md`, `TRIAGE_SHARE.md`). Inputs: the
copy in `tools/share-copy.json` (written in `REVIEW_MARKETING_JOINT.md`, truth-checked at the end of
`REVIEW_SHARE3_GAMEPLAY.md`), `og/<id>.png`, the contact sheet `og-panel4/sheet-F.png` and the phone mocks
`og-panel4/mock-F-<id>.png`, and the rendered `<!-- share -->` block of every `index.html`.

**Verdict: ship (with the promotion to main). Score 8.5/10. No must-fix.**

## Gates run

- `node tests/test-share.js`: 8 passed, 0 failed. `node tests/test-deploy.js`: 7 passed, 0 failed.
- `og/*.png` are byte-identical to the reviewed `og-panel4/F/*.png` (all 11 compared with `cmp`), so what I judged
  is what ships, and `og/STAMP` is fresh (test-share checks it).
- `tests/test-share.js:57-64` now fails on a menu label (Easy, Medium, Hard, Blitz, Climb, "Classic," / "Classic
  mode", "Daily <Name>") in any headline, title or description, on any non-empty second line, and on a headline over
  56 characters. That is the mechanical half of my round-3 S6.

## Round-3 findings: status

| R3 | Finding | Status | Evidence |
|---|---|---|---|
| B1 | V0 must not ship | **closed** | no second line on any card (`share-copy.json`, every `line` is ""), guarded by test-share:63 |
| S1 | Fibonacci / Two descriptions end "on Easy, Medium or Hard" | **closed** | both rewritten; no tier labels anywhere (test-share:62) |
| S2 | "Daily" as a label; "Daily ... every day" | **closed** | Six: "Six new puzzles a day"; Sudoku title: "a new puzzle each day" |
| S3 | Sudoku "free undo" after "Free, no ads" | **closed** | now "Three difficulties, undo, and ..." |
| S4 | Seven "7 by 7 well", "length of its run" | **closed** | "matches the length of its line across or down"; image: "A 3 pops in a line of three" |
| S5 | dead code and stale doc after V1 | **partly open** | `PERKS` and `OG_PERKS` are gone, but see should-fix 1 and 2 |
| S6 | a test that bans menu labels | **closed** (labels); opening-clause rule not added, and no longer needed: no two cards share a line or an opening after the common "Free, no ads, no sign-up." |
| N1 | Fibonacci said twice in its title | **closed** | "Fibonacci: 2048, but tiles follow 1, 2, 3, 5, 8" |
| N2 | "first to three" vs "best of five" | **closed** | Five and Nine both say "Best of five" |
| N3 | "Two" in a list reads as a number | **closed** | home description no longer lists Two by name |

## The six-point check, every card

Tests: (1) stranger understands every word, (2) specific to this game, (3) a sentence, (4) adds something,
(5) readable at phone size, (6) not graded by its author (the copy was written by the marketers, checked here and by
mechanics, so 6 holds for every row).

| Page | Image headline | Title / description | 1 | 2 | 3 | 4 | 5 |
|---|---|---|---|---|---|---|---|
| home | "Ten free number games." | names Sudoku, "a 2048 with no finish line", four vs-computer games | pass | pass | pass | pass | pass |
| fibonacci | "2048, but 2 and 3 make 5." | "tiles follow 1, 2, 3, 5, 8"; "3 and 5 make 8, 5 and 8 make 13" | pass | pass | pass | pass | pass |
| two | "2048 with no finish line." | "past 2048 to 4096 and on, with power-ups from big joins" | pass | pass | pass | pass (nit 3) | pass |
| three | "Make 3, 6 and 9. Line them up to clear." | title and description both open "1 and 2 make 3" | pass | pass | pass | **nit 4** | pass |
| four | "Four in a row, or four that make 10, two of them yours." | "a row of four making 10, two of them yours, wins too" | **nit 1** | pass | pass | pass | pass (3 lines) |
| five | "Add onto their tiles until they burst." | "burst both of the computer's tiles"; "at 5 or more it bursts. Best of five rounds." | pass (nit 2) | pass | pass | pass | pass |
| six | "Add signs between the numbers to make 6." | "can you make 8 8 8 equal 6?"; "+ − × ÷, roots and !" | pass (nit 5) | pass | pass | pass | pass |
| seven | "Drop discs. A 3 pops in a line of three." | "chains of pops"; "its line across or down" | pass | pass | pass | pass | pass |
| nine | "Take turns taking dots. Take the last to win." | "take the last dot to beat the computer"; "Best of five." | pass | pass | pass | pass | pass |
| fifteen | "Be first to hold three numbers that make 15." | "pick three that make 15 before the computer" | pass | pass | pass | pass | pass |
| sudoku | "Classic 9 by 9 with pencil notes. No ads." | "a new puzzle each day, one answer each"; "Three difficulties, undo, ..." | pass | pass | pass | pass (nit 6) | pass |

Every headline is now the card's only line, white, 42 px (about 11 px on the X phone mock): readable, which is what
round 3 was really about. The best of the set: Fibonacci ("2048, but 2 and 3 make 5" explains the whole game in
six words), Seven (the rule by example) and Six's title (a question you want to answer).

## Should-fix (not blocking the ship)

1. **Dead branches for a line that a test forbids.** `tools/og.cjs:93` (`.perks` CSS), `:97` (the
   `COPY[g.id].line ? ... : ""` branch) and `:82` (`COPY.home.line` / `.sub`) can never render now that
   test-share:63 requires `line === ""`. Either drop the `line` field from `share-copy.json` and the branches, or
   keep the field and say in the og.cjs comment that it is held empty on purpose. Today it reads like an unfinished
   feature.
2. **`docs/SHARING.md` is stale.** Line 10 still says the description is "one short line per page (SHORT ...)" and
   line 13 that the card shows "a short line of what it offers". Both describe the rejected design and a constant that
   no longer exists; point them at `tools/share-copy.json` and "name, headline, board".

## Nits

1. **Four's headline is the hardest read**: three lines, and "two of them yours" has no noun for "them" (discs) on
   the image. It is the true version (mechanics: a ten-line needs two of your discs, `four/engine.js:5`), so keep the
   meaning; "Four in a row, or four that make 10 (two yours)." or naming discs would read faster. Marketers' call.
2. Five's "their tiles": "their" is the computer, which the board's COMPUTER label and the title make clear. Fine.
3. Two's description "to 4096 and on": "and so on" or "and beyond" reads less clipped.
4. Three's title and description both open "1 and 2 make 3"; WhatsApp and Slack show both, so the second says it
   twice. The description could start at "Line up 3, 6 and 9 ...".
5. Six's "!" for factorial is game-literate shorthand; "roots and factorials" is plainer and only four characters
   longer (the description is well under 130).
6. Sudoku's image says "No ads." and the description opens with it: harmless repetition, and the only card that
   puts reassurance on the image. Acceptable for the game whose rivals are known for ads.
7. Three's headline breaks "Line / them up" on the card (`text-wrap: balance`); a non-breaking space in "Line them"
   would keep the phrase whole.

## Process note

The round-3 checklist did its job: every line here was written for someone who has not played, then checked for
truth by mechanics, then by me against the six tests, and the label rule is now a test rather than a memory. Add the
six tests to the critic's and cold reader's briefs in `docs/reviews/PERSONAS.md` (my round-3 proposal, still not
done), so the next share or store-listing round starts with them.

## Score

| Surface | R3 | R4 |
|---|---|---|
| Game cards (images) | 8 | 8.5 |
| Home card | 7 | 8 |
| Titles | 7.5 | 8.5 |
| Descriptions | 7 | 8.5 |
| **Overall** | **7.5** | **8.5: ship with the promotion; should-fix 1 and 2 in the same or the next commit** |
