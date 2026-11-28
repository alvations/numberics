<!-- SPDX-License-Identifier: Apache-2.0 -->
<!-- Copyright 2026 alvations (Melon Lab) -->

# Share round 1: craft review of the link previews

Reviewer: craft (brief 3). Scope: only the 1200x630 preview images (`tools/og.cjs`) and how they sit in the
phone-size mocks for X, LinkedIn, WhatsApp (large and small), iMessage, Slack and Discord. I looked at every A and
B image for all eleven ids and at the A and B mocks for home, two, sudoku, four and nine.

Phone scale used below: the X phone card is about 335 px wide, so the image is drawn at about 0.28x. A size in
the 1200 px source multiplies by 0.28 to get what a reader sees: 116 px becomes 32 px, 40 px becomes 11 px,
26 px becomes 7 px, 22 px becomes 6 px. Anything under about 10 px on a phone is texture, not text.

## Verdict on the footer line: B (drop it)

The "Free · no ads · no sign-up · plays in your browser" line is not necessary. Choose **B**.

1. **Nobody can read it where it matters.** It is 24 px in the source, about 6.7 px on a phone. In every mock it
   is a grey smear under the perks line.
2. **On game cards it wraps to two lines** ("...plays in your / browser") in all ten A images, so it takes two
   lines of the most crowded corner. (The generator now has a shorter `FOOT_GAME`, "Free · no ads · no sign-up",
   but the A renders show the long line wrapping; either the renders are stale or the short line is not used.
   Moot if B is chosen.)
3. **It sits in X's dead zone.** X lays its dark domain label over the image's bottom-left corner; in mock-A-two
   the label lands right on top of the footer and the URL.
4. **The text under the image already says it.** The home og:description reads "Free, no ads, saved on this
   device", and every network except X prints that description under the image. Saying it twice, once
   illegibly, adds nothing.
5. **It is the weakest claim on the card.** "Free, no ads" is what every browser game says. The board is what
   earns the click; B gives the board and title more room to breathe and the left column reads in three steps
   (name, blurb, perks) instead of five.

If the owner still wants the promise somewhere, it belongs in the og:description of each game page (text the
networks render at full size), not in the image.

## Findings

### High

**H1. Drop the URL line from every game card, and keep the bottom-left 440 x 90 px of every card empty.**
At 22 px it is 6 px on a phone, every network already prints the domain beside or under the image, and on X it is
exactly where the domain label is drawn (mock-B-two, mock-B-nine, mock-B-sudoku: the label covers it). Rule for
`og.cjs`: nothing meaningful in x 0 to 440, y 540 to 630. The home card's URL is bottom-right and is safe; it can
stay, but it too is redundant and could go.

**H2. Sudoku says "One answer only" twice, and its perks line wraps.** Blurb: "The classic 9 by 9. One answer
only."; perks: "One answer only · Daily Sudoku · three levels", which breaks onto a second line ("levels") at
560 px. Change `PERKS.sudoku` to "Daily Sudoku · three levels · pencil notes" (pencil notes is in the page's own
description) or simply "Daily Sudoku · three levels". It must fit one line.

**H3. The perks line is too small and competes with the title.** 26 px is 7 px on a phone, and it is set in the
same gold as the 116 px title, so the eye jumps title, perks, blurb instead of title, blurb, perks. Raise it to
32 px (9 px at phone, the smallest size that still reads as words) and set it in `var(--mute)` or `var(--ink)` at
weight 700, not gold. Gold stays the title's colour alone.

**H4. Two's board is not its best face.** Seven of sixteen cells are empty, the whole top row is blank, and the top
tile is 128, which undersells "2048 with no top tile". At phone size it reads as a half-finished game. Two should
show a full or nearly full board whose top tile is past 2048 (for example 4096 or 8192 in a corner, a chain of
2048, 1024, 512... beside it). This is the one card where the board must prove the blurb. Note: `window.__demo()`
also feeds the README screenshots, so changing it changes another visible artefact; prefer an og-only state in
`og.cjs` (for example a `__ogDemo()` if defined, else `__demo()`) and take the change to the owner as a question,
per the no-unasked-design-change rule.

### Medium

