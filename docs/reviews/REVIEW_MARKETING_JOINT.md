<!-- SPDX-License-Identifier: Apache-2.0 -->
<!-- Copyright 2026 alvations (Melon Lab) -->

# Share copy, joint result: studio marketer and social media marketer

**Signed off by both marketers.** One change at sign-off (social media marketer): the home description says "a 2048
with no finish line", not "2048 with no finish line", because the site does not host 2048 itself; Two is a 2048-style
game, and the bare form reads as if it were 2048. Everything else is accepted as settled, including the reassurance
first (the WhatsApp/Telegram small-thumbnail reason is decisive).

Inputs: REVIEW_MARKETING1.md (studio marketer), REVIEW_SOCIAL1.md (social media marketer), and the panel's round 3:
REVIEW_SHARE3.md (critic), REVIEW_SHARE3_AESTHETIC.md (craft), REVIEW_SHARE3_COLD.md (first-timer),
REVIEW_SHARE3_AGES.md (all-ages), REVIEW_SHARE3_GAMEPLAY.md (mechanics truth check). This copy is for the share images
and tags only; the games page's own cards do not change.

Hard limits applied to every line: true of the game (engine, How to play, docs/DESIGN.md); no level or mode labels
(Easy/Medium/Hard, Classic/Blitz, Climb, Daily as a name); Fifteen's hidden noughts and crosses never named; titles
"Name: ... · Numberics" (home "Numberics: ...") at most 70 characters; descriptions at most 130 and containing "Free,
no ads, no sign-up."; headlines fit two lines of about 28 characters (42 px in the 560 px column), checked by a word
wrap at 28 with no one-word widow.

## Decisions, with reasons

| Point | Studio marketer had | Social media marketer had | Settled | Why |
|---|---|---|---|---|
| (a) Second line on the image | Only if readable and it proves the headline | None | **None, on every card** (`"line": ""`) | Craft measured the 32 px grey line at about 9 px on an X phone card, under the 10 px floor; all-ages (3-1) and the critic agree. The studio condition (readable size) cannot be met without shrinking the headline or crowding X's domain chip, so it fails its own test. What the first-timer and mechanics liked in V2 (who you play, best of five, the rule as numbers) moves into the headline, title or description, where it is legible. |
| (b) Where "Free, no ads, no sign-up." sits | First | Last, whole description about 100 characters | **First, and the whole description at most about 100 characters** | Both aims met at once: at about 100 characters WhatsApp large and Slack show all of it, so the hook is seen either way. Leading with the reassurance wins on WhatsApp/Telegram small (70 to 90 characters shown), where an ending "Free" is cut, which is exactly the failure round 2's first-timer reported and TRIAGE_SHARE S1 fixed. Wary readers (all-ages, round 1) say it decides their tap. Social's point that it reads like a disclaimer is answered by keeping it to 25 characters with the hook straight after. Descriptions here are 91 to 106 characters. |
| (c) "free" in large type on the image | Not on the image | On the home headline ("Ten free number games."); "no ads" on Sudoku's | **Home: yes. Game cards: no "free". Sudoku: "No ads." yes** | Round 1 removed 7 px small print, not a headline word. On X the home image is the only text a phone reader sees, and "free" is the strongest true hook for a collection. On game cards the space goes to what the game is. Sudoku is the exception for "no ads": Sudoku is the one genre strangers already associate with ad-heavy apps, so it is the real differentiator there. "Free undo" is out (critic S3: reads as price next to "Free"). |
| (d) Titles | Name + headline (hook) | Name + a fact the image does not say | **The strongest standalone hook, worded differently from the headline where that costs nothing** | The title stands alone on WhatsApp/Telegram small and sits under the image on LinkedIn and iMessage. Standalone clarity comes first; a second fact comes second. Two keeps its headline as its title because no other wording is as clear. |
| Second "free" (home title and description) | n/a | n/a | Keep both | They show on different networks; no reader sees both and the image at small size. |
| Brand anchors | 2048, Connect Four, Sudoku | 2048 and Sudoku only, as comparisons | **2048 and Sudoku; "four in a row", not Connect Four** | Social is right: "four in a row" says the same thing without leaning on another company's product name. 2048 is already in the owner-approved Two blurb. |
| Match length wording | "Best of five" on Nine | "First to three rounds" on Five, "Best of five" on Nine | **"Best of five" on both** | Critic N2: one format, one wording. Both are best of five (five/engine.js `ROUNDS_TO_WIN = 3`, nine/engine.js `WIN_ROUNDS = 3`). |

