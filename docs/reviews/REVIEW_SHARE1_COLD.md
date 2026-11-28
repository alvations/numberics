<!-- SPDX-License-Identifier: Apache-2.0 -->
<!-- Copyright 2026 alvations (Melon Lab) -->
# Share previews, round 1: the cold first-timer

Brief 4 (docs/reviews/PERSONAS.md). I have never heard of Numberics. A friend dropped a link in a chat, or someone
I follow posted it. I see only the preview, at phone size, while scrolling. I looked at the phone mocks
(`og-panel/mock-A-<id>.png`, `mock-B-<id>.png` for home, two, sudoku, four, nine) first, as a scroller would, and
only then opened a few full images (`og-panel/A/fifteen.png`, `A/two.png`) to check what I had missed.

## 1. Each card in two seconds

| Card | What I think it is, in two seconds | Would I tap? |
|---|---|---|
| home | "Ten number games." Some puzzle collection, Fibonacci to Sudoku. The ten little tiles are too small to read as games; they read as a colourful app-store grid. | Maybe. I tap if the friend said something about it. The headline is clear; nothing on it tells me which game is the fun one. |
| two | 2048. "2048 with no top tile" instantly makes sense to me because I have played 2048, and the real tiles (32, 128, 64) prove it. | Yes. Strongest card. Known game plus one twist, in five words. |
| sudoku | A Sudoku. The grid says it before I read a word. "One answer only" means nothing to me as a perk; I assume every Sudoku has one answer. | Only if I already want a Sudoku. Clear, but no reason to pick this one over the one on my phone. |
| four | Connect Four with numbers. "four that make ten" is a hook: I want to know how that works. | Yes, out of curiosity. The disc board is recognisable at a glance. |
| nine | Coloured tiles with dots, "Take from the heaps". I did not get it. "Heaps" is a word I do not use; the description says "Nim", which I have never heard of. | Probably not. Pretty, but I cannot picture the game in two seconds. |

From the full images only (not in the phone mocks): Fifteen ("Pick three numbers that make fifteen", YOU and CPU
labels on the cards) is surprisingly clear and inviting; I would tap that.

## 2. The "Free · no ads · no sign-up · plays in your browser" line (A vs B)

**It did not change whether I would tap. B, without it, is my pick.**

- **I did not read it at phone size.** In every mock it is the smallest, greyest text on the image, below the yellow
  line. I only noticed it when I flipped between A and B side by side, looking for the difference. Scrolling, my eye
  goes headline, picture, done.
- **On X it is mostly hidden.** The `alvations.github.io` domain badge sits on the bottom-left of the image and covers
  that exact corner (home, two, sudoku, four, nine). On home the badge sits right on top of the line.
- **It is not the same line on every card.** On Four it reads only "Free · no ads · no sign-up" (the "plays in your
  browser" part is gone). On Two, Nine, Sudoku and Fifteen it wraps and leaves "browser" alone on its own line,
  which looks like a layout slip and pushes the URL down.
- **In the WhatsApp/Telegram small crop it is unreadable** in both variants; the crop shows only a slice of the middle.
- **It is already said elsewhere.** The home title is "ten free number games", and the home description says "Free,
  no ads, saved on this device." On WhatsApp large and Slack/Discord that text is right there under the image, in
  normal-size type I actually read.

Does knowing there is no sign-up or app install matter? Yes, a little: the thing that stops me tapping a game link is
fear of an app-store redirect or a "create an account" wall. But I find that out from the text under the image (and
from the plain `github.io` domain, which looks like a web page, not a store), not from 10-pixel grey type on the
picture. So: **say it in the description text, not on the image.** "No sign-up, no download" is worth more there than
"saved on this device", which as a stranger I do not care about yet.

## 3. What confused me, what put me off, what would make me tap

Numbered, each with where to see it.

1. **Small centre crop cuts the name off** (WhatsApp/Telegram small, all five mocks, A and B). Home shows "umber
   games."; Two, Four, Nine and Sudoku show a sliver of the yellow name and a sliver of the board. In that view the
   picture tells me nothing and only the title text works. Expected: the game name or the board survives a square
   centre crop.
2. **Nine is the one card I could not decode.** "Take from the heaps. Take the last to win." plus dot tiles. "Heaps"
   and "Nim" are puzzle-nerd words. Expected: a plain hook, the way Four's "four that make ten" works.
3. **Sudoku's selling point is not a selling point to me.** "One answer only" and "The classic 9 by 9" tell me it is a
   normal Sudoku. "Daily Sudoku" in the yellow line is the real reason to come back; it is the smallest thing there.
4. **Home tiles are illegible at phone size.** Ten tiny boards with tiny labels. The headline does all the work; the
   grid reads as decoration. Not a blocker, just no hook.
5. **The X domain badge covers the bottom-left of every image** (both variants). Anything put in that corner is lost
   on X.
6. **The A line wraps or truncates inconsistently** (point 2 above): a stray "browser" on its own line on Two, Nine,
   Sudoku, Fifteen; cut short on Four.
7. **What makes me tap:** a game I recognise plus one twist (Two, Four, Fifteen do this), a friend's note above the
   card, and a title that says "free" (the home title already does). A clear "plays in your browser, no download" in
   the text under the image would remove my last hesitation.

## Verdict

- A vs B: **B**. The line went unread at phone size, is covered on X, wraps or truncates on several cards, and
  repeats what the title and description already say. Put "no sign-up, no download" in the description text instead.
- Tap-worthiness: Two 8/10, Four 7/10, Fifteen 7/10 (full image only), home 6/10, Sudoku 5/10, Nine 4/10.
