<!-- SPDX-License-Identifier: Apache-2.0 -->
<!-- Copyright 2026 alvations (Melon Lab) -->

# Review round 6: mechanics (rules only)

Reviewer 2 of the panel. I judged the rules only: are they honest, interesting and fair, are the power-ups meaningful,
can they be farmed, is the computer beatable but not trivial. This round's focus: the Easy / Medium / Hard power-up
tiers of Two, Three and Fibonacci, the three Hard trophies, the round-game Undo rule (Five, Nine, Fifteen), Fifteen
Hard's once-per-match Erase, Nine's new middle level and Seven's two-tab Daily fix.

## How I played

- Engines driven directly in Node with my own bots (the same seeds on every tier), plus the repo's
  `tools/sim-two.js 150 3000` and `tools/sim-fibonacci.js 150 3000` and `tools/measure-four.js 200`.
- Headless Chromium (Playwright) against the repo served on port 8077 (8072 was already taken by another agent's
  server from a different folder, which served an older build; every browser number below is from the repo):
  every tier of Two, Three and Fibonacci on the iPhone 13 Mini descriptor (150 swipes each); two tabs of Seven in one
  browser context, Daily and Classic.
- `npm test` green; `node tests/emu/run.cjs devices` 121 passed, 0 failed.
- Bots used below. Two / Fibonacci: **random**; **corner** (the repo's strong 1-ply bot) with sensible rescue
  (Undo, Smash smallest, Swap, Boost only when stuck); **conv** = corner plus a 2-move look-ahead that Smashes a tile
  whenever that nets more rewards than the Smash costs; **keep** = corner that refuses to raise the top tile past a
  cap and Smashes twins at the cap. Three: **masher** (Left, Down, Right, Down, no thought), **human** (the repo's
  tuning bot), **strong** (2-ply exact look-ahead, rewards first), **keep-low** (strong, never lets the top tile
  pass a cap, Smashes big twins), **farmpow** (strong, plus any Swap or Third that nets rewards within two swipes).
  Round games: **learner q** = plays the solver's move with chance q, else a plain heuristic.

## Findings

### 1. Fibonacci: the three tiers pay the same for the first 100 to 150 moves (Medium, should-fix)

The 55 floor binds every tier in the opening: Easy (reach 3) and Medium (reach 1) can only pay a join that makes a 55
or more, and before the top tile passes 233 that is almost always the new top tile itself, which Hard pays too.

| Fibonacci, rewards in the first 100 moves (300 seeds, no power-up use) | Hard | Medium | Easy |
|---|---|---|---|
| random bot | 0.89 | 0.89 | 0.89 |
| corner bot | 1.19 | 1.19 | 1.19 |
| median move of the first reward, corner | 73 | 73 | 73 |

`tools/sim-fibonacci.js`, first 150 moves, corner: 1.32 / 1.48 / 1.48 (Easy / Medium 1.00); random 1.16 / 1.30 / 1.30.
In the browser (masher keys, 150 swipes each, fresh seeds) Easy paid 2, Medium 4, Hard 3. The whole-run ratios in
`docs/DESIGN.md` are right (corner, sensible use: 0.51 / 0.85 / 1.40), but they are carried by the late part of long
runs. A casual player (random bot: median top tile 144, runs under 300 moves) feels no tier at all, which is the
player the owner's O-13 ask ("the same tier earn rate") is for. Two, by contrast, separates from the start (first 150
moves: 2.11 / 3.62 / 6.51).

Measured fix (the shipped rules with only Easy changed, no power-up use, 150 seeds): Easy floor 34 with reach 2 gives

| Easy variant | random, whole run | random, first 150 | corner, whole run | corner, first 150 |
|---|---|---|---|---|
| shipped (floor 55, reach 3) | 2.03 | 1.30 | 2.10 | 1.48 |
| floor 34, reach 3 | 3.48 | 2.99 | 2.94 | 3.15 |
| floor 34, reach 2 | 2.92 | 2.99 | 2.08 | 3.15 |

