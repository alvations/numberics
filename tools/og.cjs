/* SPDX-License-Identifier: Apache-2.0 | Copyright 2026 alvations (Melon Lab)
 * Link previews (O-20): the 1200x630 image every page shares on X, LinkedIn, WhatsApp, iMessage, Slack and the rest.
 * og/home.png for the games page, og/<id>.png for every live game in games.json. Each game's card shows its REAL board
 * (the page's window.__demo() state, as tools/shots.cjs uses), in the Dark identity of the README shots, beside its
 * name and blurb from games.json; the games page's card shows the family mark and every game's card art (nav.js).
 * Run: NODE_PATH=$(npm root -g) node tools/og.cjs [id ...]   (the games page's id is "home")
 * Regenerate after a visible change to a board, a name or a blurb; tests/test-share.js checks every page names its image
 * and every image is 1200x630. The page tags themselves are in each index.html (docs/SHARING.md). */
"use strict";
const http = require("http"), fs = require("fs"), path = require("path");
const root = path.join(__dirname, ".."), out = process.env.OG_OUT || path.join(root, "og");
const crypto = require("crypto");
const types = { ".html": "text/html", ".js": "text/javascript", ".css": "text/css", ".json": "application/json", ".png": "image/png" };
const srv = http.createServer((q, r) => {
  let f = path.join(root, decodeURIComponent(q.url.split("?")[0]));
  if (fs.existsSync(f) && fs.statSync(f).isDirectory()) f = path.join(f, "index.html");
  if (!f.startsWith(root) || !fs.existsSync(f)) { r.writeHead(404); return r.end(); }
  r.writeHead(200, { "content-type": types[path.extname(f)] || "application/octet-stream" }); r.end(fs.readFileSync(f));
});
const W = 1200, H = 630;
// drawn at 2x (2400x1260): LinkedIn, Facebook and X scale and recompress what they fetch, and a 1x card looked soft in
// LinkedIn's Post Inspector (owner, 28 Nov). JPEG keeps a 2x card under WhatsApp's ~300 KB limit (a 2x PNG is not).
const SCALE = +(process.env.OG_SCALE || 2), FMT = process.env.OG_FMT || "jpeg", Q = +(process.env.OG_Q || 92), EXT = FMT === "png" ? ".png" : ".jpg";
const esc = s => String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
// the words on every card: tools/share-copy.json (the headline per page; its "line" stays "" on purpose: panel round 3
// dropped the second line, unreadable at phone size, and tests/test-share.js keeps it empty), owned by the panel
// marketers (REVIEW_MARKETING*, REVIEW_SOCIAL*). OG_COPY=<file.json> overlays a variant for the panel (with OG_OUT).
const COPY = JSON.parse(fs.readFileSync(path.join(root, "tools", "share-copy.json"), "utf8"));
if (process.env.OG_COPY) { const v = JSON.parse(fs.readFileSync(process.env.OG_COPY, "utf8")); for (const k in v) COPY[k] = Object.assign({}, COPY[k], v[k]); }
// Panel round 1 (docs/reviews/REVIEW_SHARE1*, 4 of 4 for B): no "Free · no ads" line and no URL in the image (about 7 px
// on a phone, and X lays its domain label over the bottom-left corner, which every card now keeps empty); the
// reassurance is in the text under the image (og:description, tools/share.cjs).
// A board made for the preview, where the game's own __demo() undersells it (panel R1: Two's demo tops out at 128,
// under "past 2048"). Levels: n is 2^n. Reachable boards only, shown as the game draws them.
const PREP = {
  two: () => { const s = JSON.parse(JSON.stringify(window.__numberics.state));
    s.grid = [12, 11, 10, 9, 5, 6, 7, 8, 4, 3, 2, 1, 1, 0, 2, 0]; s.top = 12; s.score = 94208; s.over = false; s.prev = null;
    window.__numberics.state = s; },
  // Six: the challenge as a stranger first meets it, "8 8 8, make 6" with every sign slot empty (round 2: the demo's
  // half-made line worked out to 3, not 6)
  six: () => { const s = JSON.parse(JSON.stringify(window.__six.state));
    s.cur = { g: s.cur.g.map(() => ""), u: s.cur.u.map(() => 0), b: [] }; s.done = false; window.__six.state = s; },
};
// Six: the line and its bracket, not the working, the "= 3" and the buttons under them (panel R1, craft); hidden for the
// shot only, so the board keeps its own edge
const HIDE = { six: "#expr, #val, #board .tools" };
// what the images are drawn from: a change to any of these makes tests/test-share.js ask for `node tools/og.cjs`
function stamp() {
  const h = crypto.createHash("sha256");
  const files = ["tools/og.cjs", "tools/share-copy.json", "games.json", "shared/theme.css", "shared/nav.js", "shared/ui.js"]
    .concat(JSON.parse(fs.readFileSync(path.join(root, "games.json"), "utf8")).filter(g => g.status === "live").flatMap(g => [g.path + "style.css", g.path + "game.js", g.path + "index.html"]));
  for (const f of files) { h.update(f + "\0"); h.update(fs.readFileSync(path.join(root, f))); }
  return h.digest("hex").slice(0, 16);
}

