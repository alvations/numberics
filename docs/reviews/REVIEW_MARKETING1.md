<!-- SPDX-License-Identifier: Apache-2.0 -->
<!-- Copyright 2026 alvations (Melon Lab) -->

# Share previews, round 3: the game studio marketer

Brief 6 (docs/reviews/PERSONAS.md, O-20). I looked at the three contact sheets (V0 current grey lines, V1 no grey
line, V2 one plain sentence), the phone mocks for home, two, sudoku, four, nine, fifteen and six on every network, the
`<!-- share -->` blocks, tools/share.cjs, TRIAGE_SHARE.md and the round 1 and 2 reviews. Per the owner's scope change I
rework all the share copy (headline, second line, title, description) for home and every game; the games page's own
cards are not touched. Every line was checked against the game's page description, its How to play and docs/DESIGN.md
(the fact behind each is in section 4).

## 1. Verdict on the three variants

| Variant | Score | Why |
|---|---|---|
| V0, grey feature tags | 4/10 | The owner is right. "Easy, Medium, Hard · power-ups", "Play the computer · three levels" and "Classic, Blitz and Daily" are spec-sheet tags. A stranger does not know the game yet, so a list of its modes answers a question nobody asked. Five of ten cards say the same thing ("three levels"), so the line also stops telling the games apart. Store pages put feature bullets below the fold, never in the hero. |
| V1, no second line | 6/10 | Cleaner, and the big name plus board carries Two, Four and Sudoku. But it leaves the weak headlines alone ("Take from the heaps", "a number pops when it fits", "Join neighbours in the Fibonacci run"), and those are exactly the cards round 2's first-timer scored 5/10. Removing noise is not the same as adding a reason to tap. |
| V2, one plain sentence | 7/10 | The right idea: a sentence a person would say. Fifteen's "Noughts and crosses, played with numbers" is the best tap-earner on the sheets (but it spoils a surprise the game hides on purpose: section 4), and Two's "There is no last tile" is a real hook. It falls short where the line is generic ("You against the computer, on three levels" on Four, Five and Nine is V0 in sentence form), and in hierarchy: the best hook (Fifteen's) sits in the smallest, greyest type under a weaker white headline. |
| Proposed (section 3) | 8.5/10 (my estimate) | V2's approach with the hook promoted to the white line and the second line used for the one concrete fact that proves it. |

**Pick: V2's approach, rebuilt as section 3.** If only one of the three rendered sets can ship today, ship V2 over V1
over V0.

## 2. The principles behind the rework

1. **The white headline is the hook; it is the only line most people read.** On X, LinkedIn and iMessage the image is
   the whole pitch (round 2: no description shown). A thumb stops for a game it already knows plus a twist, or a
   puzzle it can try in its head. So each headline leads with an anchor the stranger owns (2048, Connect Four,
   Sudoku) or with a tiny concrete puzzle (8 8 8, make 6; 2 and 3 make 5).
2. **The second line is worth having only when it proves the headline.** It is one concrete rule, number or
   reason to come back (a Daily), never a list of modes or levels. Where nothing beats the headline (home), there is no
   line. Keep it grey and smaller: the hierarchy name > headline > line is right; V2's mistake was the content, not
   the order.
3. **Concrete beats clever.** "Count in threes, make rainbow rows" and "Take from the heaps" are pretty but tell a
   stranger nothing they can picture. Numbers on a number-game card are free proof.
4. **Puzzle jargon costs taps.** No "heaps", no "Nim", no "Misere" on the share surfaces; they belong in How to play.
5. **The title is the headline in text.** LinkedIn, iMessage and WhatsApp small show only the title under the image;
   WhatsApp small barely shows the image at all. So the title is "Name: hook · Numberics", the hook being the white
   headline (or, where the headline leans on the picture, Six's, the rule in words). Keep " · Numberics": it is the
   only brand signal on LinkedIn and iMessage.
6. **The description keeps the reassurance first** (round 2 S1), then says what the image could not: the rule in one
   breath, or what makes it different. Under 130 characters so WhatsApp and Slack show it whole.
7. **One "versus the computer" message, not three.** Four, Five, Nine and Fifteen each get their own hook; who you play
   against goes in the line or description only where it helps.

## 3. Proposed copy, home and every game

Big name = the game's name, unchanged. Lengths in brackets (title max 70, description about 130).

| id | Big name | White headline | Second line | Share title (og:title) | Description (og:description) |
|---|---|---|---|---|---|
| home | (logo only) | Ten number games. | (none) | Numberics: ten free number games, from Sudoku to 2048 (53) | Free, no ads, no sign-up. Sudoku, 2048 with no top tile, Connect Four with numbers and seven more, in your browser. (115) |
| fibonacci | Fibonacci | Slide tiles. 2 and 3 make 5. | Tiles join as the sequence does: 1+1, 2+3, 3+5, 5+8. | Fibonacci: slide tiles, and 2 and 3 make 5 · Numberics (54) | Free, no ads, no sign-up. Like 2048, but tiles join as the Fibonacci sequence does: 2 and 3, 3 and 5. No top tile. (114) |
| two | Two | 2048, and then keep going. | 4096, 8192 and up. There is no top tile. | Two: 2048, and then keep going · Numberics (42) | Free, no ads, no sign-up. Slide and join tiles past 2048, to 4096 and beyond. There is no top tile. (99) |
| three | Three | Make threes. Line up 3, 6, 9. | Every swipe moves one step. A 3, 6, 9 line flushes away. | Three: make threes, then line up 3, 6, 9 · Numberics (52) | Free, no ads, no sign-up. 1 and 2 make 3, then 6, then 9. Line up 3, 6, 9 for a rainbow flush. (94) |
| four | Four | Connect Four, with numbers. | Line up four of yours, or four that make ten with two of yours. | Four: Connect Four, with numbers · Numberics (44) | Free, no ads, no sign-up. Win with four of yours in a row, or a row of four that makes ten with two of yours. (109) |
| five | Five | A number duel you can always win. | Add tile onto tile. At 5 or more it bursts. Burst both of theirs. | Five: a number duel you can always win · Numberics (50) | Free, no ads, no sign-up. Add one tile onto another; at 5 or more it bursts. Burst both of the computer's to win. (113) |
| six | Six | 8 8 8. Make it 6. | Use + − × ÷, roots and !. Six new lines every day. | Six: put signs between 8 8 8 to make 6 · Numberics (50) | Free, no ads, no sign-up. Put signs between numbers to make 6, then 66, 666 and more. Six new lines every day. (110) |
| seven | Seven | Drop a 3 in a line of 3. Pop. | Pop exactly seven in one chain for a Lucky Seven. | Seven: drop a 3 in a line of 3 and it pops · Numberics (54) | Free, no ads, no sign-up. Drop numbered discs; each pops when its number matches the length of its line. (104) |
| nine | Nine | Take the last one to win. | Lower any tile each turn. Best of five against the computer. | Nine: take the last one to win · Numberics (42) | Free, no ads, no sign-up. Take turns lowering number tiles; whoever takes the last one wins. Best of five. (106) |
| fifteen | Fifteen | Three numbers that make 15 win. | Take turns claiming 1 to 9. Block the computer's fifteen. | Fifteen: three numbers that make 15 win · Numberics (51) | Free, no ads, no sign-up. Take turns claiming 1 to 9; the first to hold three that add up to 15 wins. (101) |
| sudoku | Sudoku | Classic 9 by 9, with a puzzle of the day. | Pencil notes, free undo, three difficulties. | Sudoku: classic 9 by 9, with a puzzle of the day · Numberics (60) | Free, no ads, no sign-up. Classic 9 by 9 Sudoku with pencil notes, free undo, three difficulties and a puzzle of the day. (121) |

## 3a. Round 3 truth check applied (mechanics, REVIEW_SHARE3_GAMEPLAY.md)

Changed after the mechanics reviewer's findings, and checked again against each engine:

- Six: "a new line every day" is false (the Daily is six lines); now "Six new lines every day", and the description says
  lines make 66 and 666 too.
- Four: the ten must be a row with two of your discs; the line and description now say so.
- Five: "at 5 or more it bursts".
- Two (and the Fibonacci and Three tiers): no "Easy, Medium or Hard" anywhere in share text, since the tiers change only
  power-up pay, not difficulty.
- Seven: "exactly seven". Nine: no "levels" (its runs are tile counts, not difficulty).
- Fifteen: no tic-tac-toe (spoils the game's own reveal); home's description names Connect Four instead.
- Critic's ask: no button or mode labels in share text (no Easy/Medium/Hard, Classic/Blitz, Climb, or "Daily" as a
  product name). The copy follows it: "Six new lines every day", "a puzzle of the day".

**On the second image line, where the panel is split** (craft, all-ages and critic: none; first-timer and mechanics:
a plain sentence). My marketing view: the line earns its place only if it is (a) set at a size that reads on a phone
(V2's grey line does not; it needs about the headline's weight minus one step, not a caption), and (b) a proof the
headline cannot give. If the line cannot be made that large without crowding the board, drop it and keep my headlines
(V1 layout with section 3 headlines, my score 8/10): the headline does most of the selling, and every second line here
also appears, in substance, in the description. The headlines matter more than the line either way.

## 4. Why each line, and the fact behind it

| id | Reasoning (marketing) | Fact it rests on |
|---|---|---|
| home | "Ten number games." is already the strongest home headline: short, countable, and the ten tiles prove it. Any second line would shrink the tiles that do the selling, so none. The title swaps "from Fibonacci to Sudoku" for "from Sudoku to 2048": two names every stranger knows beat one they half know. The description names three anchors (not tic-tac-toe: see Fifteen) and adds "in your browser", the no-download fear round 2's first-timer named. | games.json lists ten live games; Two is "2048 with no top tile"; Four is Connect Four with numbered discs (page description); the site is static and runs in the browser (CLAUDE.md). |
| fibonacci | "Join neighbours in the Fibonacci run" was ambiguous (round 2: neighbouring tiles or neighbouring numbers?). "2 and 3 make 5" shows the rule in five characters and pairs with the 2, 3 and 5 tiles on the board. The line spells out the pattern; the description anchors on 2048, which this game's slide-and-merge core shares. | How to play: "Neighbours in the sequence merge: 1+1, 1+2, 2+3, 3+5 and on"; equal tiles do not merge except 1 + 1; "Pass 2584 and keep going" (no top tile). |
| two | Round 2's best card (8/10), so keep the anchor and say the twist as an action: "and then keep going." The line uses the numbers on the board (4096 is visible) as proof. Avoids "never ends", which is false (a locked board ends a game), and drops "Easy, Medium or Hard" from the description: the tiers change only how often power-ups pay, so a stranger would read a difficulty that is not there (mechanics, round 3). | How to play: "Merge past 2048 and keep going"; tiles are stored as levels, so there is no overflow (CLAUDE.md); the preview board shows 4096 and is reachable (REVIEW_SHARE3_GAMEPLAY.md). |
| three | "Count in threes, make rainbow rows" is decoration. "Make threes. Line up 3, 6, 9." gives the two verbs of the game; the line adds the one-step swipe (its real difference from 2048) and the payoff. | How to play: every tile moves one step; 1 and 2 make 3, equal tiles from 3 merge, 3 and 6 make 9; a 3, 6, 9 line flushes. |
| four | The anchor "Connect Four" is the hook; the board shows numbered discs, so "with numbers" is the twist. The line states both win rules exactly, including that a ten needs two of your discs: "any four that add up to ten" (the current description) is misleading (mechanics, round 3). It costs a few words; a false rule costs trust on the first move. | four/engine.js:4-5: four of your colour in a row, or four in a row summing to 10 with at least two of the completer's discs; DESIGN.md Four. |
| five | The surprising true fact is the hook: perfect play wins every match on every level, which invites a challenge without false urgency. The line is the rule, with "5 or more" (a tile can jump past 5). | How to play: "The computer goes first; you can always win." DESIGN.md: perfect play wins 100% on every level; five/engine.js:6 bursts at 5 or more; a round is yours when both computer tiles have burst. |
| six | The card shows "8 8 8" and a 6 with empty sign slots (round 2 S3). Saying it as the headline turns the card into the puzzle itself, the strongest pattern in casual puzzle marketing; the title names it too, since the title travels without the picture. The line names the tools and the reason to return, as "six new lines every day", not "a new line" (false) and not "Daily Six" (a mode label). The description says lines go past 6. | 8 - (8 + 8) / 8 = 6, so the card is solvable; How to play lists + − × ÷, roots and !; the Daily is six lines a day (six/engine.js:389, 618); lines make 6, then 66, 6.6, 666 and 66.6 (page description). |
| seven | "A number pops when it fits" left round 2 asking "fits what?". "Drop a 3 in a line of 3. Pop." is the rule as one example. The line is the aspirational moment, the Lucky Seven, with "exactly". | Page description: "A disc pops when its number matches the length of its row or column run. Pop exactly seven in one chain for a Lucky Seven" (confirmed, round 3 mechanics). |
| nine | Drops "heaps" and "Nim" (round 2: the hardest card to decode). "Take the last one to win" is the whole goal in six words; the line says how and against whom. | Page description: "Lower one tile each turn; whoever takes the last wins. Best of five against the computer." |
| fifteen | My first draft led with "Tic-tac-toe in disguise", the best tap-earner on the sheets. The mechanics reviewer points out the screen deliberately hides it (Numbers view by default; the Grid view is the reveal), so the share card would spend the game's best surprise before the first move. The game's design wins: the headline is the goal in plain words, the line adds the duel. If the owner decides the reveal may be spent, "Tic-tac-toe in disguise." is the stronger headline and I would score it a point higher. | Page description: take turns claiming 1 to 9; first to hold three that add up to 15 wins; against the computer. fifteen/engine.js:5-7 (the magic square). |
| sudoku | Rounds 1 and 2 both said "One answer only" reads as "a normal Sudoku", not a perk, and the reason to come back was the smallest text. The headline keeps the familiar "classic 9 by 9" and lifts the daily puzzle into white type, said in plain words ("puzzle of the day"), not as the mode label "Daily". The line is the comfort features; "three difficulties" is honest here (clue counts 40, 32, 26 really change the puzzle). | Page description: pencil notes, free undo, three difficulties and a Daily; one Daily puzzle a day (sudoku/game.js); CLAUDE.md Sudoku rules. |

## 5. Ranked recommendations

1. **Ship the section 3 copy: the white headline is the hook, the grey line proves it.** It replaces both the
   games.json blurb and the V0 tags on the image. Biggest gains: Nine, Seven, Fibonacci, Fifteen, Sudoku (the cards
   rounds 1 and 2 scored lowest).
2. **Give the share copy its own source, separate from games.json.** The owner keeps the games page cards as they are,
   so tools/og.cjs and tools/share.cjs need a share-only map (headline, line, title, description per id) instead of
   reading `blurb`. Extend tests/test-share.js to check title <= 70 characters, description <= 130 and starts with
   "Free, no ads, no sign-up.", and that no two cards share a second line.
3. **No mode or level lists on any image, ever.** "Three levels", "power-ups", "Classic, Blitz and Daily" go to the
   description only if they are the point (they rarely are). A line repeated across cards is noise by definition.
4. **Titles carry the hook: "Name: headline · Numberics".** The home title leads with names strangers know (Sudoku,
   2048) and keeps "free". Keep " · Numberics" on every game title: it is the only brand on LinkedIn and iMessage.
5. **Keep the reassurance first in every description, under 130 characters**, then the one thing the image could not
   say. Home adds "in your browser" (the no-download worry).
6. **Tie Six's headline to its card.** If Six's preview board ever stops showing 8 8 8, the headline must change with
   it; a test should read both. Fallback headline: "Put signs between numbers to make 6."
7. **og:image:alt follows the new headline** (it currently quotes the games.json blurb), so screen-reader users hear the
   same pitch.
8. **After promotion, re-scrape** the root and each game on X, LinkedIn Post Inspector and Facebook Sharing Debugger
   (TRIAGE_SHARE B1), or the old grey lines stay cached for weeks.
9. **Later, card art (not copy, so not changed here):** Five's "Shield" tag and Seven's grey egg discs are unexplained
   to a stranger (round 2); a preview state without them would read cleaner. A question for the owner, not a fix.

What I would not do: put "free" or prices on the images (round 1 moved it to text, rightly), add "play now" calls to
action, counters, "everyone is playing" claims, streak pressure or any urgency. None is true or needed.

## 6. Proposed copy as JSON

```json
{
  "home": {
    "headline": "Ten number games.",
    "line": "",
    "title": "Numberics: ten free number games, from Sudoku to 2048",
    "description": "Free, no ads, no sign-up. Sudoku, 2048 with no top tile, Connect Four with numbers and seven more, in your browser."
  },
  "fibonacci": {
    "headline": "Slide tiles. 2 and 3 make 5.",
    "line": "Tiles join as the sequence does: 1+1, 2+3, 3+5, 5+8.",
    "title": "Fibonacci: slide tiles, and 2 and 3 make 5 · Numberics",
    "description": "Free, no ads, no sign-up. Like 2048, but tiles join as the Fibonacci sequence does: 2 and 3, 3 and 5. No top tile."
  },
  "two": {
    "headline": "2048, and then keep going.",
    "line": "4096, 8192 and up. There is no top tile.",
    "title": "Two: 2048, and then keep going · Numberics",
    "description": "Free, no ads, no sign-up. Slide and join tiles past 2048, to 4096 and beyond. There is no top tile."
  },
  "three": {
    "headline": "Make threes. Line up 3, 6, 9.",
    "line": "Every swipe moves one step. A 3, 6, 9 line flushes away.",
    "title": "Three: make threes, then line up 3, 6, 9 · Numberics",
    "description": "Free, no ads, no sign-up. 1 and 2 make 3, then 6, then 9. Line up 3, 6, 9 for a rainbow flush."
  },
  "four": {
    "headline": "Connect Four, with numbers.",
    "line": "Line up four of yours, or four that make ten with two of yours.",
    "title": "Four: Connect Four, with numbers · Numberics",
    "description": "Free, no ads, no sign-up. Win with four of yours in a row, or a row of four that makes ten with two of yours."
  },
  "five": {
    "headline": "A number duel you can always win.",
    "line": "Add tile onto tile. At 5 or more it bursts. Burst both of theirs.",
    "title": "Five: a number duel you can always win · Numberics",
    "description": "Free, no ads, no sign-up. Add one tile onto another; at 5 or more it bursts. Burst both of the computer's to win."
  },
  "six": {
    "headline": "8 8 8. Make it 6.",
    "line": "Use + − × ÷, roots and !. Six new lines every day.",
    "title": "Six: put signs between 8 8 8 to make 6 · Numberics",
    "description": "Free, no ads, no sign-up. Put signs between numbers to make 6, then 66, 666 and more. Six new lines every day."
  },
  "seven": {
    "headline": "Drop a 3 in a line of 3. Pop.",
    "line": "Pop exactly seven in one chain for a Lucky Seven.",
    "title": "Seven: drop a 3 in a line of 3 and it pops · Numberics",
    "description": "Free, no ads, no sign-up. Drop numbered discs; each pops when its number matches the length of its line."
  },
  "nine": {
    "headline": "Take the last one to win.",
    "line": "Lower any tile each turn. Best of five against the computer.",
    "title": "Nine: take the last one to win · Numberics",
    "description": "Free, no ads, no sign-up. Take turns lowering number tiles; whoever takes the last one wins. Best of five."
  },
  "fifteen": {
    "headline": "Three numbers that make 15 win.",
    "line": "Take turns claiming 1 to 9. Block the computer's fifteen.",
    "title": "Fifteen: three numbers that make 15 win · Numberics",
    "description": "Free, no ads, no sign-up. Take turns claiming 1 to 9; the first to hold three that add up to 15 wins."
  },
  "sudoku": {
    "headline": "Classic 9 by 9, with a puzzle of the day.",
    "line": "Pencil notes, free undo, three difficulties.",
    "title": "Sudoku: classic 9 by 9, with a puzzle of the day · Numberics",
    "description": "Free, no ads, no sign-up. Classic 9 by 9 Sudoku with pencil notes, free undo, three difficulties and a puzzle of the day."
  }
}
```
