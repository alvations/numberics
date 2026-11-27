<!-- SPDX-License-Identifier: Apache-2.0 -->
<!-- Copyright 2026 alvations (Melon Lab) -->

# Review round 6: all-ages audience panel

Reviewer 5. No memory: I did not read earlier reviews or the source. The site was served with `python3 -m http.server 8075`
and driven in Playwright Chromium with the device descriptors from PERSONAS.md. I drove touch swipes through real touch
events on the iPad, the keyboard on desktop, and taps on the phones. Each person started from fresh storage.

| Person | Device | Setup |
|---|---|---|
| Maya, 9 | `iPad Mini` (768x1024, touch) | defaults |
| Sam, 34 | `iPhone 13 Mini` (375x629) | sound muted from the top bar, one thumb, short sessions |
| Priya, 52 | desktop 1280x800 | keyboard only |
| Walter, 71 | `iPhone 13 Mini` (375x629) | Settings: Larger text on, High contrast on |

## What everyone saw first

- The root page is the games page: the top bar (logo, Games, sound, Trophies, Settings), the Today card with three dailies,
  then "Ten number games" and ten cards. ORDER-BRIEF.md still describes the root as "Two, playable at once". That is out
  of date, and I answered against the page as it is now (finding 1).
- The first time a game opens, its How to play sheet opens with three picture steps and a Play button. Two, Three and
  Fibonacci now have an **Easy / Medium / Hard** row under the score boxes. **Medium is selected by default.** If you
  tap another level mid-run, the button turns into "Sure?" and the hint says "Tap Hard again: this ends the run". At the
  start of a game it switches at once and shows a "Hard: new game" toast.
- The level changes only **how often power-ups are paid**. I found that out only from the long "How to play" text at the
  foot of the page (a fold-out section, not the sheet): Two says "on Hard, each new highest tile earns one; on Medium,
  each join that makes a tile as big as your biggest; on Easy, each join that makes a tile at least half your biggest".
  Three says "Hard pays flushes only". Nothing near the buttons says this.
- Felt difference. I played the same simple key loop on desktop until the board was stuck or 400 moves ran out:
  Two Easy ended with Boost 5, Smash 2, Swap 2. Medium ended with Undo 2, Swap 3, Smash 1. Hard ended with Swap 1,
  Boost 1. Top tile and score were close on all three (128 and about 1,400 to 1,600). Three Easy ended with Smash 8,
  Third 4 and Undo 6, and lasted 160 swipes. Medium and Hard were both stuck by about 60 swipes. So Easy really is
  easier. The difference shows up in the power-up counts, not on the board.

## Maya, 9, iPad Mini

- **First screen:** bright and friendly. The coloured tile previews on every card look like toys, and "New to you"
  in green is inviting. She can read the card names. The Today card ("Three dailies, the same for everyone") means
  nothing to her.
- **Finding a game:** the three-column grid shows nine cards on the first screen. Sudoku sits alone on a fourth row at
  the bottom left (finding 9). She picks Three for its colours.
- **How to play:** the sheet works for her: three pictures, short lines, a big yellow Play. "Rainbow flush" is the
  hook she remembers. She never opens the long text at the foot.
- **Easy/Medium/Hard:** she knows the words, picks Easy at once and plays happily. Thirty swipes on Easy gave her
  Undo 2, Smash 1, Swap 1 and Third 3, all lit in yellow with counts. She liked that. She cannot say what Easy changed,
  and to her it means "the game is kind". Medium as the default does no harm, because she changes it herself. One tap
  started a new game with no question, which was right at the start of a game.
- **Readability and targets:** the board is 480 px wide, tiles are about 105 px, and every button is 44 px or more.
  Swipes worked first time on every game (Three, Fibonacci, Two). The page did not scroll while she swiped.
- **Sound and Settings:** sound and music are on by default. She likes the chimes. The eight music-style buttons
  (Chill, Drift, Pocket, Quest, Blocks, Pulse, Epic) are fun to tap through.
