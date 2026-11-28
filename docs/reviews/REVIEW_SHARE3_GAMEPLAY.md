<!-- SPDX-License-Identifier: Apache-2.0 -->
<!-- Copyright 2026 alvations (Melon Lab) -->
# Share images, round 3: mechanics review (the line under each blurb)

Reviewer: mechanics (brief 2, docs/reviews/PERSONAS.md). Scope: is every line on the link previews true to the rules,
and does it explain the game. Lines checked: V0 (`PERKS`, tools/og.cjs:23-34), V2 (scratchpad og-panel3/v2.json), and
the text under the image (`SHORT`, tools/share.cjs:15-27, written into each `<!-- share -->` block, for example
six/index.html:13). Rules read from each game's engine.js, game.js (How to play steps), index.html description and
docs/DESIGN.md. Contact sheets: sheet-V0.png, sheet-V1.png, sheet-V2.png.

Verdicts: **true**, **misleading** (true in a sense, but a stranger will believe something false), **false**.

## Answers to the brief's questions

| Question | Answer | Evidence |
|---|---|---|
| Is Fifteen noughts and crosses with numbers? | Underneath, yes: the triples that make 15 are exactly the lines of the magic square. But the game shows a Numbers row (1-5 over 6-9) by default, built so it "never reads as a 3 x 3", and the Grid view is kept as the "aha". The preview image itself shows the Numbers row. | fifteen/engine.js:5-7; fifteen/game.js:28, 43, 113 |
| Is Five first to three rounds? | Yes. A match is best of five, `ROUNDS_TO_WIN = 3`. | five/engine.js:7, 29, 176; five/game.js:529 |
| Is Nine best of five? | Yes, `WIN_ROUNDS = 3`, "best of five: first to three". | nine/engine.js:4, 13 |
| Does Seven's Lucky Seven need exactly seven pops in one chain? | Yes: `popped === 7` over the chain's waves, checked once per chain; a chain set off by a power-up never scores it. | seven/engine.js:8-9, 154-158; seven/index.html:8 |
| Does Six have a new line every day? | No. The Daily Six is SIX lines a day (tiers 1, 2, 3, 3, 4, 5), and it is done only when all six are made. | six/engine.js:389, 412-414, 618; six/game.js:295-297, 357 |
| Does Two have three levels? | It has three tiers, Easy, Medium and Hard, but they change only how often power-ups pay (the reach); the board, spawns and merges are the same on every tier. | two/engine.js:24-38; three/game.js:541-542 says the same of Three |
| Is "1 and 1, 2 and 3, 5 and 8" how Fibonacci joins? | Yes: two tiles join when they are next to each other in the run, or both are 1 (5 and 8 make 13). It skips 1 and 2, which How to play lists. | fibonacci/engine.js:7-8, 52-53; fibonacci/game.js:513 |
| Is the Two preview board (4096 down to 2) reachable? | Yes. Rows 4096 2048 1024 512 / 32 64 128 256 / 16 8 4 2 / 2 . 4 . follow from a left swipe on a board whose last row was ". . 2 ." (no other row can move or merge) and a 4 spawning; a snake like this is the classic way to build 4096. The PREP score, 94208, is above what an honest run with these tiles can score (about 81,900 with every spawn a 2), so it needs Smash; but the score is outside `#board` and is not in the image. | tools/og.cjs:32-34, 134; two/index.html:41, 56; two/engine.js:57, 211 |

## V0 lines (tools/og.cjs:23-34)

| Game | Line | Verdict | Why |
|---|---|---|---|
| Fibonacci | Easy, Medium, Hard · power-ups | misleading | True labels (fibonacci/engine.js:57), but "Easy, Medium, Hard" reads as board difficulty; the tiers only change which joins pay a power-up (docs/DESIGN.md "Fibonacci tiers"). |
| Two | Easy, Medium, Hard · power-ups | misleading | Same: tiers differ in one number, the reach (two/engine.js:24-29). |
| Three | Easy, Medium, Hard · power-ups | misleading | Same; the game itself says "Easy, Medium and Hard change only how often" (three/game.js:542). |
| Four | Play the computer · three levels | true | Easy, Medium, Hard (four/engine.js:20; four/index.html:49-52). Says nothing about the play. |
| Five | Play the computer · three levels | true | five/engine.js:31; five/index.html:44-47. |
| Six | Climb the levels · Daily Six | true, opaque | Climb and Daily are the two modes (six/index.html:49; six/game.js:33), but the game says Tier and Round, not level, and "Daily Six" means nothing before you play. |
| Seven | Classic, Blitz and Daily | true, opaque | The three modes (seven/engine.js:30; seven/index.html:49-51); mode names only. |
| Nine | Play the computer · three levels | misleading | Nine uses "level" for the tile count: a run climbs from 3 to 9 tiles, "Nine tiles again: the top level" (nine/engine.js:4; nine/game.js:356). Its three difficulties are not its levels. |
| Fifteen | Play the computer · three levels | true | Easy, Medium, Hard (fifteen/index.html:48; docs/DESIGN.md Fifteen). |
| Sudoku | Daily Sudoku · three levels | true | 40 / 32 / 26 clues (sudoku/engine.js:13); the Daily (sudoku/game.js:8). |