function page(base, body) {
  return `<!doctype html><html lang="en" data-theme="dark"><head><meta charset="utf-8">
<link rel="stylesheet" href="${base}shared/theme.css"><style>
html,body{ margin:0; width:${W}px; height:${H}px; overflow:hidden; }
body{ background:radial-gradient(900px 520px at 78% 40%, #262a3d 0%, var(--bg) 70%); color:var(--ink);
  font-family:system-ui,-apple-system,"Segoe UI",Roboto,sans-serif; position:relative; }
.brand{ display:flex; align-items:center; gap:14px; font-weight:800; font-size:30px; letter-spacing:-.01em; color:var(--ink); }
.brand svg{ width:46px; height:46px; }
.gold{ color:var(--accent); }
${body.css}
</style></head><body>${body.html}<div id="topbar" hidden></div>
<script src="${base}shared/kit.js"></script><script src="${base}shared/settings.js"></script><script src="${base}shared/ui.js"></script>
<script src="${base}shared/nav.js"></script>
<script>document.querySelectorAll(".mark").forEach(function (m) { var s = document.querySelector("#topbar svg"); if (s) m.innerHTML = s.outerHTML; });
document.querySelectorAll("[data-pv]").forEach(function (n) { n.innerHTML = NumbericsNav.preview(n.getAttribute("data-pv")); });</script>
</body></html>`;
}

function homeCard(games) {
  return {
    css: `
.l{ position:absolute; left:64px; top:40px; right:64px; }
h1{ margin:18px 0 0; font-size:96px; line-height:1; letter-spacing:-.035em; font-weight:850; color:var(--ink); white-space:nowrap; } /* the owner-approved card (V2, 28 Nov) */
.row{ position:absolute; left:48px; right:48px; top:218px; display:grid; grid-template-columns:repeat(5,1fr); gap:14px; }
.g{ background:var(--panel); border:1px solid var(--line); border-radius:20px; overflow:hidden; }
.g .pv{ height:96px; border-bottom:1px solid var(--line); }
.g .pv > *{ transform:scale(1.22); }
.g b{ display:block; padding:6px 0 8px; text-align:center; font-size:25px; font-weight:800; }`,
    html: `<div class="l"><div class="brand"><span class="mark"></span>Numberics</div>
<h1>${esc(COPY.home.headline.replace(/\.$/, ""))}<span class="gold">.</span></h1></div>
<div class="row">${games.map(g => `<div class="g"><div class="pv" data-pv="${g.id}"></div><b>${esc(g.name)}</b></div>`).join("")}</div>`,
  };
}

