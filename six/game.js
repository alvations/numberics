/* SPDX-License-Identifier: Apache-2.0 | Copyright 2026 alvations (Melon Lab)
 * Numberics Six: browser client. six/engine.js owns every rule (and the solver); this file only draws,
 * listens and remembers. */
(function () {
  "use strict";
  var E = window.NumbericsSix, K = window.NumbericsKit, P = window.NumbericsPower;
  var M = window.NumbericsMotion, TR = window.NumbericsTrophies, PG = window.NumbericsProgress;
  var store = K.store("numberics_six_v1");
  var $ = function (id) { return document.getElementById(id); };

  // Undo is slot 1 in every Numberics game (R5); keys 1-4 follow this order
  var PW = [{ id: "undo", label: "Undo", desc: "Take back the last edit." },
            { id: "hint", label: "Hint", desc: "Reveal one step of a solution." },
            { id: "skip", label: "Skip", desc: "Get a new line in the same tier." },
            { id: "peek", label: "Peek", desc: "Show one value in a solution." }];
  var EARN = "Three lines in a row made without help earn one.";
  var NAME = { hint: "Hint", skip: "Skip", peek: "Peek", undo: "Undo" };
  var SIGN = ["", "√", "!", "√√", "(√)!"];

  function validLine(l) { return l && Array.isArray(l.n) && l.n.length >= 3 && l.n.length <= 6 && typeof l.g === "string" && l.sol && Array.isArray(l.sol.g); }
  function valid(s) {
    if (!s || s.v !== 1 || !Array.isArray(s.lines) || s.lines.length !== 6 || !s.lines.every(validLine)) return false;
    if (!(s.idx >= 0 && s.idx < 6) || !s.cur || !Array.isArray(s.cur.g) || !Array.isArray(s.cur.u) || !Array.isArray(s.cur.b)) return false;
    var n = s.lines[s.idx].n.length;
    return s.cur.g.length === n - 1 && s.cur.u.length === n && s.power && E.POWERS.every(function (p) { return Number.isInteger(s.power[p]) && s.power[p] >= 0; });
  }
  var loaded = store.load(), saved = loaded || {};
  var today = K.daySeed();
  var games = {
    climb: valid(saved.climb) && saved.climb.mode === "climb" ? saved.climb : E.newGame(K.freshSeed(), "climb"),
    daily: valid(saved.daily) && saved.daily.mode === "daily" && saved.daily.start === today ? saved.daily : E.newGame(today, "daily"),
  };
  var mode = saved.mode === "daily" ? "daily" : "climb";
  // the Today card links here with ?mode=daily (REDESIGN.md 3.4); both runs are kept, so switching loses nothing
  try { if (/[?&]mode=daily(&|$)/.test(window.location.search)) mode = "daily"; } catch (e) { /* no location */ }
  // Best: the most Climb rounds cleared in one run, "none" before any (round 2: it read 1 before any play).
  // Older saves kept the round reached, so a reached round 3 means 2 cleared.
  var best = saved.cleared >= 0 ? saved.cleared | 0 : Math.max(0, (saved.best | 0) - 1);
  // the best before this Climb run began, so the round-cleared card can say "New best."
  var runBest = saved.runCleared >= 0 ? Math.min(saved.runCleared | 0, best) : best;
  var state = games[mode];
  // the run record (REDESIGN.md 8.2): lines made without help in a row, per mode. It never changes a rule; it only
  // lets trophies see how a run went. Old saves without it start at zero. A new run (or a new Daily day) resets it.
  function validRun(r) { return r && typeof r === "object" && r.streak >= 0 ? { used: r.used | 0, streak: r.streak | 0 } : { used: 0, streak: 0 }; }
  var runs = { climb: validRun(saved.runs && saved.runs.climb), daily: validRun(saved.runs && saved.runs.daily) };
  if (games.daily !== saved.daily) runs.daily = { used: 0, streak: 0 };
  if (games.climb !== saved.climb) runs.climb = { used: 0, streak: 0 };
  var cursor = 0, anchor = -1, bracketMode = false, drag = null, kbd = false; // kbd: show the cursor only for keyboard play
  // S19: a touch screen (no hover, coarse pointer) starts without the "(Enter)" hint; a keyboard or mouse device keeps it
  var keyHint = true;
  try { keyHint = !(window.matchMedia && window.matchMedia("(hover: none) and (pointer: coarse)").matches); } catch (e) { /* no media queries */ }
  var viewing = false, cardUp = false; // "See the board" hides the end card; cardUp: the card showed at the last draw
  var note = ""; // a one-off hint line message (a power-up explaining itself, a confirm), cleared by the next action

  function persist() {
    games[mode] = state;
    if (state.mode === "climb") best = Math.max(best, cleared(state));
    runs[mode].used = state.used | 0;
    store.save({ climb: games.climb, daily: games.daily, mode: mode, cleared: best, runCleared: runBest, runs: runs });
    // the card summary (REDESIGN.md 3.5): the best Climb, and whether a Climb run is live
    var c = games.climb, live = !c.over && (c.edits > 0 || c.round > 1 || c.idx > 0);
    try {
      if (PG) PG.put("six", { best: best ? "Best " + best + " round" + (best === 1 ? "" : "s") : "", live: live,
        liveText: live ? "Round " + c.round + " · line " + (c.idx + 1) + "/6" : "" });
    } catch (e) { /* a missing module costs a card line, never the game */ }
  }
  function cleared(s) { return s.round - 1 + (s.over && !s.ended ? 1 : 0); } // Climb rounds cleared in this run
  function toast(m, kind) { K.toast(m, kind); }
  function level(tok) { return (parseInt(tok, 10) % 11) + 1; }
  function ord(k) { return ["1st", "2nd", "3rd", "4th", "5th", "6th"][k] || (k + 1) + "th"; }

  // ---------- sound, haptics, trophies, music (every call is safe when its module is missing) ----------
  function snd(name, arg) { if (M && M.sfx) M.sfx(name, arg); } // the shared call (shared/motion.js, TRIAGE4 D7)
  function report(ev, d) { try { return TR ? TR.report("six", ev, d) || [] : []; } catch (e) { return []; } }
  function duck(on) { try { if (window.NumbericsMusic) window.NumbericsMusic.duck(on); } catch (e) { /* no music */ } }
  // roots and factorials in the made line (a number's sign and a bracket's sign): 1 root, 2 !, 3 two roots, 4 (root)!
  var ROOTS = [0, 1, 0, 2, 1], FACTS = [0, 0, 1, 0, 1];
  function signs(cur) {
    var r = 0, f = 0;
    cur.u.forEach(function (u) { r += ROOTS[u] || 0; f += FACTS[u] || 0; });
    cur.b.forEach(function (b) { r += ROOTS[b[2]] || 0; f += FACTS[b[2]] || 0; });
    return { sqrt: r, fact: f };
  }

  // ---------- motion (REDESIGN.md 5.9, 5.11, 5.12) ----------
  // Effective motion is read from NumbericsMotion at each animation (Settings first, then the device). Every
  // animation is tracked; a new input calls hush() first, which ends them all and runs the pending steps at once
  // (the pending sounds play then, one of each: the family's one rule, D7), so an input is never delayed and never
  // lands on a stale picture.
  var T = M ? M.T : { flip: 160, pop: 180 }, EZ = M ? M.E : { out: "ease-out", pop: "ease-out" };
  var seq = M ? M.seq() : null, anims = [], ghosts = [];
  function play(el, frames, opts, red) { var a = M && M.play ? M.play(el, frames, opts, red) : null; if (a) anims.push(a); return a; }
  function later(ms, fn, sound) {
    if (!seq) { if (!sound) fn(); return; }
    if (sound) seq.sound(ms, fn); else seq.at(ms, fn);
  }
  function hush() {
    if (seq) seq.finish(anims.length > 0);
    var a = anims; anims = [];
    a.forEach(function (x) { try { x.cancel(); } catch (e) { /* already gone */ } });
    ghosts.forEach(function (g) { if (g.parentNode) g.parentNode.removeChild(g); }); ghosts = [];
  }
  var FLIP_IN = [{ transform: "perspective(120px) rotateX(90deg)", opacity: 0 }, { transform: "perspective(120px) rotateX(0deg)", opacity: 1 }];
  var FADE_IN = [{ opacity: 0 }, { opacity: 1 }];
  function flipIn(el) { if (el) play(el, FLIP_IN, { duration: T.flip, easing: EZ.out }, FADE_IN); }
  // the old sign flips out over the first half of the flip, as a ghost on top that removes itself
  function flipOut(parent, tag, cls, text) {
    if (!parent || !text) return;
    var g = document.createElement(tag); g.className = cls + " old"; g.textContent = text; g.setAttribute("aria-hidden", "true");
    parent.appendChild(g); ghosts.push(g);
    var a = play(g, [{ transform: "perspective(120px) rotateX(0deg)", opacity: 1 }, { transform: "perspective(120px) rotateX(-90deg)", opacity: 0 }],
      { duration: Math.round(T.flip / 2), easing: EZ.out, fill: "forwards" }, [{ opacity: 1 }, { opacity: 0 }]);
    if (a) a.onfinish = function () { if (g.parentNode) g.parentNode.removeChild(g); };
    else if (g.parentNode) g.parentNode.removeChild(g);
  }
  // the gold sheen over the made line: a band that sweeps left to right (reduced: one opacity flash, no travel)
  var sheen = null;
  function sweep() {
    if (!sheen) { sheen = document.createElement("div"); sheen.className = "sheen"; sheen.setAttribute("aria-hidden", "true"); sheen.appendChild(document.createElement("i")); boardEl.insertBefore(sheen, $("over")); }
    var s = sheen.style; // one layout read for the move (5.13), before any write
    var x = lineEl.offsetLeft, y = lineEl.offsetTop, w = lineEl.offsetWidth, h = lineEl.offsetHeight;
    s.left = x + "px"; s.top = y + "px"; s.width = w + "px"; s.height = h + "px";
    var red = M && M.reduced();
    play(sheen, red ? [{ opacity: 0 }, { opacity: 0.8, offset: 0.4 }, { opacity: 0 }] : [{ opacity: 1 }, { opacity: 1 }],
      { duration: red ? 160 : 500, easing: "linear" }, [{ opacity: 0 }, { opacity: 0.8, offset: 0.4 }, { opacity: 0 }]);
    if (!red) play(sheen.firstChild, [{ transform: "translateX(-100%)" }, { transform: "translateX(100%)" }], { duration: 500, easing: EZ.out }, null);
  }
  // what the last draw showed, so a draw animates only what changed
  var shown = null;
  function animate(was, now, el) {
    if (was.key !== now.key) { // a new line slides in from the right
      // not ended by an input (it holds no state): a tap during it must land where the player sees the tile
      [lineEl, barsEl].forEach(function (x) { if (M && M.play) M.play(x, [{ transform: "translateX(24px)", opacity: 0 }, { transform: "translateX(0)", opacity: 1 }], { duration: 220, easing: EZ.out }, FADE_IN); });
      return;
    }
    var placed = false;
    now.g.forEach(function (op, k) {
      if (op === was.g[k]) return;
      flipIn(el.gaps[k]); if (was.g[k]) flipOut(el.gaps[k] && el.gaps[k].parentNode, "b", "", was.t[k]);
      if (op) placed = true;
    });
    Object.keys(Object.assign({}, was.sg, now.sg)).forEach(function (k) {
      if ((was.sg[k] || 0) === (now.sg[k] || 0)) return;
      if (now.sg[k]) { flipIn(el.sg[k]); placed = true; }
      if (was.sg[k]) flipOut(el.tiles[k], "span", "sg", SIGN[was.sg[k]]);
    });
    Object.keys(now.bars).forEach(function (span) {
      var b = el.bars[span]; if (!b) return;
      if (!(span in was.bars)) { play(b, [{ transform: "scaleX(0)" }, { transform: "scaleX(1)" }], { duration: 180, easing: EZ.out }, FADE_IN); placed = true; }
      else if (was.bars[span] !== now.bars[span]) { flipIn(b.querySelector("i")); if (now.bars[span]) placed = true; }
    });
    if (was.val !== now.val) play($("val"), FADE_IN, { duration: 120, easing: "linear" }, FADE_IN);
    if (now.made && !was.made) { // the line makes its target: the target pops, then the gold sheen sweeps the line
      play($("target"), [{ transform: "scale(.72)" }, { transform: "scale(1.14)", offset: 0.6 }, { transform: "scale(1)" }], { duration: T.pop, easing: EZ.pop }, null);
      snd("pop", state.idx + 1); snd("buzz", "merge");
      later(M && M.reduced() ? 0 : T.pop, sweep);
    } else if (placed) { snd("place"); snd("buzz", "tap"); }
  }

  // ---------- drawing ----------
  var boardEl = $("board"), lineEl = $("line"), barsEl = $("bars");
  // Every gap is at least MIN px wide, a tap target (round 4, craft #9: 40 px was too narrow), and so is every square
  // tile. When square tiles do not fit in one row, the tiles get narrower (at least NARROW px wide, still 52 px tall; a 360 px phone fits five),
  // so the signs stay between the numbers (round 4, cold #25: with five numbers they had dropped under the tiles).
  // Only a board too narrow even for that (five numbers at 320 px) puts the gaps in a row of their own under the seams.
  var MIN = 44, NARROW = 26;
  // TRIAGE6 S3: on a phone up to 360 px wide a four-number line may use 4 px of each card side (style.css .line.wide)
  var WIDEN = window.matchMedia ? window.matchMedia("(max-width:360px)") : { matches: false };
  function cols(n, stack) {
    var c = []; for (var k = 0; k < n; k++) { c.push(stack ? "minmax(0,1fr)" : "minmax(0,3fr)"); if (k < n - 1) c.push(stack ? "6px" : "minmax(" + MIN + "px,2fr)"); }
    return c.join(" ");
  }
  function fit(n, avail) { // "row" (square tiles), "narrow" (one row, narrower tiles) or "stack"
    if (!(avail > 0) || avail >= n * MIN + (n - 1) * MIN) return "row";
    return avail >= n * NARROW + (n - 1) * MIN ? "narrow" : "stack";
  }
  function room() { var cs = getComputedStyle(boardEl); return boardEl.clientWidth - parseFloat(cs.paddingLeft) - parseFloat(cs.paddingRight); }
  function render() {
    var L = E.line(state), n = L.n.length, cur = state.cur, lits = E.literals(L.n, cur.g) || L.n.map(function (t, i) { return { i: i, j: i }; });
    var startOf = []; lits.forEach(function (l) { for (var k = l.i; k <= l.j; k++) startOf[k] = l.i; });
    var long = L.n.some(function (t) { return t.length > 1; }) && n >= 4;
    var widen = n === 4 && WIDEN.matches, how = fit(n, room() + (widen ? 8 : 0)), stack = how === "stack";
    var width = stack ? n * 52 + (n - 1) * 6 : n * 68 + (n - 1) * 44;
    [lineEl, barsEl].forEach(function (el) { el.style.gridTemplateColumns = cols(n, stack); el.style.maxWidth = width + "px"; });
    lineEl.className = "line n" + n + (long ? " long" : "") + (stack ? " stack" : how === "narrow" ? " narrow" : widen ? " wide" : "");
    boardEl.classList.toggle("stacked", stack);
    var gold = E.onTarget(state);
    boardEl.classList.toggle("gold", gold);
    var peekOn = {}; state.peeks.forEach(function (p) { for (var k = p.i; k <= p.j; k++) peekOn[k] = true; });

    var el = { tiles: {}, gaps: [], sg: {}, bars: {} }, sgNow = {}, gText = [];
    lineEl.textContent = "";
    L.n.forEach(function (tok, k) {
      var t = document.createElement("div"), lv = level(tok);
      t.className = "tile num" + (lv === 1 ? " lo" : lv === 2 ? " lo2" : "");
      t.style.setProperty("--h", K.hue(lv));
      t.dataset.i = k; t.textContent = tok;
      t.style.gridColumn = String(2 * k + 1); t.style.gridRow = stack ? "1" : "";
      t.setAttribute("role", "button");
      var u = cur.u[startOf[k]];
      if (k > 0 && (cur.g[k - 1] === "j" || cur.g[k - 1] === ".")) t.classList.add("jl");
      if (k < n - 1 && (cur.g[k] === "j" || cur.g[k] === ".")) t.classList.add("jr");
      if (startOf[k] === k && u) { var sg = document.createElement("span"); sg.className = "sg"; sg.textContent = SIGN[u]; t.appendChild(sg); el.sg[k] = sg; sgNow[k] = u; }
      el.tiles[k] = t;
      t.setAttribute("aria-label", "number " + tok + (u ? ", sign " + ["", "square root", "factorial", "square root twice", "factorial of the square root"][u] : ""));
      if (kbd && cursor === 2 * k) t.classList.add("cur");
      if (anchor === k) t.classList.add("anchor");
      if (peekOn[k]) t.classList.add("pk");
      lineEl.appendChild(t);
      if (k < n - 1) {
        var g = document.createElement("button"), op = cur.g[k];
        g.type = "button"; g.className = "gp" + (!op ? " empty" : op === "j" ? " j" : op === "." ? " dot" : "");
        g.dataset.g = k; g.style.gridColumn = String(2 * k + 2); g.style.gridRow = stack ? "2" : "";
        var b = document.createElement("b"); b.textContent = !op ? "?" : op === "j" ? "·" : op === "." ? "." : E.SYM[op];
        g.appendChild(b); el.gaps[k] = b; gText[k] = b.textContent;
        g.setAttribute("aria-label", "gap " + (k + 1) + ": " + (!op ? "empty" : op === "j" ? "joined" : op === "." ? "decimal point" : op));
        if (kbd && cursor === 2 * k + 1) g.classList.add("cur");
        lineEl.appendChild(g);
      }
    });

    barsEl.textContent = "";
    var bars = cur.b.slice(), rows = 1, ref = el, barNow = {};
    // the drag preview; over an existing bracket of the same span (dropping there removes it) none is added
    var gl = drag && drag.to >= 0 && drag.to !== drag.from ? [Math.min(drag.from, drag.to), Math.max(drag.from, drag.to), 0, "ghost"] : null;
    if (gl && !bars.some(function (b) { return b[0] === gl[0] && b[1] === gl[1]; })) bars.push(gl);
    var depth = E.depths(bars);
    bars.forEach(function (br, x) {
      var el = document.createElement(br[3] ? "div" : "button"), d = depth[x];
      rows = Math.max(rows, d);
      el.className = "bar" + (br[3] ? " ghost" : "");
      if (!br[3]) { el.type = "button"; el.dataset.x = x; el.setAttribute("aria-label", "bracket over numbers " + (br[0] + 1) + " to " + (br[1] + 1) + (br[2] ? ", sign " + SIGN[br[2]] : "") + ". Tap to change its sign."); }
      el.style.gridColumn = (2 * br[0] + 1) + " / " + (2 * br[1] + 2);
      el.style.gridRow = String(d);
      if (br[2]) { var i = document.createElement("i"); i.textContent = SIGN[br[2]] + "( )"; if (br[2] === 2) i.textContent = "( )!"; if (br[2] === 4) i.textContent = "(√( ))!"; el.appendChild(i); }
      if (!br[3]) { ref.bars[br[0] + "-" + br[1]] = el; barNow[br[0] + "-" + br[1]] = br[2]; }
      barsEl.appendChild(el);
    });
    barsEl.style.minHeight = (rows * 18) + "px";

    var txt = E.text(L.n, cur), val = E.current(state);
    $("expr").textContent = txt === null ? "One number takes one decimal point" : txt;
    // plain signs only: the text repeats the tiles, so it is hidden (kept for screen readers, height kept)
    $("expr").classList.toggle("same", txt !== null && !cur.b.length && cur.u.every(function (u) { return !u; }) && cur.g.every(function (g) { return g !== "j" && g !== "."; }));
    var tv = $("val");
    if (val.v) tv.textContent = "= " + E.show(val.v);
    else tv.textContent = val.why === "gap" ? "= ?" : val.why === "dot" ? "= ?" : "= no exact value";
    $("target").textContent = L.g;
    $("tier").textContent = E.TIERS[L.t].label + " · " + E.TIERS[L.t].what;
    var pips = $("pips"); pips.textContent = "";
    state.lines.forEach(function (l, k) {
      var i = document.createElement("i");
      if (k < state.idx || (k === state.idx && state.done)) i.className = "on"; else if (k === state.idx) i.className = "cur";
      pips.appendChild(i);
    });

    $("round-label").textContent = state.mode === "daily" ? "Made" : "Round";
    $("round").textContent = state.mode === "daily" ? String(state.solved) : String(state.round);
    $("lineno").textContent = (state.idx + 1) + "/6";
    var bv = state.mode === "climb" ? Math.max(best, cleared(state)) : best;
    $("best").textContent = bv ? String(bv) : "none"; $("best").classList.toggle("none", !bv); // shared .stat .none
    Array.prototype.forEach.call($("modes").children, function (b) { b.setAttribute("aria-pressed", String(b.dataset.mode === mode)); });

    $("next").hidden = !state.done || state.over;
    $("brk").hidden = state.done; $("clear").hidden = state.done; $("reveal").hidden = state.done;
    $("brk").setAttribute("aria-pressed", String(bracketMode));
    P.tray($("tray"), PW, state.power, { disabled: function (id) { return E.why(state, id) || !E.useable(state, id); },
      onUse: activate, earn: EARN, onInfo: function (id, t) { note = t; render(); } });

    var h = "";
    if (note) h = note;
    else if (state.done && !state.over) h = (state.gave ? "One answer, shown." : "Made " + L.g + ".") + " Next line" + (keyHint ? " (Enter)." : ".");
    else if (bracketMode) h = anchor < 0 ? "Tap the first number to group (Esc cancels)." : "Now tap the last number of the group.";
    else if (anchor >= 0) h = "Bracket opened at number " + (anchor + 1) + ". Move and press ) to close.";
    else if (state.peeks.length) h = "Peek: " + state.peeks.map(function (p) { return L.n.slice(p.i, p.j + 1).join(" ") + " make " + p.v; }).join(" · ");
    else if (val.why === "math") h = "Each step must be whole or a fraction."; // TRIAGE6 S1: every line fits one line
    else if (!state.edits && !state.done && state.idx === 0 && state.round === 1) h = "Tap a gap for + − × ÷. A number for √ or !."; // a narrow phone shows the first
    else if (state.over && viewing) h = "Tap the board for the summary.";
    // a sign put on a number by a stray tap: say how it comes off (round 4, cold #27)
    else if (!state.done && cur.u.some(function (u) { return u; })) h = "Tap it again to change or clear its sign.";
    else if (!state.done) h = "Make " + L.g + " with the numbers in order."; // the band never sits empty (round 3)
    $("hint").textContent = h;

    // end screens (R8): headline, one summary line "<result> · <tally>", the answer when one was shown, New best
    // one end-card pattern (round 3): "See the board" hides the card, the page's New game is hidden (space kept)
    // while the card shows, and a card that appears takes focus on its primary button
    if (!state.over) viewing = false;
    var card = state.over && !viewing, over = $("over"); over.hidden = !card;
    $("new").style.visibility = card ? "hidden" : "";
    boardEl.classList.toggle("viewing", state.over && viewing);
    var pw = state.used + " power-up" + (state.used === 1 ? "" : "s") + " used";
    var made = state.solved + " line" + (state.solved === 1 ? "" : "s") + " made";
    $("over-answer").hidden = true; $("over-best").hidden = true;
    if (state.over) {
      if (state.mode === "daily") { // D9: finished only when all six lines were made
        var full = E.dailyDone(state);
        $("over-title").textContent = full ? "Daily Six done" : "Daily Six over";
        $("over-text").textContent = state.solved + " of 6 made · " + (full ? pw : "make all six to finish it");
        $("again").textContent = "Play Climb";
      } else if (state.ended) {
        $("over-title").textContent = "Run over";
        $("over-text").textContent = "Round " + state.round + " · " + made;
        // the overlay covers the line, so the answer it ends on is printed here
        $("over-answer").textContent = "The answer: " + txt + " = " + L.g;
        $("over-answer").hidden = false;
        $("again").textContent = "New game";
      } else {
        $("over-title").textContent = "Round " + state.round + " cleared";
        $("over-text").textContent = made + " · " + pw;
        $("over-best").hidden = !(state.round > runBest);
        $("again").textContent = "Next round";
      }
    }
    if (!state.over) { var tp = $("over-pills"); tp.textContent = ""; tp.hidden = true; }
    if (card && !cardUp && drawn) $("again").focus({ preventScroll: true });
    if (card !== cardUp) duck(card); // the music dips under the end card and comes back when it closes
    cardUp = card;

    // motion: compare with the last draw and animate only what changed (nothing on the first draw)
    var now = { key: state.mode + ":" + state.start + ":" + state.round + ":" + state.idx + ":" + L.n.join(" ") + ">" + L.g,
                g: cur.g.slice(), t: gText, sg: sgNow, bars: barNow, val: tv.textContent, made: state.done && !state.gave };
    if (shown && drawn) animate(shown, now, el);
    shown = now; drawn = true;
  }
  var drawn = false; // the first draw (page load) never moves focus
  function seeBoard() { if (!state.over) return; viewing = true; render(); boardEl.focus({ preventScroll: true }); }
  function showCard() { if (!state.over || !viewing) return; viewing = false; render(); }

  // ---------- actions ----------
  function apply(r, quiet) {
    if (!r.ok) {
      if (!quiet && revealArmed && /cross|one|dot/.test(r.why)) disarmReveal(); // its warning never sits under a toast
      if (!quiet && r.why === "cross") toast("Brackets cannot cross", "bad");
      else if (!quiet && r.why === "one") toast("Group two numbers or more", "bad");
      else if (!quiet && r.why === "dot") toast("One number takes one decimal point", "bad");
      if (!quiet && /cross|one|dot/.test(r.why)) snd("bad");
      return false;
    }
    state = r.state; note = ""; disarmReveal();
    if (!played) { played = true; report("move", {}); } // the game counts as played from its first edit (8.1)
    // a made line is said once, in the hint line (R7); only a reward gets the toast
    if (r.award) { toast("Three clean lines: +1 " + NAME[r.award]); snd("power"); }
    else if (r.full) toast("Three clean lines. Power-ups full", "info"); // R15: a skipped reward is said
    if (r.solved) runs[mode].streak = state.helped ? 0 : runs[mode].streak + 1;
    if (r.solved && state.mode === "daily") { try { if (PG && PG.dailyPart) PG.dailyPart("six", state.solved + " of 6"); } catch (e) { /* no card line */ } }
    persist(); render();
    if (r.solved) { // trophies (REDESIGN.md 8.4); the made line is the moment, so a trophy toast follows it
      var L = E.line(state), n = signs(state.cur);
      var got = report("solve", { tier: L.t, helped: !!state.helped, sqrt: n.sqrt, fact: n.fact, mode: state.mode, round: state.round,
        streak: runs[mode].streak, daily: state.mode === "daily" });
      if (got.length) lastTro = { at: Date.now(), ids: got };
    }
    return true;
  }
  var played = false;
  // a trophy a made line earned is toasting for a moment (2.2 s); if the end card opens in that moment, the trophy moves
  // onto the card as a pill and the toast goes, so nothing ever covers the card (R7)
  var lastTro = { at: 0, ids: [] }, TOAST_MS = 3000;
  // the end of a Climb round, a Climb run or the Daily: the card is up first, so a trophy shows as a pill on it (R7)
  function endRun(revealed) {
    // D9 (TRIAGE4): a Daily counts as finished (trophies, the Today chip, the streak) only when all six lines were
    // made; one given up with Show answer is not made. An unfinished Daily ends as "daily-open", daily:false.
    var daily = state.mode === "daily", full = daily && E.dailyDone(state);
    var ids = report("end", { mode: daily && !full ? "daily-open" : state.mode, solved: state.solved, round: state.round, daily: full });
    if (lastTro.ids.length && Date.now() - lastTro.at < TOAST_MS) ids = lastTro.ids.concat(ids.filter(function (id) { return lastTro.ids.indexOf(id) < 0; }));
    lastTro = { at: 0, ids: [] };
    K.clearToast(); // at once: kit.js would also hide it within 60 ms of the card showing, but never let it sit on the card
    TR && TR.pills ? TR.pills($("over-pills"), ids) : null;
    // the Today chip keeps the day's best: the fewest power-ups used (a replay of the Daily can only improve it)
    if (full) { try { if (PG) PG.daily("six", "6 made" + (state.used ? " · " + state.used + " power-up" + (state.used === 1 ? "" : "s") : ""), { score: state.used | 0, low: true }); } catch (e) { /* no card line */ } }
    if ((revealed && state.mode === "climb") || (daily && !full)) { snd("lose"); snd("buzz", "lose"); }
    else { snd("win"); snd("buzz", "win"); if (state.mode === "climb" && state.round > runBest) later(400, function () { snd("best"); }, true); }
  }
  function doEdit(act, quiet) { return apply(E.edit(state, act), quiet); }
  function activate(id) {
    if (!E.useable(state, id)) { // a slot that cannot act explains itself (R5), the same for keys 1-4 and taps
      var d = PW.filter(function (x) { return x.id === id; })[0];
      note = P.info(d, state.power, E.why(state, id), { earn: EARN }); snd("bad"); render(); return;
    }
    var r = E.use(state, id);
    if (!r.ok) return;
    disarmReveal(); state = r.state; anchor = -1; bracketMode = false; note = "";
    if (id === "hint" && r.step) {
      var st = r.step, sol = E.line(state).sol;
      toast(st.kind === "gap" ? "Hint: the " + ord(st.i) + " gap is " + (sol.g[st.i] === "j" ? "joined" : sol.g[st.i] === "." ? "a decimal point" : E.SYM[sol.g[st.i]])
        : st.kind === "un" ? "Hint: the " + ord(st.i) + " number takes " + (SIGN[sol.u[st.i]] || "no sign")
        : st.kind === "brx" ? "Hint: that bracket is not needed" : "Hint: group numbers " + (st.b[0] + 1) + " to " + (st.b[1] + 1), "info");
    } else if (id === "skip") { toast("New line", "info"); cursor = 0; disarm(); runs[mode].streak = 0; } // Skip is help
    else if (id === "undo") toast("Took back the last edit", "info"); // gold is for rewards only (R7)
    persist(); render();
  }
  // an armed two-step never carries over to another line, mode or game
  function disarm() { disarmReveal(); disarmClear(); }
  function nextLine() {
    var r = E.next(state); if (!r.ok) return; disarm();
    state = r.state; cursor = 0; anchor = -1; bracketMode = false; note = ""; persist(); render();
    if (r.round) endRun(false);
  }
  function again() {
    if (!state.over) return;
    if (state.mode === "daily") return setMode("climb");
    if (state.ended) return startNew();
    disarm();
    state = E.nextRound(state).state; cursor = 0; note = ""; viewing = false; persist(); render();
  }
  function setMode(m) {
    if (m === mode) return;
    disarm(); games[mode] = state; mode = m;
    if (m === "daily" && games.daily.start !== K.daySeed()) { games.daily = E.newGame(K.daySeed(), "daily"); runs.daily = { used: 0, streak: 0 }; }
    state = games[m]; cursor = 0; anchor = -1; bracketMode = false; drag = null; note = ""; viewing = false; persist(); render();
  }
  function startNew() {
    disarm();
    state = mode === "daily" ? E.newGame(K.daySeed(), "daily") : E.newGame(K.freshSeed(), "climb");
    runs[mode] = { used: 0, streak: 0 };
    if (mode === "climb") runBest = best;
    cursor = 0; anchor = -1; bracketMode = false; note = ""; viewing = false; persist(); render();
  }
  function pickTile(k) {
    if (state.done) return;
    if (anchor < 0) { anchor = k; render(); return; }
    var a = anchor; anchor = -1; bracketMode = false;
    if (a === k) { render(); return; }
    if (!doEdit({ k: "br", i: a, j: k })) render();
  }

  // ---------- pointer: tap a gap or number, drag across numbers for a bracket, tap a bracket ----------
  function tileAt(x, y) {
    var el = document.elementFromPoint(x, y);
    while (el && el !== boardEl && !(el.dataset && el.dataset.i !== undefined && el.classList.contains("num"))) el = el.parentElement;
    return el && el !== boardEl ? +el.dataset.i : -1;
  }
  // 5.11: every input first ends the running animation (end state now, pending steps run, pending sounds dropped),
  // then is applied at once. Capture phase, so it runs before any handler below.
  ["pointerdown", "keydown"].forEach(function (t) { window.addEventListener(t, hush, true); });
  // S19 (craft #31): "(Enter)" is for keyboards: a key shows it, a touch or pen tap hides it (a mouse keeps it)
  function setKeyHint(on) { if (keyHint !== on) { keyHint = on; if (state.done && !state.over) render(); } }
  window.addEventListener("keydown", function () { setKeyHint(true); }, true);
  window.addEventListener("pointerdown", function (e) { if (e.pointerType === "touch" || e.pointerType === "pen") setKeyHint(false); }, true);
  // seeing the board after the end: a tap anywhere on it brings the summary back
  boardEl.addEventListener("click", function (e) { if (viewing && !(e.target.closest && e.target.closest(".over"))) showCard(); });
  $("over-view").addEventListener("click", function (e) { e.stopPropagation(); seeBoard(); });
  window.addEventListener("resize", function () { render(); });
  lineEl.addEventListener("pointerdown", function (e) {
    var k = tileAt(e.clientX, e.clientY); if (k < 0 || state.done) return;
    kbd = false; drag = { from: k, to: k, id: e.pointerId };
    e.preventDefault();
  });
  window.addEventListener("pointermove", function (e) {
    if (!drag || e.pointerId !== drag.id) return;
    var k = tileAt(e.clientX, e.clientY);
    if (k >= 0 && k !== drag.to) { drag.to = k; render(); }
  });
  window.addEventListener("pointerup", function (e) {
    if (!drag || e.pointerId !== drag.id) return;
    var d = drag; drag = null;
    var k = tileAt(e.clientX, e.clientY); if (k < 0) k = d.to;
    cursor = 2 * k;
    if (k !== d.from) { if (!doEdit({ k: "br", i: d.from, j: k })) render(); return; }
    if (bracketMode || anchor >= 0) return pickTile(k);
    if (!doEdit({ k: "un", i: k }, true)) render();
  });
  window.addEventListener("pointercancel", function () { if (drag) { drag = null; render(); } });
  lineEl.addEventListener("click", function (e) {
    var g = e.target.closest && e.target.closest(".gp"); if (!g) return;
    cursor = 2 * +g.dataset.g + 1; kbd = false;
    if (!doEdit({ k: "gap", i: +g.dataset.g }, true)) render();
  });
  barsEl.addEventListener("click", function (e) {
    var b = e.target.closest && e.target.closest(".bar"); if (!b || b.dataset.x === undefined) return;
    doEdit({ k: "bu", x: +b.dataset.x });
  });
  $("brk").addEventListener("click", function () { bracketMode = !bracketMode; anchor = -1; note = ""; render(); });
  // Clear asks first once the line has something on it: getting it back would cost an Undo charge
  var clearArmed = null;
  function disarmClear() { if (clearArmed) clearTimeout(clearArmed); clearArmed = null; $("clear").textContent = "Clear"; }
  $("clear").addEventListener("click", function () {
    if (state.done || E.sameM(state.cur, E.blank(state.cur.u.length))) return disarmClear();
    if (!clearArmed) { K.clearToast(); $("clear").textContent = "Sure? Clear"; clearArmed = setTimeout(disarmClear, 3000); return; }
    disarmClear(); anchor = -1; bracketMode = false; doEdit({ k: "clear" }, true);
  });
  $("next").addEventListener("click", nextLine);
  // Show answer: two taps (it ends a Climb run), no blocking confirm() dialog; the first tap says what it costs
  var revealArmed = null;
  function disarmReveal() {
    if (revealArmed) { clearTimeout(revealArmed); note = ""; }
    revealArmed = null; $("reveal").textContent = "Show answer"; $("reveal").classList.remove("armed");
  }
  $("reveal").addEventListener("click", function () {
    var b = $("reveal");
    if (!revealArmed) {
      var climb = state.mode === "climb";
      K.clearToast(); // a toast must never hide this warning (round 2: a Hint toast covered it and a run was lost)
      b.textContent = climb ? "Sure? Ends run" : "Sure? Show it"; b.classList.add("armed");
      note = climb ? "This ends the Climb run. Tap again to show it." : "This gives up the line. Tap again to show it.";
      // a Tier 1 line that needs a group also says so (round 3: players gave up at the first bracket line), after the
      // cost (round 4, mechanics #2: the warning comes first)
      if (E.line(state).h === 1 && !state.cur.b.length) note = (climb ? "Tap again to end the run." : "Tap again to give up.") + " This line needs ( ) Brackets.";
      render();
      var asked = note;
      revealArmed = setTimeout(function () { revealArmed = null; b.textContent = "Show answer"; b.classList.remove("armed"); if (note === asked) { note = ""; render(); } }, 3000); return;
    }
    disarmReveal(); note = "";
    var r = E.reveal(state); if (!r.ok) return;
    state = r.state; anchor = -1; bracketMode = false; runs[mode].streak = 0; persist(); render();
    if (state.over) endRun(true);
  });
  $("again").addEventListener("click", again);
  Array.prototype.forEach.call($("modes").children, function (b) { b.addEventListener("click", function () { setMode(b.dataset.mode); }); });
  K.twoStep($("new"), function () { return state.edits > 0 && !state.over; }, startNew);

  // ---------- keyboard: arrows move, Space/Up/Down cycle, type + - x / j . r ! ( ) ----------
  var OPKEY = { "+": "+", "-": "-", "*": "*", "x": "*", "X": "*", "/": "/", "j": "j", ".": "." };
  window.addEventListener("keydown", function (e) {
    if (e.metaKey || e.ctrlKey || e.altKey) return;
    if (window.NumbericsUI && window.NumbericsUI.open()) return; // a sheet is open: no game keys
    var n = E.line(state).n.length, max = 2 * n - 2, key = e.key;
    // Enter or Space on a focused button or link is that control's own click, never a game action (R9, R17);
    // a focused link or form field keeps every key (the gaps are buttons, so typing on them still edits)
    var tag = e.target && e.target.tagName;
    if (tag === "A" || tag === "INPUT" || tag === "SELECT" || tag === "TEXTAREA") return;
    if ((key === "Enter" || key === " ") && tag === "BUTTON") return;
    kbd = true;
    var pi = ["1", "2", "3", "4"].indexOf(key);
    if (pi >= 0) { activate(PW[pi].id); return; }
    if (key === "Escape") { if (viewing) return showCard(); anchor = -1; bracketMode = false; note = ""; render(); return; }
    if (state.over) { if (key === "Enter" || key === " " || key === "Escape") { e.preventDefault(); if (viewing) showCard(); else if (key === "Enter") again(); } return; }
    if (state.done) { if (key === "Enter" || key === " ") { e.preventDefault(); nextLine(); } return; }
    var onGap = cursor % 2 === 1, k = Math.floor(cursor / 2);
    if (key === "ArrowLeft" || key === "ArrowRight") { e.preventDefault(); cursor = Math.max(0, Math.min(max, cursor + (key === "ArrowLeft" ? -1 : 1))); render(); return; }
    if (key === " " || key === "Enter" || key === "ArrowUp" || key === "ArrowDown") {
      e.preventDefault(); var dir = key === "ArrowDown" ? -1 : 1;
      if (onGap) doEdit({ k: "gap", i: k, dir: dir }, true); else if (anchor >= 0 || bracketMode) pickTile(k); else doEdit({ k: "un", i: k, dir: dir }, true);
      return;
    }
    if (OPKEY[key]) {
      if ((key === "j" || key === ".") && !E.canJoin(state)) { disarmReveal(); toast("Joining digits arrives at Tier 4", "bad"); snd("bad"); return; }
      e.preventDefault();
      var gi = onGap ? k : Math.min(k, n - 2);
      cursor = Math.min(max, 2 * gi + 2); // moved first, so one draw shows both (a second draw would cut the flip short)
      if (!doEdit({ k: "gap", i: gi, op: OPKEY[key] }, true)) render();
      return;
    }
    var t = k, cu = state.cur.u[t];
    if (key === "r" || key === "s") { doEdit({ k: "un", i: t, u: cu === 0 ? 1 : cu === 1 ? 3 : cu === 2 ? 4 : cu === 3 ? 0 : 2 }, true); return; }
    if (key === "!") { doEdit({ k: "un", i: t, u: [2, 4, 0, 4, 1][cu] }, true); return; }
    if (key === "(") { anchor = t; render(); return; }
    if (key === ")") { if (anchor >= 0) pickTile(t); return; }
    if (key === "Backspace" || key === "Delete") {
      e.preventDefault();
      if (onGap) doEdit({ k: "gap", i: k, op: "" }, true);
      else {
        var inner = state.cur.b.map(function (b, x) { return [b, x]; }).filter(function (p) { return p[0][0] <= t && t <= p[0][1]; })
          .sort(function (a, b) { return (a[0][1] - a[0][0]) - (b[0][1] - b[0][0]); })[0];
        if (cu) doEdit({ k: "un", i: t, u: 0 }, true); else if (inner) doEdit({ k: "br", i: inner[0][0], j: inner[0][1] }, true);
      }
      return;
    }
    if (key === "b") { // cycle the sign of the innermost bracket around the cursor
      var inb = state.cur.b.map(function (b, x) { return [b, x]; }).filter(function (p) { return p[0][0] <= t && t <= p[0][1]; })
        .sort(function (a, b) { return (a[0][1] - a[0][0]) - (b[0][1] - b[0][0]); })[0];
      if (inb) doEdit({ k: "bu", x: inb[1] }, true);
      return;
    }
    if (key === "c") $("clear").click(); // the same two-step as the button
  });

  render();

  // ---------- how to play (REDESIGN.md 1.3, 9.6): three steps, a small picture and one sentence each ----------
  function mt(v, cls) { return '<span class="mt' + (cls ? " " + cls : "") + '"' + (cls ? "" : ' style="--h:' + K.hue(level(String(v))) + '"') + ">" + v + "</span>"; }
  var STEPS = [
    { picture: '<div class="eq">' + mt(2) + '<span class="hg">+</span>' + mt(2) + "</div>", text: "Tap a gap to put a sign there." },
    { picture: '<div class="eq sm">' + mt(2) + '<span class="op">+</span>' + mt(2) + '<span class="op">+</span>' + mt(2) + '<span class="op">=</span>' + mt(6, "gold") + "</div>", text: "Make the line equal six." },
    { picture: '<div class="eq"><span class="op">(</span>' + mt(3) + '<span class="op">)!</span><span class="op">=</span>' + mt(6, "gold") + "</div>", text: "Use brackets, roots and ! when you need them." }
  ];
  // the family's one sheet (shared/howto.js, TRIAGE4 D8): it opens by itself once, on a first visit with nothing saved
  var how = null, demoed = false;
  function howto() { if (how) how.open(); }
  document.addEventListener("DOMContentLoaded", function () {
    var U = window.NumbericsUI; if (!U || !U.howto) return;
    how = U.howto("six", { title: "Six", steps: STEPS, saved: !!loaded || demoed });
  });
  // Screenshot hook (tools/shots.cjs): a fixed mid-round state, not reachable from the UI.
  window.__demo = function () {
    demoed = true; if (window.NumbericsUI && window.NumbericsUI.current() === "howto") window.NumbericsUI.close();
    var s = E.newGame(2026, "climb");
    var pick = function (n) { var id = E.BANK.findIndex(function (b) { return b.n === n; }); var b = E.BANK[id]; return { id: id, t: b.t, n: b.n.split(" "), g: b.g, d: b.d, h: b.h, sol: b.s }; };
    s.lines = ["1 1 1", "12 12 12", "37 37 37", "18 18 18", "8 8 8", "0 0 0"].map(pick); // a Tier 3 round
    s.round = 3; s.idx = 4; s.solved = 16; s.edits = 9; s.streak = 0;
    s.cur = { g: ["/", "+"], u: [0, 0, 0], b: [[0, 2, 1]] };
    s.power = { hint: 1, skip: 1, peek: 2, undo: 1 };
    mode = "climb"; drag = null; anchor = -1; bracketMode = false; cursor = 0; state = s; render();
  };
  window.__six = { get state() { return state; }, set state(s) { state = s; shown = null; render(); }, render: render, E: E,
                   setMode: setMode };
})();
