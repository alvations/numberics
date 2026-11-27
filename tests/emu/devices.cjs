/* SPDX-License-Identifier: Apache-2.0 | Copyright 2026 alvations (Melon Lab)
 * The device matrix (O-14, O-15, O-16): every page (the games page and the ten games) on every phone, tablet and desktop
 * of the QA/QC matrix (docs/reviews/PERSONAS.md), and every phone again with Larger text. One browser, one context per
 * device. On each page, in its first frame AND in the later states a player reaches (TRIAGE6 S2: the round-5 gate
 * measured one frame and passed a page with no board):
 *   - a game page has a board; no sideways scroll;
 *   - the board and every control needed to play (the tier or mode row, the power-up tray, Nine's Take bar, Sudoku's
 *     tools and number pad, Fifteen's Numbers / Grid) are in view without scrolling (New game, How to play and More
 *     number games may sit below);
 *   - every visible tap target is at least 44 x 44 px;
 *   - no clipped text (a label wider than its box) and no overlapping blocks;
 *   - the hint line (and the room it keeps) is at most one line;
 *   - the board never moves (TRIAGE6 S1): tapping each power-up (an explanation or an arm), a move, a tip, Four's
 *     threat and aim lines, Five's Add line, Nine's levels and its picked tile all leave the board's top where it was;
 *   - the later states: each game's __demo(), a first move, every Nine level (3 to 9) with its widest stats, a picked
 *     Nine tile, Nine's match-won card (every trophy chip whole, TRIAGE6 S14), Four's threat and every aimed column;
 *   - the open sheets (Settings, Trophies, How to play): inside the screen, the title and Close in view, no sideways
 *     scroll, 44 px taps, no clipped text.
 * A separate pass checks High contrast (light and dark): the faintest text is at least 7:1 (TRIAGE6 S5).
 * Run: NODE_PATH=$(npm root -g) node tests/emu/run.cjs devices
 * DEVICES_PAGES / DEVICES_ONLY narrow a run (see below). DEVICES_JSON=<file> writes the measurements; DEVICES_SHOTS=<dir> saves a screenshot of every page on every device. */
"use strict";
const fs = require("fs"), path = require("path");
let devices; try { ({ devices } = require("playwright")); } catch (e) { devices = null; }

// the matrix: Playwright descriptors (viewport = the area the browser really shows), always run in Chromium
const PHONES = [["iPhone 13 Mini", "mini"], ["iPhone 17 Pro Max", "promax"], ["Pixel 4", "pixel4"], ["Pixel 10", "pixel10"],
  ["Pixel 8", "pixel8"], ["Pixel 10 Pro XL", "pixel10xl"]];
const MATRIX = [];
// every phone, then the same phone with Larger text (TRIAGE6 S2: Pixel 4 is the narrowest and failed only with it)
PHONES.forEach(([d, k]) => { MATRIX.push([d, k]); MATRIX.push([d, k + "-large", { text: "large" }]); });
MATRIX.push(["iPad Mini", "ipad"], ["iPad Mini landscape", "ipad-land"],
  [null, "desktop", null, { width: 1280, height: 800 }], [null, "desktop-hd", null, { width: 1920, height: 1080 }]);
// DEVICES_LARGE=1 also runs the tablets and desktops with Larger text (a deeper sweep)
if (process.env.DEVICES_LARGE) MATRIX.slice().forEach(m => { if (!m[2] && !PHONES.some(p => p[1] === m[1])) MATRIX.push([m[0], m[1] + "-large", { text: "large" }, m[3]]); });
// what must be in view to play each game (the board is always one)
const PLAY = {
  fibonacci: ["#diff", "#tray"], two: ["#diff", "#tray"], three: ["#diff", "#tray"], four: ["#levels", "#tray"],
  five: ["#levels", "#tray"], six: ["#modes", "#tray", "#board .tools"], seven: ["#modes", "#tray"],
  nine: ["#diff", "#tray", "#take", "#less", "#more"], fifteen: ["#diff", "#tray", ".views"],
  sudoku: ["#levels", "#tray", ".tools", "#pad"]
};
const SEEN = { v: 1, games: {}, howto: {}, daily: {} };
Object.keys(PLAY).forEach(id => { SEEN.howto[id] = true; });