- **Trophies:** 65 trophies, grouped by game. She would aim for "First flush" (she earned it in Three) and
  "Hello, numbers". The Hard trophies ("Steep spiral: Make 1597 on Hard", "The old way: Make 2048 on Hard",
  "Colour storm: Ten flushes in one game on Hard") are out of her reach, and she skips them.
- **Frustration:** after a while the hint says "Stuck. Use a power-up to keep going.", but she does not know which one
  to use.

**Score: 8/10.**

## Sam, 34, iPhone 13 Mini, sound off, one hand

- **First screen:** the top bar, then the Today card fills the first screen. Two cards (Fibonacci, Two) show at
  y 373 to 571. Muting is one tap on the speaker in the top bar, and it held across pages (Three to Two). The button's
  accessible name stays "Mute sound and music" when muted, with aria-pressed true (finding 7).
- **Finding a game:** see the timings below. On a game page, Games opens a sheet with the Today card first, so even
  Fibonacci needs a look past the dailies.
- **The denser small-screen layout helps.** On Two the title sits beside SCORE / BEST / TOP TILE. Below that come the
  level row (y 120 to 164), the power-ups (y 170 to 214), a one-line hint and the board, which ends at y 619 of 629.
  The whole game fits without scrolling, and New game sits just below. In a 3-minute session he never scrolls. The cost
  is reach: with one thumb, the level row and the power-ups are at the top of the screen (finding 6).
- **Easy/Medium/Hard:** he understands it as "how hard" and assumes it changes the tiles that spawn. It does not
  (finding 2). He would pick Medium, because that is already selected and the trophies care about Hard. The "Sure?"
  guard caught a stray tap mid-run. That is good for one-handed play, because a thumb brushing Hard did not wipe
  his 20-point run.
- **Toasts:** "Earned a Swap: trade two neighbouring tiles." and "Rainbow flush 3-6-9, +54 +1 Swap" are short and
  clear. "Trophy: First flush" arrived in his first Hard game of Three. With the sound off, they are the only feedback,
  and they are enough.
- **Trophies:** the Hard trophies give him a reason to switch levels. "The old way: Make 2048 on Hard" is a good goal.
- **Frustration:** the "Hard: new game" toast lands on the top row of the board and covers two cells for a moment.

**Score: 8/10.**

## Priya, 52, desktop 1280x800, keyboard

- **First screen:** calm and tidy. She sees the Today card and two full rows of three cards. Sudoku is on the fourth
  row, below the fold.
- **Keyboard:** Tab order on the root is logo, Games, sound, Trophies, Settings, then the three dailies, then the
  cards. On a game page it is the top bar, then Easy, Medium, Hard, then the four power-ups. The How to play sheet
  opens with focus on Close, and Escape closes it. Arrow keys still move the board while a level button has focus,
  which is good. Enter on Hard mid-run showed "Tap Hard again: this ends the run." She pressed Enter, not tapped
  (finding 8). A second Enter switched the level.
- **How to play:** she opens the foot section and reads the whole thing. It is the only place that explains the
  levels, and it is precise. Fibonacci's version is accurate: "on Medium, each join that makes your top tile or the
  number below it; on Easy, ... or one of the three numbers below it". It is also a wall of text.
- **Easy/Medium/Hard:** once she has read it, she picks **Hard**. A power-up only for a new record feels honest to
  her, and the Hard trophies agree. Medium as the default is right for her too. She would not have chosen Easy, and a
  stranger should not start on Hard.
- **Trophies:** a 3-column grid on desktop that reads well. The Hard trophies are her long-term goals.
- **Frustration:** the level row gives no hint of what it changes. She had to scroll to the foot of the page to learn
  that it is about power-ups.

**Score: 8/10.**

## Walter, 71, iPhone 13 Mini, Larger text and High contrast

- **Settings:** tapping the words "Larger text" did not turn the switch on. Only the switch itself worked
  (finding 4). The switches are 52x32 and the volume sliders are 16 px tall (finding 5). Once both were on, borders
  went dark and the text grew.
