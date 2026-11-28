<!-- SPDX-License-Identifier: Apache-2.0 -->
<!-- Copyright 2026 alvations (Melon Lab) -->

# Link previews (O-20)

What X, LinkedIn, WhatsApp, iMessage, Slack, Discord, Telegram and Facebook show when a Numberics link is shared.

- **Copy:** `tools/share-copy.json` holds every page's words: the headline on the image, the title and the description.
  The panel's two marketers wrote it together (docs/reviews/REVIEW_MARKETING_JOINT.md, REVIEW_SOCIAL1.md) and the
  mechanics reviewer checked every line against the rules (REVIEW_SHARE3_GAMEPLAY.md). The games page's own card text
  (games.json) is unchanged. Rules: plain words that say what you do; every claim true of the game; no menu labels
  (levels, mode names, "Daily Six" as a name); no second line on the image (unreadable at phone size); titles
  "<Name>: <hook> · Numberics", at most 70 characters; descriptions open with "Free, no ads, no sign-up." and stay
  under 130 characters (WhatsApp and Slack show about 100).
- **Tags:** `node tools/share.cjs` writes the Open Graph block (title, description, url, image, image alt) and
  `twitter:card`, `twitter:image:alt` (X reads the og: tags for the rest); the full set, never left to a network's fallback (see "Never again") between `<!-- share -->` and `<!-- /share -->` of every page. Run it after any copy change.
- **Images:** then `NODE_PATH=$(npm root -g) node tools/og.cjs` draws `og/home.jpg` and `og/<id>.jpg` (2x: 2400x1260,
  JPEG, under 300 KB; the board is captured at 3x): each game's real board beside its name and headline, in the Dark identity. Two's card uses a board made for
  the preview (its demo tops out at 128) and Six the empty challenge ("8 8 8, make 6"). `og/STAMP` records what the
  images were drawn from (the copy, the tools, each game's look and page).
- **Layout rules:** no small print and no URL in the image; the bottom-left corner stays empty because X lays the domain
  over it; a two-sentence headline breaks at its full stop.
- **Review:** `NODE_PATH=$(npm root -g) node tools/og-mocks.cjs <dir>` draws every preview as X, LinkedIn, WhatsApp
  (large and small), iMessage and Slack show it on a phone, plus a contact sheet. The panel reviews these, never the
  raw image alone. The full history (rounds, failures, patches, commits): `docs/reviews/SHARE-AUDIT.md`.
- **Guards:** `tests/test-share.js` (tags current, every key present, absolute https image URL, 1200x630, under 300 KB,
  images not stale, no menu labels, no second line) and `tests/test-deploy.js` (every image a page names is published). The deploy copies `og/`.
- Previews show the stable site's URLs on every branch, so a change reaches link previews when it reaches main.
  Networks cache previews: X and LinkedIn refresh on their card validator and Post Inspector; Facebook on its Sharing
  Debugger.

## Never again (owner, 28 Nov)
1. **Soft image.** The first cards were 1200x630 at 1x; LinkedIn's Post Inspector showed them blurred. Fix: 2x
   (2400x1260), boards captured at 3x, JPEG quality 92 (126 to 207 KB). Test: every image is 2400x1260, a JPEG, under
   300 KB, and no 1x PNG is left in og/.
2. **No card on X.** To save page weight the block had dropped twitter:title, twitter:description, twitter:image,
   og:type, og:site_name and the image size, relying on X's og: fallback. X showed no card. Fix: the full tag set on
   every page, its weight paid by moving long comments out of the heaviest page (four/game.js to docs/CODE-NOTES.md).
   Test: every tag is required, and X's tags must match the og: ones.
3. **"It shows no preview" right after a deploy** is usually a cached result: re-scrape, or try `?v=N`.