// runs in the page: every check, plus the numbers for the tables
function measure([need, vw, page, refTop]) {
  const W = innerWidth, H = innerHeight, out = { W, H, fail: [] };
  // a mobile page wider than the screen zooms out (the layout viewport grows): that is sideways overflow too
  if (vw && W !== vw) out.fail.push("the page is wider than the screen: laid out at " + W + " px for a " + vw + " px screen");
  const vis = e => !!e && (e.offsetParent !== null || getComputedStyle(e).position === "fixed") && e.getClientRects().length > 0 &&
    !e.closest("[hidden], details:not([open]) > :not(summary), .scrim, .over");
  const R = e => e.getBoundingClientRect();
  const name = e => (e.id ? "#" + e.id : e.tagName.toLowerCase() + (e.className && typeof e.className === "string" ? "." + e.className.trim().split(/\s+/).join(".") : "")) +
    (e.textContent.trim() ? " \"" + e.textContent.trim().slice(0, 18) + "\"" : "");
  const de = document.documentElement;
  out.scrollW = de.scrollWidth;
  if (de.scrollWidth > W) out.fail.push("sideways scroll " + de.scrollWidth + " > " + W);
  // in view (a game page with no board fails: TRIAGE6 S2)
  const board = document.getElementById("board");
  if (page !== "home" && !board) out.fail.push("no #board on a game page");
  if (board) { const b = R(board); out.board = Math.round(b.width) + "x" + Math.round(b.height); out.boardTop = Math.round(b.top); out.boardBottom = Math.round(b.bottom); }
  if (board && refTop != null && Math.abs(R(board).top - refTop) > 0.5) out.fail.push("the board moved: top " + Math.round(R(board).top) + ", was " + Math.round(refTop));
  let bottom = 0;
  (board ? ["#board"].concat(need) : []).forEach(s => {
    const e = document.querySelector(s);
    if (!e || !vis(e)) { out.fail.push("missing " + s); return; }
    const r = R(e); bottom = Math.max(bottom, r.bottom);
    if (r.bottom > H + 0.5 || r.top < -0.5 || r.right > W + 0.5 || r.left < -0.5) out.fail.push(s + " out of view (bottom " + Math.round(r.bottom) + " of " + H + ")");
  });
  out.bottom = Math.round(bottom);
  // tap targets (a link inside running text is a text link, not a tap target)
  const taps = [...document.querySelectorAll("button, a[href], summary, input, select, [role=button]")].filter(e => vis(e) && !e.closest("p, li"));
  // Six's five-number line on a phone keeps its signs between the numbers with tiles narrower than square, never under
  // 26 px wide or 44 px tall (round 4, cold #25: six/game.js NARROW); those tiles are the one agreed exception
  // a target drawn smaller than 44 px may keep a 44 px hit box in a transparent pseudo-element (Six's gaps and, TRIAGE6
  // S3, its bracket bar): the hit box is what a finger meets
  const hitBox = e => { const r = R(e); let w = r.width, h = r.height;
    ["::before", "::after"].forEach(k => { const a = getComputedStyle(e, k);
      if (a.content !== "none" && a.position === "absolute") { w = Math.max(w, parseFloat(a.width) || 0); h = Math.max(h, parseFloat(a.height) || 0); } });
    return [w, h]; };
  const small = taps.filter(e => { const r = R(e); if (e.matches(".line.narrow .num") && r.width >= 26 && r.height >= 43.5) return false;
    const [w, h] = hitBox(e); return w < 43.5 || h < 43.5; });
  if (small.length) out.fail.push("small taps: " + small.slice(0, 6).map(e => name(e) + " " + Math.round(hitBox(e)[0]) + "x" + Math.round(hitBox(e)[1])).join(", "));
  // clipped text: a label wider (or taller) than its box
  const txt = [...document.querySelectorAll("#app button, #topbar a, #topbar button, .stat, .stat > span, .stat b, h1, .sub, .hint, .pw, summary, .cards b, .blurb, .chip")].filter(vis);
  const clip = txt.filter(e => e.scrollWidth > e.clientWidth + 1 || (getComputedStyle(e).overflow !== "visible" && e.scrollHeight > e.clientHeight + 1));
  if (clip.length) out.fail.push("clipped: " + clip.slice(0, 6).map(name).join(", "));
  // overlapping: the blocks of the page stack, and the pieces of the top bar, header, stats, tray and tier row
  const hit = (a, b) => { const x = R(a), y = R(b); return x.left < y.right - 0.5 && y.left < x.right - 0.5 && x.top < y.bottom - 0.5 && y.top < x.bottom - 0.5; };
  const groups = [[...document.querySelectorAll("#topbar > *")], [...document.querySelectorAll("header > *")], [...document.querySelectorAll(".stats > .stat")],
    [...document.querySelectorAll("#tray > *")], [...document.querySelectorAll(".seg > button, .levels > button")]];
  const app = document.getElementById("app");
  if (app) groups.push([...app.children].filter(e => getComputedStyle(e).position === "static" || getComputedStyle(e).position === "relative"));
  const over = [];
  groups.forEach(g => { g = g.filter(vis); for (let i = 0; i < g.length; i++) for (let j = i + 1; j < g.length; j++) if (hit(g[i], g[j])) over.push(name(g[i]) + " / " + name(g[j])); });
  if (over.length) out.fail.push("overlap: " + over.slice(0, 4).join(", "));
  // a stat row in a stacked header keeps every box on one row (TRIAGE6 S4: Nine's "Most tiles" dropped alone)
  const stats = [...document.querySelectorAll("header .stats > .stat")].filter(vis);
  if (stats.length > 1 && new Set(stats.map(e => Math.round(R(e).top))).size > 1) out.fail.push("the stat row wraps: " + stats.map(e => e.textContent.trim().slice(0, 10) + "@" + Math.round(R(e).top)).join(", "));
  // the hint: at most one line, and the room it keeps is at most one line, on phones and on screens up to 860 px tall
  // (tall tablets and desktops keep the two-line room some games had, unchanged)
  const h = document.getElementById("hint");
  if (h && vis(h) && (W <= 520 || H <= 860)) {
    const lh = parseFloat(getComputedStyle(h).lineHeight) || parseFloat(getComputedStyle(h).fontSize) * 1.45, hr = R(h);
    // the text on show (a tail kept for screen readers only, .nm-sr, is not on the screen: shared/power.js fit)
    const tops = new Set(), tw = document.createTreeWalker(h, NodeFilter.SHOW_TEXT);
    for (let t; (t = tw.nextNode());) { if (t.parentNode.closest(".nm-sr")) continue;
      const rg = document.createRange(); rg.selectNodeContents(t); [...rg.getClientRects()].filter(r => r.width > 1).forEach(r => tops.add(Math.round(r.top / 4))); }
    out.hintShown = [...h.childNodes].filter(n => !(n.nodeType === 1 && n.classList.contains("nm-sr"))).map(n => n.textContent).join("");
    out.hintLines = tops.size; out.hintRoom = Math.round(hr.height / lh * 10) / 10;
    if (tops.size > 1) out.fail.push("hint text " + tops.size + " lines: \"" + out.hintShown.slice(0, 60) + "\"");
    // every game keeps one line of room, Nine included (TRIAGE6 S1, craft #8: its two-line band is gone now that every
    // line fits one line); Four keeps the height of its Tune picker's 44 px choices (48 px), what it then needs
    if (hr.height > (page === "four" ? 48.5 : lh * 1.5)) out.fail.push("hint room " + out.hintRoom + " lines (" + Math.round(hr.height) + " px)");
  }
  // an end card in view: its buttons in the screen, and every trophy chip whole (not under the pinned buttons, not cut
  // off by the card's own edge; TRIAGE6 S14)
  const card = document.querySelector("#board .over:not([hidden])");
  if (card) {
    const c = R(card), btns = [...card.querySelectorAll(".row .btn, .acts .btn")].filter(e => e.getClientRects().length && !e.closest("[hidden]"));
    btns.forEach(b => { const r = R(b); if (r.bottom > H + 0.5 || r.top < -0.5) out.fail.push("card button " + name(b) + " out of view"); });
    const pinned = card.querySelector(":scope > .row:last-child, :scope > .acts:last-child");
    [...card.querySelectorAll(".tro-pills .trophy")].forEach(t => { const r = R(t);
      if (r.top < c.top - 0.5 || r.bottom > c.bottom + 0.5 || (pinned && r.bottom > R(pinned).top + 0.5)) out.fail.push("trophy chip cut: " + name(t)); });
  }
  // stacked blocks above the board (for the tables)
  if (board && app) out.above = [...app.children].filter(e => vis(e) && R(e).bottom <= R(board).top + 1 && R(e).height > 0).length;
  return out;
}