- **First screen:** the root reads well. The Today card shows the date, "Start a streak today", and three daily
  tiles with large text. The score boxes drop to their own row under the game title, and that is fine.
- **Game pages (Two, Three, Fibonacci):** no sideways scroll. The hint stays on one line, and every button in view is
  at least 44 px. The level buttons are 109x44. The board still fits: it ends at y 619 on Two and Fibonacci and at
  y 604 on Three, out of 629. New game is just below. On a 375x629 screen that is impressive.
- **Readability:** tile numbers are large and black. The weak spot is the power-up row when its counts are 0:
  "Smash 0 / Swap 0 / Boost 0" is pale grey on white even with High contrast on (finding 3). Walter thought those
  buttons were broken, not empty.
- **How to play:** large and readable. He can follow "Two tiles with the same number join into one." The sheet's
  third step says "Make a tile as big as your biggest, from 32 up, to earn a power-up". That is the Medium rule, and
  I saw the same text after switching to Easy (finding 2).
- **Easy/Medium/Hard:** he understands the words and would pick **Easy**, because he wants fewer ways to be stuck.
  He feared that tapping a level mid-game would lose his game. The "Sure?" step protected him. But the button's label
  changes to "Sure?" so for a moment he could not see which level he had tapped. Medium as the default is acceptable
  for him, and he would like a line saying Easy gives more help.
- **Gestures:** swiping worked. "Stuck. Use a power-up to keep going." confused him, because Undo showed 1 and he
  did not know Undo counts as a power-up.
- **Trophies:** "Hello, numbers: Finish your first game" is unclear in games that never end. After his Three game got
  stuck it was still not earned.

**Score: 7/10.**

## ORDER-BRIEF.md answers

The brief's "What the player sees" still describes the root as Two plus a side list. The root is now the games page,
and Games on the root scrolls to the list instead of opening a sheet. Times below are realistic human estimates
(about 1 s to look, about 0.6 s per flick of scroll, 0.5 s to tap). They are built on the card positions I measured.

**Q1, findability.** Root route, iPhone 13 Mini (629 px tall):

| Game | Card position | Scroll needed | Estimated time |
|---|---|---|---|
| Fibonacci | y 373 to 571 | none | about 1.5 s |
| Seven | y 1059 to 1303 | about 1.1 screens | about 3 s |
| Sudoku | y 1315 to 1540 | about 1.4 screens | about 3.5 s |

Games button on the root (it scrolls to the list): Fibonacci at y 87, Seven at y 773 and Sudoku at y 1029. Seven and
Sudoku still need one flick, for about 2.5 to 3 s.

Games sheet on a game page (iPhone 13 Mini, from Two): Fibonacci at y 376 (about 2 s), Seven at y 1062 and Sudoku at
y 1318 (about 3.5 to 4 s each, scrolling inside the sheet).

Desktop 1280x800 root: Fibonacci and Seven fall in the first three visible rows (about 1.5 to 2 s). Sudoku is on
row 4, below the fold, at about 2.5 s. In the desktop Games sheet from Three, Sudoku is at y 990, which needs a scroll
(about 3 s).

iPad Mini: all ten fit almost in one view, and Sudoku is alone on row 4 at the bottom left (about 2 s).

Every named game came in under the 5 s bar. Sudoku is always the slowest, because it is always last.

**Q2, does "increasing order" read?**
- Maya did not notice it.
- Sam noticed "two, three, four" only after scrolling.
- Priya read the line "From the smallest number to the biggest" and got it, and found Fibonacci first a cute joke
  (it starts at 1).
- Walter read the line but did not link it to the cards.

The line helps the people who read it, and nobody took Fibonacci first for a mistake.

**Q3, grouping of vs-computer games.** The blue "vs computer" tag is clear on every size. Priya would have liked the
four together. A player who wants the computer has to scan all ten cards, which takes about 4 s on a phone.