Floor 34 with reach 2 keeps Easy / Medium at 1.73x to 1.92x over a whole run and makes it 2.1x to 2.3x in the
opening, which is Three's moving-floor idea applied to Fibonacci. A Medium floor of 34 (1.40 corner whole run,
2.83 first 150) would also separate Medium from Hard early, if wanted.

### 2. The Hard trophies for Two and Fibonacci are mostly Boost trophies (Medium, should-fix)

"The old way" (Make 2048 on Hard) and "Steep spiral" (Make 1597 on Hard) test `d.top` / `d.value`, and Boost raises
`state.top` (`two/engine.js`, `use`, Boost: `if (g[a] > s.top) s.top = g[a]`). Boost already pays no power-up because
a boosted tile is not honest, but the trophy does not care. 200 seeds each, corner bot, cap 4,000 moves:

| Trophy | honest play | play that Boosts the first 1024 / 987 it can | share of hits made by Boost |
|---|---|---|---|
| Two "The old way" | 0.0% | 6.5% | 100% |
| Fibonacci "Steep spiral" | 5.0% | 19.0% | 97% |

So on Hard the 2048 trophy is earned, for this bot, only by holding a Boost when a 1024 appears. A name like "The old
way" promises the classic tile. Expected: the Hard trophies count a top tile only when an honest (unmarked) join made
it; the engine already knows (`res.marked`, `honest[l]`). The same hole sits under the older tile trophies
(`two_2048`, `two_4096`, `fib_2584`), lower stakes because they never claimed to be the hard way.

"Colour storm" (ten flushes on Hard) is reachable and fair: human bot 21.1%, a flush-seeking bot 23.1%. It counts
`state.flushes`, which includes the unpaid flushes a Swap or Third lines up; a bot that cashes every such flush lifts
the rate to 24.6% (1.56 power-made flushes a game). Low: on Hard those Swaps and Thirds were themselves earned by
flushes, so the count stays honest enough.

### 3. Farming Easy: none found; Three's Easy rewards do not depend on skill (Low, owner call)

I tried every loop I could build against the engines; nothing raises the stock without real swipes.

- Undo: restores the stock from the snapshot and costs a charge, on every tier (Two, Three, Fibonacci); Undo then
  the same swipe replays the same spawn (the seed is restored), so it is not a reroll either.
- Three Swap / Third two swipes deep (Three has no marks): the farmpow bot searched every Swap and Third each turn
  for a net gain within two swipes. Over 300 swipes it found 0.5 net rewards per game on Easy, 0.3 on Medium, 0 on
  Hard, against 35 / 25 / 19 earned by play. Not a farm.
- Three keep-low (never make a 24, so the Easy bar stays at 9, Smash 18 twins): 7.86 rewards per 100 swipes against
  4.89 for the same strong bot playing normally over 1,000 swipes; every one of 30 runs hit the 1,000 cap with the
  stock full (35.7 of 36). It trades score for an immortal run at top tile 18. Low: the stock caps, and the only
  thing it buys is "Unhurried" (300 swipes), a secret.

What is real is how little skill matters on Three Easy. Rewards per 100 swipes, first 300 swipes, no power-up use:

| Three | Hard | Medium | Easy |
|---|---|---|---|
| masher (four fixed keys) | 3.19 | 5.92 | 10.66 |
| human bot (with stuck use) | 3.87 | 6.41 | 10.54 |
| strong bot | 6.20 | 8.23 | 11.68 |
| swipe of the first reward, median (random / human) | 28 / 19 | 18 / 12 | 7 / 5 |

