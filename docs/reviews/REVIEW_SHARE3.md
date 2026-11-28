<!-- SPDX-License-Identifier: Apache-2.0 -->
<!-- Copyright 2026 alvations (Melon Lab) -->

# Link previews, round 3: the critic (the grey line under the blurb)

Brief 1 (harsh-impartial critic), memory kept: `REVIEW_SHARE1.md` (6/10), `REVIEW_SHARE2.md` (7.5/10),
`TRIAGE_SHARE.md`. The owner rejected the small grey line on every game card ("The grey phrases make no sense... put
it through the panel properly"). Inputs: contact sheets V0 (current `PERKS`, `tools/og.cjs:23-34`), V1 (no line),
V2 (one plain sentence per game, `og-panel3/v2.json`), the full 1200x630 images and the phone mocks (X, LinkedIn,
WhatsApp large and small, iMessage, Slack) for home, Two, Sudoku, Four, Nine, Fifteen and Six. Also read:
`tools/share.cjs` (SHORT and `title()`), the `<!-- share -->` block of every `index.html`, and each page's own
`<meta name="description">`.

**Pick: V1 (no line). Score for V1: 8/10 for the images; 7.5/10 overall until the should-fixes on the text below land.**

## 1. Why V0 failed (so the fix does not repeat it)

V0 was not a sentence. It was the game's settings panel read out loud, in the game's own vocabulary:

| Card | V0 line | What a stranger gets from it |
|---|---|---|
| Fibonacci, Two, Three | "Easy, Medium, Hard · power-ups" | three button labels and a feature noun; nothing about the game |
| Four, Five, Nine, Fifteen | "Play the computer · three levels" | the same words on four cards |
| Six | "Climb the levels · Daily Six" | "Climb" is a mode button; "Daily Six" under a title that already says Six |
| Seven | "Classic, Blitz and Daily" | three mode buttons; "Blitz" means nothing before you play |
| Sudoku | "Daily Sudoku · three levels" | the only half-useful one |

Five distinct mistakes, each one worth a rule:

1. **UI labels, not meaning.** Easy / Medium / Hard, Classic / Blitz / Daily, Climb, Daily Six are the names of
   buttons (`three/index.html:45-47`, `seven/index.html:49-51`, `six/index.html:49-50`). They mean something only to
   someone who has already opened the game, which is exactly who a link preview is not for.
2. **Not specific.** A line that is identical on three or four cards is about the site, not the game. Seven of ten
   cards carried one of two stock lines.
3. **A spec list, not a sentence.** Fragments joined by a middle dot read as metadata (a store listing's tag row),
   and metadata in grey reads as small print. People skip small print.
4. **Says nothing the card does not.** Every game has difficulty levels; saying so sells nothing. The blurb above it
   already did the selling.
5. **Too small to be read.** 32 px on a 1200 px card is about 7 to 9 px in the X and WhatsApp phone mocks
   (`mock-V0-four.png`): the eye sees a grey smear, which is the "makes no sense" the owner saw, whatever the words.

## 2. Did earlier rounds miss this? Yes, and the panel caused part of it

- Round 1 asked for a "perks line" and then **wrote the failing copy itself**: `REVIEW_SHARE1_AESTHETIC.md:46-48`
  proposed "Daily Sudoku · three levels · pencil notes", `:66-67` proposed "Easy, Medium, Hard · power-ups, matching
  Fibonacci". `TRIAGE_SHARE.md` then records the line as fixed because it "says only true things".
- Round 1 cold and all-ages readers flagged the grey text as unreadable (`REVIEW_SHARE1_COLD.md:27`,
  `REVIEW_SHARE1_AGES.md:34,78`). That was read as a size problem and solved with size (26 px to 32 px).
- Round 2 cold came closest (`REVIEW_SHARE2_COLD.md:16`: "the real reason to come back, Daily Sudoku, is the
  smallest grey text") and was again triaged as legibility.
- **I marked it fixed** (`REVIEW_SHARE2.md:31`: "S5 perks legibility, fixed, 32 px grey, one line on every card").
  I checked size, wrapping, truth and repetition of the blurb. I never asked what the words mean to someone who has not
  played. That is the miss, and it is mine as much as the panel's.

The pattern: every check was a property of the text (fits, true, not duplicated, legible) and none was a property of
the reader (understands it, wants it). A line can pass all four and still be noise.

## 3. V1 vs V2

**V1 (no line)** is the right answer, for three reasons.

- The card already has the three things a preview needs: brand, name, one-line pitch (the blurb), and the real board.
  Round 1 craft said the same (`REVIEW_SHARE1_AESTHETIC.md`: "name, blurb, perks instead of five"); V1 is one more step
  down that road, and the hierarchy is now unambiguous: gold name, white blurb, board.
- The job V0 tried to do already has a home that people can read: the description under the image
  (`share.cjs` SHORT), shown at full size by WhatsApp, Slack, Discord and Facebook (`mock-V1-four.png`). Where the
  network shows no description (X, LinkedIn, iMessage) the title carries the blurb.
- It removes the X label collision risk: in V2 the two-line grey sentence ends just above X's domain label in the
  bottom-left corner on every vs card (`mock-V2-four.png`, X phone), the corner round 1 agreed to keep empty.

**V2** fixes mistake 3 (they are sentences) but repeats mistakes 2, 4 and 5, and adds new ones:

| Card | V2 line | Problem |
|---|---|---|
| Four, Five, Nine | "You against the computer, ..." | the same opening on three cards (mistake 2 again) |
| Two | "Keep joining past 2048. There is no last tile." | restates the blurb "2048 with no top tile" (mistake 4) |
| Sudoku | "A new Daily Sudoku every day." | tautology: Daily ... every day |
| Six | "A new line to solve every day." | "line" is Six's jargon; and it sells the Daily, while Climb is the default mode (`six/index.html:49`, `aria-pressed="true"`) |
| Three | "Make 3, 6 and 9, then line up a rainbow." | "rainbow" is unexplained game vocabulary |
| Fibonacci | "Swipe to join 1 and 1, 2 and 3, 5 and 8, and on." | "and on" is a typo for "and so on"; the number list parses only if you know the rule |
| Seven | "Pop seven in one chain for a Lucky Seven." | true (`seven/engine.js:8`), but a named feature again |
| Fifteen | "Noughts and crosses, played with numbers." | the best line of the set; British (US readers say tic-tac-toe) |

And every V2 line wraps to two lines at the same 32 px grey, so on a phone it is still 7 to 9 px. A sentence nobody
can read is no better than a fragment nobody can read. V2 is the right instinct put in the wrong place.

## 4. Do the share titles and descriptions have the same problem?

Mostly no: the descriptions are sentences, readable, and specific. But the V0 mistake does leak into them in places.

### Blocker
- **B1. V0 must not ship.** The owner has rejected it; `og/*.png` on the branch are V0. Re-render with `PERKS` gone
  (V1), regenerate `og/STAMP`, `npm test` green (`test-share.js` checks the stamp).

### Should-fix
- **S1. Fibonacci and Two descriptions end in tier labels**, the exact V0 mistake moved into the text:
  `tools/share.cjs:18` "... with no top tile, on Easy, Medium or Hard." and `:19` "... and keep going, on Easy, Medium
  or Hard." Cut the tail: it is true of every tile game here and sells nothing.
- **S2. "Daily" as a label, not a word.** `share.cjs` six: "A new Daily Six every day." (the same tautology as V2's
  Sudoku), and sudoku: "... and a Daily puzzle." (capital D mid-sentence is a button name). Say "a new puzzle every
  day" / "a new line every day" in plain words.
- **S3. Sudoku: "free undo" right after "Free, no ads, no sign-up."** The second "free" reads as price, or as a
  repeat. Use "unlimited undo" or drop it (pencil notes is the stronger perk).
- **S4. Seven's description uses game vocabulary**: "a 7 by 7 well", "the length of its run" (`share.cjs` seven).
  "Drop numbered discs into a 7 by 7 grid; a disc pops when its number matches how many discs are in its row or
  column" is longer but needs no prior knowledge. Check it still fits WhatsApp's ~100 characters after the
  reassurance; if not, drop "7 by 7".
- **S5. Dead code and a stale doc once V1 lands.** `tools/og.cjs:23-36` (`PERKS`, the `OG_PERKS` variant hook),
  `:103` (`.perks` CSS) and the `PERKS[g.id]` branch at `:107` become dead; `docs/SHARING.md:13` still says the card
  shows "a short line of what it offers". Remove and update in the same commit (keep `OG_PERKS` only if the panel
  will run variants again; then say so in the comment).
- **S6. Guard it, do not trust a reviewer to remember.** Add to `tests/test-share.js`: no share title or description
  may contain a mode or difficulty button label of its own page (read the `data-level` / `data-mode` button texts
  from each `index.html`, so the list never drifts), and no two game descriptions may share an opening clause.
  The cheap, mechanical half of section 5 below.

### Nit
- **N1. Fibonacci's title says Fibonacci twice**: "Fibonacci: join neighbours in the Fibonacci run · Numberics"
  (`share.cjs:24-27` builds it from the owner-approved blurb). Report to the owner; do not rewrite the blurb here.
- **N2. Five says "first to three rounds", Nine says "best of five"** for the same match format. Pick one wording.
- **N3. Home description "Fibonacci, Two, Sudoku and seven more"**: in a list, "Two" reads as the number. Low
  stakes; "Fibonacci, Sudoku and eight more" avoids it.
- **N4. Fifteen's V2 line is a real hook** ("noughts and crosses with numbers"). If it is wanted, it belongs in the
  description, not the image, and with "tic-tac-toe" for US readers. Owner's call; not a fix.
- **N5. V1 leaves the lower left of short-blurb cards (Two, Sudoku) empty.** Acceptable: that corner is X's label
  area, and the board on the right balances it. Do not fill it.

## 5. What the panel checks from now on (every share surface, every round)

For every line of text on an image, title or description, each reviewer asks, and the triage records the answer:

1. **Stranger test.** Would someone who has never opened this game understand every word? No button labels (tier,
   mode, power-up names), no game-only nouns (rainbow, Flush, well, run, Blitz, Climb, Lucky Seven) unless the same
   line explains them.
2. **Specific test.** Is this line about this game? A line that appears, or opens the same way, on two or more cards
   fails.
3. **Sentence test.** Could you say it out loud to a friend? Dot-joined fragments fail.
4. **Adds-something test.** Does it say something the name, blurb and board do not? If not, cut it.
5. **Phone-size test.** Read it in the X phone mock. Below about 10 px it is decoration, not copy: cut it or move it
   to the description.
6. **Reviewers do not grade their own copy.** A line a reviewer proposes goes through tests 1 to 5 in the next round
   by a different reviewer, with the cold reader asked "what does this line mean?" (not "can you read it?").

Tests 1 and 2 are partly mechanical and belong in `test-share.js` (S6); 3 to 6 stay with the panel. Propose adding
this list to `docs/reviews/PERSONAS.md` under the critic's and cold reader's briefs so it is not lost with this round.

## Verdict

| Surface | R2 | R3 (V1, before should-fixes) | Note |
|---|---|---|---|
| Game cards (images) | 7.5 | 8 | cleaner hierarchy; nothing on the card a stranger cannot read |
| Home card | 7 | 7 | unchanged by this round (it never had the line) |
| Titles | 7.5 | 7.5 | fine; N1 is the owner's blurb |
| Descriptions | 7.5 | 7 | S1 to S4 are the V0 mistake in text form; marked down now that I know to look |
| **Overall** | **7.5** | **7.5, 8 once S1 to S6 land** | V1 ships; V0 must not (B1) |
