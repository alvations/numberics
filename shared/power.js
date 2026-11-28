/* SPDX-License-Identifier: Apache-2.0 | Copyright 2026 alvations (Melon Lab)
 * One power-up system for every Numberics game (docs/ROADMAP.md section 0a).
 * Pure stock helpers (engines use these, Node-testable) + a tray renderer (clients use this).
 * Rules: 4 slots; a run starts with one Undo (games may override); charges are earned by play, capped at 9;
 * Undo restores the whole snapshot INCLUDING the stock, so rewinding never farms; a power-up never earns one. */
(function (root, factory) {
  if (typeof module === "object" && module.exports) module.exports = factory();
  else root.NumbericsPower = factory();
})(typeof self !== "undefined" ? self : this, function () {
  "use strict";
  var CAP = 9;
  function stock(names, start) {
    var s = {}; names.forEach(function (n) { s[n] = 0; });
    Object.keys(start || {}).forEach(function (n) { s[n] = start[n]; });
    return s;
  }
  function total(s) { return Object.keys(s).reduce(function (a, k) { return a + s[k]; }, 0); }
  // Award one charge chosen by r in [0,1) among `names` still under the cap. Returns the name, or null.
  function award(s, names, r) {
    var open = names.filter(function (n) { return (s[n] || 0) < CAP; });
    if (!open.length) return null;
    var n = open[Math.floor(r * open.length)]; s[n] = (s[n] || 0) + 1; return n;
  }
  function spend(s, name) { if (!s[name]) return false; s[name]--; return true; }

  // Tray: defs = [{id, label, desc, earn?}] (4, Undo first); opts = {armed, disabled(id), onUse(id), earn, hint, onInfo}.
  // Buttons are never `disabled`: aria-disabled + class "empty", and a tap explains why.
  function info(d, s, why, opts) {
    var desc = (d.desc || d.title || ""), t = d.label + ": " + desc + " ", w = typeof why === "string" && why;
    if (w) t += why;
    else if (!s[d.id]) t += (d.earn || (opts && opts.earn) || "");
    t = t.trim();
    if (typeof document !== "undefined") { LAST = {}; LAST[t] = { label: d.label, desc: desc, why: !!w }; }
    return t;
  }
  function tray(el, defs, s, opts) {
    opts = opts || {};
    el.textContent = "";
    defs.forEach(function (d, i) {
      var b = document.createElement("button");
      var why = opts.disabled ? opts.disabled(d.id) : false;
      var empty = !s[d.id] || !!why;
      b.type = "button"; b.className = "pw" + (opts.armed === d.id ? " armed" : "") + (empty ? " empty" : "");
      if (empty) b.setAttribute("aria-disabled", "true");
      b.appendChild(document.createTextNode(d.label));
      var n = document.createElement("i"); n.textContent = s[d.id] || 0; b.appendChild(n);
      b.title = (i + 1) + ": " + d.label + ". " + (d.desc || d.title || "");
      b.setAttribute("aria-label", d.label + ", " + (s[d.id] || 0) + " left. " + (d.desc || d.title || ""));
      b.addEventListener("click", function () {
        if (empty) {
          var t = info(d, s, why, opts);
          if (opts.onInfo) opts.onInfo(d.id, t); else if (opts.hint) opts.hint.textContent = t;
          return;
        }
        // arming or using a power-up clears any toast, so targeting instructions are never covered
        try { if (typeof NumbericsKit !== "undefined") NumbericsKit.clearToast(); } catch (e) { /* no kit */ }
        if (opts.onUse) opts.onUse(d.id);
      });
      el.appendChild(b);
    });
  }
  // TRIAGE6 S1: the hint never grows past one line, so it never moves the board. A line too long shows its first
  // sentence (a power-up: its name and reason, or what it does); the rest is for screen readers only (textContent is
  // unchanged) and How to play has it. LAST: info() text -> its parts.
  var LAST = {};
  function parts(t) { // sentences, each with its trailing space
    var out = [], re = /[.?!](\s+)(?=\S)/g, at = 0, m;
    while ((m = re.exec(t))) { out.push(t.slice(at, m.index + 1 + m[1].length)); at = m.index + 1 + m[1].length; }
    out.push(t.slice(at));
    var last = out.pop(), m2 = /^(.*\S)(\s+\([^()]*\)\.?)$/.exec(last); // "(Esc cancels)" at the end
    if (m2) out.push(m2[1], m2[2]); else out.push(last);
    return out.filter(function (x) { return x; });
  }
  function oneLine(h) {
    var lh = parseFloat(getComputedStyle(h).lineHeight) || parseFloat(getComputedStyle(h).fontSize) * 1.45, tops = {}, n = 0;
    var w = document.createTreeWalker(h, 4, null), t;
    while ((t = w.nextNode())) {
      if (t.parentNode.closest && t.parentNode.closest(".nm-sr")) continue;
      var r = document.createRange(); r.selectNodeContents(t);
      Array.prototype.forEach.call(r.getClientRects(), function (x) { if (x.width > 1) { var k = Math.round(x.top / (lh / 2)); if (!tops[k]) { tops[k] = 1; n++; } } });
    }
    return n <= 1;
  }
  // show: the parts on show; one inline wrapper keeps a flex hint (Four, Nine) one run of text
  function build(h, segs, show) {
    var wrap = document.createElement("span"); wrap.className = "nm-fit";
    segs.forEach(function (s, i) {
      if (show.indexOf(i) >= 0) wrap.appendChild(document.createTextNode(s));
      else { var sp = document.createElement("span"); sp.className = "nm-sr"; sp.textContent = s; wrap.appendChild(sp); }
    });
    h.textContent = ""; h.appendChild(wrap);
  }
  function fit(h) {
    if (!h || h.querySelector("*:not(.nm-sr):not(.nm-fit)")) return; // Four's Tune picker
    var full = h.textContent; if (!full || h.getClientRects().length === 0) return;
    if (h.querySelector(".nm-fit")) h.textContent = full;
    if (oneLine(h)) return done(h);
    var p = LAST[full], tries = [];
    if (p) {
      var head = p.label + ": ", segs = [head].concat(parts(full.slice(head.length)));
      var nd = parts(p.desc).length, all = segs.map(function (x, i) { return i; });
      if (p.why) tries.push([segs, [0].concat(all.slice(1 + nd))]);
      tries.push([segs, all.slice(0, 1 + nd)]);
      tries.push([segs, [0, 1]]);
    } else {
      var sg = parts(full);
      for (var k = sg.length - 1; k >= 1; k--) tries.push([sg, sg.map(function (x, i) { return i; }).slice(0, k)]);
    }
    for (var i = 0; i < tries.length; i++) { build(h, tries[i][0], tries[i][1]); if (oneLine(h)) break; }
    done(h);
  }
  function done(h) { if (h.__nmObs) h.__nmObs.takeRecords(); } // our own writes do not wake it
  function watch(h) {
    if (!h || h.__nmObs || typeof MutationObserver === "undefined") return;
    h.__nmObs = new MutationObserver(function () { fit(h); });
    h.__nmObs.observe(h, { childList: true, characterData: true, subtree: true });
    fit(h);
    var t = null;
    if (typeof addEventListener === "function") addEventListener("resize", function () { clearTimeout(t); t = setTimeout(function () { fit(h); }, 100); });
  }
  if (typeof document !== "undefined" && document.getElementById) {
    var go = function () { watch(document.getElementById("hint")); };
    if (document.getElementById("hint")) go(); else document.addEventListener("DOMContentLoaded", go);
  }
  return { CAP: CAP, stock: stock, total: total, award: award, spend: spend, tray: tray, info: info, fit: fit };
});