## Per game: whose line, and the fact behind it

| id | Settled headline / title | Source of the decision | Fact checked |
|---|---|---|---|
| home | Social's headline and title ("in your browser" answers the no-install worry). Description names Sudoku, 2048 and the computer games, reassurance first. | Social | Ten live games (games.json); static browser site; four `vs` games. |
| fibonacci | Joint: social's 2048 anchor plus the studio's concrete join ("2 and 3 make 5"). Title gives the sequence without saying Fibonacci twice (critic N1). | Both | Slide-and-merge core shared with Two; How to play: 2+3, 3+5 merge; no top tile ("Pass 2584 and keep going"). |
| two | Social's "no finish line": clearer to a stranger than "top tile", and true (no win condition or win text; a locked board still ends a game, so not "never ends"). No tier labels in the description (critic S1). | Social | CLAUDE.md "Infinite means infinite"; power-ups come from big joins on every tier. |
| three | Social's headline (goal and payoff, no "rainbow"). Title adds the one-step swipe, its real difference from 2048. | Social, studio title | How to play: every tile moves one step; 1 and 2 make 3; a 3, 6, 9 line clears. |
| four | Social's headline. The description carries the qualifier the headline cannot fit: a ten needs two of your discs (mechanics). | Social, mechanics fix | four/engine.js:4-5. |
| five | Studio headline withdrawn: "you can always win" is false as a claim to a stranger (the computer does win). Social's "Add onto their tiles until they burst" states the goal; title names the opponent; "5 or more" in the description. | Social | five/engine.js:6 bursts at 5 or more; a round is won when both computer tiles burst; best of five. |
| six | Social's split: the rule on the image (the board shows 8 8 8 and the 6), the challenge as the title question, which also works without the image. "Six new puzzles a day", not "line" (critic: Six jargon) and not "Daily Six". | Social, critic wording | 8 - (8 + 8) / 8 = 6; the Daily is six lines a day (six/engine.js:389, 618); lines go on to 66 and 666. The title must change if Six's card art stops showing 8 8 8. |
| seven | Social's headline. Title drops "Lucky Seven" (critic and first-timer: game-only noun) for "chains of pops". | Social, studio title | Pops when its number equals the length of its line across or down; chains of waves (seven/engine.js). |
| nine | Social's "dots" (the board shows tiles of dots, and the game's own end text says "the last dot"). No "heaps", no "Nim", no "levels". | Social | nine/game.js end text; best of five. |
| fifteen | Headline is the goal, made active ("Be first to hold"); the earlier "Hold three numbers that make 15." left "15." alone on line two. No tic-tac-toe anywhere: it spoils the game's own reveal (mechanics). | Joint | Take turns claiming 1 to 9; the first to hold three that add up to 15 wins. |
| sudoku | "No ads" from social, "classic 9 by 9" from the studio, in one headline. Title is the reason to come back, said in plain words. Description keeps "exactly one answer", a real quality signal for Sudoku players. | Both | Pencil notes, undo, three difficulties, a Daily puzzle; every puzzle has exactly one solution (CLAUDE.md, tested). |

## Final copy

