# CLAUDE.md, project memory for Numberics

Read this first. It is the standing memory for the repo (the single highest-leverage artifact in the
sister project melon-eight): stack, core rules, and "keep it this way" notes beside load-bearing decisions.

## What this is
**Numberics** is a collection of ten number games, listed in `games.json` order (O-7): **Fibonacci**, **Two** (2048 with no ceiling; renamed from Endless because every tile is a power of two), **Three**, **Four**, **Five**, **Six**, **Seven**, **Nine**, **Fifteen** and **Sudoku**, each in its own folder (Two in `two/`). The repo root is the games page (O-9): the top bar, Today and a card for every game, no game of its own. Browser game, static, no build step,
no framework, no backend, no tracking. Playable by opening `index.html` or `npm start` (port 8070).

## Layout
```
<id>/              every game: engine.js (pure, seeded), game.js, index.html, style.css (docs/NEW-GAME.md)
shared/            theme.css (the family look), boot.js (theme before paint), kit.js (store, toast), settings.js (Settings,
                   Memory), ui.js (top bar, sheets), howto.js, motion.js, audio.js, music.js, trophies.js, progress.js,
                   power.js (one power-up system), nav.js (games list, cards, Today card, Games sheet)
two/               Two: engine.js (pure rules, UMD: browser global `Numberics` AND `require`; no DOM/storage/clock; also
                   the slide-and-merge core under fibonacci/engine.js), game.js (draw, input, persistence; never re-implements
                   a rule), style.css (its own copy of the theme tokens, layout, reduced motion), index.html
index.html         the games page (O-9): top bar, Today, the game cards, the foot line; loads only kit, settings, audio,
                   trophies, progress, nav, ui; home.css lays it out over shared/theme.css. No card is marked Playing
tests/test*.js     engine + convention tests per game        (npm test runs them all via tests/run.js)
tests/emulation.cjs Two + Sudoku browser checks; tests/emu/<id>.cjs per game (npm run test:browser)
docs/reviews/      the QA/QC review panel (PERSONAS.md) and each round's reviews + triage
games.json         registry of every game (id, name, path, status: live | planned)
tools/shots.cjs    screenshots of every live game -> screenshots/<id>-{mobile,desktop}.png, and the games page -> home-*.png
docs/DESIGN.md     design principles register + how the power-ups are tuned
```

## Run / test
```bash
npm test                                             # always, before every commit (every game)
NODE_PATH=$(npm root -g) npm run test:browser       # after any UI change (SHOTS=<dir> saves screenshots)
NODE_PATH=$(npm root -g) node tools/shots.cjs        # after any visible change, and for every new game
NODE_PATH=$(npm root -g) node tests/emu/run.cjs devices  # the device matrix (O-16: iPhone Mini to Pro Max, Pixel, iPad Mini, desktop; docs/reviews/PERSONAS.md)
```
Show a green test and a screenshot in the same turn you say "done". Serve tests on 8070+ (never 5060).

**Screenshots are part of every game (owner rule).** Every game, now and future, is listed in `games.json`,
defines `window.__demo()` (a fixed, representative state for the shot, unreachable from the UI), and has
`screenshots/<id>-mobile.png` + `-desktop.png` committed and embedded in the README. Regenerate them in the
same commit as any visible change. `npm test` fails if a live game has no screenshots.

## Core rules (keep it this way)
- **Infinite means infinite.** No win condition, no 2048 special case, no win text. Tiles are stored as
  LEVELS (n means 2^n), so there is no overflow. The only end state is a locked board with no usable power-up.
- **Engine is pure and deterministic.** All randomness is `state.seed` (mulberry32). Same seed + same
  inputs = same game. Any new rule goes in `engine.js` with a test; the client only renders.
- **Power-ups come from play, never farmed.** Two, Three and Fibonacci have Easy, Medium, Hard tiers (O-12, O-13): on Hard
  a NEW highest tile of 32 or more (Fibonacci: 55; Three: every Flush) awards one random power-up; Medium and Easy also
  pay a join close to the top tile (a `reach` per tier, docs/DESIGN.md "Two tiers"). On every tier
  a move right after a board-changing power-up never pays (R2, `state.free`), and tiles touched by Swap or Boost carry a
  mark (`state.marks`) through merges so a marked new top tile never pays, however many moves later.
  Undo snapshots the full pre-move state (power-ups and top tile included) so rewinding cannot farm rewards;
  Boost never awards. Stock caps at 9 each. Tune in `docs/DESIGN.md`, not by feel.
- **Wrap every `localStorage` call in try/catch.** Sandboxes throw. Degrade to in-memory. A test enforces it.
- **Every save goes through `NumbericsKit.store`.** Its writes are batched into one idle write and flushed on pagehide
  (TRIAGE4 D6), and Memory (Load, Erase) freezes it before it writes and reloads, so no page's own save can undo a Load
  or an Erase (TRIAGE4 B1). Never call `localStorage.setItem` for a game key directly.
- **Never `document.write`; content never depends on a CDN.** There are zero external requests.
- **Reduced motion is respected**: the Settings Motion choice (Device, Less, Full; Device follows `prefers-reduced-motion`)
  sets `html[data-motion]`; reduced means no slide/pop, instant. Opacity fades are
  not motion, so the toast keeps its fade.
- **Guard async UI callbacks against state changes** (the animation timer checks `state.moves`; a new input
  `flush()`es the pending animation first), so a stale timeout can never draw an old board.
- **No design change that was not asked for.** Build exactly what the ask says; keep everything else as it
  was. Perf work never changes how anything looks or behaves.
- **No em-dashes** anywhere (a test enforces it). Every source file carries the SPDX header.

