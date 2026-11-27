<!-- SPDX-License-Identifier: Apache-2.0 -->
<!-- Copyright 2026 alvations (Melon Lab) -->

# Review round 6: craft (reviewer 3)

Player review, fresh eyes: no earlier reviews or source read. Served with `python3 -m http.server 8073` and driven with
Playwright Chromium on the full device matrix (iPhone 13 Mini, iPhone 17 Pro Max, Pixel 4, Pixel 10, Pixel 8,
Pixel 10 Pro XL, iPad Mini portrait and landscape, desktop 1280x800 and 1920x1080), each in Dark, Light and High
contrast (light and dark), plus Larger text (light and dark) on the iPhone 13 Mini. About 400 screenshots of the games
page and all ten games, frame-by-frame video (25 fps) of Two's slides and merges, and scripted probes of toasts, the
hint, the tier row, Settings and Trophies.

## Overall impression

The family reads as one product: the same top bar, the same cream and navy palettes, the same amber selection ring,
the same chip tray and the same "New game / How to play / More number games" foot on every game. Slides in Two are
quick (about 4 frames) and the merge pop is crisp; no frame showed a stale board or a tile drawn twice. Light and
Dark are both handsome. No sideways scroll anywhere, nothing clipped at rest, every board and control row in view on
every phone.

The denser small-screen layout mostly feels clean rather than cramped at rest. Where it goes wrong is in motion and in
the edges: the board jumps when a hint grows, the header splits into two different layouts across the family, a few
games leave dead bands of space, and the tier confirm copy contradicts its own button. Details below.

## Findings

Severity: **high** (visibly broken or misleading, fix before release), **medium** (noticeable polish problem),
**low** (nit).