The owner's "make no sense" is fair: six of ten lines are menu labels (tiers, modes), three of them read as a promise
(harder boards) that the rules do not keep, and one (Nine) uses "levels" in the opposite sense to the game.

## V2 lines (og-panel3/v2.json)

| Game | Line | Verdict | Why |
|---|---|---|---|
| Fibonacci | Swipe to join 1 and 1, 2 and 3, 5 and 8, and on. | true | fibonacci/engine.js:52. The best line in the set: it shows the one surprise (equal tiles do not join, except 1s). |
| Two | Keep joining past 2048. There is no last tile. | true | Levels, no ceiling, no win tile (two/engine.js:7-8). |
| Three | Make 3, 6 and 9, then line up a rainbow. | true, vague | 1 + 2 = 3, 3 + 3 = 6, 3 + 6 = 9, and a 3-6-9 line flushes (three/engine.js:7-15). "Rainbow" is the game's word (three/game.js:541) but unexplained here. |
| Four | You against the computer, on three levels. | true | four/engine.js:20. Repeats nothing the blurb lacks except "versus". |
| Five | You against the computer, first to three rounds. | true | five/engine.js:29. |
| Six | A new line to solve every day. | **false** | The Daily is six lines a day (six/engine.js:389, 618), and the main mode, Climb, is an endless run of rounds (six/game.js:33). Read as "one puzzle a day", it undersells the game sixfold. |
| Seven | Pop seven in one chain for a Lucky Seven. | true | seven/engine.js:158. A bonus, not the game, but the blurb carries the rule. |
| Nine | You against the computer, best of five. | true | nine/engine.js:13. (Misere reverses the win, but only after a first win: docs/DESIGN.md Nine.) |
| Fifteen | Noughts and crosses, played with numbers. | **misleading** | True in the maths (fifteen/engine.js:5-7), but nobody places noughts or crosses, the screen and the preview image show a row of numbers built not to read as a 3 x 3 (fifteen/game.js:113), and the line spends the game's "aha" (fifteen/game.js:43). |
| Sudoku | A new Daily Sudoku every day. | true, empty | sudoku/game.js:8, 43-46. "Daily ... every day" says it twice and nothing else. |

## Share descriptions (`SHORT`, tools/share.cjs:15-27, in each `<!-- share -->` block)

| Page | Verdict | Why |
|---|---|---|
| home | true | Ten live games (games.json). |
| fibonacci | true | fibonacci/engine.js:7-9, 57. |
| two | true | two/engine.js:7-8, 24. |
| three | true | three/engine.js:7, 12-15 (a flush clears its run). |
| four | **misleading** | "or any four that add up to ten": a ten-line must be four in a row AND hold at least two discs of the side completing it (four/engine.js:4-5, `MINE = 2`; How to play: "two of them yours", four/game.js:504). "Any" says the opposite. (four/index.html:8, the page description, has the same gap.) |
| five | **misleading** (small) | "at five it bursts": the rule is five or more (five/engine.js:6; five/index.html:8 says "five or more"); tiles do reach 6 to 8. The rest is true. |
| six | **misleading** | "so the line makes 6": 46 of the 108 lines make 66, 6.6, 666 or 66.6 (six/bank.js, tiers 4 and 5), and every Daily Six includes one of each tier, 4 and 5 (six/engine.js:389). The page's own description says so (six/index.html:8). |
| seven | true | seven/engine.js:4-5. |
| nine | true | nine/engine.js:3, 13 (normal play; Misere is an unlock). |
| fifteen | true | fifteen/engine.js:5-6. |
| sudoku | true | sudoku/engine.js:5-6, 13; Undo is free (CLAUDE.md, Sudoku rules). |

## Proposed true lines where one fails or says nothing

- Six (image): "Six new lines a day, or climb from 6 to 666." (six/engine.js:389; six/bank.js targets.)
- Six (SHORT): "Put signs between the numbers so the line makes 6, and later 66 or 666. A Daily Six of six lines every day."
- Fifteen (image): "Noughts and crosses in disguise: switch to Grid to see it." (Grid view, fifteen/game.js:28, 113.)
  If the owner wants the aha kept, "You against the computer, best of five." (fifteen/engine.js:7).
