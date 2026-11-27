<!-- SPDX-License-Identifier: Apache-2.0 -->
<!-- Copyright 2026 alvations (Melon Lab) -->

# Round 6, cold first-timer review

Setup: handed only the link, http://localhost:8074/ (served with `python3 -m http.server 8074`). Playwright Chromium,
`devices['Pixel 8']` (412x839, touch, mobile), sound on (the default). Persistent profile, so a second visit sees what a
returning player sees. I did not read the source, the docs or earlier reviews. Sound was checked only by watching the
page create an AudioContext and make sound nodes on every swipe (44 to 47 nodes in five swipes); I could not hear it.

Games played: Two (Medium, about 190 swipes to a locked board, then Smash, then tried to switch to Hard), Three (Medium
and Easy, each to a locked board), Fibonacci (Hard, 200 swipes), Four (Easy, played to a loss), Nine (Easy, one round
won), and line 1 of the Daily Six. No console errors on any page.

## What happened, in order

1. **Games page, first second.** Clean and calm. A Today card with three dailies, then "Ten number games" with a little
   picture of each game. "Free, no ads, saved on this device" made me trust it straight away. I knew what to tap.
   The cards are honest teasers: the Two card's 2, 4, 8, 16 and "2048 with no top tile" told me exactly what Two is.
2. **Two opens with a How to play sheet** of three picture rows and a big Play button. Rows one and two are instantly
   clear. Row three, "Make a tile as big as your biggest, from 32 up, to earn a power-up", I read twice and still was
   not sure: as big as my biggest, so equal to it? It only made sense later in the long How to play text. See finding 1.
3. **Playing Two felt right.** Swipes register first time, tiles are large (about 90 px), colours step up cleanly, the
   score ticks with a small "+4" pop. Power-ups arrived on their own while I played (Undo 2, Smash 1, Swap 1, Boost 3 by
   the end) and a dot appeared on the trophy button. Nice little hits of reward.
4. **Locked board in Two.** The hint line said "Stuck. Use a power-up to keep going." No end card, no "game over", no
   score summary; the run just sits there. I tapped Smash: it lit up with "Tap a tile to smash it. Tap Smash to cancel."
   That is a good, plain instruction. Smashed a 16, swiped, carried on. I liked that being stuck is not the end. But see
   finding 3: I never learned when a game is actually over.
5. **Tried to switch Two to Hard mid-run.** The Hard button turned into "Sure?" with "Tap Hard again: this ends the
   run." Exactly what I would want; no accidental loss.
6. **Three.** The How to play sheet is good ("1 and 2 make 3. From 3 up, equal tiles join."). The NEXT box at the top
   is a nice touch. In play, the 1 and 2 tiles are flat grey squares inset in a lighter frame, which read like empty or
   disabled cells next to the chunky coloured 3s (finding 4). Got stuck after 81 swipes on Medium with two 2s side by
   side and two 1s side by side on the board; as a stranger my first thought was "why won't those join?" The sheet does
   say "From 3 up", but it does not say "two 1s never join" (that is only in the long text).
7. **Three on Easy.** Easy also asked "Sure?" first. Then I got stuck after 55 swipes, sooner than on Medium. The
   long How to play text explains that Easy only changes how often power-ups are paid, not the board. A stranger who
   taps Easy expects an easier board (finding 5).
8. **Fibonacci on Hard.** A "Hard: new game" pill dropped over the top of the board, clear. The rule "neighbours in the
   run join, equal tiles do not, except 1 and 1" clicked after a few swipes and was satisfying; seeing 144 appear felt
   good. 200 swipes and not stuck. Only Undo was ever earned on Hard; Smash, Swap and Boost stayed at 0 the whole time
   and the first How to play sheet never mentions power-ups at all for Fibonacci (finding 2).
