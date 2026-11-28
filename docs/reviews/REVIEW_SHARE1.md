<!-- SPDX-License-Identifier: Apache-2.0 -->
<!-- Copyright 2026 alvations (Melon Lab) -->

# Review, link previews, round 1 (critic, brief 1)

Scope: only what a stranger sees when https://alvations.github.io/numberics/ or a game page is shared (O-20). Read:
`tools/og.cjs`, `tools/share.cjs`, `tests/test-share.js`, `tests/test-deploy.js`, `.github/workflows/pages.yml`, the
`<!-- share -->` block of all 11 pages, `games.json`, every committed `og/*.png`, the A (with footer) and B (without)
variants and the phone mocks for home, two, sudoku, four, nine.

## Verdict on the owner's question: B (drop "Free · no ads · no sign-up · plays in your browser")

The line does not do its job in the image, for four reasons you can check:

1. **It cannot be read where it is seen.** It is 24 px on a 1200 px canvas. In the X phone card (about 335 px wide) that
   is about 7 px, and in iMessage and LinkedIn about 8 px (see `mock-A-two.png`). A claim nobody can read is noise.
2. **It breaks the layout.** On 9 of the 10 committed game cards (`og/fibonacci.png`, `two`, `three`, `five`, `six`,
   `seven`, `nine`, `fifteen`, `sudoku`) it wraps to two lines ("plays in your / browser"), the only wrapped grey text on
   the card. `og/four.png` is the only one rendered with the shorter `FOOT_GAME` that `tools/og.cjs:35` now uses, which
   shows the committed images are stale (blocker B2).
3. **It sits where X puts its domain chip** (bottom left), so on X it is half covered anyway (`mock-A-two.png`, X panel).
4. **It reads defensive.** "No ads, no sign-up" answers an objection the viewer has not raised yet, and costs the card
   its calmest space. The board is the reason to click; B gives it the room.

Keep the promise, move it to text people can read: the home title already says "free", and the home description already
says "Free, no ads". For game pages, end the description with "Free, no ads." if there is room (see S4). Nothing is lost.

## Would a stranger stop and click?

The game cards: often, yes. A real board in the Dark identity beside a big gold name is the right idea, and Two,
Fibonacci, Three, Fifteen and Nine look like games you can play in one glance. The home card: less so. "Ten number
games." is a clear headline but the ten tiny card arts read as coloured dots at feed size, so the home preview looks
like a menu rather than a game. Set score: **6/10** now; 8/10 is in reach with B, the two blockers and S1 to S5.

## Blockers

**B1. The root link, the one the owner wants shared, has no preview today, and the beta previews point at files that do
not exist.** The share tags and `og/` are on `build/v2` only. `git show origin/main:og/home.png` fails and
`git show origin/gh-pages:index.html | grep -c og:` prints 0. The workflow publishes `main` at `/` and `build/v2` at
`/beta/` (`pages.yml:23-33`). So once this branch deploys as beta, every beta page names
`og:image https://alvations.github.io/numberics/og/<id>.png` (a stable path, from `share.cjs:9`), which 404s until
`main` has `og/`. Its `og:url` is also the stable page, and Facebook and LinkedIn follow `og:url` to the canonical
page, which has no tags. Result: a shared beta link has no image, and the root link has no tags at all.
`tests/test-deploy.js:47` cannot see this because it assembles one tree. Fix: ship O-20 with the promotion to `main` (and
say so in OWNER-REQUESTS O-20), or, until then, have the beta copy use its own base for `og:image`. Re-check after deploy
with the Facebook Sharing Debugger, LinkedIn Post Inspector and an X post preview. The test's own passing is not the
proof.

**B2. The committed images do not match the generator, and nothing catches it.** `og/` is byte-identical to panel set A
(md5 checked), yet 10 of its 11 files were drawn by an older `og.cjs`. The game cards carry the long `FOOT` instead of
`FOOT_GAME` (`og.cjs:35,92`). The `og/six.png` perks line reads "A new line every day · Daily Six" while `PERKS.six` is
"Climb the levels · a Daily Six every day". `og/seven.png` reads "Endless · a Daily drop every day" against
"Classic, Blitz and a Daily every day". `tests/test-share.js` checks size and dimensions only. Fix: regenerate all 11
with the chosen variant. Then guard it: `og.cjs` writes `og/STAMP` (a hash of `og.cjs`, `games.json` names and blurbs,
`PERKS` and each game's `__demo`), and `test-share.js` fails when the stamp is stale. That is the same pattern as
`six/bank.js`.

## Should-fix

**S1. X's domain chip covers the bottom-left corner, where the URL line is.** In the X mock (`mock-A-two.png`,
`mock-B-sudoku.png`) the "alvations.github.io" chip lies on top of `alvations.github.io/numberics/two/`. The in-image
URL also repeats what every network already prints under or over the card (LinkedIn, WhatsApp, iMessage, X "From ...").
Drop the URL from the image, or move it to the top right, opposite the brand. Keep the bottom-left 560 x 100 px free of
text on every card.

