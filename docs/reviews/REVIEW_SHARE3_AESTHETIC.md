<!-- SPDX-License-Identifier: Apache-2.0 -->
<!-- Copyright 2026 alvations (Melon Lab) -->

# Share round 3: craft review of the line under the blurb

Reviewer: craft (brief 3). Round 1 of this reviewer: `REVIEW_SHARE1_AESTHETIC.md`; triage `TRIAGE_SHARE.md`.
The owner's call that starts this round: "The grey phrases make no sense." Scope: the small grey line under each
game's blurb on the 1200x630 share images (`tools/og.cjs`, `.perks`: 32 px, weight 650, `--mute` #a5a7bd, 20 px
under the blurb). I looked at all eleven cards in each of the three contact sheets (V0 current, V1 no line, V2 one
plain sentence per game), the full V2 images, and the phone mocks for home, two, four, six, nine, fifteen and
sudoku in all three variants.

Phone scale, as in round 1: the X phone card is about 335 px wide, so the image is drawn at about 0.28x. The
42 px blurb becomes about 11.7 px (readable); the 32 px grey line becomes about 9 px, under the 10 px floor where
text turns into texture.

## Verdict: V1 (no line)

Drop the line on every game card. The title, one white blurb and the board are the whole card. Home is the same in
all three variants and stays as it is.

## Findings

1. **High. The line is unreadable where the image is mostly seen.** At 9 px on an X or iMessage phone card, grey
   #a5a7bd on #12131a, the V2 sentences read as a grey smear in every mock (mock-V2-two, -nine, -four). A line
   that has to be zoomed to read is clutter, not information. V0 had the same problem, which is part of why its
   phrases read as noise.
2. **High. V2 mostly repeats the blurb or the board.** Card by card:
   - Fibonacci: "Swipe to join 1 and 1, 2 and 3, 5 and 8" restates "Join neighbours in the Fibonacci run", and the
     wrap breaks a pair ("1, 2 / and 3"), so it reads as a list of numbers.
   - Two: "Keep joining past 2048. There is no last tile." says "2048 with no top tile" again, with 2048 twice.
   - Three: "line up a rainbow" repeats "make rainbow rows".
   - Four, Five, Nine: three cards open "You against the computer"; side by side in a feed they look templated.
   - Six and Sudoku: both end "every day"; Sudoku's "A new Daily Sudoku every day" repeats "Daily" and "day".
   - Seven: "Lucky Seven" is an in-game name a stranger cannot decode.
   - Fifteen: "Noughts and crosses, played with numbers" is the one line that adds meaning, but it is a second
     description beside a blurb that already works.
   One good line in ten is not a reason to keep a second tier on all ten.
3. **High. The description under the image already carries the detail.** WhatsApp, LinkedIn-style unfurls and
   Slack print the og:description ("Free, no ads, no sign-up. Take turns lowering number tiles; whoever takes the
   last one wins. Best of five against the computer.") right under the card. The image's job is the name and the
   board; the sentence belongs in the text, where it is legible.
4. **Medium. V2 crowds X's domain label.** X lays "alvations.github.io" over the bottom-left of the image. In
   mock-V2-two and mock-V2-nine the second grey line ends a few px above that chip, so the left column runs into
   the overlay. V1 leaves clear dark space between the blurb and the chip on every card.
5. **Medium. V1 has the clearest hierarchy.** Three steps, each a different weight: gold title, white blurb, board.
   With the grey line the eye has a fourth, weaker step that competes with the board for the last glance. On every
   V1 card the blurb sits level with the middle of the board, which reads balanced, not empty.
6. **Low. V1 leaves the lower left dark.** About 220 px under the blurb is empty on the game cards. This is fine
   and reads as calm next to a busy board; I do not recommend moving or enlarging anything to fill it (no design
   change that was not asked for). If the owner ever wants it filled, the answer is a larger blurb, not a new line.
7. **Low. Two blurbs are short.** Two ("2048 with no top tile.") and Five carry the whole card in one line or two.
   They read well in V1; no change.

## If a line is kept anyway (fallback specs, only if the owner overrules)

Use V2's text per game, with these fixes and settings, so the line is at least legible at phone size:

- Size 36 px (about 10 px on a phone), line-height 1.2, weight 600, colour `--mute` #a5a7bd (contrast about 6:1 to 7.8:1 over the
  gradient background; do not use `--faint`, it fails at this size).
- Margin-top 16 px under the blurb. Max two lines, `text-wrap:balance`, width the same 560 px column; cut any
  sentence that needs three.
- Rewrite the repeats: Two, Three and Sudoku must not restate their blurb; Four, Five and Nine must not share an
  opening; Seven must not use "Lucky Seven"; Fibonacci must not wrap inside a pair.
- Keep the bottom of the left column at least 90 px above the image's bottom edge, clear of X's domain chip.

Even set this way it adds less than it costs. Pick V1.
