(function () {
  "use strict";
  var $ = function (id) { return document.getElementById(id); };
  var all = function (sel, root) { return [].slice.call((root || document).querySelectorAll(sel)); };
  var norm = function (s) { return (s || "").normalize("NFKD").replace(/[̀-ͯ]/g, "").toLowerCase(); };
  function readJSON(id) { try { return JSON.parse($(id).textContent); } catch (e) { return null; } }
  function store(k, v) { try { if (v === undefined) return localStorage.getItem(k); localStorage.setItem(k, v); } catch (e) { return null; } }

  /* theme: system by default, remembered per viewer */
  var tb = $("theme-btn"), root = document.documentElement;
  function isDark() { var t = root.dataset.theme; return t ? t === "dark" : window.matchMedia("(prefers-color-scheme: dark)").matches; }
  function label() { if (tb) tb.textContent = isDark() ? "House lights" : "Lights down"; }
  if (tb) { label(); tb.addEventListener("click", function () { var n = isDark() ? "light" : "dark"; root.dataset.theme = n; store("chime-theme", n); label(); }); }

  /* reading progress */
  var pr = $("progress");
  if (pr) window.addEventListener("scroll", function () {
    var h = document.documentElement, max = h.scrollHeight - h.clientHeight;
    pr.style.width = (max > 0 ? (h.scrollTop / max) * 100 : 0) + "%";
  }, { passive: true });

  /* footnotes: hover or focus shows the source title */
  all("sup.fn a").forEach(function (a) {
    var li = $("src-" + a.dataset.n); if (li) a.title = li.textContent.trim();
  });

  /* chip groups + search filter helper */
  function filter(input, chipsSel, items, attrS, attrK) {
    var q = $(input), k = "", chips = all(chipsSel);
    function go() {
      var t = norm(q ? q.value.trim() : ""), n = 0;
      items.forEach(function (el) {
        var m = (!t || norm(el.dataset[attrS] || el.textContent).indexOf(t) > -1) && (!k || el.dataset[attrK] === k);
        el.classList.toggle("hide", !m); if (m) n++;
      });
      return n;
    }
    chips.forEach(function (b) { b.addEventListener("click", function () { k = b.dataset[attrK]; chips.forEach(function (x) { x.setAttribute("aria-pressed", x === b ? "true" : "false"); }); after(go()); }); });
    var cnt = null, after = function (n) { if (cnt) cnt.textContent = n + " of " + items.length; };
    if (q) q.addEventListener("input", function () { after(go()); });
    return function (c) { cnt = c; after(go()); };
  }
  [["so", "#sounds"], ["st", "#startups"], ["me", "#melodies"], ["ma", "#marks"]].forEach(function (t) {
    var rows = all("#" + t[0] + "-list tr");
    if (rows.length) filter(t[0] + "-q", t[1] + " .chips button", rows, "s", "k")($(t[0] + "-cnt"));
  });
  var gl = all("#gl-list li");
  if (gl.length) filter("gl-q", "#glossary .chips button", gl, "s", "x")(null);
  var tl = all("#tl-list li");
  if (tl.length) filter(null, "#timeline .chips button", tl, "s", "era")(null);

  /* the dinner chime: strike up to five bars to write a sound logo, choose a voice, ring it back */
  var dc = $("dc");
  if (dc) {
    var bars = [].slice.call(dc.querySelectorAll(".dc-b")), vs = [].slice.call(dc.querySelectorAll(".dc-v")), cv = $("dc-cv"), g = cv.getContext("2d"), txt = $("dc-txt");
    var NAMES = ["C", "D", "E", "F", "G", "A", "B", "C"], SEMI = [0, 2, 4, 5, 7, 9, 11, 12], MAX = 5;
    var seq = [{k: 1, d: 0}, {k: 5, d: 260}, {k: 4, d: 200}, {k: 7, d: 260}], fresh = true, last = 0, voice = "bell", lit = -1, timers = [], ac = null, out = null, bus = null;
    function ctx() {
      if (!ac) {
        ac = new (window.AudioContext || window.webkitAudioContext)(); out = ac.createDynamicsCompressor(); out.connect(ac.destination);
      }
      if (ac.state === "suspended") ac.resume();
      if (!bus) { bus = ac.createGain(); bus.gain.value = .6; bus.connect(out); }
    }
    /* partial ratio, level, decay seconds */
    var VOICES = {
      bell: {w: "sine", p: [[1, .5, 1.9], [2.76, .2, .9], [5.4, .09, .4], [8.93, .04, .2]]},
      glass: {w: "sine", p: [[1, .34, 1.1], [2, .16, .8], [3.01, .12, .5], [4.2, .05, .3]]},
      brass: {w: "sawtooth", p: [[.5, .13, .8], [1, .13, .7], [1.006, .13, .7]], lp: 2400},
      chip: {w: "square", p: [[1, .13, .22], [2, .05, .12]]}
    };
    function strike(k) {
      try { ctx(); } catch (e) { return; }
      var v = VOICES[voice], f = 523.25 * Math.pow(2, SEMI[k] / 12), t = ac.currentTime + .005, dst = bus;
      if (v.lp) { var q = ac.createBiquadFilter(); q.type = "lowpass"; q.frequency.value = v.lp; q.connect(bus); dst = q; }
      v.p.forEach(function (p) {
        var o = ac.createOscillator(), e = ac.createGain(); o.type = v.w; o.frequency.value = f * p[0];
        e.gain.setValueAtTime(0, t); e.gain.linearRampToValueAtTime(p[1], t + .006); e.gain.exponentialRampToValueAtTime(.0006, t + p[2]);
        o.connect(e); e.connect(dst); o.start(t); o.stop(t + p[2] + .03);
      });
    }
    function show(k) { var b = bars[k]; b.classList.remove("hit"); void b.offsetWidth; b.classList.add("hit"); }
    function draw() {
      var W = cv.width, H = cv.height, n = seq.length; g.clearRect(0, 0, W, H);
      g.strokeStyle = "rgba(207,227,212,.16)"; g.lineWidth = 1;
      for (var r = 0; r < 5; r++) { g.beginPath(); g.moveTo(0, 16 + r * 22); g.lineTo(W, 16 + r * 22); g.stroke(); }
      if (n) {
        var tot = 0, xs = seq.map(function (s, i) { tot += i ? s.d : 0; return tot; }), y = function (k) { return H - 16 - SEMI[k] / 12 * (H - 32); };
        var x = function (i) { return n === 1 ? W / 2 : 40 + xs[i] / tot * (W - 80); };
        g.strokeStyle = "#e6b84f"; g.lineWidth = 3; g.beginPath(); seq.forEach(function (s, i) { if (i) g.lineTo(x(i), y(s.k)); else g.moveTo(x(i), y(s.k)); }); g.stroke();
        seq.forEach(function (s, i) { g.beginPath(); g.arc(x(i), y(s.k), i === lit ? 14 : 9, 0, 7); g.fillStyle = i === lit ? "#fff3cf" : "#e6b84f"; g.fill(); });
        var ms = tot + 300;
        txt.textContent = seq.map(function (s) { return NAMES[s.k]; }).join(" ") + " - " + n + (n === 1 ? " note" : " notes") + ", " + (ms / 1000).toFixed(1) + " seconds";
      } else txt.textContent = "Strike a bar.";
      $("dc-play").disabled = $("dc-clear").disabled = !n;
    }
    function hush() {
      timers.forEach(clearTimeout); timers = []; lit = -1;
      if (bus) { var old = bus; bus = null; old.gain.setTargetAtTime(0, ac.currentTime, .02); setTimeout(function () { old.disconnect(); }, 150); }
    }
    function ring() {
      hush(); var at = 0;
      seq.forEach(function (s, i) { at += i ? s.d : 0; timers.push(setTimeout(function () { lit = i; strike(s.k); show(s.k); draw(); }, at)); });
      timers.push(setTimeout(function () { lit = -1; draw(); }, at + 420));
      fresh = true;
    }
    bars.forEach(function (b, k) {
      b.addEventListener("click", function () {
        var now = performance.now();
        if (timers.length) hush();
        if (fresh || seq.length >= MAX) { seq = []; fresh = false; }
        seq.push({k: k, d: seq.length ? Math.max(110, Math.min(700, now - last)) : 0}); last = now;
        strike(k); show(k); draw();
      });
    });
    vs.forEach(function (b) { b.addEventListener("click", function () { voice = b.getAttribute("data-v"); vs.forEach(function (x) { x.setAttribute("aria-pressed", x === b ? "true" : "false"); }); if (seq.length) ring(); }); });
    $("dc-play").addEventListener("click", ring);
    $("dc-clear").addEventListener("click", function () { hush(); seq = []; fresh = false; draw(); });
    document.addEventListener("visibilitychange", function () { if (document.hidden) { hush(); draw(); } });
    draw();
  }
  /* quiz */
  var qd = readJSON("quiz-data"), qz = $("quiz");
  if (qd && qz) {
    var score = 0, done = 0;
    qd.forEach(function (q, i) {
      var d = document.createElement("div"); d.className = "q";
      d.innerHTML = "<p><b>" + (i + 1) + ".</b> " + q.q.replace(/</g, "&lt;") + "</p>";
      q.options.forEach(function (o, j) {
        var b = document.createElement("button"); b.type = "button"; b.textContent = o;
        b.addEventListener("click", function () {
          if (d.dataset.done) return; d.dataset.done = 1; done++;
          if (j === q.answer) { score++; b.classList.add("right"); } else { b.classList.add("wrong"); d.querySelectorAll("button")[q.answer].classList.add("right"); }
          var w = document.createElement("p"); w.className = "why";
          w.innerHTML = q.why.replace(/</g, "&lt;") + (q.section ? ' <a href="/' + q.section + '/">Read more</a>' : "") + (done === qd.length ? " <b>Score: " + score + " of " + qd.length + ".</b>" : "");
          d.appendChild(w);
        });
        d.appendChild(b);
      });
      qz.appendChild(d);
    });
  }
})();
