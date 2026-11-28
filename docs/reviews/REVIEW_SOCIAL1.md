<!-- SPDX-License-Identifier: Apache-2.0 -->
<!-- Copyright 2026 alvations (Melon Lab) -->

# Social review 1: share card copy (organic social marketer)

Scope: the copy on every link preview (the home card and the ten game cards): the white line under each game's name,
the small grey line under it, og:title and og:description. Material: the V0 (current), V1 (no grey line) and V2 (plain
sentence) contact sheets and per-network phone mocks, the `<!-- share -->` blocks (tools/share.cjs), tools/og.cjs
(PERKS), games.json blurbs, each game's How to play steps, docs/DESIGN.md and TRIAGE_SHARE.md. Every claim below was
checked against those (engine constants quoted where it matters). Art, layout, colours and boards are out of scope and
unchanged: this is copy only.

## What the owner rejected, and why it fails on social

1. **The grey lines** ("Easy, Medium, Hard · power-ups", "Play the computer · three levels", "Climb the levels · Daily
   Six") are feature lists in our own vocabulary. A stranger mid-scroll does not know what a "power-up" is here, why
   three levels matter, or what "climb" means. Dot-separated fragments read as metadata, not as a reason to tap, and at
   phone size they are about 7 px tall. Six of eleven cards say almost the same grey line, so they also add no
   difference between games.
2. **The white lines** (games.json blurbs) are rule fragments written for someone already on the games page: "Join
   neighbours in the Fibonacci run", "Take from the heaps", "Count in threes, make rainbow rows". They describe a move
   without saying what the game is or why it is fun. "Heaps" and "run" are jargon; "rainbow rows" names a thing the
   reader has never seen. The image is the only copy X shows on a phone, so this line carries the whole pitch there.
3. **og:title repeats the white line** ("Two: 2048 with no top tile" on the image and in the title). On LinkedIn and
   iMessage, where the title sits right under the image, the reader gets the same sentence twice and nothing else.
4. **og:description opens with "Free, no ads, no sign-up."** That reassurance decides the tap for wary readers (round 1
   all-ages panel), but as the first words it reads like a disclaimer before any reason to care. Opening with the hook
   and keeping the whole description at or under about 100 characters keeps the reassurance visible on WhatsApp and
   Slack without leading with it.

## What each network actually shows (phone, as in the mocks)

| Network | Image | og:title | og:description | Other |
|---|---|---|---|---|
| X (phone) | Yes, large; domain label overlaid bottom-left | Hidden | Hidden | The post text above the card is the only words besides the image |
| LinkedIn | Yes, large | Yes (about 2 lines, cut near 70) | Hidden | Domain under the title |
| iMessage | Yes, large | Yes (about 2 lines) | Hidden | Domain |
| WhatsApp large | Yes | Yes, bold | About 100 characters, then "..." | Domain |
| WhatsApp / Telegram small | Tiny centre crop (name cut off) | Yes, bold, beside it | About 70 to 90 characters | The text carries everything |
| Slack / Discord | Yes, below the text | Yes, as a blue link | Full, but people read the first line | Site name above the title |
| Facebook | Yes, large | Yes | Often one line, often hidden on phone | Domain in caps |
| Threads | Yes, large | Small, one line | Hidden | Domain |
| Telegram large | Yes | Yes | About 2 to 3 lines | Site name |

So there are three jobs, each for a different place:

- **The image** must work alone (X, Threads, Facebook on a phone): game name plus one plain line that says what you do
  and why it is interesting. No URL, nothing in the bottom-left (X's label sits there).
- **og:title** must work alone with the image (LinkedIn, iMessage) and alone without it (WhatsApp/Telegram small
  thumbnail). It should add something the image does not say, not repeat it word for word, and stay under 70.
- **og:description** is read on WhatsApp, Slack, Telegram: hook first, then "Free, no ads, no sign-up.", the whole thing
  about 100 characters or less so the reassurance is not cut.

## Principles I wrote to

1. **One idea per card, in words a stranger already owns.** Anchor to what people know when it is honest: 2048, Sudoku,
   four in a row. These anchors do more work than any adjective. (Fibonacci and Two share Two's
   slide-and-join engine; Four's How to play is four in a row plus ten-lines.)
2. **Concrete numbers beat abstract rules.** "2048, but with 1, 2, 3, 5, 8" beats "the Fibonacci run"; "A 3 pops in a
   line of three" beats "a number pops when it fits". The reader can picture the move.
3. **No second line on the image (V1), on every card.** I first wanted a plain sentence ("You against the computer.")
   on the four computer games; the panel's majority (craft, all-ages 3-1, critic) found any second line unreadable at
   phone size and repetitive, and I agree it costs the white line its size. So who you play goes into words that are
   read: og:title for Five, Nine and Fifteen, og:description for Four. That is also the answer to "make no sense": one
   line that says something, not two that half-say it.
3b. **No button or mode labels in share copy** (critic, round 3): no Easy/Medium/Hard (they change only how often
   power-ups pay, two/engine.js:24-29, not how hard the board is), no Classic/Blitz, no Climb, no "Daily" as a product
   name. Daily play is described as what it is ("a new puzzle each day", "six new lines a day").
4. **Title complements the image.** Title = name + the anchor or the goal, worded differently from the white line, so
   LinkedIn and iMessage readers get two facts, not one twice. Where a question is honest, use it (Six: "can you make
   8 8 8 equal 6?", which is the exact challenge on Six's card and is solvable: 8 - sqrt(sqrt(8 + 8)) = 6). Never give
   away a game's designed surprise in a title (Fifteen, below).
5. **Description: hook, then reassurance, about 100 characters.** Every description here is 90 to 102 characters, so
   "Free, no ads, no sign-up." lands inside WhatsApp's and Slack's first view. Each hook adds a fact not in the title.
6. **Only true claims, no hype.** No "addictive", "endless", "never ends" (Two ends on a locked board), "best", "ever",
   "new" (the games are not new to the site), no counts we cannot show, no urgency. "No finish line" for Two is true:
   there is no win condition or win text (CLAUDE.md "Infinite means infinite"); the game ends only on a locked board.
7. **Keep the house style:** sentence case, full stops on image lines, " · Numberics" at the end of every game title
   (TRIAGE_SHARE round 1), no em-dashes.

## The copy

Copy revised after the mechanics reviewer's truth check (REVIEW_SHARE3_GAMEPLAY.md): Six's Daily is six lines a day and lines also make 66, 666; Four's ten-line must be a row with two of your discs; Five bursts at five or more; tiers are not difficulty; Fifteen's noughts-and-crosses identity is hidden on purpose.

| Page | White line on image | Second line on image | og:title (chars) | og:description (chars) |
|---|---|---|---|---|
| home | Ten free number games. | none | Numberics: ten free number games that play in your browser (58) | Sudoku, a 2048 with no finish line and four games against the computer. Free, no ads, no sign-up. (97) |
| fibonacci | 2048, but with 1, 2, 3, 5, 8. | none | Fibonacci: 2048 with Fibonacci numbers · Numberics (50) | Slide tiles: 2 and 3 make 5, 5 and 8 make 13, and there is no top tile. Free, no ads, no sign-up. (97) |
| two | 2048 with no finish line. | none | Two: 2048 with no finish line · Numberics (41) | Join tiles past 2048 and keep going, with power-ups earned from big joins. Free, no ads, no sign-up. (100) |
| three | Make 3, 6 and 9. Line them up to clear. | none | Three: make 3, 6 and 9, then line them up · Numberics (53) | 1 and 2 make 3. Line up 3, 6 and 9 in a row and they clear for big points. Free, no ads, no sign-up. (100) |
| four | Four in a row, or a row of four that makes 10. | none | Four: four in a row, and rows that add up to 10 · Numberics (59) | Numbered discs against the computer; a row of four adding to 10 can win too. Free, no ads, no sign-up. (102) |
| five | Add onto their tiles until they burst. | none | Five: burst both of the computer’s tiles to win · Numberics (59) | Add onto their tiles; at 5 or more a tile bursts. First to three rounds. Free, no ads, no sign-up. (98) |
| six | Add signs between the numbers to make 6. | none | Six: can you make 8 8 8 equal 6? · Numberics (44) | Use + − × ÷, roots and ! to make 6, then 66 and 666. Six new lines a day. Free, no ads, no sign-up. (99) |
| seven | Drop discs. A 3 pops in a line of three. | none | Seven: pop exactly seven in one chain for a Lucky Seven · Numberics (67) | Drop numbered discs; a disc pops when its number matches its line. Free, no ads, no sign-up. (92) |
| nine | Take turns taking dots. Take the last to win. | none | Nine: take the last dot to beat the computer · Numberics (56) | Take dots in turn; whoever takes the very last one wins. Best of five. Free, no ads, no sign-up. (96) |
| fifteen | Hold three numbers that make 15. | none | Fifteen: pick three that make 15 before the computer · Numberics (64) | Take turns picking 1 to 9; the first to hold three that add up to 15 wins. Free, no ads, no sign-up. (100) |
| sudoku | Pencil notes, free undo, no ads. | none | Sudoku: the classic 9 by 9, a new one each day · Numberics (58) | Pencil notes, free undo, a new puzzle each day, one answer each. Free, no ads, no sign-up. (90) |

Note on the white line: this is the line drawn on the image (tools/og.cjs draws it from games.json `blurb` today). I am
proposing it as share-card copy only; whether games.json `blurb` (also used on the games page) changes with it is the
owner's call, and the two can be split (a `card` field) if the games page should keep its blurbs. The home card has no
white line under a name: its headline is the big line, "Ten free number games.", replacing "Ten number games."; on X it
is the only place "free" can be seen, and it is large type, not the 7 px small print that round 1 moved off the image.

## Per game: why this line

- **Home.** Headline adds "free", the strongest true hook, in large type. Title says what and where ("in your browser":
  no install, a real worry from a link). Description names the two games strangers know (Sudoku, 2048) and the
  against-the-computer group; four of the ten carry `vs` in games.json. No second line: the ten names under the art
  already do that job.
- **Fibonacci.** "Join neighbours in the Fibonacci run" assumed you know the run. "2048, but with 1, 2, 3, 5, 8" says the
  genre and the twist in seven words. Description gives two real joins (2 + 3, 5 + 8, How to play step 2) and "no top
  tile". Deliberately no "from 55" or power-up thresholds (TRIAGE_SHARE S5).
- **Two.** "No finish line" is the one difference from 2048 a reader can grasp (2048 stops you at 2048 with a win
  screen; Two has none). Description adds power-ups "earned from big joins", true on every tier (32 or more).
- **Three.** Dropped "rainbow rows" (unexplained). The line states the goal (3, 6, 9) and the payoff (they clear).
  "Big points" is true: a Flush scores sum x length (DESIGN.md, Three).
- **Four.** Kept the two win conditions, because the ten-line is the whole twist, worded so it stays true: "a row of
  four that makes 10" (it must be four in a row, four/engine.js:4-5), and the description says "can win too" because a
  ten-line also needs two of your discs. "Against the computer" goes in the description; the title keeps the twist.
  Connect Four is not named anywhere (not needed once "four in a row" is said).
- **Five.** "Add tile onto tile; at five it bursts" never said whose tiles. "Add onto their tiles until they burst" gives
  the goal (round won when both computer tiles burst, How to play step 3); the title names the computer. Description:
  "at 5 or more" (five/engine.js:6) and "First to three rounds" (confirmed).
- **Six.** Image line is the rule in plain words ("to make 6"; the first line of every run makes 6). The title is the
  hook: the exact challenge on the card, as a question. If Six's card art ever changes from 8 8 8, the title must change
  with it (couple them in tools/share.cjs). Description lists the real tools, says later lines make 66 and 666, and
  "six new lines a day" (the Daily is six lines, six/engine.js:389, 618), never "a new line every day".
- **Seven.** "Drop discs; a number pops when it fits" did not say what fits. "A 3 pops in a line of three" is the rule
  as one picture. Title carries the goal the page itself names (Lucky Seven: exactly seven pops in one chain, confirmed).
- **Nine.** "Heaps" is Nim jargon and the board shows tiles of dots; the game's own end text says "took the last dot"
  (nine/game.js). Line: "Take turns taking dots. Take the last to win." Title names the computer. Best of five is true
  (nine/engine.js WIN_ROUNDS 3). No "levels" (Nine's level is the tile count, not a difficulty).
- **Fifteen.** It is noughts and crosses in disguise (fifteen/engine.js:5-7), and I first put that in the title. The
  mechanics reviewer is right that the screen hides it on purpose: the moment a player sees it is the game's best
  surprise, and a title that spoils it trades the second session for the first tap. So the title is the race ("pick
  three that make 15 before the computer"), and the post text only hints ("There is a trick to it").
- **Sudoku.** Everyone knows Sudoku, so the name sells the genre; what wins the tap over ad-filled Sudoku apps is the
  experience: "Pencil notes, free undo, no ads." Description: a new puzzle each day and "one answer each", true and
  checked by tests, and a quality signal for Sudoku players. No "Daily Sudoku" label.

## Default post text (when someone shares a link)

There is no share button today (no `navigator.share` or tweet intent in the code), so this is for the owner's own posts
and for any future share button. On X the post text is the only text a phone reader sees next to the card, so it must
not repeat the image; it adds the reassurance and one human sentence. Keep it under about 120 characters plus the link,
no more than one hashtag, no "RT" or "please share" asks.

- Home: "Ten little number games I made. Free, no ads, no sign-up, nothing to install. <link>"
- Two: "2048 stops at 2048. This one does not. Free, no ads, no sign-up. <link>"
- Fibonacci: "2048, but the tiles follow 1, 2, 3, 5, 8. Free, no ads, no sign-up. <link>"
- Fifteen: "Pick three numbers that add to 15 before the computer does. There is a trick to it. <link>"
- Nine: "Take the last dot and you win. The computer knows the maths; can you? <link>" (true: Hard never slips from a
  winning position, DESIGN.md Nine)
- Six: "Can you make 8 8 8 equal 6? Six new lines every day. Free, no ads. <link>"
- Sudoku: "A Sudoku with no ads: pencil notes, free undo, a new puzzle each day. <link>"
- A future share button after a game (score share): "<score> in Two on Numberics. Free, no ads: <link>". Plain fact, no
  "beat me" pressure; let the person add their own words.

## Risks for the reconcile with the studio marketer

- **"Free" on the home image** reverses part of round 1 (no reassurance on the image). My reason: round 1 removed small
  print; one word in the 96 px headline is not small print, and X shows nothing else.
- **"No ads" in Sudoku's white line** is the same call for one game, where it is the real differentiator.
- **Brand names**: only 2048, used as a comparison ("2048, but", "2048 with no finish line"), never as our name; it
  is already in the owner-approved Two blurb. Connect Four is dropped (today's Four description names it).
- **Second line: none anywhere** (V1), in line with the panel majority; the first-timer and mechanics preferred a
  plain sentence. If that view wins, the only sentence I would allow is "You against the computer." on Four, Five,
  Nine and Fifteen, nothing on the others.
- **Fifteen's reveal** is kept out of every share text, at the mechanics reviewer's request.

## Verdict on the current copy

Current share copy: 4/10 as marketing (images strong, words do not explain or sell). With the copy below: 7.5/10, held
back only by game names that say nothing alone (Five, Seven, Nine), which only the white line can fix.

## The same copy as JSON

```json
{
  "home": {
    "headline": "Ten free number games.",
    "line": "",
    "title": "Numberics: ten free number games that play in your browser",
    "description": "Sudoku, a 2048 with no finish line and four games against the computer. Free, no ads, no sign-up."
  },
  "fibonacci": {
    "headline": "2048, but with 1, 2, 3, 5, 8.",
    "line": "",
    "title": "Fibonacci: 2048 with Fibonacci numbers · Numberics",
    "description": "Slide tiles: 2 and 3 make 5, 5 and 8 make 13, and there is no top tile. Free, no ads, no sign-up."
  },
  "two": {
    "headline": "2048 with no finish line.",
    "line": "",
    "title": "Two: 2048 with no finish line · Numberics",
    "description": "Join tiles past 2048 and keep going, with power-ups earned from big joins. Free, no ads, no sign-up."
  },
  "three": {
    "headline": "Make 3, 6 and 9. Line them up to clear.",
    "line": "",
    "title": "Three: make 3, 6 and 9, then line them up · Numberics",
    "description": "1 and 2 make 3. Line up 3, 6 and 9 in a row and they clear for big points. Free, no ads, no sign-up."
  },
  "four": {
    "headline": "Four in a row, or a row of four that makes 10.",
    "line": "",
    "title": "Four: four in a row, and rows that add up to 10 · Numberics",
    "description": "Numbered discs against the computer; a row of four adding to 10 can win too. Free, no ads, no sign-up."
  },
  "five": {
    "headline": "Add onto their tiles until they burst.",
    "line": "",
    "title": "Five: burst both of the computer’s tiles to win · Numberics",
    "description": "Add onto their tiles; at 5 or more a tile bursts. First to three rounds. Free, no ads, no sign-up."
  },
  "six": {
    "headline": "Add signs between the numbers to make 6.",
    "line": "",
    "title": "Six: can you make 8 8 8 equal 6? · Numberics",
    "description": "Use + − × ÷, roots and ! to make 6, then 66 and 666. Six new lines a day. Free, no ads, no sign-up."
  },
  "seven": {
    "headline": "Drop discs. A 3 pops in a line of three.",
    "line": "",
    "title": "Seven: pop exactly seven in one chain for a Lucky Seven · Numberics",
    "description": "Drop numbered discs; a disc pops when its number matches its line. Free, no ads, no sign-up."
  },
  "nine": {
    "headline": "Take turns taking dots. Take the last to win.",
    "line": "",
    "title": "Nine: take the last dot to beat the computer · Numberics",
    "description": "Take dots in turn; whoever takes the very last one wins. Best of five. Free, no ads, no sign-up."
  },
  "fifteen": {
    "headline": "Hold three numbers that make 15.",
    "line": "",
    "title": "Fifteen: pick three that make 15 before the computer · Numberics",
    "description": "Take turns picking 1 to 9; the first to hold three that add up to 15 wins. Free, no ads, no sign-up."
  },
  "sudoku": {
    "headline": "Pencil notes, free undo, no ads.",
    "line": "",
    "title": "Sudoku: the classic 9 by 9, a new one each day · Numberics",
    "description": "Pencil notes, free undo, a new puzzle each day, one answer each. Free, no ads, no sign-up."
  }
}
```

## Round 4: rendered cards (social)

Looked at: og-panel4/sheet-F.png and the phone mocks for home, Three, Four and Nine (X phone, LinkedIn, WhatsApp large
and small, iMessage, Slack/Discord), copy as in tools/share-copy.json.

**Verdict: sign off after one must-fix in the copy and one in the home layout; three smaller should-fixes.**

What works on every network: every title fits in two lines on LinkedIn, iMessage and WhatsApp with " · Numberics"
visible; every description shows in full on WhatsApp large and Slack, and on WhatsApp/Telegram small the reassurance
plus the first few words of the hook show before the cut. With no second line the white headline is big enough to read
on an X phone card, and on game cards X's domain label sits in empty space under it.

Must-fix:
1. **Three repeats itself in the text.** The title says "1 and 2 make 3" and the description opens with "1 and 2 make
   3." again; WhatsApp, Slack and Telegram show both one line apart. Description: "Free, no ads, no sign-up. Line up 3,
   6 and 9 and they clear for big points." (77 characters). Title unchanged.
2. **Home, X phone: the domain label covers "Six".** X overlays alvations.github.io bottom-left, and on the home card
   that is the first tile of the second row, so a game name is hidden on the network where the image is all there is.
   This is layout, not copy: lift the bottom row, or leave the bottom-left tile without a name under the label, as the
   game cards already keep that corner empty (TRIAGE_SHARE round 2).

Should-fix:
3. **Line breaks fall inside sentences.** Three reads "Make 3, 6 and 9. Line / them up to clear." and Seven "Drop discs.
   A 3 pops / in a line of three." Break at the full stop ("Make 3, 6 and 9." / "Line them up to clear."; "Drop discs." /
   "A 3 pops in a line of three."), with an explicit break in the headline rather than the wrap.
4. **Four's headline is three lines**, the only one over the two-line limit. It is still legible and true, so I accept it
   if the mechanics reviewer holds "two of them yours" on the image; the qualifier is also in the description, so the
   two-line option stays "Four in a row, or a row of four that makes 10."
5. **Four's title** ("four in a row, with numbered discs") drops the ten twist, which the WhatsApp/Telegram small
   thumbnail cannot show. Keep it, or use "Four: four in a row, or four that make 10 · Numberics" (52).

Everything else (Fibonacci, Two, Five, Six, Nine, Fifteen, Sudoku, and the home copy) is signed off: Nine from its
mocks, the others from the contact sheet and their title and description lengths (41 to 65 and 91 to 106 characters,
the same range that renders cleanly in the mocks I opened).