9. **The page heads are not the same shape** (finding 6). Two, Three and Six put the title on the left and the three
   score boxes beside it. Fibonacci, Four and Nine put the title on its own line and the score boxes under it,
   left-aligned, with an empty gap on the right. Moving between games it looked like two different designers.
10. **Trophies sheet.** "5 of 65 trophies", earned ones first, then "Still to find" with clear goals ("Make 2048, then
    keep going", "Make 1597 on Hard"). This is the thing most likely to bring me back. But "Hello, numbers: Finish your
    first game" was still not earned after two stuck boards in Two and Three (finding 3).
11. **Settings.** Sound and Music are both on by default, with "Now playing: Quest". Music on by default on a phone is
    a bold choice; I would have liked to opt in (finding 9).
12. **Four, vs computer.** How to play is three tiny boards, all clear. The hint line is the best teacher on the site:
    "Blue ring: the computer's next disc would win there." and "Red dashed ring: dropping there lets the computer win."
    I still lost to Easy, on a sum-to-ten line I did not see coming (2 + 4 + 3 + 1). The end card "The computer wins,
    2 + 4 + 3 + 1 = 10, You 0 : 1 Computer" showed me exactly why I lost. Good loss. Wanted a rematch.
13. **Nine, vs computer.** How to play is clear (tap a tile, choose how many, take the last one). I won round one on
    Easy by just taking one dot at a time from the right-hand tile, which made Easy feel a bit too easy. The round card
    is pleasant, but its trophy chip is cut in half by the button row and only one of the three trophies I earned shows
    (finding 7). The score boxes "MATCHES none" and "MOST TILES none" meant nothing to me (finding 8).
14. **Nine's Learn button.** I tapped it with the round card up; nothing visibly happened except a focus ring. Its tip
    text was hidden behind the card. When I did see it, it said "Show the binary" and the tooltip says "nim-sum":
    jargon for a newcomer (finding 8).
15. **Daily Six.** Lovely. "make 6" with 3 ? 3 ? 3. Tapping a gap cycles + then − then ×; I got 3 × 3 − 3 = 6 in four
    taps, the tiles turned gold and "2 trophies" popped. The running "= 12" while I tried + was really helpful. A
    "Show answer" button sits right under a daily puzzle, which feels like a spoiler one mis-tap away (finding 10).
16. **Back to the games page.** Cards now say "Continue" with "Medium best 1,732", "Hard best 1,328", "Easy best 273".
    Exactly what a returning player wants. Next day (clock moved to Sat, Nov 28) the Today card had moved on and said
    "Start a streak today". Daily Six still showed "Not yet" for today even though I had solved line 1 of 6; fine, I had
    not finished it.

## Numbered findings

1. **Two, How to play sheet, row three.** "Make a tile as big as your biggest, from 32 up, to earn a power-up." Read
   cold, "as big as your biggest" sounds like "equal to the tile you already have", which is not a goal. Expected:
   something like "Each time you make a new biggest tile (32 or more), you earn a power-up." The long text under How to
   play explains it per difficulty, but nobody reads that first.
2. **Fibonacci, first How to play sheet.** The three picture rows cover sliding, joining and "equal tiles do not join"
   but never say where power-ups come from. On Hard I reached 144 and only ever had Undo; Smash, Swap and Boost sat at 0
   for 200 swipes and I assumed they were broken. Expected: one row that says how power-ups are earned, as Two's sheet
   does.
3. **Two, Three, Fibonacci: there is no visible "game over" or "finished" moment.** A locked board just shows "Stuck.
   Use a power-up to keep going." while I still hold power-ups. That is kind, but then "Hello, numbers: Finish your
   first game" stays unearned and I cannot tell what "finished" means in these three. Expected: either say on the stuck
   line what ends the run (for example "Stuck. Use a power-up, or start a new game"), or make the trophy text say what
   counts.
4. **Three, the 1 and 2 tiles.** They are flat grey squares inset in a light frame, with no raised edge, while every
   other tile is raised and coloured. Cold, they read as empty or disabled cells. On the stuck board (2 2 side by side,
   1 1 side by side) I thought the game had a bug until I re-read the sheet. Expected: the How to play sheet saying "two
   1s or two 2s never join" in a picture row, since that is the rule that surprises everyone.
5. **Easy, Medium and Hard do not say what they change.** In Two, Three and Fibonacci they change only how often
   power-ups are paid; the board plays the same. Nothing near the buttons says so (no tooltip, no line in the sheet).
   On Three, Easy locked up sooner (55 swipes) than Medium (81) with the same swipe pattern, which felt backwards.
   Expected: one short line, for example "Easy: more power-ups", the first time a level is picked.
6. **Page head shape differs between games.** Two, Three and Six: title left, score boxes right on the same row.
   Fibonacci, Four and Nine: title on its own row, boxes below and left-aligned with an empty strip to the right. Seen on
   Pixel 8 in the screenshots of each first screen. It makes the family feel less like one app.
7. **Nine, round-won card: the trophy chip is clipped.** After winning round 1 on Easy, three trophies were earned
   ("Hello, numbers", "Last one's mine", "One at a time", per the page text) but the card shows one chip, "Trophy: Hello,
   numbers", with its lower half hidden behind the See the board / Next round row (a hard horizontal edge cuts through
   it). The card also covers the New game button, so Learn sits alone off-centre under the card. Four's loss card shows
   its single trophy chip cleanly, so this looks specific to more than one trophy or to Nine.