**Q4, unprompted.** Sam expected Sudoku near the top ("it's the one I know"). On the iPad, Sudoku's lone card on the
last row looks like an afterthought (finding 9).

## Numbered findings

1. **ORDER-BRIEF.md is out of date** (all sizes). It says the root is "Two, playable at once", but the root is the
   games page, and Games on the root scrolls rather than opening a sheet. Expected: the brief describes what the
   player sees.
2. **The level choice is never explained where it is made** (Two, Three, Fibonacci; every size). The Easy / Medium /
   Hard row has no caption. The How to play sheet does not mention it. Its third step in Two states the Medium rule
   ("as big as your biggest"), and that text stayed the same after I picked Easy. Only the long foot text explains
   that the level changes how often power-ups are paid. Sam assumed it changed tile spawns. Expected: one short line
   near the row, or a sheet step that follows the chosen level, such as "Easy: more power-ups. Hard: only for a new
   best."
3. **Empty power-up buttons look disabled and broken** (iPhone 13 Mini with High contrast; Two, Fibonacci, Three).
   "Smash 0 / Swap 0 / Boost 0" stays pale grey on white. Walter read them as broken. Expected: readable contrast in
   High contrast mode, or a hint of how to earn them.
4. **The setting labels are not tap targets** (Settings, any phone). Tapping the words "Larger text" did nothing
   (aria-checked stayed false). Only the 52x32 switch responds. Expected: the whole row toggles, which matters most to
   the person who needs Larger text.
5. **Settings controls under 44 px** (iPhone 13 Mini). The switches are 52x32, the volume sliders 16 px tall, and the
   music-style and Motion / Theme buttons 38 to 41 px tall.
6. **One-handed reach** (iPhone 13 Mini). The level row and the power-ups sit at y 120 to 214, at the top of the
   screen and away from the thumb. The layout keeps the board in view, but Sam cannot reach a power-up without
   shifting his grip. This is a note, not a request for a change.
7. **The mute button's name does not change** (any device). After muting, the accessible name is still "Mute sound and
   music", with aria-pressed true. A screen reader announces "Mute sound and music, pressed", which is ambiguous.
8. **"Tap Hard again" on desktop** (1280x800, keyboard). The mid-run guard says "Tap" when Enter was used. Also, while
   it waits, the Hard button reads "Sure?", so its own name is hidden. Walter lost track of which level he had tapped.
9. **Sudoku alone on the last row** (iPad Mini portrait, 3 columns, 10 cards). The best-known game reads as an extra.
10. **"Stuck. Use a power-up to keep going." gives no direction** (Two, Three, Fibonacci). Maya and Walter did not know
    which power-up to use, or that Undo counts as one.
11. **"Hello, numbers: Finish your first game" is unclear in endless games.** In Three a stuck board with power-ups left
    did not count. Players cannot tell what "finish" means there.
12. **The "<Level>: new game" toast covers the board's top row** (iPhone 13 Mini). It is brief, but it sits over tiles.

## The new level choice: verdict

- **Do they understand it?** They understand the words, not what the levels do. That needs finding 2 fixed.
- **Which would they pick?** Maya picks Easy, Sam Medium, Priya Hard (once she read the rules), Walter Easy.
- **Is Medium the right default?** Yes. It is not punishing, and it leaves Hard as a goal for players who want it. The
  Hard trophies give that goal weight. The "Sure?" mid-run guard is the right protection. Keep it.

## Denser small-screen layout: verdict

It helps. On the iPhone 13 Mini the full game (level row, power-ups, hint and board) fits in 629 px even with Larger
text. Nobody needed to scroll in play. The price is reach (finding 6) and a busy top third of the screen.

## Scores

| Person | Score |
|---|---|
| Maya, 9 (iPad Mini) | 8/10 |
| Sam, 34 (iPhone 13 Mini, sound off) | 8/10 |
| Priya, 52 (desktop, keyboard) | 8/10 |
| Walter, 71 (iPhone 13 Mini, Larger text, High contrast) | 7/10 |
