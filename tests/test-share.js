/* SPDX-License-Identifier: Apache-2.0 | Copyright 2026 alvations (Melon Lab)
 * Link previews (O-20, docs/SHARING.md): every page a link can point at (the games page and every live game) carries the
 * Open Graph and Twitter card tags tools/share.cjs writes (the full set, nothing left to a network's fallback), and names
 * a 2x image (2400x1260 JPEG, 1.91:1) that exists, is sharp on a high-density screen, is small enough for every network
 * to fetch (WhatsApp skips images over about 300 KB) and is the size its tags say. docs/SHARING.md "Never again".
 * `node tests/test-share.js` */
"use strict";
const fs = require("fs"), path = require("path");
let pass = 0, fail = 0;
function t(n, f) { try { f(); pass++; } catch (e) { fail++; console.log("FAIL", n, "\n  ", e.message); } }
function ok(c, m) { if (!c) throw new Error(m || "assertion failed"); }
const ROOT = path.join(__dirname, ".."), S = require("../tools/share.cjs");
const pages = S.pages(), html = p => fs.readFileSync(path.join(ROOT, p.file), "utf8");
const meta = (h, k) => { const m = h.match(new RegExp('<meta (?:property|name)="' + k.replace(/:/g, ":") + '" content="([^"]*)">')); return m ? m[1] : null; };
// a JPEG's pixel size, from its start-of-frame marker
function jpeg(f) {
  const b = fs.readFileSync(f); ok(b[0] === 0xff && b[1] === 0xd8, f + " is not a JPEG");
  for (let i = 2; i < b.length - 9;) {
    if (b[i] !== 0xff) { i++; continue; }
    const m = b[i + 1], len = b.readUInt16BE(i + 2);
    if (m >= 0xc0 && m <= 0xcf && m !== 0xc4 && m !== 0xc8 && m !== 0xcc) return { h: b.readUInt16BE(i + 5), w: b.readUInt16BE(i + 7), kb: b.length / 1024 };
    i += 2 + len;
  }
  throw new Error(f + ": no frame header");
}

t("the games page and every live game are covered", () => ok(pages.length === 11 && pages[0].id === "home", String(pages.length)));

t("every page's tags are what tools/share.cjs writes (run it after a name, blurb or description changes)", () => {
  const stale = S.write(true); ok(stale.length === 0, "stale: " + stale.join(", "));
});

t("each page has the large-image card on X and a full Open Graph set", () => {
  for (const p of pages) {
    const h = html(p);
    for (const k of ["og:type", "og:site_name", "og:title", "og:description", "og:url", "og:image", "og:image:type", "og:image:width",
                     "og:image:height", "og:image:alt", "twitter:card", "twitter:title", "twitter:description", "twitter:image",
                     "twitter:image:alt"]) ok(meta(h, k), p.file + " lacks " + k);
    ok(meta(h, "twitter:title") === meta(h, "og:title") && meta(h, "twitter:description") === meta(h, "og:description") && meta(h, "twitter:image") === meta(h, "og:image"), p.file + ": X's tags match the og: tags");
    ok(meta(h, "og:image:type") === S.IMG.type && +meta(h, "og:image:width") === S.IMG.w && +meta(h, "og:image:height") === S.IMG.h, p.file + ": the image's stated type and size");
    ok(meta(h, "twitter:card") === "summary_large_image", p.file + " card");
    ok(meta(h, "og:url") === p.url, p.file + " url");
    ok(meta(h, "og:image") === S.SITE + "og/" + p.id + S.IMG.ext, p.file + " image url");
    ok(/^https:\/\//.test(meta(h, "og:image")), p.file + ": networks need an absolute https image URL");
  }
});

t("titles fit a card without cutting (70 characters at most); the description leads with the reassurance", () => {
  for (const p of pages) {
    const h = html(p), ti = meta(h, "og:title");
    ok(ti.length <= 70, p.file + " title " + ti.length + ": " + ti);
    const d = meta(h, "og:description");
    ok(d.startsWith(S.FREE + " ") && d.length >= 60 && d.length <= 130, p.file + " description opens with " + S.FREE + " and stays short (about two lines in WhatsApp) (" + d.length + "): " + d);
    ok(!d.toLowerCase().includes(ti.split(" · ")[0].split(": ")[1] || "\u0000"), p.file + " description repeats the title");
    ok(/ · Numberics$|^Numberics: /.test(ti), p.file + " title names Numberics: " + ti);
  }
});

t("every preview image is sharp: 2x (2400x1260, 1.91:1), JPEG, under 300 KB, and no stale 1x PNG left", () => {
  for (const p of pages) {
    const f = path.join(ROOT, "og", p.id + S.IMG.ext); ok(fs.existsSync(f), "missing og/" + p.id + S.IMG.ext + " (node tools/og.cjs)");
    const i = jpeg(f); ok(i.w === S.IMG.w && i.h === S.IMG.h, p.id + " is " + i.w + "x" + i.h + ", not " + S.IMG.w + "x" + S.IMG.h);
    ok(i.w >= 2400, p.id + ": 1x is soft once LinkedIn and X rescale it"); ok(i.kb < 300, p.id + " is " + i.kb.toFixed(0) + " KB");
  }
  ok(!fs.readdirSync(path.join(ROOT, "og")).some(f => /\.png$/.test(f)), "an old PNG is still in og/");
});

t("the images are current: drawn by today's tools/og.cjs from today's names, blurbs and styles (else: node tools/og.cjs)", () => {
  const f = path.join(ROOT, "og", "STAMP"); ok(fs.existsSync(f), "no og/STAMP");
  ok(fs.readFileSync(f, "utf8").trim() === require("../tools/og.cjs").stamp(), "og/ is stale: run NODE_PATH=$(npm root -g) node tools/og.cjs");
});

t("share copy says what you do, not what the menus say (panel round 3: no level or mode labels, no second line)", () => {
  const C = S.COPY;
  for (const id of Object.keys(C).filter(k => k !== "_about")) {
    const c = C[id], all = [c.headline, c.line, c.title, c.description].join(" | ");
    // the menus' labels (levels, Seven's Classic and Blitz modes, Six's Climb, "Daily Six" as a name); "classic 9 by 9" is a word
    ok(!/\b(Easy|Medium|Hard|Blitz|Climb)\b|\bClassic(,| and| mode)|\bDaily [A-Z]/.test(all), id + " uses a menu label: " + all);
    ok(c.line === "", id + ": no second line on the image (unreadable at phone size, REVIEW_SHARE3*)");
    ok(c.headline.length >= 10 && c.headline.length <= 56, id + " headline fits two lines: " + c.headline);
  }
});

t("no em-dashes and no tool trailer in the share tags", () => {
  for (const p of pages) { const b = html(p).match(/<!-- share -->[\s\S]*?<!-- \/share -->/)[0]; ok(!/\u2014/.test(b) && !/claude|anthropic/i.test(b), p.file); }
});

console.log(pass + " passed, " + fail + " failed");
process.exit(fail ? 1 : 0);
