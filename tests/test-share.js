/* SPDX-License-Identifier: Apache-2.0 | Copyright 2026 alvations (Melon Lab)
 * Link previews (O-20, docs/SHARING.md): every page a link can point at (the games page and every live game) carries the
 * Open Graph and Twitter card tags tools/share.cjs writes, and names a 1200x630 PNG that exists, is small enough for
 * every network to fetch (WhatsApp skips images over about 300 KB) and is the size its tags say.
 * `node tests/test-share.js` */
"use strict";
const fs = require("fs"), path = require("path");
let pass = 0, fail = 0;
function t(n, f) { try { f(); pass++; } catch (e) { fail++; console.log("FAIL", n, "\n  ", e.message); } }
function ok(c, m) { if (!c) throw new Error(m || "assertion failed"); }
const ROOT = path.join(__dirname, ".."), S = require("../tools/share.cjs");
const pages = S.pages(), html = p => fs.readFileSync(path.join(ROOT, p.file), "utf8");
const meta = (h, k) => { const m = h.match(new RegExp('<meta (?:property|name)="' + k.replace(/:/g, ":") + '" content="([^"]*)">')); return m ? m[1] : null; };
function png(f) { const b = fs.readFileSync(f); ok(b.slice(1, 4).toString() === "PNG", f + " is not a PNG"); return { w: b.readUInt32BE(16), h: b.readUInt32BE(20), kb: b.length / 1024 }; }

t("the games page and every live game are covered", () => ok(pages.length === 11 && pages[0].id === "home", String(pages.length)));

t("every page's tags are what tools/share.cjs writes (run it after a name, blurb or description changes)", () => {
  const stale = S.write(true); ok(stale.length === 0, "stale: " + stale.join(", "));
});

t("each page has the large-image card on X and a full Open Graph set", () => {
  for (const p of pages) {
    const h = html(p);
    for (const k of ["og:title", "og:description", "og:url", "og:image", "og:image:alt",
                     "twitter:card", "twitter:image:alt"]) ok(meta(h, k), p.file + " lacks " + k);
    ok(meta(h, "twitter:card") === "summary_large_image", p.file + " card");
    ok(meta(h, "og:url") === p.url, p.file + " url");
    ok(meta(h, "og:image") === S.SITE + "og/" + p.id + ".png", p.file + " image url");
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

t("the share block stays small: every page pays for it (Four sits at its 250 KB budget)", () => {
  for (const p of pages) { const b = html(p).match(/<!-- share -->[\s\S]*?<!-- \/share -->/)[0]; ok(Buffer.byteLength(b) <= 760, p.file + " share block " + Buffer.byteLength(b) + " bytes"); }
});

t("every preview image is a 1200x630 PNG under 300 KB", () => {
  for (const p of pages) {
    const f = path.join(ROOT, "og", p.id + ".png"); ok(fs.existsSync(f), "missing og/" + p.id + ".png (node tools/og.cjs)");
    const i = png(f); ok(i.w === 1200 && i.h === 630, p.id + " is " + i.w + "x" + i.h); ok(i.kb < 300, p.id + " is " + i.kb.toFixed(0) + " KB");
  }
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
  for (const p of pages) { const b = html(p).match(/<!-- share -->[\s\S]*?<!-- \/share -->/)[0]; ok(!/—/.test(b) && !/claude|anthropic/i.test(b), p.file); }
});

console.log(pass + " passed, " + fail + " failed");
process.exit(fail ? 1 : 0);