**M1. Two's perks repeat its blurb.** Blurb "2048 with no top tile." plus perks "Past 2048, no ceiling · Easy,
Medium, Hard" says the same thing twice. Make `PERKS.two` "Easy, Medium, Hard · power-ups", matching Fibonacci
and Three.

**M2. Fibonacci, Four and Seven also show mostly empty boards.** Fibonacci's top row is blank. Seven's board is
two thirds empty holes with grey "crushed" discs; at phone size the coloured action is a small cluster bottom
centre. Four is the shortest board (about 400 px tall in a 520 px box), so it looks smaller than its siblings.
Fixes, in order of cost: (a) for 7-column boards, crop the screenshot to the bottom 5 rows so the discs fill the
frame; (b) let short boards scale up to the 470 px width (`.shot img` already allows it; give the shot box
`width:500px` and let the image use `width:100%` when its aspect is wider than 470:520). Same og-only caveat as H4
if the state itself changes.

**M3. Six's card shows UI chrome and a wrong sum.** The screenshot includes the "() Brackets / Clear / Show answer"
buttons and "= 3" under the target 6. At phone size the buttons are noise and the visible maths is a failure state.
Crop the shot to the target, the three tiles and the bracket (stop above the "= 3" line), or use a solved state
that reads "= 6".

**M4. The home card's grid of ten is texture at phone size.** The game names are 21 px (6 px on a phone) and the
card art is 84 px tall (23 px). It still works as "lots of colourful games", which is its job, but the subline
(30 px, 8 px on a phone) is unreadable too and repeats the og:title ("from Fibonacci to Sudoku"). Proposal: drop
the `.sub` line, raise `h1` from 80 to 96 px, and give the grid the space: `.g .pv` height 84 to 118 px, `.g b`
21 to 28 px. That makes the names about 8 px and the art about 33 px on a phone, enough to recognise Sudoku's grid
and Four's discs. Also raise `.row` so its bottom sits at least 100 px above the image's bottom edge; today the Six
card's label corner is within reach of X's domain label (mock-B-home).

**M5. The centre-square crop (WhatsApp and Telegram small) says nothing on game cards.** The centre 630 x 630
square is x 285 to 915: it cuts the title mid-word ("doku", "ne") and shows the left 40 percent of the board, so
the thumbnail is two half-things. The text beside the thumbnail carries the name, so this is not fatal, but the
board alone would be a far better thumbnail. Move the board left so its centre sits nearer x 760, and shrink the
text column to 500 px: then the square holds most of the board. A cheap middle ground: `.shot{ right:150px }`
with the text column `width:480px`; check that the 116 px titles ("Fibonacci", "Fifteen") still fit, dropping to
104 px if needed.

**M6. Blurbs leave one-word widows.** "bursts.", "make ten.", "make six." sit alone on a second line at 40 px in a
560 px column. Add `text-wrap: balance` to `.blurb` (Chromium, which renders these, supports it). Keep the 40 px
size: it is the smallest that reads on a phone (11 px).

### Low

**L1. Dark is the right call for light feeds.** In the light LinkedIn, WhatsApp and iMessage mocks the dark cards
stand out as a solid block with bright tiles; a lighter treatment would blend into white chrome. Keep dark. In
dark feeds (X dark, Discord) the edge can disappear; the radial highlight at 78 percent is too faint to separate
the card. Brighten its centre colour from `#262a3d` to about `#2d3350`, or add a 1 px `rgba(255,255,255,.06)`
inset border on `body`.

**L2. The brand row is the right size.** 30 px wordmark with the 46 px mark reads as "Numberics" at phone size
(8 px plus a recognisable four-square logo). No change.

**L3. Fifteen labels the opponent "CPU" inside the board while the perks say "Play the computer".** Not an og
issue, but the preview puts the two words side by side.

**L4. Five's "COMPUTER" and "YOU" labels are about 4 px on a phone.** Fine as texture; the four big tiles carry
the card.

## What works

The game name in gold at 116 px is the strongest element on every card and reads at 32 px on a phone; Three,
Nine, Fifteen and Sudoku have full, colourful boards that say what the game is at a glance; the family look is
consistent across all eleven.
