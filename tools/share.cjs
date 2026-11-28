/* SPDX-License-Identifier: Apache-2.0 | Copyright 2026 alvations (Melon Lab)
 * Link-preview tags (O-20): writes the Open Graph and Twitter card tags of the games page and every live game, between
 * the <!-- share --> and <!-- /share --> lines of each index.html, from games.json (name, blurb, path) and the page's own
 * <meta name="description">. The images are tools/og.cjs's og/<id>.png. Idempotent; tests/test-share.js fails when a
 * page's tags differ from what this writes, so run it after changing a name, a blurb or a description:
 *   node tools/share.cjs          (docs/SHARING.md) */
"use strict";
const fs = require("fs"), path = require("path");
const root = path.join(__dirname, "..");
const SITE = "https://alvations.github.io/numberics/", FREE = "Free, no ads, no sign-up.";
const attr = s => String(s).replace(/&/g, "&amp;").replace(/"/g, "&quot;").replace(/</g, "&lt;");

// Every page's title and description come from tools/share-copy.json (one file for the image lines and the text, owned
// by the panel marketers, REVIEW_MARKETING* and REVIEW_SOCIAL*). The page's own <meta name="description"> is unchanged.
const COPY = JSON.parse(fs.readFileSync(path.join(__dirname, "share-copy.json"), "utf8"));
function pages() {
  const games = JSON.parse(fs.readFileSync(path.join(root, "games.json"), "utf8")).filter(g => g.status === "live");
  return [{ id: "home", file: "index.html", url: SITE, title: COPY.home.title,
            alt: "Numberics: ten number games, each shown by its card art, from Fibonacci to Sudoku." }]
    .concat(games.map(g => ({ id: g.id, file: g.path + "index.html", url: SITE + g.path, title: COPY[g.id].title,
      alt: "The " + g.name + " board: " + COPY[g.id].headline })));
}
// X reads og:title, og:description and og:image when its own twitter: tags are absent, so only twitter:card and
// twitter:image:alt are written; og:type is left at its default (website); no og:site_name (every title ends
// "· Numberics") and no image size tags (Facebook reads the size on its first scrape: re-scrape after a deploy). The block costs every page's weight
// (tools/perf-budgets.json: Four sits at its 250 KB budget), so it stays as short as the networks allow
function tags(p, html) {
  const m = html.match(/<meta name="description" content="([^"]*)">/);
  if (!m) throw new Error(p.file + ": no description");
  const d = attr(COPY[p.id].description), img = SITE + "og/" + p.id + ".png";
  return [
    "<!-- share -->",
    '<meta property="og:title" content="' + attr(p.title) + '">',
    '<meta property="og:description" content="' + d + '">',
    '<meta property="og:url" content="' + p.url + '">',
    '<meta property="og:image" content="' + img + '">',
    '<meta property="og:image:alt" content="' + attr(p.alt) + '">',
    '<meta name="twitter:card" content="summary_large_image">',
    '<meta name="twitter:image:alt" content="' + attr(p.alt) + '">',
    "<!-- /share -->",
  ].join("\n");
}
function write(check) {
  const bad = [];
  for (const p of pages()) {
    const f = path.join(root, p.file), html = fs.readFileSync(f, "utf8");
    const block = tags(p, html), re = /<!-- share -->[\s\S]*?<!-- \/share -->/;
    // a new page gets its block right after its description
    const next = re.test(html) ? html.replace(re, block) : html.replace(/(<meta name="description" content="[^"]*">\n)/, "$1" + block + "\n");
    if (next !== html) { bad.push(p.file); if (!check) fs.writeFileSync(f, next); }
  }
  return bad;
}
module.exports = { pages, tags, write, SITE, FREE, COPY };
if (require.main === module) { const w = write(false); console.log(w.length ? "wrote " + w.join(", ") : "all pages up to date"); }