On Hard the strong player earns 1.9x the masher; on Easy 1.1x. Every 3 + 6 = 9 pays on Easy until the top tile
reaches 24, so the first power-up comes by swipe 5 to 7 for anyone (browser: "Made 9 +1 Smash" at swipe 6, 17 rewards
in 144 masher swipes). That is earned by play, but not by playing well. For Maya it is probably right; for anyone
else Easy reads as a drip. I would leave it to the owner; if it should reward skill, raise Easy's opening bar from 9
to 12 (floor 24 for Easy only: 3 + 6 stops paying, 6 + 6 and up still pay; `docs/DESIGN.md` measured a shared moving
floor of 24 at Easy / Medium 1.71 for the human bot, still inside the target).

### 4. Two Easy: Smash is the one unmarked power-up, and it can buy more than it costs (Low)

Swap and Boost mark tiles; Smash only empties a cell. On Easy a Smash that frees two qualifying joins within two
moves nets a profit. The conv bot (corner plus that search) found 2.83 profitable Smashes per Easy game, each worth
at least one net reward (23.6 rewards a game, so about 12% came that way); 0 on Medium and 0 on Hard over 40 games.
A keep bot that caps the top tile at 64 and Smashes 64 twins earns 3.99 rewards per 100 moves on Easy against 2.30
for honest corner play (1.7x), and spends 15.8 moves a game at a full stock. Neither is a loop, because each still
needs dozens of moves of real merges and the stock caps at 9, so I would only document it. Fibonacci: 0.35
profitable Smashes per Easy game, negligible.

### 5. Three: for a strong player the tiers meet (Low, confirms the open owner question)

Strong bot, rewards per 100 swipes: first 300 swipes 6.20 / 8.23 / 11.68 (Medium / Hard 1.33, Easy / Medium 1.42),
over 1,000-swipe runs 4.77 / 4.77 / 4.89 (1.00, 1.03). By swipe 300 its Easy stock is at 34.4 of 36, so most later
rewards on Easy are "Power-ups full". The human bot keeps the ladder (3.87 / 6.41 / 10.54 with stuck use: 1.66 and
1.64). `docs/DESIGN.md` already lists this as a decision for the owner; my numbers agree with it. Nothing farmable.

### 6. Two: the ladder holds and is well spaced (info)

`tools/sim-two.js 150 3000`, rewards per 100 moves (Hard / Medium / Easy): random none 2.16 / 3.84 / 5.86, greedy none
1.88 / 3.44 / 5.75, corner none 1.25 / 2.27 / 4.36, corner sensible 0.87 / 1.33 / 2.25. Steps 1.5x to 1.9x per tier,
in the opening too (corner first 150 moves 2.11 / 3.62 / 6.51). The strong player with power-ups sits at the bottom of
the target (Medium / Hard 1.54), because the easier tiers keep its runs going into the slow part. Fine. In the
browser every tier labels its rewards ("New tile 32 +1 Undo", "Made 32 +1 Smash"), and a tier change mid-run asks
"Sure?" and starts a fresh game with a fresh stock, so no Easy stock can be carried into a Hard run.

### 7. "Your biggest" means the biggest tile of the game, not of the board (Low, copy)

Two's tray says "a tile as big as your biggest" and Three's "half your top tile". The bar uses `state.top`, the
highest tile ever made this game, and Smash never lowers it: Smash your 512 in Two Medium and only another 512 pays,
although the board's biggest is now 256. The rule is fair (it stops a Smash from lowering the bar); the words should
say "the biggest tile you have made" or similar.

### 8. Fifteen Hard is not a wall for good players; it is a wall for players who do not know forks (owner question)

Learner q plays the solver's best action (with the Erase counted) with chance q, else win, block, else 5 half the
time. 400 matches each, both starters; "with Undo" means the player takes back a turn once a match when the reply
shows the position is lost.

| q | Medium | Medium, with Undo | Hard | Hard, with Undo |
|---|---|---|---|---|
| 0 (sensible only, no Erase skill) | 46.3% | 63.8% | 0.0% | 0.0% |
| 0.5 | 77.5% | 88.5% | 36.8% | 60.5% |
| 0.7 | 86.3% | 95.3% | 53.5% | 75.3% |
| 0.8 | 92.8% | 96.5% | 66.3% | 83.8% |
| 0.9 | 97.8% | 99.0% | 81.3% | 92.3% |
| 1.0 | 100% | 100% | 100% | 100% |

