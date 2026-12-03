(function () {
  "use strict";
  var $ = function (id) { return document.getElementById(id); };
  var root = document.documentElement;
  var loader = $("loader"), pct = $("pct"), statusEl = $("status"),
      roleEl = $("role"), nameEl = $("name"), warp = $("warp");
  var reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
  var fine = matchMedia("(hover: hover) and (pointer: fine)").matches;
  var HOME = "home.html";
  var leaving = false;

  /* ---------- name: split into letters (CSS animates .ch) ---------- */
  var idx = 0;
  Array.prototype.forEach.call(nameEl.querySelectorAll(".w"), function (w) {
    var t = w.getAttribute("data-t") || "";
    w.textContent = "";
    for (var i = 0; i < t.length; i++) {
      var s = document.createElement("span");
      s.className = "ch";
      s.setAttribute("aria-hidden", "true");
      s.style.setProperty("--i", idx++);
      s.textContent = t.charAt(i);
      w.appendChild(s);
    }
  });

  /* ---------- role line: scramble text (letters only) ---------- */
  var roles = ["Web Developer", "Graphic Designer", "Digital Creator"];
  var glyphs = "ABCDEFGHIJKLMNOPQRSTUVWXYZ";
  function scramble(text, done) {
    var frame = 0, total = 28;
    (function tick() {
      var out = "";
      for (var i = 0; i < text.length; i++) {
        var reveal = (i / text.length) * total * 0.6;
        out += frame > reveal + 6 || text.charAt(i) === " "
          ? text.charAt(i)
          : glyphs.charAt((Math.random() * glyphs.length) | 0);
      }
      roleEl.textContent = out;
      if (frame++ < total) setTimeout(tick, 32);
      else { roleEl.textContent = text; done && done(); }
    })();
  }
  function roleLoop(i) {
    if (leaving) return;
    scramble(roles[i % roles.length], function () {
      setTimeout(function () { roleLoop(i + 1); }, 1100);
    });
  }
  if (reduce) roleEl.textContent = roles.join("  \u2022  "); else roleLoop(0);

  /* ---------- loading progress ---------- */
  var steps = [
    [0, "Initializing"], [25, "Loading assets"], [55, "Building interface"],
    [85, "Almost there"]
  ];
  var pageLoaded = document.readyState === "complete";
  addEventListener("load", function () { pageLoaded = true; });

  function setProgress(v) {
    pct.textContent = v < 10 ? "0" + v : String(v);
    root.style.setProperty("--p", v + "%");
    root.style.setProperty("--pn", v / 100);
    for (var i = steps.length - 1; i >= 0; i--) {
      if (v >= steps[i][0]) { statusEl.textContent = steps[i][1]; break; }
    }
  }

  function finish() {
    setProgress(100);
    statusEl.textContent = "Ready";
    loader.classList.add("done");
    setTimeout(go, 800);
  }

  function go() {
    if (leaving) return;
    leaving = true;
    try { sessionStorage.setItem("kn-enter", "1"); } catch (e) {}
    if (reduce) { location.href = HOME; return; }
    warp.classList.add("on");
    setTimeout(function () { location.href = HOME; }, 1900);
  }

  if (reduce) {
    finish();
  } else {
    var t0 = performance.now(), dur = 3200;
    (function tick(now) {
      var p = Math.min(1, ((now || performance.now()) - t0) / dur);
      var e = p < 0.5 ? 2 * p * p : 1 - Math.pow(-2 * p + 2, 2) / 2; // ease in-out
      var v = Math.round(e * 100);
      if (v >= 100 && !pageLoaded) v = 99; // wait for the page to fully load
      setProgress(v);
      if (p < 1 || !pageLoaded) requestAnimationFrame(tick);
      else finish();
    })(t0);
  }

  /* ---------- background canvas: particles + links ---------- */
  var cv = $("fx"), ctx = cv.getContext("2d");
  var W, H, pts = [], mouse = { x: -999, y: -999 }, running = true, last = 0;
  var spr = document.createElement("canvas");
  spr.width = spr.height = 64;
  (function () {
    var s = spr.getContext("2d"), g = s.createRadialGradient(32, 32, 0, 32, 32, 32);
    g.addColorStop(0, "rgba(255,140,80,1)");
    g.addColorStop(0.25, "rgba(253,80,4,.55)");
    g.addColorStop(1, "rgba(253,80,4,0)");
    s.fillStyle = g; s.fillRect(0, 0, 64, 64);
  })();

  function size() {
    var dpr = Math.min(devicePixelRatio || 1, 2);
    W = innerWidth; H = innerHeight;
    cv.width = W * dpr; cv.height = H * dpr;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    var n = Math.min(fine ? 80 : 40, Math.round((W * H) / 17000));
    pts = [];
    for (var k = 0; k < n; k++) pts.push({
      x: Math.random() * W, y: Math.random() * H,
      vx: (Math.random() - 0.5) * 0.22, vy: (Math.random() - 0.5) * 0.22,
      r: Math.random() * 1.2 + 0.5, glow: Math.random() < 0.22, ph: Math.random() * 6.28
    });
  }

  function frame(now) {
    if (!running) return;
    var dt = Math.min(2.5, (now - last) / 16.7 || 1);
    last = now;
    ctx.clearRect(0, 0, W, H);
    var L = Math.min(140, W / 5), L2 = L * L, i, j, p, q;
    for (i = 0; i < pts.length; i++) {
      p = pts[i];
      p.x += p.vx * dt; p.y += p.vy * dt;
      if (p.x < -10) p.x = W + 10; else if (p.x > W + 10) p.x = -10;
      if (p.y < -10) p.y = H + 10; else if (p.y > H + 10) p.y = -10;
      var dx = mouse.x - p.x, dy = mouse.y - p.y, d2 = dx * dx + dy * dy;
      if (d2 < 22500 && d2 > 1) {
        var f = (1 - Math.sqrt(d2) / 150) * 0.035 * dt;
        p.x += dx * f; p.y += dy * f;
      }
      if (p.glow) {
        var a = 0.55 + 0.45 * Math.sin(now / 900 + p.ph), s = 26 + 10 * a;
        ctx.globalAlpha = a * 0.8;
        ctx.drawImage(spr, p.x - s / 2, p.y - s / 2, s, s);
        ctx.globalAlpha = 1;
      }
      ctx.fillStyle = "rgba(255,150,100,.7)";
      ctx.beginPath(); ctx.arc(p.x, p.y, p.r, 0, 6.283); ctx.fill();
      for (j = i + 1; j < pts.length; j++) {
        q = pts[j];
        var x = p.x - q.x, y = p.y - q.y, dd = x * x + y * y;
        if (dd < L2) {
          ctx.strokeStyle = "rgba(253,80,4," + (0.2 * (1 - Math.sqrt(dd) / L)).toFixed(3) + ")";
          ctx.lineWidth = 0.7;
          ctx.beginPath(); ctx.moveTo(p.x, p.y); ctx.lineTo(q.x, q.y); ctx.stroke();
        }
      }
    }
    if (!reduce) requestAnimationFrame(frame);
  }

  size();
  requestAnimationFrame(frame);
  addEventListener("resize", function () { size(); if (reduce) requestAnimationFrame(frame); });
  document.addEventListener("visibilitychange", function () {
    running = !document.hidden;
    if (running) { last = performance.now(); requestAnimationFrame(frame); }
  });
  addEventListener("pointermove", function (e) { mouse.x = e.clientX; mouse.y = e.clientY; });
  document.addEventListener("pointerleave", function () { mouse.x = mouse.y = -999; });

  /* coming back with the browser back button */
  addEventListener("pageshow", function (e) {
    if (e.persisted) { leaving = false; warp.classList.remove("on"); }
  });
})();