| id | Big name | Headline (image) | Line | Title (chars) | Description (chars) |
|---|---|---|---|---|---|
| home | (wordmark only) | Ten free number games. | none | Numberics: ten free number games that play in your browser (58) | Free, no ads, no sign-up. Sudoku, a 2048 with no finish line and four games against the computer. (97) |
| fibonacci | Fibonacci | 2048, but 2 and 3 make 5. | none | Fibonacci: 2048, but tiles follow 1, 2, 3, 5, 8 · Numberics (59) | Free, no ads, no sign-up. Slide tiles: 3 and 5 make 8, 5 and 8 make 13, and there is no top tile. (97) |
| two | Two | 2048 with no finish line. | none | Two: 2048 with no finish line · Numberics (41) | Free, no ads, no sign-up. Join tiles past 2048 to 4096 and on, with power-ups from big joins. (93) |
| three | Three | Make 3, 6 and 9. Line them up to clear. | none | Three: 1 and 2 make 3, and every swipe moves one step · Numberics (65) | Free, no ads, no sign-up. 1 and 2 make 3. Line up 3, 6 and 9 and they clear for big points. (91) |
| four | Four | Four in a row, or a row of four that makes 10. | none | Four: four in a row, with numbered discs · Numberics (52) | Free, no ads, no sign-up. Against the computer; a row of four making 10, two of them yours, wins too. (101) |
| five | Five | Add onto their tiles until they burst. | none | Five: burst both of the computer's tiles to win · Numberics (59) | Free, no ads, no sign-up. Add one tile onto another; at 5 or more it bursts. Best of five rounds. (97) |
| six | Six | Add signs between the numbers to make 6. | none | Six: can you make 8 8 8 equal 6? · Numberics (44) | Free, no ads, no sign-up. Use + − × ÷, roots and ! to make 6, then 66 and 666. Six new puzzles a day. (101) |
| seven | Seven | Drop discs. A 3 pops in a line of three. | none | Seven: drop numbered discs, set off chains of pops · Numberics (62) | Free, no ads, no sign-up. A disc pops when its number matches the length of its line across or down. (100) |
| nine | Nine | Take turns taking dots. Take the last to win. | none | Nine: take the last dot to beat the computer · Numberics (56) | Free, no ads, no sign-up. Take dots from the tiles in turn; whoever takes the last one wins. Best of five. (106) |
| fifteen | Fifteen | Be first to hold three numbers that make 15. | none | Fifteen: pick three that make 15 before the computer · Numberics (64) | Free, no ads, no sign-up. Take turns picking 1 to 9; the first to hold three that add up to 15 wins. (100) |
| sudoku | Sudoku | Classic 9 by 9 with pencil notes. No ads. | none | Sudoku: a new puzzle each day, one answer each · Numberics (58) | Free, no ads, no sign-up. Three difficulties, undo, and every puzzle has exactly one answer. (92) |

## For the build (not part of the copy)

1. Give the share copy its own source (a map in tools/share.cjs that tools/og.cjs also reads) instead of the games.json
   `blurb`, so the games page keeps its cards; remove `PERKS` and the `.perks` CSS (critic S5).
2. Extend tests/test-share.js: title at most 70, description at most 130 and containing "Free, no ads, no sign-up.",
   no button or mode label of the page in any share text (read from its own `data-level` / `data-mode` buttons, critic
   S6), and no two headlines or descriptions opening the same way.
3. og:image:alt quotes the new headline.
4. Six's title is tied to its card's 8 8 8: a test reads both.
5. After promotion, re-scrape on X, LinkedIn and Facebook (TRIAGE_SHARE B1).

## Final JSON