The 4-5% in `docs/DESIGN.md` is for the sensible player, who plays a fork-able tic-tac-toe and so loses a round
before the first draw; one lost round ends a Hard match, because the single Erase can win only one round. A player
who finds the right move 80% of the time wins two Hard matches in three, and nine in ten with a well-used Undo. So the
answer to the owner: Hard is hard in the right place (it tests the one real skill of tic-tac-toe) and is beatable by
good players; it is not a wall. Two notes:

- On Hard the player never earns a power-up: every Hard round you win needs the Erase, and a round won with it pays
  nothing (q 0.9: 375 round wins, 0 paid, all "powered"). Peek and Double never appear on Hard. The earn loop is
  empty there by construction; worth one line in How to play so nobody waits for a reward.
- A perfect player wins every Hard match 1-0 with four draws: solved, and dull for an expert. Accepted before; still
  true.

### 9. The round-game Undo rule is consistent and closed (info)

Nine: 300 rounds won after an Undo, 0 paid, every one `noAward: "undo"`; `canUndo` is false once a round is decided.
Fifteen: `r.undone` is set on the restored state and cleared only by `nextRound`; Peek spent before the Undo stays
spent and the round stays unpaid. Five: after Undo no burst pays for the rest of the round. All three tray lines say
"No rewards for the rest of this round" before you tap. I could not convert Undo into a reward in any of them. In
Fifteen Hard the rule changes nothing (finding 8, Hard pays nothing anyway).

### 10. Nine's middle level works; the step to Hard is a cliff (Low)

First match won, 2,000 matches a cell, Easy / Medium / Hard (my beginner evens two tiles else takes at random):

| Bot | 3 tiles | 5 tiles | 7 tiles | 9 tiles |
|---|---|---|---|---|
| beginner | 99.3 / 23.4 / 0.0 | 96.3 / 10.7 / 0.0 | 93.0 / 8.1 / 0.0 | 91.5 / 7.0 / 0.0 |
| learner 50 | 99.8 / 67.6 / 5.0 | 98.8 / 35.8 / 0.1 | 98.0 / 29.8 / 0.0 | 97.3 / 29.8 / 0.0 |
| learner 80 | 100 / 95.3 / 29.4 | 99.8 / 84.0 / 5.5 | 99.8 / 76.8 / 1.1 | 99.8 / 74.8 / 0.1 |
| learner 95 | 100 / 99.9 / 62.0 | 100 / 99.4 / 41.4 | 100 / 98.8 / 29.1 | 100 / 98.8 / 19.1 |
| perfect | 100 / 100 / 74.7 | 100 / 100 / 75.2 | 100 / 100 / 76.3 | 100 / 100 / 76.2 |
| perfect, Pass and Add when losing | 100 / 100 / 84.8 | 100 / 100 / 84.8 | 100 / 100 / 84.7 | 100 / 100 / 85.4 |

This matches the S11 table within noise: Medium now reads "learning" (learner 50 wins a third, learner 80 three in
four) and perfect play still wins every Easy and Medium match. Medium is the level a learner can climb. The gap to
Hard is steep: a player right 95% of the time wins 19% of 9-tile Hard matches, because Hard never slips and one wrong
take loses the round. That is "expert" by design; I would keep it, and only note that nothing sits between learner 80
and perfect.

### 11. Seven two-tab Daily: the stale-tab replay is fixed; a race still forks the Daily (Low)

Browser, one context, two tabs on `seven/?mode=daily`:

- Tab A played today's Daily to the end (119 drops, 9,377). Tab B, opened before and never touched, pressed Enter:
  it caught up to the finished Daily (119 drops, over, card shown) and the stored best stayed 9,377. Five more
  presses opened Classic, never a second Daily. The S13 bug is gone.