- Four (SHORT): "...four of your colour in a row, or four in a row that add up to ten, two of them yours."
- Five (SHORT): "...at five or more it bursts..."
- Nine (V0, if V0 stays): "Play the computer · Easy, Medium, Hard", or the V2 line.
- Three (image, optional): "Make 3, 6 and 9, then line them up to clear them." (three/engine.js:12-15).
- Sudoku (image, optional): "Three levels, and a new Daily every day." (sudoku/engine.js:13; sudoku/game.js:8).
- Tiered tile games: do not put "Easy, Medium, Hard" on the image; the tiers change reward rate, not difficulty.

## Which line explains each game in one breath

Fibonacci V2 (best of all), Two V2, Three V2 (better with the fix above), Five V2, Seven V2, Nine V2. Four: V2 is true
but adds only "versus"; it is fine. Six, Fifteen, Sudoku: the proposed lines above. No V0 line explains its game; V1
(no line) is honest but loses the versus and daily facts. Verdict: **V2, with Six's line replaced (it is false) and
Fifteen's reworded**, plus the Four, Five and Six fixes to `SHORT`.

## Truth check (mechanics)

Checked against docs/reviews/REVIEW_MARKETING_JOINT.md as it stood at 06:31:40Z on 28 Nov (file last modified
06:31:11Z; the JSON block at lines 76-145). A later edit to that file is not covered here.

| Game | Field | Verdict | Evidence |
|---|---|---|---|
| home | headline, title | true | Ten live games (games.json). |
| home | description | true | Sudoku; Two is 2048 with no ceiling (two/engine.js:7-8); four games against the computer are Four, Five, Nine and Fifteen (`"vs": true`, games.json). |
| Fibonacci | headline "2048, but 2 and 3 make 5." | true | Neighbours in the run join (fibonacci/engine.js:52-53); index 2 shows 2, index 3 shows 3, they make 5. It names the one change from 2048; equal tiles other than 1s do not join, which "but" covers. |
| Fibonacci | title "tiles follow 1, 2, 3, 5, 8" | true | Tile values are F(i+1): 1, 2, 3, 5, 8 ... (fibonacci/engine.js:6-7, 30-34). |
| Fibonacci | description, "no top tile" | true | 3 and 5 make 8, 5 and 8 make 13 (engine.js:52-53); "no winning tile and no ceiling" (engine.js:9). |
| Two | headline, title "no finish line" | true | No win tile, ends only when the board locks (two/engine.js:7-8). |
| Two | description "past 2048 to 4096 and on, with power-ups from big joins" | true | Levels, no overflow (two/engine.js:7); joins from 32 up pay (two/game.js:483-484; two/engine.js:24-29). |
| Three | headline "Make 3, 6 and 9. Line them up to clear." | true | 1 + 2 = 3, 3 + 3 = 6, 3 + 6 = 9 (three/engine.js:7-10); a 3-6-9 line, either way round, flushes and clears (three/engine.js:11-15, 212-214; three/game.js:541). It must be in order; "line them up" says that well enough. |
| Three | title "every swipe moves one step" | true | three/engine.js:7; How to play, three/game.js:533. |
| Three | description "for big points" | true | A flush scores sum x length (three/engine.js:215): 3-6-9 is 54, against 9 for the join that makes a 9 (three/engine.js:175). |
| Four | headline "Four in a row, or a row of four that makes 10." | **misleading** (small) | A ten-line wins only for the side that completes it and holds at least two of its discs (four/engine.js:4-5, `MINE = 2`; four/game.js:504). The headline reads as any row making 10. The description fixes it, but X, LinkedIn and iMessage do not show the description. True: "Four in a row, or four that make 10, two of them yours." |
| Four | title | true | Connect Four with discs numbered 1-4 (four/engine.js:3). |
| Four | description | true | four/engine.js:4-5; against the computer (games.json `vs`). |
| Five | headline "Add onto their tiles until they burst." | true | You add one of your tiles onto any live tile, the computer's included; at 5 or more it bursts (five/engine.js:4-6). You may also add onto your own; the headline gives the plan, not the full rule. |
| Five | title "burst both of the computer's tiles to win" | true | "When both computer tiles have burst, the round is yours" (five/game.js:529; five/engine.js:6-7). It wins a round, not the match; the description says best of five. |
| Five | description "at 5 or more", "Best of five rounds" | true | five/engine.js:6-7, 29 (`ROUNDS_TO_WIN = 3`). |
| Six | headline "Add signs between the numbers to make 6." | true | Tiers 1-3 make 6 (62 of 108 lines, six/bank.js); every Climb run and Daily opens there (six/engine.js:389, 419-425). |
| Six | title "can you make 8 8 8 equal 6?" | true | The bank has 8 8 8 = 6, tier 3 (six/bank.js entry `"n":"8 8 8","g":"6"`), the line the preview shows (tools/og.cjs:37-38). |
| Six | description "then 66 and 666", "Six new puzzles a day" | true | Tier 4 makes 66 or 6.6, tier 5 makes 666 or 66.6 (six/bank.js); the Daily is six lines, tiers 1, 2, 3, 3, 4, 5, seeded by the date (six/engine.js:389; six/game.js:31). "New" means a new set each day; one line can turn up again on another day (108 lines). |
| Seven | headline "Drop discs. A 3 pops in a line of three." | true | A number pops when it equals the length of its unbroken run (seven/engine.js:4-5). Eggs count toward the run (same lines). |
| Seven | title "set off chains of pops" | true | Gravity, then pop again, each wave scoring more (seven/engine.js:6-7). |
| Seven | description "its line across or down" | true | "along its row OR its column" (seven/engine.js:5); How to play, seven/game.js:638. |
| Nine | headline, title "dots", "take the last to win" | true | Each tile draws one pip per unit of its value, and the pips you take are marked as you set the take (nine/game.js:118-125); the page says "Take dots in turns. The last dot wins." (nine/index.html:39). The last take wins in normal play (nine/engine.js:3); Misere, which reverses it, unlocks only after a first win (docs/DESIGN.md, Nine). |
| Nine | description "from the tiles in turn", "Best of five" | true | Take any amount from one tile per turn (nine/engine.js:3); `WIN_ROUNDS = 3`, best of five (nine/engine.js:13). |
| Fifteen | headline, title, description | true | Take turns claiming 1-9; the first to hold three that sum to 15 wins the round (fifteen/engine.js:5-6). A round can be drawn; nothing here says otherwise. |
| Sudoku | headline "Classic 9 by 9 with pencil notes. No ads." | true | Notes are bitmasks (CLAUDE.md, Sudoku rules); How to play, sudoku/game.js:497; no external requests. |
| Sudoku | title "a new puzzle each day, one answer each" | true | The Daily: one puzzle a day from `Kit.daySeed()` (sudoku/game.js:8, 46); every puzzle has exactly one solution (sudoku/engine.js:5-6). |
| Sudoku | description "Three difficulties, undo, exactly one answer" | true | 40 / 32 / 26 clues (sudoku/engine.js:13); Undo is free (CLAUDE.md, Sudoku rules); sudoku/engine.js:5-6. |