```json
{
  "home": {
    "headline": "Ten free number games.",
    "line": "",
    "title": "Numberics: ten free number games that play in your browser",
    "description": "Free, no ads, no sign-up. Sudoku, a 2048 with no finish line and four games against the computer."
  },
  "fibonacci": {
    "headline": "2048, but 2 and 3 make 5.",
    "line": "",
    "title": "Fibonacci: 2048, but tiles follow 1, 2, 3, 5, 8 · Numberics",
    "description": "Free, no ads, no sign-up. Slide tiles: 3 and 5 make 8, 5 and 8 make 13, and there is no top tile."
  },
  "two": {
    "headline": "2048 with no finish line.",
    "line": "",
    "title": "Two: 2048 with no finish line · Numberics",
    "description": "Free, no ads, no sign-up. Join tiles past 2048 to 4096 and on, with power-ups from big joins."
  },
  "three": {
    "headline": "Make 3, 6 and 9. Line them up to clear.",
    "line": "",
    "title": "Three: 1 and 2 make 3, and every swipe moves one step · Numberics",
    "description": "Free, no ads, no sign-up. 1 and 2 make 3. Line up 3, 6 and 9 and they clear for big points."
  },
  "four": {
    "headline": "Four in a row, or a row of four that makes 10.",
    "line": "",
    "title": "Four: four in a row, with numbered discs · Numberics",
    "description": "Free, no ads, no sign-up. Against the computer; a row of four making 10, two of them yours, wins too."
  },
  "five": {
    "headline": "Add onto their tiles until they burst.",
    "line": "",
    "title": "Five: burst both of the computer's tiles to win · Numberics",
    "description": "Free, no ads, no sign-up. Add one tile onto another; at 5 or more it bursts. Best of five rounds."
  },
  "six": {
    "headline": "Add signs between the numbers to make 6.",
    "line": "",
    "title": "Six: can you make 8 8 8 equal 6? · Numberics",
    "description": "Free, no ads, no sign-up. Use + − × ÷, roots and ! to make 6, then 66 and 666. Six new puzzles a day."
  },
  "seven": {
    "headline": "Drop discs. A 3 pops in a line of three.",
    "line": "",
    "title": "Seven: drop numbered discs, set off chains of pops · Numberics",
    "description": "Free, no ads, no sign-up. A disc pops when its number matches the length of its line across or down."
  },
  "nine": {
    "headline": "Take turns taking dots. Take the last to win.",
    "line": "",
    "title": "Nine: take the last dot to beat the computer · Numberics",
    "description": "Free, no ads, no sign-up. Take dots from the tiles in turn; whoever takes the last one wins. Best of five."
  },
  "fifteen": {
    "headline": "Be first to hold three numbers that make 15.",
    "line": "",
    "title": "Fifteen: pick three that make 15 before the computer · Numberics",
    "description": "Free, no ads, no sign-up. Take turns picking 1 to 9; the first to hold three that add up to 15 wins."
  },
  "sudoku": {
    "headline": "Classic 9 by 9 with pencil notes. No ads.",
    "line": "",
    "title": "Sudoku: a new puzzle each day, one answer each · Numberics",
    "description": "Free, no ads, no sign-up. Three difficulties, undo, and every puzzle has exactly one answer."
  }
}
```

## Suggested post text per page (for the owner's own posts and any future share button)

On X the post text is the only words a phone reader sees beside the card, so it does not repeat the image's headline;
it adds one human sentence and, where the card has none, the reassurance. At most about 120 characters plus the link, at
most one hashtag, no "please share" asks, no pressure.

- home: "Ten little number games. Free, no ads, no sign-up, nothing to install. <link>"
- fibonacci: "2048, but the tiles follow 1, 2, 3, 5, 8. Free, no ads, no sign-up. <link>"
- two: "2048 stops at 2048. This one does not. Free, no ads, no sign-up. <link>"
- three: "Every swipe moves one step, and 3, 6, 9 in a line clears. Free, no ads. <link>"
- four: "Four in a row, but a row that adds up to 10 can win too. Free, no ads. <link>"
- five: "Burst both of the computer's tiles before it bursts yours. Free, no ads. <link>"
- six: "Can you make 8 8 8 equal 6? Six new puzzles every day. Free, no ads. <link>"
- seven: "Drop numbered discs and set off chains of pops. Free, no ads, no sign-up. <link>"
- nine: "Take the last dot and you win. The computer knows the maths; can you? <link>"
- fifteen: "Pick three numbers that add up to 15 before the computer does. There is a trick to it. <link>"
- sudoku: "A Sudoku with no ads: pencil notes, undo, a new puzzle each day. <link>"
- A future score share: "<score> in <game> on Numberics. Free, no ads: <link>". A plain fact, no "beat me"; the person adds their own words.