// runs in the page with a sheet open: the sheet fits the screen, its title and Close are in view, nothing scrolls
// sideways, every tap target is 44 px and no label is clipped
function measureSheet(id) {
  const W = innerWidth, H = innerHeight, fail = [];
  const scrim = document.getElementById("sh-" + id), sh = scrim && !scrim.hidden && scrim.querySelector(".sheet");
  if (!sh) return { fail: ["the " + id + " sheet did not open"] };
  const R = e => e.getBoundingClientRect(), s = R(sh);
  const name = e => (e.id ? "#" + e.id : e.tagName.toLowerCase() + (typeof e.className === "string" && e.className ? "." + e.className.trim().split(/\s+/).join(".") : "")) +
    (e.textContent.trim() ? " \"" + e.textContent.trim().slice(0, 18) + "\"" : "");
  if (s.left < -0.5 || s.right > W + 0.5 || s.top < -0.5 || s.bottom > H + 0.5) fail.push("the sheet is outside the screen");
  if (sh.scrollWidth > sh.clientWidth + 1) fail.push("the sheet scrolls sideways " + sh.scrollWidth + " > " + sh.clientWidth);
  if (document.documentElement.scrollWidth > W) fail.push("sideways scroll " + document.documentElement.scrollWidth + " > " + W);
  [sh.querySelector("h2"), sh.querySelector(".sh-x")].forEach(e => { if (!e) return fail.push("no title or Close");
    const r = R(e); if (r.top < s.top - 0.5 || r.bottom > Math.min(H, s.bottom) + 0.5) fail.push(name(e) + " out of view"); });
  const vis = e => e.getClientRects().length > 0 && !e.closest("[hidden], details:not([open]) > :not(summary)") && getComputedStyle(e).visibility !== "hidden";
  const taps = [...sh.querySelectorAll("button, a[href], summary, input, select, [role=button], [role=switch]")].filter(e => vis(e) && !e.closest("p, li"));
  const small = taps.filter(e => { const r = R(e); return r.width < 43.5 || r.height < 43.5; });
  if (small.length) fail.push("small taps: " + small.slice(0, 6).map(e => name(e) + " " + Math.round(R(e).width) + "x" + Math.round(R(e).height)).join(", "));
  const clip = [...sh.querySelectorAll("button, h2, h3, label, summary, .chip")].filter(vis).filter(e => e.scrollWidth > e.clientWidth + 1);
  if (clip.length) fail.push("clipped: " + clip.slice(0, 6).map(name).join(", "));
  return { fail };
}