Result: one line misleading (the Four headline), none false. Every round-3 concern above is answered in this copy:
Six says six puzzles and 66 / 666, Four's description names "two of them yours", Five says "5 or more", and no image
line uses "Easy, Medium, Hard" or "levels".

## Truth check, round 4

Checked against tools/share-copy.json as it stood at 06:36:46Z on 28 Nov.

| Game | Field | Verdict | Evidence |
|---|---|---|---|
| Four | headline "Four in a row wins. So can four that add to 10." | true | "Can" carries the condition that the description spells out; a ten-line is four in a row that sums to 10 (four/engine.js:4-5). This fixes the round 3b finding. |
| Four | description "...wins too, if you finish it and two discs are yours." | true | The side completing it wins, and the line must hold at least two of that side's discs (four/engine.js:4-5, 14 `MINE = 2`; four/game.js:504). |
| Three | headline "Slide and join in threes. 3, 6, 12, 24 and up." | **misleading** (small) | Joins are of two tiles: 1 + 2 = 3, then equal tiles, and 3 + 6 = 9 (three/engine.js:8-10). "Join in threes" can read as three tiles at a time. The ladder is 3, 6, 9, 12, 18, 24 ... (three/engine.js:10, 14), so the list leaves out 9, the tile the title asks for. True: "Slide and join: 1 and 2 make 3, then 6, 9, 12 and up." |
| Three | title "line up 3, 6 and 9 to clear them" | true | A 3-6-9 line, either way round, flushes and clears (three/engine.js:11-15, 212-214; three/game.js:541). |
| Three | description "...they clear for big points." | true | Sum x length: a 3-6-9 flush scores 54 (three/engine.js:215), against 9 for the join that makes a 9 (three/engine.js:175). |
| Five | headline "Add to the computer's tiles. At 5 or more, they burst." | true | You add one of YOUR tiles onto any live tile, the computer's included (five/engine.js:4-6; How to play "Tap your tile, then a tile to add it onto", five/game.js:525). A tile at 5 or more bursts (five/engine.js:6). You may also add onto your own; the headline states the plan, not every move. |
| Nine | headline "Remove dots in turn. Take the last to win." | true | Each turn takes any amount from one tile (nine/engine.js:3); the pips are the tile's units (nine/game.js:118-125; nine/index.html:39). The last take wins in normal play; Misere unlocks only after a first win (docs/DESIGN.md, Nine). |
| Sudoku | title "the classic 9 by 9, with a new puzzle every day" | true | The Daily: one puzzle a day from the day seed (sudoku/game.js:8, 46), beside the regular puzzles. |

Result: one line misleading (Three's headline), none false.
