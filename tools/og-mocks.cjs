/* SPDX-License-Identifier: Apache-2.0 | Copyright 2026 alvations (Melon Lab)
 * Review aids for link previews (O-20, docs/SHARING.md): draws each page's preview the way the networks show it on a
 * phone (X with its domain label over the bottom-left, LinkedIn and iMessage with only the title, WhatsApp large and
 * small (centre crop), Slack), plus one contact sheet of every card. The panel reviews these, never the raw image alone
 * (round 1 found the X label and the WhatsApp crop only this way). Approximate layouts, light feeds.
 * Run: NODE_PATH=$(npm root -g) node tools/og-mocks.cjs <out-dir> [og-dir]   (og-dir defaults to og/) */
"use strict";
const { chromium } = require("playwright");
const fs = require("fs"), path = require("path");
const root = path.join(__dirname, ".."), S = require("./share.cjs");
const out = process.argv[2], dir = process.argv[3] || path.join(root, "og");
if (!out) { console.log("usage: node tools/og-mocks.cjs <out-dir> [og-dir]"); process.exit(2); }
const meta = (h, k) => ((h.match(new RegExp('<meta (?:property|name)="' + k + '" content="([^"]*)">')) || [])[1] || "").replace(/&quot;/g, '"').replace(/&amp;/g, "&");
const img = id => { const f = ["jpg", "png"].map(e => path.join(dir, id + "." + e)).find(f => fs.existsSync(f));
  return "data:image/" + (f.endsWith(".png") ? "png" : "jpeg") + ";base64," + fs.readFileSync(f).toString("base64"); };
const CSS = `body{margin:0;background:#e9e9ee;font-family:system-ui,sans-serif;display:flex;gap:18px;padding:18px;flex-wrap:wrap;width:1180px}
.c{width:360px;background:#fff;border-radius:14px;padding:12px;box-sizing:border-box;color:#0f1419;font-size:14px}.c h4{margin:0 0 8px;font-size:12px;color:#888;text-transform:uppercase;letter-spacing:.05em}
img.w{width:100%;display:block}.x{position:relative;border-radius:14px;overflow:hidden;border:1px solid #cfd9de}.x span{position:absolute;left:10px;bottom:10px;background:rgba(0,0,0,.77);color:#fff;font-size:12px;padding:1px 5px;border-radius:4px}
.li{border:1px solid #ddd}.li div{padding:8px 10px;background:#eef3f8}.li b{display:block;font-size:14px;line-height:1.3}.li small{color:#666}
.wa{background:#d9fdd3;border-radius:8px;padding:4px}.wa .in{background:#cfe9c7;border-radius:6px;overflow:hidden}.wa .in div{padding:6px 8px}.wa b{display:block;font-size:13px}.wa p{margin:2px 0;font-size:12px;color:#444;display:-webkit-box;-webkit-line-clamp:2;-webkit-box-orient:vertical;overflow:hidden}
.wa2{display:flex;gap:8px;background:#cfe9c7;border-radius:6px;overflow:hidden}.wa2 i{flex:none;width:84px;height:84px;background-size:cover;background-position:center}.wa2 div{padding:6px 4px 6px 0}
.im{border-radius:16px;overflow:hidden;background:#e5e5ea}.im div{padding:8px 12px}.im b{display:block;font-size:13px}.im small{color:#777}
.sl{border-left:4px solid #ddd;padding-left:10px}.sl small{color:#555;font-weight:700}.sl a{display:block;color:#1264a3;font-weight:700;margin:2px 0}.sl p{margin:0 0 6px;color:#333}.sl img{width:300px;border-radius:6px}`;
(async () => {
  fs.mkdirSync(out, { recursive: true });
  const b = await chromium.launch(), host = "alvations.github.io", ids = S.pages().map(p => p.id);
  for (const p of S.pages()) {
    const h = fs.readFileSync(path.join(root, p.file), "utf8"), t = meta(h, "og:title"), d = meta(h, "og:description"), src = img(p.id);
    const html = `<style>${CSS}</style>
<div class="c"><h4>X (phone)</h4><div class="x"><img class="w" src="${src}"><span>${host}</span></div><small style="color:#536471">From ${host}</small></div>
<div class="c"><h4>LinkedIn</h4><div class="li"><img class="w" src="${src}"><div><b>${t}</b><small>${host}</small></div></div></div>
<div class="c"><h4>WhatsApp (large)</h4><div class="wa"><div class="in"><img class="w" src="${src}"><div><b>${t}</b><p>${d}</p><small>${host}</small></div></div></div></div>
<div class="c"><h4>WhatsApp / Telegram (small, centre crop)</h4><div class="wa2"><i style="background-image:url(${src})"></i><div><b style="font-size:13px">${t}</b><p style="font-size:12px;margin:2px 0;color:#444">${d.slice(0, 80)}...</p></div></div></div>
<div class="c"><h4>iMessage</h4><div class="im"><img class="w" src="${src}"><div><b>${t}</b><small>${host}</small></div></div></div>
<div class="c"><h4>Slack / Discord</h4><div class="sl"><small>Numberics</small><a>${t}</a><p>${d.slice(0, 140)}</p><img src="${src}"></div></div>`;
    const pg = await (await b.newContext({ viewport: { width: 1216, height: 900 }, deviceScaleFactor: 1 })).newPage();
    await pg.setContent(html); await pg.screenshot({ path: path.join(out, "mock-" + p.id + ".png"), fullPage: true });
  }
  const pg = await (await b.newContext({ viewport: { width: 1240, height: 400 } })).newPage();
  await pg.setContent('<body style="margin:0;background:#888;display:grid;grid-template-columns:repeat(3,400px);gap:10px;padding:10px">' +
    ids.map(i => '<img style="width:400px" src="' + img(i) + '">').join("") + "</body>");
  await pg.screenshot({ path: path.join(out, "sheet.png"), fullPage: true });
  await b.close(); console.log("wrote " + (ids.length + 1) + " files to " + out);
})().catch(e => { console.log(e); process.exit(1); });
