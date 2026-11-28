<!-- SPDX-License-Identifier: Apache-2.0 -->
<!-- Copyright 2026 alvations (Melon Lab) -->

# Review, link previews, round 2 (critic, brief 1)

Scope as in round 1 (`REVIEW_SHARE1.md`, 6/10): what a stranger sees when the games page or a game page is shared (O-20).
Read: `tools/og.cjs`, `tools/share.cjs`, `tests/test-share.js`, `tests/test-deploy.js`, `.github/workflows/pages.yml`,
`docs/SHARING.md`, the `<!-- share -->` block of all 11 pages, all 11 `og/*.png`, the round-2 phone mocks (home, two,
sudoku, four, nine, fibonacci, six). Ran `node tests/test-share.js` (7 passed, 0 failed) and `node tests/test-deploy.js`
(7 passed, 0 failed). Regenerated all 11 images into a scratch folder with `OG_OUT=... node tools/og.cjs`: every file is
byte-identical to the committed `og/` (md5), so the images are what the generator draws today.

## Verdict

**7.5/10, ship, on one condition: B1 closes only when this reaches `main`.** No blocker is left in the images or the
tags. The game cards are now clean, legible at feed size and honest. What is left is the text under the image (the
reassurance the panel moved there is cut off almost everywhere), the home card breaking the layout rule the docs now
state, and Six still showing a wrong line.

## Round-1 findings, checked

| R1 | State | Evidence |
|---|---|---|
| B (drop the footer line) | fixed | no footer and no URL on any of the 11 images |
| B1 root link has no preview | **open until promotion** | still true: `git show origin/main:og/home.png` fails; work is on `build/v2`, uncommitted. `pages.yml:58` now copies `og/`. Closes only after promotion plus a re-scrape (Sharing Debugger, Post Inspector, an X preview) |
| B2 stale images, no guard | fixed | byte-identical regeneration; `og/STAMP` + `test-share.js` "the images are current". Gap in coverage, see S4 |
| S1 bottom-left / URL | fixed on game cards, **not on home** | see S2 below |
| S2 Two's board undersells | fixed for Two; Fibonacci not done | Two reaches 4096 (see "Two's board"); Fibonacci still tops at 233 |
| S3 brand in title | fixed; description echo not fixed | titles end " · Numberics"; see S6 |
| S4 descriptions are rulebooks | not fixed | worse now that the reassurance sits at their end, see S1 |
| S5 perks legibility | fixed | 32 px grey, one line on every card; Sudoku says "Daily Sudoku · three levels" |
| S6 home is a menu | improved | subline gone, bigger headline, art and names; still ten small arts, not a hook |
| S7 Six wrong line and buttons | half fixed | buttons and "= 3" gone; the wrong line stays, see S3 |
| S8 PNG site icon | not fixed | every page still has the `data:image/svg+xml` "2" icon |
| S9 cache busting | not fixed | `og:image` has no `?v=`; harmless for the first scrape, matters on the next regeneration |
| S10 centre crop seam | not fixed | `mock-R2-two.png` small panel shows the tail of "Two" and a third of the board |
| S11 SHARING.md | fixed | `docs/SHARING.md` exists and matches the code |
| Nits | mostly open | Sudoku notes, Five's "5!", Fifteen "CPU", Four rings, Seven zigzags all unchanged |

## Two's preview-only board: honest

`PREP.two` (`tools/og.cjs`) clones the demo state and sets the grid to 4096 2048 1024 512 / 32 64 128 256 / 16 8 4 2 /
2 _ 4 _ with `top = 12`. It is assigned through the game's own setter (`two/game.js:508`, `set state(s)` calls
`render()`), so the tiles are drawn exactly as the game draws them, colours and the smaller digits for four-digit
tiles included. Every value is a power of two from spawns of 2 and 4 (`two/engine.js:57`), and the snake layout is the
textbook shape of a real run past 4096: reachable. `docs/SHARING.md` says openly the board is made for the preview.
One nit only: the hidden `score = 45632` is below what that board can score (a merge scores 2^level, `two/engine.js:53`;
even with every spawn a 4 the board is worth about 73,000). It is not in the shot, but "reachable boards only" should
hold for the whole state: drop the score line or set a plausible one.

## Should-fix