8. **Nine, words a newcomer does not know.** Score boxes "MATCHES" and "MOST TILES" (both "none") gave me no idea what
   they count. The Learn panel offers "Show the binary" and its tooltip says "nim-sum". Learn's tip is also hidden while
   the round card is up, so the first tap on Learn appears to do nothing.
9. **Music is on by default.** Settings shows Sound on, Music on, "Now playing: Quest". On a phone, music that starts
   with the first tap is the most common reason I close a web game. Expected: music off until asked for, sound effects on.
10. **Daily Six puts "Show answer" next to Brackets and Clear,** one row under a puzzle everyone shares that day. One
    mis-tap spoils the daily. Expected: a confirm, or keep it away from the edit buttons in Daily mode.
11. **Toasts sit on top of the game's own labels.** "Hard: new game" covers the top row of Fibonacci's board for a
    moment, and "2 trophies: Hello, numbers and 1 more" covers Daily Six's "TIER 1" label and progress dots. Minor; they
    fade, but on a small phone they land exactly where I was looking.
12. **Two, the SCORE label is replaced by "+4"** while the gain pops, so for a moment the box has no label. When the
    board locked on that move the box kept "+4" over the score in my screenshot. Minor.

## What I liked

- First screen trust: no ads, no sign-in, "nothing is sent anywhere".
- Every game opens with a three-row picture sheet and one Play button; I never needed the long text to start.
- "Sure?" before a difficulty switch ends a run. No accidental losses.
- Four's coloured warning rings, and loss and win cards that show the actual sum.
- The Daily Six running total (= 12) while experimenting.
- Games page remembers me: "Continue", best per difficulty.

## Where I would quit, and would I come back

- I would have quit Three at the first stuck board with 1 1 and 2 2 side by side if I had not been reviewing; it felt
  like a bug (findings 4, 5).
- I would not quit Two or Fibonacci; they are smooth and the power-ups make a stuck board feel like a puzzle rather
  than a loss.
- Would I come back tomorrow? Yes, for the Daily Six and to beat the Four computer on Easy. The Today card and the
  trophy list are good reasons. A clearer "end of run" moment and one line about what difficulty changes would make the
  three slide games stickier.

## Verdict

**8 / 10.** Polished, honest and quick to learn on a Pixel 8, with no errors and no fit problems that I saw. Points
off for the unclear power-up and difficulty wording in the slide games, Three's surprising stuck state, the clipped
trophy chip on Nine, and music on by default.
