<!-- SPDX-License-Identifier: Apache-2.0 -->
<!-- Copyright 2026 alvations (Melon Lab) -->

# Triage, link previews (O-20), rounds 1 and 2

Round 1 inputs: `REVIEW_SHARE1.md` (critic 6/10), `REVIEW_SHARE1_AESTHETIC.md` (craft), `REVIEW_SHARE1_COLD.md`
(first-timer), `REVIEW_SHARE1_AGES.md` (all-ages, 3-1). Round 2: `REVIEW_SHARE2.md` (critic 7.5/10, ship once on
main), `REVIEW_SHARE2_COLD.md` (tap scores home 7, Two 8, Four 7, Six 7, Fifteen 7).

## The owner's question: is "Free · no ads · no sign-up · plays in your browser" needed on the image?
No, 4 of 4 (critic, craft, first-timer, all-ages 3-1): about 7 px on a phone, under X's domain label, wrapped on most
cards. The wary readers (all-ages: Walter, Priya) said the reassurance decides their tap, so it moved to the text under
the image, and in round 2 to its start ("Free, no ads, no sign-up. ..."), because WhatsApp and Slack cut long text.

## Fixed
- Round 1: no small print and no URL in the image; the bottom-left corner stays empty for X's label (game cards and,
  round 2, the home card); titles end in " · Numberics" (LinkedIn and iMessage show only the title and the domain);
  the perks line is larger and grey, and says only true things (Sudoku: "Daily Sudoku · three levels", no repeat of
  "One answer only"); long names get a smaller title; the home card has a bigger headline, art and names and no subline;
  Two's card shows a board past 2048 (a preview-only board the game draws through its own state, reachable).
- Round 1 blocker B2 / round 2 S4: og/STAMP hashes what the images are drawn from (tools/og.cjs, games.json, the shared
  look, each game's style.css, game.js and index.html) and tests/test-share.js fails when it is stale; a run with a
  render error writes no stamp.
- Round 2 S1, S6: each description opens with the reassurance and then one short line of what you do, without repeating
  the title (tools/share.cjs SHORT); the pages' own descriptions are unchanged.
- Round 2 S3: Six's card is the challenge a stranger meets ("8 8 8, make 6", empty sign slots), not a half-made line
  equal to 3. Round 2 S5: no card or description says Fibonacci pays "from 55" (Easy pays from 34).

## Open: blocker until promotion
- B1: the stable site's pages carry no tags until this reaches main. It ships with the next promotion; then re-scrape
  the root and a game page on X, LinkedIn (Post Inspector) and Facebook (Sharing Debugger) so cached previews refresh.

## Won't-fix (with the reason)
- WhatsApp/Telegram small centre-square crop cuts the game name (cold R1, R2): that layout prints the title beside the
  thumbnail; a centred layout would weaken the large card every other network shows.
- Nine's "heaps" and Sudoku's "One answer only" (cold): the games' blurbs are owner-approved copy (games.json); reported
  to the owner.
- Home card art "5!" reads as five factorial (cold R2), Sudoku's demo pencil notes (critic nit), Fibonacci's demo tops at
  233: the games' own card art and demo states, unchanged here.

# Rounds 3 and 4: the copy (owner, 28 Nov: "The grey phrases make no sense... put it through the panel properly";
# "The white too, just have the game studio marketing agent rework this properly", with a social media marketer)

Inputs: REVIEW_SHARE3.md (critic), REVIEW_SHARE3_AESTHETIC.md, REVIEW_SHARE3_COLD.md, REVIEW_SHARE3_AGES.md,
REVIEW_SHARE3_GAMEPLAY.md (truth checks, rounds 3, 3b, 4), REVIEW_MARKETING1.md (game studio marketer, new brief 6),
REVIEW_SOCIAL1.md (social media marketer, new brief 7), REVIEW_MARKETING_JOINT.md (their joint copy, signed off by
both), REVIEW_SHARE4.md (critic 8.5/10, ship), REVIEW_SHARE4_COLD.md (a fresh first-timer).

- **The grey line is gone** (craft, all-ages 3-1, critic, both marketers): about 9 px on a phone, and it listed menu
  labels (levels, modes) a stranger cannot picture. tests/test-share.js now fails on a second line or a menu label.
- **The white line is a hook, written by the marketers** (tools/share-copy.json, one source for the image, the title
  and the description): plain words that say what you do, true of the game (mechanics checked every line; fixed:
  Four's two-discs rule, Five's "5 or more", Six's six puzzles a day, Three's joins), Fifteen's hidden noughts and
  crosses not given away. Two-sentence headlines break at the full stop. The games page's own card text is unchanged.
- **Descriptions** open with "Free, no ads, no sign-up." (WhatsApp's small card shows 70 to 90 characters) and do not
  repeat the title. Titles end in " · Numberics".
- **Round 4 (rendered):** Four, Three and Five headlines rewritten after the fresh first-timer; the home tiles sit
  higher so X's domain label covers none; the share block lost the duplicate twitter: tags (X reads og:) because it
  costs every page's weight (Four was 250.7 of 250 KB).
- **Process** (critic R3): the six-point copy check is now in PERSONAS.md for every round that reviews player-facing
  words, and no reviewer grades copy they wrote.

Won't-fix, reported to the owner: the games' own card art (Six's "TIER 3 · MORE SIGNS", Five's "Shield" and "5!", "!"
for factorial), the github.io domain (a hosting choice), and the WhatsApp small crop cutting the name (the title sits
beside it).

# Owner ruling (O-21, 28 Nov, the final gate)
The owner judged the marketers' image headlines worse than the original card lines and approved the V2 sheet without
its grey line: every image now shows the game's own card line (games.json blurb) and home "Ten number games.", in the
V2 layout. The grey line stays gone. The titles and descriptions written by the marketers and checked by mechanics
stay (not part of the ruling). Noted for the owner, not changed: mechanics found two original lines imprecise (Five
bursts at five or more; Four's ten needs two of your discs), which the descriptions under the image state in full.