**S1. The reassurance moved to text nobody sees.** `share.cjs` appends "Free, no ads, no sign-up." after each page's
own description, which is 150 to 225 characters on the game pages (Three 225, Two 189, Seven 196). In the mocks it is
cut before the end on WhatsApp (about 90 characters, `mock-R2-two.png`, `mock-R2-six.png`) and on Slack and Discord
(three lines), and X, LinkedIn and iMessage show no description at all. Only the home page (89 characters) shows it.
`docs/SHARING.md` says "the text under the image says it in full"; for 10 of 11 pages it does not. Fix: round-1 S4, a
short `share` line per game in `games.json` (at most about 110 characters, the hook first, "Free, no ads." last), with
the test requiring it present and short instead of `startsWith(meta description)` (`test-share.js` "descriptions are
the page's own").

**S2. The home card breaks the rule the docs now state.** `docs/SHARING.md` and the `og.cjs` comment say every card keeps
the bottom-left corner empty for X's domain label. `homeCard` puts the second row at left 48 px down to about y 588
(`og/home.png`), and in the X panel of `mock-R2-home.png` the "alvations.github.io" label lies on the Six art and label.
Fix: end the rows at about y 520, or start the second row's first card to the right of the label (for example nine
names in the row and the label's corner left as background).

**S3. Six still shows a wrong answer.** Hiding `#expr, #val` removed the "= 3", not the error: the shot still reads
sqrt( 8 ÷ 8 + 8 ) under "make 6", which is 3. The audience for this card is exactly the people who will work it out.
Round-1 S7 asked for empty sign slots; the board with three 8s and blank slots is the challenge ("8 8 8 = 6?"). Use a
`PREP.six` that clears the signs and the bracket, and the "TIER 3 · MORE SIGNS" label can go with `HIDE.six`.

**S4. The stamp misses what the boards are drawn from.** `stamp()` hashes `og.cjs`, `games.json`, `shared/theme.css`,
`nav.js`, `ui.js` and each game's `style.css`. It does not hash any game's `game.js` (where `__demo` and the render
live), `engine.js` or `index.html` (board markup). A change to Sudoku's `__demo` or to how Four draws a disc leaves
`og/` stale and `test-share.js` green. Round 1 asked for each game's `__demo`. Add `g.path + "game.js"`,
`g.path + "engine.js"` (when present) and `g.path + "index.html"` to the list; the description lines in `index.html`
would then also stale it, which is acceptable, or hash only the `#board` part.

**S5. Fibonacci's description is untrue on Easy.** "big joins from 55 earn power-ups, on Easy, Medium or Hard"
(`fibonacci/index.html`, the meta description and so `og:description`). Since TRIAGE6 S10 Easy pays from 34
(`fibonacci/engine.js:60-61`). Say "big joins earn power-ups, on Easy, Medium or Hard", or "from 34 on Easy, 55 on
Medium and Hard". It is the page's own text too, so fix it there and rerun `node tools/share.cjs`.

**S6. Title and description still echo.** Two's description starts "Two: 2048 with no top tile." right under the title
"Two: 2048 with no top tile · Numberics" (Slack panel of `mock-R2-two.png` prints both). Home's starts "Numberics: ten
number games" under "Numberics: ten free number games". S1's `share` line fixes both.

## Nits

- **Sudoku's pencil notes are still impossible.** r3c2 notes 2 and 7; its box already holds 2 (r2c3) and 7 (r1c3).
- **Five's home art still reads "5!"** (`og/home.png`, Five card).
- **Fibonacci's board tops at 233**; a `PREP.fibonacci` reaching 377 or 610 would match "there is no top tile".
- **`og.cjs` writes `og/STAMP` even when a render logged a page error** (`bad > 0`), then exits 1. Write it only when
  `bad === 0`, so a broken run cannot mark the set current.
- **S8, S9, S10 from round 1 stay open**: the `data:` "2" icon, no `?v=` on `og:image`, the centre-crop seam. S9 is
  worth doing before the second regeneration after launch, not before the first.
- Four's hint rings, Seven's zigzag discs and Fifteen's "CPU" are unchanged (round-1 nits).

## Every claim, checked

Cards: "Easy, Medium, Hard · power-ups" (Fibonacci, Two, Three: tiers and power-ups, `two/engine.js:25-29`); "Play the
computer · three levels" (Four `four/game.js:25`, Five, Nine, Fifteen); "Climb the levels · Daily Six" (tiers and the
Daily Six button, `six/index.html:50`); "Classic, Blitz and Daily" (Seven); "Daily Sudoku · three levels". All true.
Text: "Free, no ads, no sign-up" is true (static site, no account, no ad code). "Ten free number games" (10 live in
`games.json`). Nine "with power-ups", Sudoku "pencil notes, free undo, earned power-ups, three difficulties and a
Daily", "exactly one solution": true. The one untrue claim is Fibonacci's "from 55" on Easy (S5). The one untrue
picture is Six's line (S3).

## Scores (out of 10)

| Card | R1 | R2 | Main reason |
|---|---|---|---|
| Home | 5 | 6 | bigger and cleaner; X label covers Six (S2); still a menu |
| Fibonacci | 7 | 7.5 | clean; board stops at 233; Easy claim (S5) |
| Two | 6 | 8.5 | 4096 on the board is the pitch in one look |
| Three | 7 | 8 | colourful, clean |
| Four | 6 | 7 | clean layout; rings unexplained |
| Five | 6 | 7.5 | reads well at feed size |
| Six | 5 | 6 | buttons gone; the line is still wrong (S3) |
| Seven | 6 | 7 | clean; zigzags unexplained |
| Nine | 7 | 8 | reads as a game instantly |
| Fifteen | 7 | 8 | big digits, legible anywhere |
| Sudoku | 6 | 7.5 | perks fixed; notes still impossible |
| **Set** | **6** | **7.5** | S1 to S3 take it to about 8.5; promotion closes B1 |