// runs in the page: the contrast of every text outside the board (the board's tiles have their own checks,
// tests/test-theme.js) against what is behind it, its opacity included. Returns the ones under `min`.
function lowContrast(min) {
  const parse = c => { const m = c.match(/rgba?\(([^)]+)\)/); if (!m) return null; const v = m[1].split(/[ ,/]+/).filter(Boolean).map(Number); return [v[0], v[1], v[2], v.length > 3 ? v[3] : 1]; };
  const lum = c => c.slice(0, 3).map(x => { x /= 255; return x <= 0.03928 ? x / 12.92 : Math.pow((x + 0.055) / 1.055, 2.4); }).reduce((a, x, i) => a + x * [0.2126, 0.7152, 0.0722][i], 0);
  const mix = (f, b, a) => [0, 1, 2].map(i => f[i] * a + b[i] * (1 - a));
  const root = parse(getComputedStyle(document.documentElement).backgroundColor) || [0, 0, 0, 1];
  const behind = e => { const layers = [];
    for (let x = e; x; x = x.parentElement) { const c = parse(getComputedStyle(x).backgroundColor); if (c && c[3] > 0) { layers.push(c); if (c[3] >= 1) break; } }
    let b = root.slice(0, 3); layers.reverse().forEach(c => { b = mix(c, b, c[3]); }); return b; };
  const out = [];
  const tw = document.createTreeWalker(document.getElementById("app") || document.body, NodeFilter.SHOW_TEXT);
  for (let t; (t = tw.nextNode());) {
    const e = t.parentElement; if (!t.textContent.trim() || !e) continue;
    if (e.closest("#board, .board, .tile, .disc, .face, .mini, [style*='--h'], .nm-sr, [hidden], details:not([open]) > :not(summary), .scrim, section.more, .cards, #toast, [aria-hidden=true]")) continue;
    if (!e.getClientRects().length || getComputedStyle(e).visibility === "hidden") continue;
    const cs = getComputedStyle(e); let op = 1; for (let x = e; x; x = x.parentElement) op *= parseFloat(getComputedStyle(x).opacity);
    const f = parse(cs.color); if (!f || op === 0) continue;
    const b = behind(e), fg = mix(f, b, f[3] * op), L1 = lum(fg), L2 = lum(b), r = (Math.max(L1, L2) + 0.05) / (Math.min(L1, L2) + 0.05);
    if (r < min) out.push((e.id ? "#" + e.id : e.tagName.toLowerCase() + "." + String(e.className).split(" ")[0]) + " \"" + t.textContent.trim().slice(0, 16) + "\" " + r.toFixed(2));
  }
  return [...new Set(out)];
}