**S2. Two's board contradicts Two's pitch.** The card says "2048 with no top tile" and "Past 2048, no ceiling", but the
highest tile shown is 128 (`og/two.png`). This is the one card where the board can be the punchline: a row like
2048 · 4096 · 8192 says "no ceiling" faster than any words. Give `og.cjs` its own demo state per game (for example a
`window.__ogDemo` beside `__demo`, used only by the image), so the README shots and the game stay unchanged (CLAUDE.md:
no unasked design change in the game). Fibonacci gets the same treatment: show it climbing past 233 into 377 or 610.

**S3. The title and the image say the same thing, and game titles drop the brand.** LinkedIn, iMessage and WhatsApp show
the image and then the title under it: "Two / 2048 with no top tile." and then "Two: 2048 with no top tile". The word
Numberics appears only in a 30 px mark inside the image, and the visible domain is a personal `alvations.github.io`.
Append the brand: "Two: 2048 with no top tile · Numberics" (39 chars; every title stays under the 70 the test allows).
Also cut the echoes in descriptions. Two's description starts "Two: 2048 with no top tile." (`two/index.html:8`), so
Slack and WhatsApp print the title twice in a row. The home description starts "Numberics:" right under a title that
starts "Numberics:".

**S4. The descriptions are rulebooks, not hooks, and the test forbids fixing that.** `test-share.js:41` requires
`og:description === meta description`, so the share text is the SEO text. Three's is 182 characters of rules ("Every
swipe moves tiles one step; 1 and 2 make 3, equal tiles from 3 up merge, ...") and is cut at about 90 by WhatsApp and
LinkedIn. Add an optional `share` line per game in `games.json` (at most about 110 chars, one hook plus one fact), and
let the test require it to be present and short rather than equal. Examples, every claim checked against the pages:
- Two: "Every tile is a power of two, and there is no top tile. How far past 2048 can you go?"
- Six: "Three 8s. Make 6. Square roots, factorials and brackets allowed. A new Daily Six every day."
- Nine: "Nim with number tiles. Take the last tile to win, best of five against the computer."
- Home: "Ten quick number games, from Fibonacci to Sudoku. Free, no ads, nothing to sign up for."

**S5. Most of each card is illegible at feed size.** Approximate sizes at the X phone width (scale about 0.28):
the name at 116 px renders at 32 px (good) and the blurb at 40 px at 11 px (fine). The perks at 26 px land at 7 px, and
the URL at 22 px at 6 px. Three tiers of small text compete under one readable line. With B and S1 the card is left
with brand mark, name, blurb, one perks line. Raise the perks to at least 32 px and keep it to one line. The Sudoku
perks wraps today ("three / levels") and repeats the blurb ("One answer only" appears in both): use
"Daily Sudoku · three levels".

**S6. The home card is a menu, not a hook.** Each mini card art (`.g .pv{height:84px}`, `og.cjs:66`) is about 24 px
tall on an X phone card. Ten of them read as dots. The subtitle also nearly touches the row: it ends at about y 255
and the row starts at about y 262 (`og/home.png`). Better: three or four real boards from the game cards (say Two,
Six, Four and Sudoku), large and slightly overlapped, under "Ten number games.", with "+ 6 more" or the ten names in
one line. The cards already prove the boards look good big; the home should borrow that.

**S7. Six shows a wrong answer and UI chrome.** `og/six.png` shows "make 6", the line sqrt(8 ÷ 8 + 8), "= 3", and the
Brackets, Clear and Show answer buttons. A stranger sees a failed attempt and buttons. Crop to the target and the three
8s with empty sign slots. As a challenge it is the strongest hook in the set ("8 8 8 = 6?"). The buttons and the
"TIER 3 · MORE SIGNS" label add nothing at feed size.

**S8. The site icon is a data-URI SVG of a "2".** It is `index.html:30` and the same on every game. Slack, Discord,
iMessage and Google show the site icon beside the title, and their crawlers do not use `data:` icons. On the games page
a "2" is Two's mark, not the family's. Add a real PNG (`og/icon-192.png` and an `apple-touch-icon` 180 px) of the
four-square family mark used in the cards.