- Race: both tabs visible (two windows side by side), a drop in each within one fall animation. Both drops happened
  on today's Daily (A dropped in column 4 for 0, B in column 2 for 7), the later write won (stored run = B's), and A's
  next press was swallowed by the sync, as designed. Since `persist()` merges `best.daily` as a max, the stored best
  can come from the branch that was thrown away. This needs two visible windows and sub-second timing, so it is not
  a practical exploit, but "one run a day" is not strictly true. If it matters: refuse a Daily drop while another
  tab's write is pending (a short lock key), or keep the best from the kept branch only.
- Classic (no fix was asked for): a stale tab's first drop replaced the other tab's live Classic run (a 3,864-point
  run in progress) with its own, silently. The best stayed 3,864, so no score is lost, only the run. Low.

### 12. Memory Save and Load is a save-scum for Hard trophies and the Daily (Low, family)

Save a file before a hard moment (a 1024 on Hard, a Seven Daily), play, and Load it to try again; Load replaces
games, bests and trophies, so a failed try costs nothing and a successful one is kept. This is the point of a save
file for moving devices and I would not remove it; I flag it only because two of this round's rules ("one Daily run",
"on Hard") can be retried without limit through it.

### 13. The family's "Hard" means very different things (Low, owner call)

The same learner at 50% accuracy wins: Five Hard 81.6% (1,000 matches), Fifteen Hard 36.8%, Nine Hard 0 to 5%. At 80%:
Five 97.7%, Fifteen 66.3%, Nine 0.1 to 29.4%. Five's Hard forgives a lot; Nine's forgives nothing. Each is defensible
alone; side by side a player who beats Five Hard will be surprised by Nine Hard. A "Hard" line in each How to play
saying what it asks of you (Nine: "one wrong take loses the round") would set the expectation without changing a rule.

### 14. Unchanged games, rechecked (info)

- Four (`tools/measure-four.js 200`): careful bot 75 / 47 / 38%, safe bot 70 / 41 / 36%. Hard still close to Medium
  (won't-fix in TRIAGE5); nothing new.
- Five: my learner q 0 (bursts when it can, else random) 94.2 / 73.1 / 32.5%, q 0.95 and up 100% everywhere.
- Six, Sudoku: no rule changes this round; `npm test` re-solves Six's bank and checks Sudoku's single solutions on
  many seeds; a few browser rounds each played as before.

## Verdict per game (rules only)

| Game | Verdict | Score |
|---|---|---|
| Fibonacci | Tiers honest and unfarmable, but they do not show until a run is long (finding 1); Hard trophy is a Boost trophy (2). | 7 |
| Two | Best-tuned ladder in the family, spaced in the opening and through a run; fix "The old way" to need an honest 2048 (2). | 8.5 |
| Three | No farm, ladder right for the tuning player; Easy pays the masher like the expert (3), strong players see one tier (5). | 7.5 |
| Four | Unchanged, fair; Hard close to Medium (known). | 7.5 |
| Five | Undo rule closed and stated up front; Hard is gentle for the family (13). | 8 |
| Six | Unchanged. | 8 |
| Seven | Two-tab Daily replay fixed; only a sub-second race fork remains (11). | 8 |
| Nine | The middle level does its job; Hard is an expert cliff, as intended (10). | 8 |
| Fifteen | Hard is not a wall for good players (8); its earn loop is empty on Hard by design, say so. | 8 |
| Sudoku | Unchanged. | 8.5 |

Overall: the round's rule changes are honest. I could not farm any tier of any tile game, Undo cannot be turned into
a reward in any round game, and the Seven data loss is fixed. The two things I would fix before calling the tiers
done: Fibonacci's tiers in the opening (1) and the Boost path to the Hard tile trophies (2). Mechanics 8 / 10.