### 1. Tapping a power-up chip makes the hint wrap to 2 to 3 lines and shoves the board down (high)
- Devices: every phone (measured on iPhone 13 Mini, Pixel 8, Pixel 4), also iPad Mini.
- Steps: open Two, dismiss How to play, tap Smash (0 left).
- What happened: the hint becomes "Smash: Remove one tile. Each join that makes a tile as big as your biggest, from
  32 up, earns a random power-up." and wraps to 3 lines (20 px to 61 px). The board drops 40 px, then jumps back up
  when the hint resets. Measured board top before -> after on the Mini: Two 249 -> 289, Five 249 -> 289,
  Seven 249 -> 289, Fifteen 254 -> 294, Fibonacci 281 -> 302, Three 249 -> 269, Four 310 -> 321. Six and Nine stay
  put (Six's text fits one line, Nine reserves two lines). iPad: 20 px jumps on Fibonacci, Two, Five, Seven, Fifteen.
- Expected: the hint stays one line on phones (the matrix rule) and the board never moves. Either shorten the
  power-up explainer to one line ("Smash: remove one tile.") and put the "how to earn" text in How to play, or give the
  explainer a fixed slot that overlays rather than reflows.

### 2. Tier confirm: the hint says "Tap Hard again" but the button now says "Sure?" (medium)
- Devices: all; seen on iPhone 13 Mini, Fibonacci, Two and Three.
- Steps: make three moves, tap Hard.
- What happened: the Hard button relabels to "Sure?" and the hint reads "Tap Hard again: this ends the run." There is
  no button labelled Hard any more. After about 4 s the button quietly reverts to Hard and the hint goes blank
  (Fibonacci) or switches to a tip (Three).
- Expected: copy and label agree: either keep the label "Hard" and say "Tap Hard again", or say "Tap Sure? to end
  this run and start on Hard". The silent revert is fine, but the hint should return to what it said before.

### 3. Two header layouts across the family; the stacked one leaves a ragged right edge (medium)
- Devices: all phones; worst on iPhone 13 Mini, Pixel 4, Larger text.
- What happened: Two, Three, Five, Six, Seven, Fifteen, Sudoku put the title left and the stat boxes right on one
  row. Fibonacci, Four and Nine (and every game under Larger text) put the title on its own row and the stat boxes
  below it, left-aligned and shrink-wrapped, so the stat row stops short (Fibonacci on the Mini ends at about 275 of
  358 px) while the tier row and chip tray below it run full width. It looks unfinished, and the board in Fibonacci
  sits 32 px lower than in Two on the same phone.
- Expected: when the header stacks, the stat row spans the full content width (boxes flex to fill), matching the
  tier row under it.

### 4. Nine's stat row wraps to two lines, orphaning "Most tiles" (medium)
- Devices: Pixel 4 (normal text), iPhone 13 Mini Larger text (light and dark).
- What happened: You, Computer, Matches fit on one line; "MOST TILES none" drops alone to a second row, adding about
  60 px of header and pushing the board down.
- Expected: four boxes on one row (narrower labels such as "Best run", smaller label type), or a 2x2 grid that fills
  the width.

### 5. Toasts land in a different place, and in a different style, in every game (medium)
- Device: iPhone 13 Mini, Dark.
- What happened:
  - Two, Undo after one move: amber toast "Rewound one move" sits exactly in the hint row (215 to 246 vs hint 220 to
    241). It is only clean because the hint happens to be empty after the first move; it is over the hint slot.
  - Seven, Undo: amber toast "Took back one drop" sits below the hint, over the top row of the board and the drop
    cursor.
  - Six, Hint: a dark pill with a border (not amber) "Hint: the 1st gap is −" sits on top of the "TIER 1 · + − × ÷ AND
    BRACKETS" label and cuts it off mid-word.
  - Sudoku, Reveal: a two-line amber pill "Tap a cell to reveal. Tap Reveal again to cancel" covers the whole
    Easy / Medium / Hard / Daily row, with the button labels ghosting through it.
- Expected: one toast position for the family that covers neither the hint nor a control row nor the board's play
  area (for example floating just above the chip tray, or over the stat boxes), and one toast style. Six's hint toast
  should look like every other toast.

### 6. Trophies sheet: the title and close button scroll away (medium)
- Device: iPhone 13 Mini, any theme.
- Steps: open Trophies, scroll down.
- What happened: the sheet is 3634 px of content in a 552 px window. Once you scroll past the first row the
  "Trophies" title and the close button are gone; the only way out is to scroll all the way back or tap the dimmed
  strip at the top. Settings, by contrast, keeps a sticky title and close button.
- Expected: the same sticky header as Settings. Also consider opening the sheet scrolled to the current game's
  section (from Seven it opens on "Everywhere", seven sections away from Seven's trophies).

### 7. Trophy icons with four-digit numbers overflow their badge (low)
- Device: iPhone 13 Mini, Trophies, Two section.
- What happened: the "4096" and "2048" badge icons ("Past the line", "The old way") print the number wider than the
  rounded square, so the digits cross the outline on both sides. "128", "96", "384" fit.
- Expected: shrink the digits (or the font) so four digits sit inside the badge.

### 8. Four and Nine leave dead bands around the hint; Four's grows on narrower phones (medium)
- Devices: all phones; worst on Pixel 4 and Pixel 10 (Four hint box 70 px tall for one 20 px line).
- What happened: Four's hint area is 48 px (70 px on Pixel 4 / Pixel 10) and Nine's 38 px (57 px on Pixel 4) while
  the text is one line, so there is a visible empty band above and below "Four in a row, or four that make ten." On
  every other game the hint sits snug between the chip tray and the board.
- Expected: one hint height across the family (one line on phones), so the vertical rhythm matches.

### 9. Music style: "Auto (per game)" wraps to two lines and stretches its row (low)
- Device: iPhone 13 Mini, Settings, normal and Larger text.
- What happened: the 4x2 Music style grid has "Auto (per game)" on two lines, so the first row is taller than the
  second and the selection ring around Auto hugs its text tightly while the ring around Drift or Epic has generous
  padding. The style buttons are also 78x41 px, under the 44 px tap target.
- Expected: label it "Auto" (the description line below already says "Each game picks its own"), and make the cells
  at least 44 px tall.
- What works: the description line ("Drift: Soft bells and a slow pad, no drums.", "Epic: Big drums, brass and a long
  climb.") and "Now playing: Blocks" are clear and update right away. On the games page it says "Music plays in the
  games, not on this page.", which is honest.

### 10. Settings: "Device" is first in Motion and last in Theme (low)
- Device: all.
- What happened: Motion reads Device, Less, Full; Theme reads Dark, Light, Device. Same idea, opposite ends.
- Expected: Device in the same position in both segmented controls (first in both reads best, as the default).

### 11. High contrast leaves the faintest text unchanged (medium)
- Devices: iPhone 13 Mini, light and dark.
- Measured contrast against the background (Nine): empty power-up chip label 3.22:1 in Light and still 3.22:1 in High
  contrast light; the amber hint 5.26:1 in both. "Pick a tile" and the stat labels do improve (3.57 -> 7.19,
  6.47 -> 13.02). The whole mode changes only about 4 % of the pixels on the games page: added outlines and darker
  labels. High contrast dark looks almost the same as Dark.
- Expected: High contrast lifts every text colour, including disabled chips and the hint, to at least 4.5:1, ideally
  7:1. Disabled can be shown by the outline style, not by fading the text.

### 12. Larger text: tier row and stat row stop matching widths; Sudoku's "Candidates" wraps (low)
- Device: iPhone 13 Mini, Larger text.
- What happened: in Two, Three, Seven, Fifteen and Fibonacci the stat boxes shrink-wrap to the left (see 3) while
  the tier row stays full width. In Sudoku the "Candidates 0" chip breaks into two lines (label above, count below)
  while Undo, Reveal and Check stay on one line. Six's "TIER 1 · + − × ÷ AND BRACKETS" wraps to two lines (fine, but
  it then pushes the whole Six card taller).
- Expected: stat row fills the width; Sudoku chip label shortened ("Cands" is ugly; perhaps "Notes+" or a smaller
  chip font) so all four chips match.

### 13. Six: tier label touches the progress dots on Pixel 10 (low)
- Device: Pixel 10, Dark.
- What happened: "TIER 1 · + − × ÷ AND BRACKETS" runs into the first progress ring with no gap.
- Expected: a minimum gap, or let the label wrap before it collides.

### 14. Six: tiles are 42 px wide on Pixel 4 when the line has four numbers (low)
- Device: Pixel 4, Light and High contrast (line 3 ? 3 ? 3 ? 3).
- What happened: each number tile measured 42x52 px, under 44 px wide.
- Expected: at least 44 px, shrinking the gap chips instead.

### 15. Six: big empty gap between the line and "= ?" (low)
- Devices: all phones.
- What happened: on a fresh round the Six card has the line near the top and "= ?" with Brackets / Clear / Show
  answer near the bottom, with roughly 80 px of nothing between. The bottom button trio is also left-heavy rather than
  filling the card width.
- Expected: "= ?" sits right under the line (it is the result of the line), and the button trio spans the card.

### 16. Games page: Today card tiles are uneven (low)
- Device: iPhone 13 Mini, Pixel 4.
- What happened: "Daily Seven" wraps to two lines, "Daily Six" is one, "Daily Sudoku / Medium / Not yet" is three, so
  the three tiles' text sits at three different heights. Under Larger text the date and streak lines split onto two
  rows.
- Expected: text top-aligned in each tile (the tiles already share a height), so the eye reads across.

### 17. Copy nits (low)
- How to play Two: "Make a tile as big as your biggest, from 32 up, to earn a power-up." reads as "equal to", but a
  power-up is for a new highest tile. "Make a new biggest tile, 32 or more, to earn a power-up." is clearer. The same
  sentence is repeated in the Smash explainer (finding 1).
- Four's stat box "ITS NEXT" in all caps reads like a typo of "IT'S NEXT". "Computer next" or "Its turn" avoids it.
- Two's card: "2048 with no top tile." leaves "tile." alone on its own line on the Mini; Fibonacci's card leaves
  "run." alone under Larger text.
- Trophies: "The old goal" (Fibonacci), "The old finish line" and "The old way" (Two) are three near-identical names.

### 18. Sudoku is the odd one out for explainers (low)
- Device: all.
- What happened: every other game shows a tapped power-up's explanation in the hint line; Sudoku has no hint line, so
  it uses a toast that covers the tier row (see 5).
- Expected: either give Sudoku the same hint line (it has the room on most phones) or pick one mechanism for all.

## This round's changes, judged

- **Denser small-screen layout:** clean at rest, nothing cut, every control in view, but it jumps when the hint grows
  (1), splits into two header layouts (3, 4), and leaves uneven bands in Four and Nine (8). Fix those and it will feel
  deliberate rather than packed.
- **Easy / Medium / Hard in Two, Three, Fibonacci:** looks right, same row style as the vs games, the amber ring is
  clear. The confirm copy (2) is the one real problem. There is no feedback about what a tier changes when you pick
  it on a fresh board; a one-line hint ("Easy: more 2s, fewer blockers") would help. Default is Medium here but Easy in
  Four, Five, Nine, Fifteen and Sudoku: fine if intended, noting it.
- **Toasts no longer over the hint:** true in Six and Seven, but they now land on the board or a control row instead,
  and Two's sits in the hint slot itself (5).
- **Settings:** Music style description and Now playing read well and update instantly; Auto label and tap height
  need work (9); Device order (10).
- **Trophies sheet:** tidy, two-column cards, dashed outlines for locked ones read as "not yet", good counts. The
  header that scrolls away (6) and the overflowing badges (7) are the issues.

## Verdict

Craft score for this round: **7.5 / 10**. The look is consistent and pleasant in every theme and on every device; the
remaining problems are layout movement, a few inconsistent edges and one misleading confirm message, all fixable
without a redesign.