function gameCard(g, shot) {
  return {
    css: `
.l{ position:absolute; left:72px; top:64px; width:560px; }
h1{ margin:52px 0 0; color:var(--accent); font-size:124px; line-height:.95; letter-spacing:-.035em; font-weight:850; }
.blurb{ margin-top:24px; font-size:42px; line-height:1.18; font-weight:700; text-wrap:balance; }
.blurb span{ display:block; text-wrap:balance; }
.shot{ position:absolute; right:64px; top:50%; transform:translateY(-50%); width:470px; height:520px; display:grid; place-items:center; }
.shot img{ max-width:470px; max-height:520px; border-radius:26px; box-shadow:0 30px 70px rgba(0,0,0,.5), 0 0 0 1px var(--line); }`,
    html: `<div class="l"><div class="brand"><span class="mark"></span>Numberics</div>
<h1${g.name.length > 7 ? ' style="font-size:100px"' : ""}>${esc(g.name)}</h1><div class="blurb">${COPY[g.id].headline.split(/(?<=\.) /).map(t => `<span>${esc(t)}</span>`).join(" ")}</div></div>
<div class="shot"><img src="data:image/png;base64,${shot.toString("base64")}" alt=""></div>`,
  };
}

if (require.main !== module) { module.exports = { stamp }; return; }
(async () => {
  const { chromium } = require("playwright"); // only when drawing: tests load stamp() without a browser
  fs.mkdirSync(out, { recursive: true });
  await new Promise(r => srv.listen(0, "127.0.0.1", r));
  const base = "http://127.0.0.1:" + srv.address().port + "/", ids = process.argv.slice(2);
  const all = JSON.parse(fs.readFileSync(path.join(root, "games.json"), "utf8")).filter(g => g.status === "live");
  const b = await chromium.launch();
  let bad = 0;
  async function render(file, card) {
    const ctx = await b.newContext({ viewport: { width: W, height: H }, deviceScaleFactor: SCALE, colorScheme: "dark", reducedMotion: "reduce" });
    const p = await ctx.newPage(); const errs = []; p.on("pageerror", e => errs.push(e.message));
    await p.goto(base + "og/"); // any same-origin URL: the card is written in place so its styles and scripts load
    await p.setContent(page(base, card), { waitUntil: "load" });
    await p.waitForTimeout(250);
    await p.screenshot(FMT === "png" ? { path: file, type: "png" } : { path: file, type: "jpeg", quality: Q });
    if (errs.length) { bad++; console.log("ERR", path.basename(file), errs.join("|")); }
    console.log("wrote", path.relative(root, file), (fs.statSync(file).size / 1024).toFixed(0) + " KB");
    await ctx.close();
  }
  if (!ids.length || ids.includes("home")) await render(path.join(out, "home" + EXT), homeCard(all));
  for (const g of all.filter(g => !ids.length || ids.includes(g.id))) {
    // the real board, in its demo state, at 2x on a phone (the board the player sees first)
    const ctx = await b.newContext({ viewport: { width: 390, height: 844 }, deviceScaleFactor: 3, colorScheme: "dark", reducedMotion: "reduce" });
    const p = await ctx.newPage();
    await p.addInitScript(() => { try { localStorage.setItem("numberics_seen_howto", "1"); } catch (e) {} });
    await p.goto(base + g.path);
    await p.evaluate(() => { if (typeof window.__demo === "function") window.__demo(); document.querySelectorAll(".sheet,[role=dialog]").forEach(s => s.hidden = true); });
    if (PREP[g.id]) await p.evaluate(PREP[g.id]);
    await p.waitForTimeout(500);
    if (HIDE[g.id]) await p.addStyleTag({ content: HIDE[g.id] + "{ display:none !important; }" });
    await p.waitForTimeout(100);
    const shot = await p.locator("#board").screenshot({ type: "png" });
    await ctx.close();
    await render(path.join(out, g.id + EXT), gameCard(g, shot));
  }
  if (!ids.length && !process.env.OG_OUT && !bad) fs.writeFileSync(path.join(out, "STAMP"), stamp() + "\n"); // only a full run is current
  await b.close(); srv.close(); process.exit(bad ? 1 : 0);
})().catch(e => { console.log(e); srv.close(); process.exit(1); });
