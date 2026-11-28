<!-- SPDX-License-Identifier: Apache-2.0 -->
<!-- Copyright 2026 alvations (Melon Lab) -->
# Share previews, round 2: the cold first-timer

Brief 4 (docs/reviews/PERSONAS.md). I have never heard of Numberics. Someone shared a link; I see only the preview on
my phone. I looked at the phone mocks first (`og-panel/mock-R2-<id>.png` for home, two, sudoku, four, nine, fibonacci,
six: X, LinkedIn, WhatsApp large and small, iMessage, Slack/Discord), wrote my impressions down, then opened the full
images (`og/<id>.png`, also three, five, seven, fifteen), and only after that read round 1 (`REVIEW_SHARE1_COLD.md`).

## 1. Each card in two seconds

| Card | What I think it is, in two seconds | Would I tap? | Tap |
|---|---|---|---|
| home | "Ten number games." A pack of puzzles. The ten tiles are now big enough that I can read Fibonacci, Two, Sudoku under them, and each has a tiny picture of its board. Looks like a polished little arcade. | Probably. "Free" is in the title, and on WhatsApp large and Slack the line "Free, no ads, no sign-up." is visible in full. That is the one card where the reassurance actually reaches me. | 7/10 |
| two | 2048, but it keeps going. Real tiles up to 4096 prove it. | Yes. Still the strongest card: a game I know plus one twist, in five words. | 8/10 |
| sudoku | A Sudoku. The grid has pencil notes and a selected cell, so it looks like a real app, not clip art. | Only if I already want a Sudoku. "One answer only" still reads as "it is a normal Sudoku", not a perk. The real reason to come back, "Daily Sudoku", is the smallest grey text. | 5/10 |
| four | Connect Four with numbers; "four that make ten" is a hook. | Yes, out of curiosity. Board reads at a glance. | 7/10 |
| nine | Coloured tiles with dots, a little "Take" button underneath. "Take from the heaps. Take the last to win." | Maybe not. The Take bar helps: I now see that you take from a tile. But "heaps" still means nothing to me, and the description opens with "Nim", which I have never heard of. | 5/10 |
| fibonacci | A 2048-style board with odd numbers (233, 13, 34). "Join neighbours in the Fibonacci run." | Maybe. I know the word Fibonacci, so it sounds clever, but "neighbours" is ambiguous: neighbouring tiles, or neighbouring numbers in the sequence? The description (1 and 1, 1 and 2, 2 and 3) answers it, but only on WhatsApp large and Slack. | 6/10 |
| six | "Put signs between numbers to make six." Three 8s, a target 6, a square root bracket. Instantly a puzzle I want to try in my head. | Yes. Best hook after Two: it challenges me in the preview itself. | 7/10 |

From the full images only (no phone mock): Fifteen 7/10 (still the clearest of the versus games: YOU and CPU on the
cards), Three 6/10 ("rainbow rows" is pretty but vague), Five 5/10 (what is the "Shield" tag? "at five it bursts" is
clear, the board is not), Seven 5/10 (the grey zigzag discs are unexplained; "a number pops when it fits" does not tell
me fits what).

## 2. Does the text under the image tell me it is free, no sign-up?

**On home, yes. On the game cards, mostly no, because the words sit at the very end of a long description and get cut.**

Every description ends with "Free, no ads, no sign-up." That is the right sentence, but where it lands on my phone:

