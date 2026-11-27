<!-- SPDX-License-Identifier: Apache-2.0 -->
<!-- Copyright 2026 alvations (Melon Lab) -->

# Review round 6: harsh-impartial critic (brief 1)

Branch `build/v2` at `d25c0c4` (the beta). Memory read: REVIEW5, TRIAGE5, TROPHY-TIERS, DESIGN.md (the tier sections),
OWNER-REQUESTS O-9 to O-16, PERSONAS.md, CLAUDE.md, and the code and tests for every change since round 5. Served with
`python3 -m http.server 8071`, driven with Playwright Chromium on the device matrix descriptors. The stable branch
was served beside it on 8072 from `git archive main` for the cross-version checks. My own probe scripts lived in the
session scratchpad, not in the repo.

What I ran:
- `npm test`: every file green (test-trophies 119, test-two-tiers 35, test-three-tiers 29, test-fibonacci-tiers 38, ...).
- `tests/emulation.cjs`: 148 passed, 0 failed. `tests/emu/run.cjs`, all modules: **2805 passed, 4 failed** (S-7).
- `node tests/emu/run.cjs devices`: 121 passed, 0 failed, in 18 s. With `DEVICES_LARGE=1`: 226 passed, **5 failed**.
- An independent Hard-equivalence replay against two old engines (below).
- A real stable-to-beta save migration for all ten games.
- The device gate's own `measure()` run on states the gate never visits.

## Summary

The tier work (O-12, O-13) is the best-engineered change in six rounds. I replayed 60 seeds x 1,500 random moves and
power-ups per game against the engines at `9434c7d`, and again against the engines **live on stable today**
(`ca59357`). Hard on `build/v2` matched both, state for state, in Two, Fibonacci and Three. Stable saves from every game
load in the beta with their run and best intact, and Two, Fibonacci and Three load them as Hard. The three Hard trophies
are wired from the engine's own `tierOf` and fail closed.

The device pass (O-14 to O-16) is weaker than its status says. OWNER-REQUESTS marks O-14 and O-15 "Done", but the gate
only proves fit for the **first screen of a fresh game**. I ran the gate's own `measure()` on ordinary later states.
- **Nine** loses its board and Take bar off the bottom of an iPhone 13 Mini from level 7, and from level 5 with Larger
  text.
- **Three's** first-game tip wraps to two lines on a 375 px phone and moves the board 20 px down under the player's
  thumb.
- **Four's** and **Five's** in-play hints are two lines on phones.
- A **Six** bracket is a 14 px tap target.

The gate also passes a game page with no board at all. These gaps are what keep this round from 8.5, and Nine is a
blocker for calling O-15 done.

---

## (a) TRIAGE5: every item, in code and in the browser

