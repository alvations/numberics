<!-- SPDX-License-Identifier: Apache-2.0 -->
<!-- Copyright 2026 alvations (Melon Lab) -->

# Triage, round 6 (redesign cycle 3, before promotion to the main page)

Inputs: `REVIEW6.md` (critic 8, do not merge yet, 1 blocker), `REVIEW_GAMEPLAY6.md` (mechanics 8, no farm on any tier),
`REVIEW_AESTHETIC6.md` (craft 7.5, 1 high), `REVIEW_COLD6.md` (first-timer 8), `REVIEW_AGES6.md` (all-ages 7-8).
Owner asks since round 5: O-11 to O-16 (beta), O-17 promote the beta to the main page once the final build is ready.
Every finding below is fixed unless listed under won't-fix. Every visible change cites the reviewers who asked for it.

## Blocker
- **B1 Nine runs off the screen on the iPhone 13 Mini** from level 7 (level 5 with Larger text): the board and Take
  bar must stay in view at every level on every matrix device (critic B1).

## Should-fix
### Layout and the device gate (O-14 to O-16)
- **S1 The hint never moves the board** (craft #1 high, critic S-1): tapping a power-up, a threat warning, a first-game
  tip or an Add hint never changes the board's position on any matrix device. Long power-up explanations show without
  changing layout (one line on phones; the rest in How to play). Four's and Nine's reserved bands shrink to what they
  then need (craft #8), keeping the round-4 rule that no status line moves the board.
- **S2 A stricter device gate** (critic S-2): a game page with no board fails; it checks Nine at its highest level,
  aiming and threat states, the end card, an open sheet (Settings, Trophies, How to play) and Larger text on every phone
  in the matrix (the deeper sweep becomes the gate). Must fail on today's B1.
- **S3 Tap targets**: Six's bracket bar (14 px, critic S-3) and Six's number tiles on Pixel 4 (42 px, craft #14) reach
  44 px; Settings switches, sliders and Music style buttons reach 44 px and tapping a setting's label toggles it
  (all-ages, craft #9); "Auto (per game)" fits one line.
- **S4 Layout edges** (craft #3, #4, #12, #13, #15): Nine's stat row never orphans "Most tiles"; the stacked header's
  stat row and tier row line up; Six's tier label never touches the dots; Six's gap before "= ?" closes; Sudoku's
  Candidates chip fits with Larger text.
- **S5 High contrast** lifts the faintest text (empty power-up labels 3.22:1, the amber hint) to at least 7:1 in High
  contrast light and dark (craft #11, all-ages: Walter took 0-count power-ups for broken).
- **S6 Toasts in one place** (craft #5, cold #11): one family position that never covers the board, the tier row, a
  label or the hint, in every game.

### Shared UI
- **S7 Trophies sheet** keeps its title and Close pinned (craft #6, as Settings does) and, opened from a game, scrolls to
  that game's section; four-digit badges fit (craft #7).
- **S8 Mute button** tells a screen reader its state (aria-pressed, all-ages); the keyboard path for a tier confirm says
  "again" without naming a tap (all-ages: "Tap Hard again" after Enter).
- **S9 Tier confirm** (craft #2): the hint and the button agree ("Sure?" on the button, the hint explains), and when the
  confirm lapses the hint returns to what it said before.

### Tiers and trophies (O-12, O-13)
- **S10 Fibonacci's tiers must differ in the opening** (mechanics #1): Easy floor 34 with reach 2 as measured (Easy
  1.7-1.9x Medium over a run, 2.1-2.3x in the first 150 moves); re-measure Medium vs Hard in the opening and report.
  Hard stays the old rule exactly.
- **S11 Hard trophies count only honest play** (mechanics #2, critic S-4): "The old way" and "Steep spiral" pay only
  for an unmarked join (not a Boosted or Swapped tile); "Colour storm" counts only flushes a swipe made, not ones a Swap
  or Third lined up.
- **S12 Say what the levels do** (all-ages, cold #5, mechanics #7): one short line in the hint when a level is picked
  ("Easy: power-ups come about twice as often"); the first-visit How to play mentions the levels; How to play follows
  the selected level (all-ages: it showed Medium's rule on Easy); "your biggest" reads "your biggest tile this game".
  Fibonacci's How to play says how power-ups are earned (cold #2). Fifteen's says Hard pays no power-ups (mechanics).
- **S13 "Finish your first game" in the endless games** (cold #3, all-ages): starting a new game after a run, or a
  board locked with no usable power-up, finishes it, so the trophy is reachable; the copy says so.

### Per game
- **S14 Nine's round card** shows every trophy chip whole (cold #7); Learn's tip shows while the round card is up or
  Learn closes the card (cold #8).
- **S15 Daily Six "Show answer"** asks "Sure?" first, as giving up a line already does (cold #10).
- **S16 Three's 1 and 2 tiles**: How to play says 1 and 2 join only each other into 3 (cold #4). Their look stays.
- **S17 Docs** (critic S-6): CLAUDE.md's power-up rule names the tiers; DESIGN.md's "no tier trophies" line and the
  "Fifteen Hard is a wall" figure are corrected (mechanics: an 80%-accurate player wins 66%); ORDER-BRIEF.md says the
  root is the games page (all-ages).
- **S18 The browser suite is green** (critic S-7): shared-settings "Theme Device follows the device" fixed without
  weakening it; every full run green twice in a row before promotion.

## Owner calls (asked, not changed here)
- **Music on by default** for stable players after promotion (critic, cold #9): stays on (TRIAGE4 D2, panel 4-1) with
  the top-bar mute, unless the owner says otherwise.
- **Bookmarks to the root** open the games page after promotion (O-9, O-17): accepted by the owner's promotion ask.
- **Medium as the default level**: all-ages panel confirms it.

## Won't-fix (with the reason)
- **Three Easy pays without skill** (mechanics #3) and **strong players see one tier in Three** (#5): Easy is meant to be
  generous; no farm loop exists. Recorded for the owner.
- **Two Easy Smash profit** (mechanics #4): about 12% of Easy rewards, no loop; recorded.
- **Seven two-window race within one animation** and **a stale tab replacing a live Classic run** (mechanics): the
  bests are safe; an edge of an edge.
- **Memory Save/Load lets a player retry Dailies and Hard trophies** (mechanics): the save file is the player's own data.
- **"Hard" means different things across the family** (mechanics), **Four Hard close to Medium**: per-game tuning,
  recorded.
- **Two header layouts** (craft #3, cold #6): the stacked header is how a long title meets four stats; S4 aligns it.
- **Settings order of "Device"** (craft #10), **Today card tile sizes** (craft #16), **Sudoku explainer style** (craft
  #18), **grouping the vs-computer games** (all-ages, one person): low, no player was hurt.
- **Controls in the top third on the Mini** (all-ages): the board-first layout is the owner-approved design.