// the later states a player reaches, per game (TRIAGE6 S2). Each runs in the page; a state returns false to skip.
const settle = () => new Promise(r => requestAnimationFrame(() => requestAnimationFrame(r)));
const STATES = {
  _demo: () => { if (typeof window.__demo !== "function") return false; window.__demo(); },
  // a first move (Two, Three, Fibonacci: a swipe; the tip and the turn lines show after it)
  _move: () => { const b = document.getElementById("board"); for (const k of ["ArrowLeft", "ArrowUp", "ArrowRight", "ArrowDown"])
    (b || document.body).dispatchEvent(new KeyboardEvent("keydown", { key: k, bubbles: true })); },
  // Nine at a level, with its widest stats (a two-digit record, nine tiles best)
  nineLevel: (n) => { const N = window.NumbericsNine, s = N.newGame(7, { diff: "medium", level: n }); window.__nine.state = s;
    const rec = document.getElementById("rec"), best = document.getElementById("best");
    rec.textContent = "12-3"; rec.classList.remove("none"); best.textContent = "9"; best.classList.remove("none"); },
  ninePick: () => { const h = document.querySelector("#heaps .heap:not(.gone)"); if (!h) return false; h.click();
    const m = document.getElementById("more"); m.click(); m.click(); },
  // the first round won (cold #7: three trophies at once on a three-tile board), then the last take of a match at nine
  // tiles: each card with its trophies
  nineRound: () => { const N = window.NumbericsNine, s = N.newGame(7, { diff: "easy", level: 3 });
    s.heaps = [1, 0, 0]; window.__nine.state = s;
    document.querySelector("#heaps .heap:not(.gone)").click(); document.getElementById("take").click(); },
  nineWin: () => { const N = window.NumbericsNine, s = N.newGame(7, { diff: "easy", level: 9 });
    s.heaps = [1, 0, 0, 0, 0, 0, 0, 0, 0]; s.score = { you: 2, cpu: 0 }; s.round = 3; window.__nine.state = s;
    document.querySelector("#heaps .heap:not(.gone)").click(); document.getElementById("take").click(); },
  // Four: a computer threat on the board (the blue ring line), then every aimed column (the red ring lines)
  fourThreat: () => { const F = window.NumbericsFour;
    for (let seed = 1; seed < 400; seed++) {
      let s = F.newGame(seed, { level: "easy" }), r = seed;
      for (let k = 0; k < 30 && !s.over; k++) {
        if (s.turn === 2) { s = F.computerTurn(s).state; continue; }
        if (F.threats(s).length && k > 3) { window.__four.state = s; return true; }
        r = (r * 1103515245 + 12345) & 0x7fffffff; let d = F.drop(s, r % 7); if (!d.ok) d = F.drop(s, (r + 3) % 7); if (!d.ok) break; s = d.state;
      }
    }
    return false; },
};
// per game: [label, state, arg, also tap the tray here, extra]. A first move and Nine's levels, pick and card keep the
// board where the first frame had it; a __demo() or Four's threat is a different game, so its own first frame is the
// mark for its tray taps and aimed columns (a longer score may widen the header; that is not a hint moving the board)
const OWN = { _demo: true, fourThreat: true };
const LATER = {
  two: [["move", "_move"], ["demo", "_demo", null, true]], three: [["move", "_move"], ["demo", "_demo", null, true]],
  fibonacci: [["move", "_move"], ["demo", "_demo", null, true]],
  four: [["demo", "_demo", null, true], ["threat", "fourThreat", null, false, "aim"]],
  five: [["demo", "_demo", null, true]], six: [["demo", "_demo", null, true]], seven: [["demo", "_demo", null, true]],
  nine: [["demo", "_demo", null, true]].concat([3, 4, 5, 6, 7, 8, 9].map(n => ["level " + n, "nineLevel", n, n === 9])).concat([["pick", "ninePick"], ["round won", "nineRound", null, false, "card"], ["match won", "nineWin", null, false, "card"]]),
  fifteen: [["demo", "_demo", null, true]], sudoku: [["demo", "_demo", null, true]]
};