| Item | Status | Evidence |
|---|---|---|
| B1 Sudoku empty row | Fixed | `tests/emu/sudoku.cjs:610-629`: synthetic empty row and column at 390 and 320 px plus Larger text, and today's real Daily |
| Deploy (critic S1) | Fixed **on the remote main only** | The workflow on `build/v2` equals the one at `ca59357` (diff empty). The local `main` and `origin/main` refs in this clone are stale at `506b7df`, which still has the old `assemble`. See (d) |
| S1 toast lane and sheets | Fixed | `tests/emu/shared-r5.cjs:26-62`, Two, Six and Five, including the hint changing in the same tick |
| S2 no music on the games page | Fixed | shared-audible, and `shared-r5.cjs:121-125` ("Music plays in the games, not on this page.") |
| S3 Games button on root | Fixed | root.cjs |
| S4 Settings header, Erase, Music line | Fixed | `shared-r5.cjs:66-118` |
| S5 Today shows Daily Six progress | Fixed | `shared-r5.cjs:128-145` ("1 of 6") |
| S6 "+1 Name" reward wording | Fixed | `five/game.js:363`, `four/game.js:310`, `six/game.js:340`, `sudoku/game.js:344`, `two/game.js:265` |
| S7 stale docs | Mostly | `docs/design/REDESIGN.md:12-15` is marked superseded. New stale lines this round: S-6 below |
| S8 vacuous tests | Fixed | `tests/emu/shared-audible.cjs:88`: `pathOf` throws, with no fallback to the root |
| S9 one Undo rule | Fixed | `nine/engine.js:133,196`, `fifteen/engine.js:164,198,256` |
| S10 Fifteen Hard Erase once per match | Fixed | `fifteen/engine.js:165,352`, `drawErase` reset only by `newMatch` |
| S11 Nine middle step | Fixed | `tests/test-nine.js` (S11) |
| S12 Five Undo warns first | Fixed | `five/game.js:85,431` |
| S13, S14 Seven | Fixed | `tests/emu/seven.cjs` |
| S15 Sudoku Daily Sure?, card edge, pad labels | Fixed | `sudoku/game.js:480`, `tests/emu/sudoku.cjs` |
| S16 contrast | Fixed | `tests/emu/five.cjs`, `six.cjs` |
| S17 Five summary counts | Fixed | `tests/emu/five.cjs` |
| S18 Nine take 1, labels, card art | Fixed | `tests/emu/nine.cjs` |
| S19 no "(Enter)" on touch | Fixed | `tests/emu/six.cjs` |
| S20 "+N" inside the Score box | Fixed | two.cjs, fibonacci.cjs, `_tiers.cjs` |

Every TRIAGE5 item has a guard test that names it, and every guard I read checks the thing it claims. Round-5 nits that
are still open: 7 (`index.html:20` `<h1 id="more">`), 10 (`shared/theme.css:272`, `two/style.css:268` still say
"the OS query until settings.js"), 11 (`shared/nav.js:129` `row()` only runs for a `#games` that is not `.cards`, and no
page has one), and 12 (`shared/trophies.js:20` `norm()` and its third copy of the order). None of them matters to a
player.

## (b) The tiers in Two, Three and Fibonacci (O-12, O-13)

**Hard is the old rule, proven twice.** My replay drives `newGame` / `move` / `use` with a mulberry32 stream: 88% moves
and 12% random power-ups on random cells, over 60 seeds and up to 1,500 steps. It compares `JSON.stringify(state)`
after every step.

| Game | vs `9434c7d` (pre-tier beta) | vs `ca59357` (live stable) | Steps compared |
|---|---|---|---|
| Two | 0 of 60 seeds differ | 0 of 60 | 11,068 |
| Fibonacci | 0 of 60 | 0 of 60 | 23,229 |
| Three | 0 of 60 | 0 of 60 | 12,524 |

This is stronger than the repo's own guard. `tests/test-two-tiers.js` and the other two tier files pin hashes from
`9434c7d`, and `tests/fixtures/endless-replay.json` is byte-identical to stable's copy. My replay also shows that a stable
player's live run continues under exactly the rules it was started on. Hard states carry no `tier` field
(`two/engine.js:82`, `three/engine.js:109`).

**Anti-farm on every tier.**
- The R2 move rule and the marks are applied before the tier branch (`two/engine.js:212-228`), so Easy and Medium
  inherit them.
- Undo restores the stock from the snapshot and costs a charge (`two/engine.js:240-246`, `three/engine.js:311-314`).
- Three has no tile marks, and DESIGN.md:219-221 accepts that a join two swipes after a Swap can pay. I measured
  whether that is a farm. I took 150 mid-game states per tier, gave each one Swap, and compared the best two-swipe stock
  change with and without spending it.
  - On movable boards, spending the Swap beat not spending it in **1 of 44** states on Easy, 1 of 44 on Medium and 0 of
    34 on Hard. The mean was -0.45 power-ups on Easy.
  - The Swap only "pays" on stuck boards, which is what it is for. Not a farm.

**Old saves load as Hard, and each tier has its own best.**
- `two/game.js:50-60`, `fibonacci/game.js:44-53` and `three/game.js:40-47`: the old fields `bestScore`/`bestTop`
  (`bestUsed` in Three) stay Hard's, and Easy and Medium keep theirs in `bests`.