**S9. No cache busting.** X, LinkedIn, Facebook and WhatsApp cache an `og:image` by URL for days to weeks. After B2's
regeneration, anyone who has already scraped `og/two.png` keeps the old card. Append the content hash:
`og/two.png?v=<8 hex>` (`share.cjs` can read the file), and the image test strips the query before checking the file.

**S10. The WhatsApp and Telegram small preview crops the centre square, which is a seam.** The centre 630 x 630
(x 285 to 915) holds the tail of the name ("oku", "o" of "Two"), half the blurb and the left third of the board
(`mock-A-two.png`, `mock-B-sudoku.png`, small panel). WhatsApp uses it when the link is not alone in the message. That
is common in groups. Cheapest fix: start the board's left edge at about x 560 instead of 666, so the centre square
shows mostly board, which identifies the game. Recheck with the mock after S1, S5.

**S11. `docs/SHARING.md` is named in `tools/og.cjs:7`, `tools/share.cjs:6` and `tests/test-share.js:2` but does not
exist.** Write it: where the tags come from, how to regenerate, how to re-scrape on each network (Sharing Debugger
"Scrape again", Post Inspector), and the stamp rule from B2.

## Nits

- **Sudoku's pencil notes are impossible.** r3c2 notes 2 and 7, but its box already holds 2 (r2c3) and 7 (r1c3), and
  the only digit missing from that box is 8. Sudoku players will notice. Use correct candidates or none.
- **Five's home art reads "2 + 3 = 5!"**, which to this audience is 5 factorial (120). Drop the "!".
- **Fifteen labels the opponent "CPU"**, while the card and every page say "the computer". Fine in game; on the card it
  is one more word to parse.
- **Four's board shows hint rings** (two empty blue outlines and a dashed red one), and **Seven shows grey zigzag
  discs**. Both are unexplained to a stranger. Not wrong, but a demo state with only plain discs reads faster.
- **`fb:app_id`** is optional. The Sharing Debugger only warns about it, and nothing about it affects how the card
  renders. Leave it out; there is no Facebook app to name.
- **`og:locale`**: the copy is British ("neighbours"). `<meta property="og:locale" content="en_GB">` costs one line.
  `twitter:site` is optional too; add it only if there is an account to name.
- **`og:image:secure_url`** duplicates `og:image` (already https). It is harmless; keep it or drop it.
- **The 300 KB cap in `test-share.js:46`** is conservative (WhatsApp's practical limit is higher). The current files are
  205 to 288 KB, and Seven is the closest to the cap. If S2 or S6 adds detail, try an 8-bit palette PNG before raising
  the cap.

## Every claim on every card, checked

All true against `games.json` and the pages. "Ten number games" (10 live). Free, no ads, no sign-up, plays in the
browser, saved on this device (local storage). Two, Three and Fibonacci: Easy, Medium and Hard, with power-ups and no
top tile. Four, Five, Nine and Fifteen: against the computer with Easy, Medium and Hard (`fifteen/game.js:20`). Six:
tiers and a Daily Six. Seven: Classic, Blitz and Daily. Sudoku: exactly one solution, three difficulties and a Daily.
The one mismatch is between picture and words: Two's board stops at 128 (S2).

## Technical checklist

| Item | State |
|---|---|
| `og:title`, `og:description`, `og:url`, `og:type`, `og:site_name` | present on all 11 |
| `og:image` absolute https, 1200x630, width/height/type/alt tags | present; images 205 to 288 KB |
| `twitter:card summary_large_image` + title/description/image/alt | present |
| Image is reachable at the named URL on the live site | **no** (B1) |
| Image matches the generator | **no** (B2) |
| Cache busting | missing (S9) |
| PNG site icon | missing (S8) |
| `fb:app_id`, `twitter:site`, `og:locale` | optional, not needed (nits) |

## Scores (out of 10)

| Card | Score | Main reason |
|---|---|---|
| Home | 5 | clear headline; the art is dots at feed size (S6) |
| Fibonacci | 7 | good board; wrapped footer |
| Two | 6 | the board undersells the pitch (S2) |
| Three | 7 | the most colourful board in the set |
| Four | 6 | hint rings muddy the board |
| Five | 6 | clear, but the rule is not visible in the picture |
| Six | 5 | shows a wrong line and buttons (S7) |
| Seven | 6 | zigzag discs unexplained |
| Nine | 7 | reads as a game instantly |
| Fifteen | 7 | big digits, legible at any size |
| Sudoku | 6 | strong board; impossible notes, wrapped perks |
| **Set** | **6** | B, B1, B2 and S1 to S5 take it to about 8 |