module.exports = async function ({ browser, url, ck }) {
  // fail loudly: a gate that records no checks must never read as a pass (critic nit 2)
  if (!devices) { ck("the device gate needs Playwright's device list", false, "playwright has no devices export"); return; }
  const games = JSON.parse(fs.readFileSync(path.join(__dirname, "..", "..", "games.json"), "utf8")).filter(g => g.status === "live");
  // DEVICES_PAGES=<id,...> and DEVICES_ONLY=<device key,...> narrow a run while fixing (the gate itself runs everything)
  const only = (v) => v ? v.split(",") : null, P1 = only(process.env.DEVICES_PAGES), D1 = only(process.env.DEVICES_ONLY);
  const pages = [["home", ""]].concat(games.map(g => [g.id, g.path])).filter(([id]) => !P1 || P1.includes(id));
  const shots = process.env.DEVICES_SHOTS, rows = [];
  if (shots) fs.mkdirSync(shots, { recursive: true });
  for (const [dev, key, settings, viewport] of MATRIX.filter(m => !D1 || D1.includes(m[1]))) {
    const d = dev ? devices[dev] : null;
    if (dev && !d) { ck(key + ": Playwright knows the device " + dev, false); continue; }
    const opts = d ? { viewport: d.viewport, screen: d.screen, deviceScaleFactor: d.deviceScaleFactor, isMobile: d.isMobile, hasTouch: d.hasTouch, userAgent: d.userAgent }
      : { viewport, deviceScaleFactor: 1 };
    opts.reducedMotion = "reduce"; // the layout is the same; the sheets and cards are measured at rest, not mid-slide
    if (shots && opts.deviceScaleFactor > 2) opts.deviceScaleFactor = 2; // smaller files, same CSS layout
    const ctx = await browser.newContext(opts);
    await ctx.addInitScript(([seen, set]) => { try {
      localStorage.setItem("numberics_progress_v1", seen);
      if (set) localStorage.setItem("numberics_settings_v1", set);
    } catch (e) { /* storage blocked: the page still runs */ } }, [JSON.stringify(SEEN), settings ? JSON.stringify(settings) : ""]);
    const p = await ctx.newPage();
    const errs = []; p.on("pageerror", e => errs.push(e.message));
    const rest = () => p.evaluate(settle);
    const tag = key + " " + opts.viewport.width + "x" + opts.viewport.height + " ";
    for (const [id, rel] of pages) {
      await p.goto(url + rel, { waitUntil: "load" });
      await p.evaluate(() => new Promise(r => requestAnimationFrame(() => requestAnimationFrame(() => { if (window.NumbericsUI && NumbericsUI.open()) NumbericsUI.close(); r(); }))));
      await p.waitForTimeout(60);
      const need = PLAY[id] || [];
      const m = await p.evaluate(measure, [need, opts.viewport.width, id, null]);
      const ref = m.boardTop == null ? null : (await p.evaluate(() => document.getElementById("board").getBoundingClientRect().top));
      rows.push(Object.assign({ device: key, page: id, state: "start" }, m));
      ck(tag + id + ": fits, no sideways scroll, 44 px taps, no clipping or overlap, one-line hint", !m.fail.length, m.fail.join("; "));
      if (shots) await p.screenshot({ path: path.join(shots, key + "-" + id + ".png") });
      // every power-up in the tray, tapped in turn: its explanation or its arm line never moves the board (S1)
      const tapTray = async (label, mark) => {
        const n = await p.evaluate(() => document.querySelectorAll("#tray > button").length);
        const bad = [];
        for (let i = 0; i < n; i++) {
          await p.evaluate((i) => { const b = document.querySelectorAll("#tray > button")[i]; if (b) b.click(); }, i);
          await rest();
          const t = await p.evaluate(measure, [need, opts.viewport.width, id, mark]);
          if (t.fail.length) bad.push("tray " + (i + 1) + ": " + t.fail.join("; "));
          await p.keyboard.press("Escape"); await rest();
        }
        ck(tag + id + " " + label + ": every power-up tap keeps the board still and the hint on one line", !bad.length, bad.join(" | "));
      };
      if (ref != null) await tapTray("start", ref);
      for (const [label, st, arg, tray, extra] of LATER[id] || []) {
        if (id === "nine" || id === "four") { await p.goto(url + rel, { waitUntil: "load" }); await rest(); }
        const ran = await p.evaluate(STATES[st], arg);
        if (ran === false) { ck(tag + id + " " + label + ": the state can be reached", false); continue; }
        if (extra === "card") await p.waitForSelector("#over", { state: "visible", timeout: 5000 }).catch(() => {});
        await rest(); await p.waitForTimeout(30);
        const s = await p.evaluate(measure, [need, opts.viewport.width, id, OWN[st] ? null : ref]);
        const mark = OWN[st] ? await p.evaluate(() => document.getElementById("board").getBoundingClientRect().top) : ref;
        rows.push(Object.assign({ device: key, page: id, state: label }, s));
        if (extra === "card" && !(await p.isVisible("#over"))) s.fail.push("the end card did not show");
        ck(tag + id + " " + label + ": fits, board still, one-line hint" + (extra === "card" ? ", the card whole" : ""), !s.fail.length, s.fail.join("; "));
        if (shots) await p.screenshot({ path: path.join(shots, key + "-" + id + "-" + label.replace(/\s+/g, "") + ".png") });
        if (extra === "aim") { // every aimed column of Four's board: the red ring lines
          const bad = [];
          for (let c = 0; c < 7; c++) {
            await p.keyboard.press(c ? "ArrowRight" : "Home"); await rest();
            const a = await p.evaluate(measure, [need, opts.viewport.width, id, mark]);
            if (a.fail.length) bad.push("column " + (c + 1) + ": " + a.fail.join("; "));
          }
          ck(tag + id + " aim: every aimed column keeps the board still and the hint on one line", !bad.length, bad.join(" | "));
        }
        if (tray) await tapTray(label, mark);
      }
      // the sheets, opened from this page
      for (const sid of id === "home" ? ["settings", "trophies"] : ["settings", "trophies", "howto"]) {
        await p.evaluate((sid) => { try { if (window.NumbericsUI && NumbericsUI.open()) NumbericsUI.close(); } catch (e) { /* none */ }
          if (sid === "settings") NumbericsSettings.open(); else if (sid === "trophies") NumbericsTrophies.open();
          else { const b = document.querySelector("[data-howto]"); if (b) b.click(); } }, sid);
        await rest(); await p.waitForTimeout(30);
        const s = await p.evaluate(measureSheet, sid);
        ck(tag + id + " " + sid + " sheet: in the screen, title and Close in view, 44 px taps, no clipping", !s.fail.length, s.fail.join("; "));
        if (shots && id === "home") await p.screenshot({ path: path.join(shots, key + "-sheet-" + sid + ".png") });
        await p.keyboard.press("Escape"); await rest();
      }
    }
    ck(tag + "no page errors", !errs.length, errs.slice(0, 3).join(" | "));
    await ctx.close();
  }
  // High contrast, light and dark (TRIAGE6 S5, craft #11, all-ages: "Smash 0" read as broken): every text outside the
  // board, the empty power-ups and the hint included, at least 7:1 on the first screen and after an empty power-up's tap
  for (const theme of ["light", "dark"]) {
    if (D1 && !D1.includes("hc-" + theme)) continue;
    const ctx = await browser.newContext({ viewport: devices["iPhone 13 Mini"].viewport, deviceScaleFactor: 1, reducedMotion: "reduce" });
    await ctx.addInitScript(([seen, set]) => { try { localStorage.setItem("numberics_progress_v1", seen); localStorage.setItem("numberics_settings_v1", set); } catch (e) { /* blocked */ } },
      [JSON.stringify(SEEN), JSON.stringify({ contrast: "high", theme })]);
    const p = await ctx.newPage();
    for (const [id, rel] of pages) {
      await p.goto(url + rel, { waitUntil: "load" });
      await p.evaluate(() => { if (window.NumbericsUI && NumbericsUI.open()) NumbericsUI.close(); });
      await p.evaluate(settle);
      const bad = await p.evaluate(lowContrast, 7);
      const tapped = await p.evaluate(() => { const b = document.querySelector("#tray > button.empty"); if (b) b.click(); return !!b; });
      if (tapped) { await p.evaluate(settle); (await p.evaluate(lowContrast, 7)).forEach(x => bad.includes(x) || bad.push(x)); }
      ck("high contrast " + theme + " " + id + ": every text outside the board at least 7:1", !bad.length, bad.slice(0, 8).join(", "));
    }
    await ctx.close();
  }
  if (process.env.DEVICES_JSON) fs.writeFileSync(process.env.DEVICES_JSON, JSON.stringify(rows, null, 1));
};
module.exports.MATRIX = MATRIX;