- Browser proof with a real stable save: I played 47 moves of Endless on stable (8072) and loaded the storage into the
  beta. `two/` showed score 288, best 288, Hard pressed and `tier === "hard"`. Fibonacci (49 moves) and Three
  (54 swipes) behaved the same.
- The root's Two card read "Continue, Best 204" for a stable player who had never opened the beta.

**The three Hard trophies.**
- `shared/trophies.js:126,137,150` gate on `d.tier === "hard"`.
- The clients send `N.tierOf(state)`: `two/game.js:244,294`, `fibonacci/game.js:147,332`, `three/game.js:280,367`.
- `tests/test-trophies.js:131-132` checks that missing, unknown and other-tier events pay nothing.
- One honesty gap, S-4: `thr_hard` counts flushes the player did not swipe.

## (c) The device gate (O-14 to O-16), probed for vacuous passes

`tests/emu/devices.cjs` is a good start. Its checks are concrete, and it measures overflow by the layout viewport, which
catches the mobile zoom-out case. But I lifted its own `measure()` (`devices.cjs:37-95`) and ran it on states the gate
never visits:

| Probe | Result with the gate's own checks |
|---|---|
| Two with `#board` removed | **passes**: `devices.cjs:53` only checks the play controls `if (board)`, so a game page whose board failed to render is green |
| Nine, level 7 (7 tiles), iPhone 13 Mini 375x629 | fails: `#board` bottom 646, `#take` / `#less` / `#more` bottom 638 of 629 (screenshot: the Take bar is cut in half) |
| Nine, level 5, iPhone 13 Mini Larger text | fails: Take bar bottom 634 of 629. At level 7 it is 730 of 629 |
| Nine, level 7, Pixel 4 / Pixel 8 | passes |
| Three, after the first swipe (TIP), iPhone 13 Mini | fails: hint two lines. The board moves from top 249 to 269 px, and on Pixel 8 it stays one line |
| Three, 120 swipes, Mini Larger text | the tip is two lines at swipes 9, 19, 29 and 39 |
| Four, an Easy/Medium threat hint, every phone | fails: "Blue ring: the computer's next disc would win there." is two lines (`four/game.js:249`) |
| Five, aiming Add, Pixel 4 and Mini Larger text | fails: "Add 3 onto which tile? Your own other tile counts." (`five/game.js:163`) is two lines and the room grows |
| Six, any line with a bracket | fails: `button.bar` 269x14 tap target (`six/style.css:46`, `six/game.js:226-229`) |
| `DEVICES_LARGE=1` (the gate's own deeper sweep) | 5 fails: Pixel 4 Larger text Three, Six and Fifteen hint two lines, **Sudoku `#pad` bottom 747 of 745**, and Pixel 10 Larger text Fifteen |

Why it passes vacuously:
1. `devices.cjs:53`: a missing `#board` is not a failure.
2. It measures one state per page. That is a fresh game with every How to play pre-dismissed (`devices.cjs:28-29,110`),
   on Nine's level 3, with no aim, no threat and no end card. The rule in PERSONAS.md ("the board and every control
   needed to play ... in view") is about play, not only the first frame.
3. `vis()` (`devices.cjs:41-42`) skips everything under `.over` and `.scrim`. So no end card and no sheet (How to play,
   Trophies, Settings, Games) is ever measured on any device. S4 checks Settings at one size, in shared-r5.
4. An empty hint has no line boxes, so the one-line check passes by default on pages that start with no hint text.
   Fibonacci and Three both start with an empty hint in the demo state.
5. Larger text runs only on the Mini in the gate (`devices.cjs:19`). The deeper sweep exists, but nothing runs it, and
   it fails today.

## (d) Readiness to merge `build/v2` into `main`

What I verified would **not** break for a stable player:
- **Storage keys are unchanged** for all ten games (`numberics_<id>_v1`, Two still on `numberics_endless_v1`). I moved
  real stable saves from 8072 to 8071 for every game, with no page errors.

  | Game | Kept |
  |---|---|
  | Two, Fibonacci, Three | moves, score and best; loads as Hard |
  | Five | round, level, moves and record |
  | Six | modes and progress |
  | Seven | per-mode bests |
  | Nine | score, ply, round and level |
  | Fifteen | moves, record and view |
  | Sudoku | moves 38 kept |

  Four: my clicker made no save on stable, so Four is covered only by `tests/test-four.js:380`.
- **Rules**: Hard equals stable for the three tiered games (table above). Stable players keep the old rules, and their
  next-game choice stays Hard (`two/game.js:50`).
- **The beta never touches stable storage** (`shared/boot.js`, `tests/test-beta.js`).
- **The merge is clean.** A dry tree merge of `ca59357` with `build/v2` has no conflicts. The merge base is `b44a4f3`.
- **Deploy**: after the merge, both checkouts run the same workflow. `assemble` copies every root `*.html`, `*.css`
  and `*.js`, plus `two/` and each live path. That covers `home.css` and `two/`. gh-pages is rebuilt from scratch, so
  stable's old root `engine.js`, `game.js` and `style.css` disappear cleanly.

What **will** change or could break, and what must happen first:
1. **Merge into the real main.** This clone's `main` and `origin/main` are `506b7df`. The remote main is `ca59357`,
   which the published gh-pages commit names ("stable from main ca59357"). Merge onto `ca59357`. Merging onto the stale
   ref and force-pushing would drop the deploy fix and `tests/test-deploy.js`.
2. **Bookmarks to the root** (`/numberics/`) used to open Endless and now open the games page. The tab title changes
   from "Numberics Endless" to "Numberics". The Two card says Continue with the best, so nothing is lost; it is one
   extra tap. Stable had no `?`/`#` deep links (`git grep location.search main` is empty), so nothing else breaks.
   O-9 says "Beta first". The owner should approve the root change for stable players explicitly. A one-line note on the
   games page for returning Endless players would cost nothing, but that is a design change, so only if the owner asks.
3. **Music on by default** (TRIAGE4 decision) reaches every stable player on their first tap after the update, with no
   notice. That is an owner decision for the beta, and stable players never saw it. Confirm it before the merge.
4. **Beta testers' progress does not move to stable.** It lives under `numberics_beta_*`. That is correct, and worth one
   line in the release note.
5. **CI runs only the unit tests** (`pages.yml`: `node tests/run.js`). The device gate and the browser suite never run
   in CI, so the merge relies on a local green run of both. With B1 below open, the device claim is not true yet.
6. After the merge, a push to `build/v2` still republishes `/beta/`. Decide whether the beta continues as the next
   cycle or freezes at the merge.

---

## Findings

### Blockers
- **B1 Nine: the board and the Take bar leave the screen on iPhone 13 Mini from level 7** (from level 5 with Larger
  text). A run climbs a level each match won (`nine/engine.js:4,113`), so any winning player reaches it. Measured with
  the gate's own checks: Take bar bottom 638 of 629 px, and 730 of 629 with Larger text. This is exactly what O-15 asks
  for on the very device named first, and O-15 is marked Done. Fix the layout for 7 to 9 tiles on short phones. Make
  the gate play every Nine level (and every Sudoku and Fifteen view) before it can say "fits".

### Should-fix
- **S-1 Three's first-game tip wraps on 375 px and moves the board 20 px** (`three/game.js:190,237`). The comment at
  `three/game.js:181` says every line fits at 375. Shorten it ("Tip: line up 3, 6, 9 for a rainbow flush.") or keep it in
  How to play. Same class: Four's threat hint (`four/game.js:249`) and Five's Add hint (`five/game.js:163`) wrap on
  phones. Four keeps a two-line band, so its board does not move, but it breaks the one-line rule the gate enforces.
- **S-2 Make the device gate fail when it should** (`tests/emu/devices.cjs`):
  - a missing `#board` on a game page is a failure (line 53);
  - measure at least one later state per game through its existing hooks (`__demo()` already exists for every game and
    fails four of the ten on the Mini today): Nine at levels 3/5/7/9, an aiming state, a threat state, an end card;
  - measure the open How to play and Settings sheets;
  - run Pixel 4 with Larger text in the gate. It is the narrowest phone, and today it fails on Sudoku's pad by 2 px and
    on three hints.
- **S-3 Six's bracket bar is a 14 px tap target** (`six/style.css:46`). Tapping it changes the sign (`six/game.js:460`).
  Give it a 44 px hit area (padding or a pseudo-element) without changing how it looks.
- **S-4 `thr_hard` counts flushes nobody swiped.** `three/engine.js:216` increments `s.flushes` for every run, including
  runs a Swap or Third lines up (`three/engine.js:327`). On Hard each paid flush buys a power-up that can line up the
  next flush, so "Ten flushes in one game on Hard" counts assisted flushes. TROPHY-TIERS justifies `thr_hard` as "the
  very thing the tier isolates" (section 3). Count only flushes made by a swipe, or say "including power-ups" in the
  docs. `thr_five` has the same rule and predates the tiers, so a deliberate "it counts" is acceptable if written down.
- **S-5 OWNER-REQUESTS O-14 and O-15 read "Done (beta)".** Until B1 and S-2 land they are "In progress". The device
  matrix proves fit for the first frame, not for play.
- **S-6 Stale docs this round:**
  - `CLAUDE.md:48` still states the power-up rule as "A NEW highest tile of 32 or more" with no word of the tiers.
    That is now Hard only; the project memory should say Easy and Medium pay joins (DESIGN.md "Two tiers").
  - `docs/DESIGN.md:227` is headed "Trophies on the tiers (O-13; none added, the panel decides next)". That contradicts
    `docs/DESIGN.md:126-128` and the three trophies in `shared/trophies.js`.

- **S-7 The browser suite is not green.**
  - `tests/emu/shared-settings.cjs:136-137` fails when the module runs alone.
  - My own repro of the same steps paints dark correctly: Settings, Device, with the colour scheme emulated as dark.
    So the defect is likely in the test's timing. `seg()` at line 113 clicks and reads `dataset` with no settle.
  - Either fix the check or prove it is a product bug, and find the other two failures of the full run.
  - The merge needs this suite green (d5).

### Nits
1. The tier rule sentences use three grammars for one family idea:
   - Two: "Each ... earns a random power-up." (`two/game.js:199-203`)
   - Fibonacci: "Earned by ..." (`fibonacci/game.js:204-208`)
   - Three: "Earn one with ..." (`three/game.js:163-167`)

   Fibonacci also says "55 up" where Two says "from 32 up". Pick one pattern; this is copy, not design.
2. `devices.cjs:99` `if (!devices) return;` would record zero checks and pass. `run.cjs:7` exits earlier in practice, so
   it is harmless, but fail loudly instead.
3. `fib_hard` remains the weakest of the three Hard trophies by TROPHY-TIERS' own data (Hard and Medium the same at 987).
   It was accepted for consistency, and I agree. Report the real-player rate after a cycle.
4. Round-5 nits 7, 10, 11 and 12 are still open (listed under (a)).

---

## Per game

- **Fibonacci 9** (R5 8.5): its tiers share Two's core. Hard matches stable state for state, old saves load as Hard and
  the per-tier bests work. Only nit 1.
- **Two 9** (R5 8.5): the cleanest change in the repo. One number (`REACH`, `two/engine.js:49`) sets the tier. Hard
  carries no field, so the old fixture is untouched, and every anti-farm rule is applied before the tier branch.
- **Three 8.5** (R5 8.5): the tiers are sound and not farmable (measured). S-1 is a new layout shift on the smallest
  phones, and S-4 is the trophy count.
- **Four 8.5** (R5 8.5): S-1's two-line threat hint on every phone.
- **Five 8.5** (R5 8.5): the S12 Sure? on Undo is right. The Add hint wraps on Pixel 4 (S-1).
- **Six 8** (R5 8.5): every TRIAGE5 item is fixed. The bracket tap target (S-3) is older than this round, and the new
  gate claims 44 px everywhere while missing it.
- **Seven 8.5** (R5 8): the stale-tab Daily loss is fixed with max() bests and a reload before the drop, and Play
  Classic is back.
- **Nine 7.5** (R5 8): every TRIAGE5 rule fix landed, but B1 breaks the board on the first device of the matrix once a
  player wins a few matches.
- **Fifteen 8.5** (R5 8.5): S9 and S10 are correct in the engine. A Larger-text hint wraps on Pixel 4 and Pixel 10.
- **Sudoku 8.5** (R5 8.5): B1 is fixed and tested on the real Daily. Its pad is 2 px below the fold on Pixel 4 with
  Larger text (outside the gate's matrix).
- **Games page 8.5** (R5 8): S2 and S3 are done, and a stable player sees their Two run as Continue.
- **Device gate 6.5**: real checks, but it measures one frame and passes a page with no board (section c).
- **Deploy 8.5** (R5 5): fixed and tested on the remote main. It cannot run the browser gates (d5).

| Game | R1 | R2 | R3 | R4 | R5 | R6 | Why it moved |
|---|---|---|---|---|---|---|---|
| Fibonacci | 8.5 | 8 | 8 | 8 | 8.5 | 9 | tiers proven identical to stable on Hard |
| Two | 8 | 7.5 | 8 | 8 | 8.5 | 9 | the same, the model of the recipe |
| Three | 6 | 8.5 | 8.5 | 8.5 | 8.5 | 8.5 | tiers good; the tip moves the board on 375 px |
| Four | 7 | 7 | 8 | 8 | 8.5 | 8.5 | two-line threat hint |
| Five | 7.5 | 8 | 8.5 | 8.5 | 8.5 | 8.5 | Undo warns first; Add hint wraps |
| Six | 6.5 | 8 | 8.5 | 8 | 8.5 | 8 | 14 px bracket target |
| Seven | 7.5 | 7.5 | 8 | 8 | 8 | 8.5 | stale-tab loss fixed |
| Nine | 8 | 7 | 8 | 8 | 8 | 7.5 | off screen from level 7 on the Mini |
| Fifteen | 6.5 | 8.5 | 8.5 | 8.5 | 8.5 | 8.5 | S9, S10 right |
| Sudoku | 6 | 8 | 8.5 | 7 | 8.5 | 8.5 | B1 fixed |
| **Overall** | **7** | **7.5** | **8** | **7.5** | **8** | **8** | |

**Overall 8.** The tiers would have earned 8.5. They are honest, measured, and proven against what players have today.
Two things hold it at 8. The device pass is marked Done on a gate that checks one frame, and that gate misses a real
off-screen board on the first phone of the matrix.

**Merge verdict: not yet.**
1. Fix B1 and S-1. Land S-2 so the gate would have caught them. Fix S-7, then run the device gate and the full browser
   suite green.
2. Get the owner's yes on the root change and on music-on for stable players (d2, d3).
3. Merge onto the remote `main` at `ca59357`, never onto this clone's stale `506b7df`.

Saves, storage keys, rules and the deploy are ready. Nothing a stable player owns would be lost.

## Gates I ran
- `npm test`: all green.
- `node tests/emulation.cjs`: 148 passed, 0 failed.
- `node tests/emu/run.cjs` (all modules, 13 min, concurrent with my probes): 2805 passed, 4 failed. Two of the four were
  in the output I kept: `shared-settings: Theme Device follows the device (dark here)` and `six: long line stays inside
  the board`. Rerun alone: Six passes (load), and shared-settings fails again (299 passed, 1 failed).
- `node tests/emu/run.cjs devices`: 121 passed, 0 failed. `DEVICES_LARGE=1`: 226 passed, 5 failed.
