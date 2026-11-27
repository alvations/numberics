/* SPDX-License-Identifier: Apache-2.0 | Copyright 2026 alvations (Melon Lab)
 * Browser checks for the round-6 shared fixes (docs/reviews/TRIAGE6.md): S3 Settings targets (switch rows, sliders and
 * Music style buttons at least 44 px; a tap on a setting's words toggles it; "Auto" on one line); S6 one toast place
 * that covers none of the page's rows (board, level row, power-ups, labels, hint) in every game and on the games page;
 * S7 the Trophies sheet keeps its title and Close pinned, opens on the game's own section, four digits fit the badge;
 * S8 the mute toggle reads "Mute, pressed"; S18 the Settings rows never move when "Now playing" appears (the cause of
 * the flaky "Theme Device follows the device" in shared-settings).
 * Run: NODE_PATH=$(npm root -g) node tests/emu/run.cjs shared-r6 */
"use strict";
const fs = require("fs"), path = require("path");
module.exports = async function ({ browser, url, ck, shot }) {
  const games = JSON.parse(fs.readFileSync(path.join(__dirname, "..", "..", "games.json"), "utf8")).filter(g => g.status === "live");
  const HOWTO = JSON.stringify({ v: 1, games: {}, howto: Object.fromEntries(games.map(g => [g.id, true]).concat([["endless", true]])), daily: {} });
  const SEEN = h => { try { if (!localStorage.getItem("numberics_progress_v1")) localStorage.setItem("numberics_progress_v1", h); } catch (e) { /* blocked */ } };
  const closeSheets = p => p.evaluate(() => new Promise(r => requestAnimationFrame(() => requestAnimationFrame(() => {
    if (window.NumbericsUI && NumbericsUI.open()) NumbericsUI.close(); r(); }))));
  const MINI = { viewport: { width: 375, height: 629 }, deviceScaleFactor: 2, hasTouch: true, isMobile: true };
  const newCtx = async (o, pre) => { const c = await browser.newContext(o); await c.addInitScript(SEEN, HOWTO);
    if (pre) await c.addInitScript(s => { try { localStorage.setItem("numberics_settings_v1", s); } catch (e) { /* blocked */ } }, JSON.stringify(pre)); return c; };

  // ---- S3: Settings targets, on the iPhone 13 Mini, normal and Larger text ----
  for (const text of ["normal", "large"]) {
    const ctx = await newCtx(MINI, { v: 1, text }), p = await ctx.newPage(), errs = []; p.on("pageerror", e => errs.push(e.message));
    await p.goto(url + "seven/"); await closeSheets(p);
    await p.tap('#topbar [data-open="settings"]'); await p.waitForSelector("#sh-settings:not([hidden])"); await p.waitForTimeout(300);
    const m = await p.evaluate(() => {
      const q = s => [...document.querySelectorAll("#sh-settings " + s)].filter(e => e.offsetParent !== null);
      const sty = q('[data-seg="musicStyle"]').map(b => Math.round(b.getBoundingClientRect().height));
      const swh = q("[data-sw], [data-seg=motion], [data-seg=theme]").map(b => Math.round(b.getBoundingClientRect().height));
      const vol = q("input.vol").map(i => Math.round(i.getBoundingClientRect().height));
      // a switch's target: every point 22 px above and below its centre lands on its row, which toggles it
      const sw = q("[data-sw]").map(b => { b.scrollIntoView({ block: "center" }); const r = b.getBoundingClientRect(), x = r.left + r.width / 2, y = r.top + r.height / 2, row = b.closest("[data-row]");
        return [y - 21, y + 21].every(v => { const e = document.elementFromPoint(x, v); return !!(e && row && row.contains(e)); }); });
      const auto = q('[data-seg="musicStyle"][data-v="auto"]')[0], rg = document.createRange(); rg.selectNodeContents(auto);
      return { sty, swh, vol, sw, autoLines: new Set([...rg.getClientRects()].map(r => Math.round(r.top))).size, autoText: auto.textContent };
    });
    ck("S3 " + text + ": the Music style buttons are at least 44 px tall", m.sty.length === 8 && m.sty.every(h => h >= 44), JSON.stringify(m.sty));
    ck("S3 " + text + ": the switches and the Motion and Theme buttons are at least 44 px tall", m.swh.length >= 4 && m.swh.every(h => h >= 44), JSON.stringify(m.swh));
    ck("S3 " + text + ": the volume sliders are at least 44 px tall", m.vol.length === 2 && m.vol.every(h => h >= 44), JSON.stringify(m.vol));
    ck("S3 " + text + ": every switch is a 44 px target (its row, 22 px either side of its centre)", m.sw.length >= 4 && m.sw.every(Boolean), JSON.stringify(m.sw));
    ck("S3 " + text + ": the Auto style fits one line", m.autoLines === 1, JSON.stringify(m));
    // a tap on a setting's words toggles it (Larger text: the person who needs it most)
    const words = f => '#sh-settings .set:has(> [data-sw="' + f + '"]) .lbl b';
    const tapWords = async f => { await p.locator(words(f)).scrollIntoViewIfNeeded(); await p.tap(words(f)); };
    const on = f => p.evaluate(f => document.querySelector('#sh-settings [data-sw="' + f + '"]').getAttribute("aria-checked"), f);
    const c0 = await on("contrast"); await tapWords("contrast");
    ck("S3 " + text + ": tapping the words 'High contrast' toggles it", (await on("contrast")) !== c0 && await p.evaluate(() => document.documentElement.dataset.contrast === "high"));
    await tapWords("contrast"); ck("S3 " + text + ": and a second tap turns it back", (await on("contrast")) === c0);
    const t0 = await on("text"); await tapWords("text");
    ck("S3 " + text + ": tapping the words 'Larger text' toggles it", (await on("text")) !== t0);
    await p.tap('#sh-settings [data-sw="sound"]');
    ck("S3 " + text + ": the switch itself still toggles once (no double toggle from its row)", (await on("sound")) === "false" && await p.evaluate(() => NumbericsSettings.get().sound === false));
    if (text === "normal") await shot(p, "settings-mini");
    ck("S3 " + text + ": no page errors", !errs.length, errs.join(" | "));
    await ctx.close();
  }

  // ---- S18: the rows below the Music style never move when "Now playing" appears (the music starts on the tap) ----
  {
    const ctx = await newCtx({ viewport: { width: 375, height: 812 } }, { v: 1, theme: "light", text: "large", contrast: "high", motion: "reduced", sound: false, haptics: false, volume: 0.75 });
    const p = await ctx.newPage(); await p.goto(url + "fibonacci/"); await closeSheets(p);
    await p.click('#topbar [data-open="settings"]');
    const ys = await p.evaluate(() => new Promise(res => { const out = [], t0 = performance.now();
      const iv = setInterval(() => { const b = document.querySelector('#sh-settings [data-seg="theme"][data-v="auto"]'), n = document.querySelector("#sh-settings [data-mnow]");
        out.push([Math.round(b.getBoundingClientRect().top), n.textContent]); if (performance.now() - t0 > 1200) { clearInterval(iv); res(out); } }, 15); }));
    const played = ys.some(y => /Now playing/.test(y[1]));
    ck("S18: the Theme row stays put while 'Now playing' appears", played && new Set(ys.map(y => y[0])).size === 1, JSON.stringify(ys.filter((y, i) => !i || y[0] !== ys[i - 1][0] || y[1] !== ys[i - 1][1])));
    await ctx.close();
    // the shared-settings sequence, at once after the tap that starts the music, five times
    let ok = 0; const bad = [];
    for (let i = 0; i < 5; i++) {
      const c = await newCtx({ viewport: { width: 375, height: 812 } }, { v: 1, theme: "light", text: "large", contrast: "high", motion: "reduced", sound: false, haptics: false, volume: 0.75 });
      const q = await c.newPage(); await q.goto(url + "fibonacci/"); await closeSheets(q);
      await q.click('#topbar [data-open="settings"]'); await q.waitForSelector("#sh-settings:not([hidden])");
      await q.emulateMedia({ colorScheme: "dark" });
      await q.click('#sh-settings [data-seg="theme"][data-v="auto"]');
      const d = await q.evaluate(() => ({ theme: document.documentElement.dataset.theme, motion: NumbericsSettings.get().motion, set: NumbericsSettings.get().theme }));
      if (d.theme === "dark" && d.set === "auto" && d.motion === "reduced") ok++; else bad.push(d);
      await c.close();
    }
    ck("S18: Theme Device right after the tap that starts the music lands on Device (5 of 5)", ok === 5, JSON.stringify(bad));
  }

  // ---- S6: one toast place, in every game and on the games page, at three sizes ----
  for (const vp of [{ width: 375, height: 629 }, { width: 320, height: 568 }, { width: 1280, height: 800 }]) {
    const mob = vp.width < 900, ctx = await newCtx({ viewport: vp, hasTouch: mob, isMobile: mob });
    for (const g of [{ id: "home", path: "" }].concat(games)) {
      const p = await ctx.newPage(); await p.goto(url + g.path); await closeSheets(p);
      await p.evaluate(() => NumbericsKit.toast("Earned a Swap: trade two neighbouring tiles.")); await p.waitForTimeout(150);
      const r = await p.evaluate(() => {
        const t = document.getElementById("toast"), a = t.getBoundingClientRect(), hits = [];
        for (const k of document.getElementById("app").children) {
          if (k === t || k.offsetParent === null) continue;
          const b = k.getBoundingClientRect(); if (b.height && a.top < b.bottom && a.bottom > b.top && a.left < b.right && a.right > b.left) hits.push(k.id || k.className || k.tagName);
        }
        const tb = document.getElementById("topbar").getBoundingClientRect();
        return { on: t.classList.contains("on"), hits, top: Math.round(a.top), bottom: Math.round(a.bottom), tb: [Math.round(tb.top), Math.round(tb.bottom)] };
      });
      ck("S6 " + vp.width + " " + g.id + ": the toast sits over the top bar and covers no row of the page", r.on && !r.hits.length && r.top >= 0 && r.top < r.tb[1] && r.bottom > r.tb[0], JSON.stringify(r));
      if (vp.width === 375 && (g.id === "six" || g.id === "sudoku")) await shot(p, "toast-" + g.id);
      await p.close();
    }
    await ctx.close();
  }
  // scrolled so the top bar is gone: the toast keeps off the board
  {
    const ctx = await newCtx({ viewport: { width: 375, height: 629 }, hasTouch: true, isMobile: true }), p = await ctx.newPage();
    await p.goto(url + "sudoku/"); await closeSheets(p);
    await p.evaluate(() => window.scrollTo(0, document.getElementById("pad").getBoundingClientRect().top + scrollY - 300)); await p.waitForTimeout(100);
    await p.evaluate(() => NumbericsKit.toast("Box notes filled")); await p.waitForTimeout(150);
    const r = await p.evaluate(() => { const a = document.getElementById("toast").getBoundingClientRect(), b = document.getElementById("board").getBoundingClientRect();
      return { on: document.getElementById("toast").classList.contains("on"), clear: a.bottom <= b.top || a.top >= b.bottom, a: [a.top, a.bottom], b: [b.top, b.bottom] }; });
    ck("S6: scrolled past the top bar, the toast still clears the board", r.on && r.clear, JSON.stringify(r));
    await ctx.close();
  }

  // ---- S7: the Trophies sheet ----
  {
    const ctx = await newCtx(MINI), p = await ctx.newPage(), errs = []; p.on("pageerror", e => errs.push(e.message));
    await p.goto(url + "seven/"); await closeSheets(p);
    await p.tap('#topbar [data-open="trophies"]'); await p.waitForSelector("#sh-trophies:not([hidden])"); await p.waitForTimeout(400);
    const at = await p.evaluate(() => { const sh = document.querySelector("#sh-trophies .sheet"), hd = sh.querySelector(".sh-head").getBoundingClientRect();
      const sec = sh.querySelector('.tro-game[data-game="seven"]').getBoundingClientRect();
      return { scrolled: sh.scrollTop > 0, gap: Math.round(sec.top - hd.bottom), head: Math.round(hd.top - sh.getBoundingClientRect().top) }; });
    ck("S7: opened from Seven, the sheet starts at Seven's trophies, just under the title", at.scrolled && at.gap >= 0 && at.gap <= 24, JSON.stringify(at));
    await shot(p, "trophies-seven");
    await p.evaluate(() => { const sh = document.querySelector("#sh-trophies .sheet"); sh.scrollTop = sh.scrollHeight; }); await p.waitForTimeout(100);
    const pin = await p.evaluate(() => { const sh = document.querySelector("#sh-trophies .sheet"), s = sh.getBoundingClientRect(), x = sh.querySelector(".sh-x").getBoundingClientRect(),
      h = sh.querySelector("h2").getBoundingClientRect(), e = document.elementFromPoint(x.left + x.width / 2, x.top + x.height / 2);
      return { title: h.top >= s.top - 1 && h.bottom <= s.bottom, x: !!(e && e.closest(".sh-x")), bottom: sh.scrollTop + sh.clientHeight >= sh.scrollHeight - 2 }; });
    ck("S7: scrolled to the end, the title and Close stay on screen and Close is on top", pin.bottom && pin.title && pin.x, JSON.stringify(pin));
    await p.tap("#sh-trophies .sh-x"); ck("S7: and Close closes it", !(await p.isVisible("#sh-trophies")));
    // four digits sit inside the badge's outline (its inner edge: the shape less the stroke)
    await p.tap('#topbar [data-open="trophies"]'); await p.waitForTimeout(300);
    const fit = await p.evaluate(() => [...document.querySelectorAll("#sh-trophies .tr svg")].filter(s => { const t = s.querySelector("text"); return t && t.textContent.length >= 4; }).map(s => {
      const sh = s.querySelector("rect, circle"), r = sh.getBoundingClientRect(), t = s.querySelector("text").getBoundingClientRect(), k = r.width / 17;
      const sw = parseFloat(getComputedStyle(sh).strokeWidth) * k / 2;
      return { id: s.closest(".tr").dataset.trophy, inside: t.left >= r.left + sw && t.right <= r.right - sw, t: [t.left, t.right].map(Math.round), r: [r.left + sw, r.right - sw].map(Math.round) }; }));
    ck("S7: four-digit badges (4096, 2048) sit inside their outline", fit.length >= 2 && fit.every(f => f.inside), JSON.stringify(fit));
    await p.tap("#sh-trophies .sh-x");
    ck("S7: no page errors", !errs.length, errs.join(" | "));
    await ctx.close();
    // from the games page the sheet starts at the top (the count first)
    const c2 = await newCtx(MINI), q = await c2.newPage(); await q.goto(url); await closeSheets(q);
    await q.tap('#topbar [data-open="trophies"]'); await q.waitForTimeout(300);
    ck("S7: from the games page it opens at the top", await q.evaluate(() => document.querySelector("#sh-trophies .sheet").scrollTop === 0));
    await c2.close();
  }

  // ---- S8: the mute toggle's name is one word and its state is aria-pressed ----
  {
    const ctx = await newCtx({ viewport: { width: 390, height: 844 } }), p = await ctx.newPage(); await p.goto(url + "two/"); await closeSheets(p);
    const st = () => p.evaluate(() => { const b = document.querySelector("#topbar .tb-mute"); return { name: b.getAttribute("aria-label"), pressed: b.getAttribute("aria-pressed"), title: b.title }; });
    const a = await st(); await p.click("#topbar .tb-mute"); const b = await st(); await p.click("#topbar .tb-mute"); const c = await st();
    ck("S8: the mute button is a toggle named 'Mute': not pressed, pressed, not pressed", a.name === "Mute" && b.name === "Mute" && c.name === "Mute" &&
      a.pressed === "false" && b.pressed === "true" && c.pressed === "false" && /off/.test(b.title) && /on/.test(a.title), JSON.stringify([a, b, c]));
    await ctx.close();
  }
};