## Round 4: rendered cards

Studio marketer, checked on og-panel4/sheet-F.png and the phone mocks for home and all ten games (X, LinkedIn, WhatsApp
large and small, iMessage, Slack).

**Verdict: signed off. No must-fix. One should-fix and three notes.**

- **Hierarchy works on every card:** gold name, then one white headline, then the board. No grey line. Every
  headline reads at phone size on X and stays clear of X's domain chip. Each one names the game's own move, so the
  cards no longer read as templated in a feed.
- **Home works with "Ten free number games."** It sits on one line, and "free" is the first word a phone reader on X
  can act on. With the title and description it reads as one pitch, not a repeat.
- **Should-fix, Three and Seven line breaks:** both two-sentence headlines break inside the second sentence ("Make 3,
  6 and 9. Line / them up to clear.", "Drop discs. A 3 pops / in a line of three."). Break after the first full stop
  ("Make 3, 6 and 9." / "Line them up to clear."; "Drop discs." / "A 3 pops in a line of three."), with a forced
  break or `text-wrap: balance`. Nine and Sudoku already break well. The copy stays the same.
- **Note, Four runs to three lines.** It reads clearly and the mechanics fix is worth the extra line. Accept it.
- **Note, card art (not copy, owner's call):** Six's board shows "TIER 3 · MORE SIGNS", a mode label. Five's art has
  "Shield", and home's Five tile shows "5!". Round 2 flagged the same.
- **Note:** the home description renders as "a 2048 with no finish line", which differs from the joint JSON's
  "2048 with no finish line". Either is fine; keep tools/share-copy.json as the single source.

## Round 4 fixes

These answer REVIEW_SHARE4_COLD.md (Four 4/10, Three 5/10, Five 5/10). They are edited in tools/share-copy.json, which
is now the source; the JSON above is the round 3 draft. Each headline breaks at its full stop, with each sentence at
most 28 characters.

| id | Field | Was | Now | Why |
|---|---|---|---|---|
| four | headline | Four in a row, or four that make 10, two of them yours. | Four in a row wins. So can four that add to 10. | Two short sentences and no "yours" knot. "Can" is honest: a ten wins only under a condition, which the description gives (four/engine.js:4-5). |
| four | description | ... Against the computer; a row of four making 10, two of them yours, wins too. | Free, no ads, no sign-up. A row of four adding to 10 wins too, if you finish it and two discs are yours. (104) | States the full rule plainly: you must complete the row, and at least two of its discs must be yours. |
| three | headline | Make 3, 6 and 9. Line them up to clear. | Slide and join in threes. 3, 6, 12, 24 and up. | Matches the board (3, 6, 12, 24, 48). 3 + 3, 6 + 6 and 12 + 12 all merge (from 3 up, equal tiles merge). |
| three | title | Three: 1 and 2 make 3, and every swipe moves one step | Three: line up 3, 6 and 9 to clear them | One pitch across the card: the image says how you join, and the title and the social marketer's description say the payoff. |
| five | headline | Add onto their tiles until they burst. | Add to the computer's tiles. At 5 or more, they burst. | Names whose tiles, which the image cannot show at phone size. Adding a tile onto another raises it, and a tile at 5 or more bursts (five/engine.js:6). |
| nine | headline | Take turns taking dots. Take the last to win. | Remove dots in turn. Take the last to win. | One "take" instead of three. |
| sudoku | title | Sudoku: a new puzzle each day, one answer each | Sudoku: the classic 9 by 9, with a new puzzle every day | No "each ... each". "Exactly one answer" stays in the description. |