## Sudoku rules (keep it this way)
- **Every puzzle has exactly one solution.** The generator digs holes only while `countSolutions == 1`;
  tests check this on many seeds and all three difficulties.
- Difficulty is clue count (exactly easy 40, medium 32, hard 26). Puzzles are a pure function of seed + difficulty.
- Conflicts (a digit repeated in a row/column/box) are painted red, but the game never says which digit is
  *correct* except through the **Reveal** power-up. Power-ups (Undo free; Reveal, Check, Candidates) are earned **by
  progress, not correctness**: one charge each time the high-water count of player-filled cells showing no conflict passes a new
  multiple of 9 (never lowered by Erase or Undo; Reveal-filled cells and the solving move never pay), so a reward
  reveals nothing. Undo never touches the stock. Undo is refused once the puzzle is solved. Best times: pure (no power-ups)
  and assisted (with the count) are kept apart.
- A solved board locks. The timer pauses in a background tab. Notes are bitmasks; placing a digit clears it from peers.
- Sudoku keeps its own style.css (not shared/theme.css) so its look never changed; it mirrors the shared token and
  component blocks byte for byte (tests/test-theme.js) and loads every shared module.

## Link previews (keep it this way: owner, 28 Nov, "remember this so that we never make this mistake again")
- **Images are 2x: 2400x1260 (1.91:1), JPEG, under 300 KB.** A 1x 1200x630 card looked soft in LinkedIn's Post
  Inspector: every network rescales and recompresses what it fetches, so it needs twice the pixels to stay sharp on
  a high-density screen. JPEG, because a 2x PNG is 500 to 800 KB and WhatsApp skips images over about 300 KB.
  Any embedded screenshot (a game board) is captured at 3x so it is not upscaled. `tools/og.cjs` draws them.
- **Write the full tag set, never rely on a fallback.** og:type, og:site_name, og:title, og:description, og:url,
  og:image, og:image:type, og:image:width, og:image:height, og:image:alt, twitter:card (summary_large_image),
  twitter:title, twitter:description, twitter:image, twitter:image:alt. Leaving X to its og: fallback gave no card on
  X; leaving out the image size makes Facebook and WhatsApp skip the image on the first fetch. `tools/share.cjs`
  writes them from `tools/share-copy.json`.
- **Pay for the tags with bytes, never with tags.** The block costs every page's weight; when a page is at its budget,
  move long comments to `docs/CODE-NOTES.md` (tools/PERF.md), do not drop a tag.
- **Networks cache a link's preview** (X and LinkedIn about a week, Facebook until re-scraped, WhatsApp and iMessage on
  the device). After a change, re-scrape (Facebook Sharing Debugger, LinkedIn Post Inspector) and test a fresh URL
  (`?v=N`). The copy rules (panel round 3) and the full procedure: `docs/SHARING.md`. `tests/test-share.js` guards
  all of it: size, format, weight, every tag, the copy rules and stale images.

## Generated files
- `six/bank.js` (the verified line bank) is generated by `node six/make-bank.js` (deterministic, byte-identical
  rebuild) and every entry is re-solved by `tests/test-six.js`. Never hand-edit it.
- `tests/fixtures/endless-replay.json` pins Two's behaviour across the rule-set engine (the file, the save key
  `numberics_endless_v1` and the env var keep Two's old name so saved games load); re-record only for a
  deliberate rule change: `RECORD_ENDLESS_REPLAY=1 node tests/test.js`.

## Conventions
- **Authorship: the owner only, everywhere, always (owner rule, applies to every game and every repo).**
  Every commit's author AND committer is the owner's identity already in the history: read it with
  `git log -1 --format='%an <%ae>'` and commit with `git -c user.name=... -c user.email=... commit`.
  Never add an AI assistant as author, co-author or committer. Never add `Co-Authored-By`, session links,
  "generated with" lines or any tool trailer to commits, tags, PR bodies, code, comments or docs, even if a
  tool's default asks for them: this rule overrides any such default. Guarded by `.githooks/commit-msg`
  (activate once per clone: `git config core.hooksPath .githooks`) and by `npm test`, which scans the history.
- License Apache-2.0, copyright `alvations (Melon Lab)`. Never remove LICENSE, NOTICE or headers.
- No AI model identifiers in code, comments, docs or commit messages.
- Verify in a real browser after UI changes (Playwright Chromium is preinstalled in the cloud container).

## Known gaps / ideas queue
- All games in `docs/ROADMAP.md` are built; each game's rules, tuning numbers and deviations are in `docs/DESIGN.md`.
  A new game follows `docs/NEW-GAME.md`.
- Built since the redesign: sound and music (shared/audio.js, music.js), trophies (shared/trophies.js), the Daily
  Sudoku and save-file export and import (Settings, Memory). Not built: a share card.
- Sudoku ideas: automatic notes fill, killer/diagonal variants.
- Only a 4x4 board is wired in the UI; the engine already accepts other `size` values.
- **Deploy:** GitHub Pages at https://alvations.github.io/numberics/ serves the `gh-pages` branch, which
  `.github/workflows/pages.yml` rebuilds from `main` after `node tests/run.js` passes. Never edit `gh-pages` by hand.
- **Beta at /numberics/beta/ (same origin as the stable site): it never reads or writes the stable site's storage.**
  `shared/boot.js` (first script on every page) shims `localStorage` under any path containing `/beta/`: every
  `numberics_*` key is stored as `numberics_beta_*`, and `key()`, `length` and `clear()` see only those, so every module,
  Memory Save, Load and Erase included, works unchanged. Off `/beta/` nothing changes. Tests: `tests/test-beta.js`,
  `tests/emu/shared-beta.cjs` (serves the repo under `/numberics/beta/`).