- **X, LinkedIn, iMessage:** no description is shown at all. Only the title and domain. On every game card the title
  does not say "free" (only home's does). So on three of the six surfaces I learn nothing about price or sign-up.
- **WhatsApp large and small:** the description is cut after one or two lines. On every game card the cut lands
  before "Free" (Two: "...keep going, with power-ups..."; Sudoku: "...and a Daily. Every puzzl..."; Six: "...between
  the numbers ...").
- **Slack/Discord:** three lines; still cut before "Free" on Two ("on Easy,"), Fibonacci ("on Eas"), Six ("then 66,
  6.6, 66"), Nine ("with power-ups."), Sudoku ("Free,"), and Four lands mid-word ("Free, no ads, no sign"). Only
  home shows the full sentence.

So the reassurance is present in the markup but invisible to me on almost every game card. It would reach me if it
came **first** ("Free, no sign-up: Connect Four with numbered discs...") or if the game titles carried "free" the way
home's does. And it still never says what I most fear: "no download" or "plays in your browser". The `github.io`
domain hints at it, but only to someone who knows what GitHub is.

A second waste of that small space: Two's and home's descriptions start by repeating the title word for word ("Two:
2048 with no top tile." / "Numberics: ten number games..."), so the first visible line tells me nothing new.

## 3. What still confuses or puts me off

Numbered, each with where to see it.

1. **"Free, no sign-up" is cut off on every game card** (section 2). Expected: it in the first visible words, or in
   the title.
2. **The small centre crop still cuts the name** (WhatsApp/Telegram small, all seven mocks). Home shows "number
   games" with the grid sliced; Two, Sudoku, Four, Nine show one letter of the yellow name ("o", "ku", "r", "e") and a
   strip of the board; Fibonacci shows "nacci"; Six shows "etween / make six." In this view the picture tells me
   nothing and only the title text works.
3. **Nine is still the hardest to decode.** "Heaps" and "Nim" are puzzle-nerd words. The new Take bar on the board is
   a real improvement, but the headline is unchanged.
4. **Sudoku still sells "one answer only"**, which every Sudoku I know already has. "Daily Sudoku" is still the
   smallest text.
5. **The X domain badge still covers the home card's bottom-left tile** (it sits on the Six tile and its label). On
   the game cards it now lands in empty space under the grey line, which is fine.
6. **" · Numberics" on every game title** pushes the title to two lines on LinkedIn, iMessage and WhatsApp, so
   "Numberics" ends up alone on line two. Not a blocker, but it costs a line I would rather spend on "free".
7. **Small puzzle-reader nits on the full images:** home's Five tile shows "2 + 3 = 5!", which a maths person reads as
   five factorial (120). Six's board shows √(8 ÷ 8 + 8), which is 3, not 6; it is clearly mid-solve, but a stranger
   who checks it in their head (and Six's card invites exactly that) sees a wrong sum with no "?" to mark it unsolved.
8. **Five and Seven pictures are not self-explaining** (full images only): "Shield" and the grey zigzag discs mean
   nothing to me yet.

## 4. Round 1 findings: fixed or not

| Round 1 finding | Status now |
|---|---|
| 1. Small centre crop cuts the name off | **Not fixed.** Same on every card (item 2 above). |
| 2. Nine could not be decoded ("heaps", "Nim") | **Partly.** The board now shows a Take bar, which helps; the headline and description words are unchanged. |
| 3. Sudoku's selling point is "one answer only"; Daily is the smallest text | **Not fixed.** Same copy, same sizes. |
| 4. Home tiles illegible at phone size | **Fixed.** Bigger tiles, readable names, a mini board per game. Now a reason to tap, not decoration. |
| 5. X domain badge covers bottom-left | **Fixed on game cards** (empty space there now); **not on home** (covers the Six tile). |
| 6. The on-image "Free · no ads" line wraps or truncates | **Fixed** by removing the line (round 1's B), as recommended. |
| 7. Say "no sign-up, no download" in the description text | **Half done.** "Free, no ads, no sign-up." is now in every description, but at the end, where every game card's preview cuts it off. "No download" / "plays in your browser" is still missing. |

## Verdict

The images are better than round 1: home now sells the collection, Six and Fibonacci join as decent hooks, and the
stray on-image line is gone. The text under the image is where it falls short: the free, no-sign-up promise exists but
I never get to read it on a game card. Move it to the front of the description (and add "no download"), and fix the
centre crop and Nine's headline.

Tap scores: home 7, Two 8, Sudoku 5, Four 7, Nine 5, Fibonacci 6, Six 7. Full images only: Fifteen 7, Three 6, Five 5,
Seven 5.
