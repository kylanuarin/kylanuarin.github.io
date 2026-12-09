/* ===== NAV: gliding pill + active link follows scroll (no more bounce) ===== */
(function () {
  var nav = document.querySelector(".navbar");
  if (!nav) return;
  var pill = nav.querySelector(".nav-pill");
  var links = [].slice.call(nav.querySelectorAll("a"));
  var sections = links.map(function (a) {
    return document.querySelector(a.getAttribute("href"));
  });
  var active = links[0],
    lit = null,
    hovering = false;
  var locked = false,
    lockTimer = null; // while a click-scroll is running, ignore scroll-spy
  var reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  function place(link) {
    if (!pill || !link) return;
    pill.style.width = link.offsetWidth + "px";
    pill.style.transform = "translateX(" + link.offsetLeft + "px)";
    pill.classList.add("ready");
    if (lit && lit !== link) lit.classList.remove("is-lit");
    link.classList.add("is-lit");
    lit = link;
  }
  function setActive(link) {
    if (!link || (link === active && lit === link)) {
      active = link || active;
      return;
    }
    active = link;
    links.forEach(function (a) {
      if (a === link) a.setAttribute("aria-current", "location");
      else a.removeAttribute("aria-current");
    });
    if (!hovering) place(link);
  }

  // which section is under the reading line right now?
  function spy() {
    if (locked) return;
    var line = window.innerHeight * 0.4,
      cur = 0;
    sections.forEach(function (s, i) {
      if (s && s.getBoundingClientRect().top <= line) cur = i;
    });
    if (
      window.innerHeight + window.scrollY >=
      document.documentElement.scrollHeight - 4
    )
      cur = links.length - 1;
    setActive(links[cur]);
  }
  var ticking = false;
  window.addEventListener(
    "scroll",
    function () {
      if (ticking) return;
      ticking = true;
      requestAnimationFrame(function () {
        ticking = false;
        spy();
      });
    },
    { passive: true },
  );

  function unlock() {
    locked = false;
    clearTimeout(lockTimer);
    window.removeEventListener("scrollend", unlock);
    spy();
    if (!hovering) place(active);
  }

  links.forEach(function (a, i) {
    a.addEventListener("mouseenter", function () {
      hovering = true;
      place(a);
    });
    a.addEventListener("focus", function () {
      hovering = true;
      place(a);
    });
    a.addEventListener("click", function (e) {
      var target = sections[i];
      if (!target) return;
      e.preventDefault();
      locked = true;
      setActive(a);
      place(a); // pill goes straight to the clicked link, once
      clearTimeout(lockTimer);
      window.addEventListener("scrollend", unlock);
      lockTimer = setTimeout(unlock, 1400); // fallback for browsers without scrollend
      target.scrollIntoView({
        behavior: reduce ? "auto" : "smooth",
        block: "start",
      });
      if (history.replaceState)
        history.replaceState(null, "", a.getAttribute("href"));
    });
  });
  nav.addEventListener("mouseleave", function () {
    hovering = false;
    place(active);
  });
  nav.addEventListener("focusout", function (e) {
    if (!nav.contains(e.relatedTarget)) {
      hovering = false;
      place(active);
    }
  });
  // user grabs the wheel/keys mid-scroll: stop locking so the pill follows again
  ["wheel", "touchstart", "keydown"].forEach(function (ev) {
    window.addEventListener(
      ev,
      function () {
        if (locked) unlock();
      },
      { passive: true },
    );
  });

  spy();
  place(active);
  window.addEventListener("resize", function () {
    place(hovering ? lit : active);
  });
  if (document.fonts && document.fonts.ready)
    document.fonts.ready.then(function () {
      place(hovering ? lit : active);
    });
})();

/* ===== HOME: typing animation ===== */
(function () {
  var el = document.getElementById("typed");
  if (!el) return;
  var phrases = [
    "Design beautiful interfaces.",
    "Build modern websites.",
    "Create seamless experiences.",
    "Turn ideas into reality.",
    "Bring creativity to life.",
  ];
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
    el.textContent = phrases[0];
    return;
  }
  var i = 0,
    j = 0,
    deleting = false;
  function loop() {
    var full = phrases[i];
    if (!deleting) {
      el.textContent = full.slice(0, ++j);
      if (j === full.length) {
        deleting = true;
        return setTimeout(loop, 1600);
      }
      setTimeout(loop, 55);
    } else {
      el.textContent = full.slice(0, --j);
      if (j === 0) {
        deleting = false;
        i = (i + 1) % phrases.length;
        return setTimeout(loop, 350);
      }
      setTimeout(loop, 28);
    }
  }
  loop();
})();

/* ===== HOME: hanging ID card (physics drop after the splash, drag to swing, click to flip) ===== */
(function () {
  var stage = document.getElementById("idStage");
  var tag = document.getElementById("tag");
  var lanyard = document.getElementById("lanyard");
  if (!stage || !tag || !lanyard) return;

  var RATIO = 591 / 1004,
    G0 = 0.3,
    G = G0,
    DAMP = 0.992; // G: mas maliit = mas mabagal ang sway
  var G_FALL0 = 0.5,
    G_FALL = G_FALL0,
    D_FALL = 0.955; // gravity habang bumabagsak
  // Phone sa Desktop mode: sobrang taas ng virtual screen pero makitid ang gilid, kaya ang haba ng lace
  // at ang bagsak ay hindi bagay (mukhang patay ang sway). Kaya ang physics ay gumagamit ng "effective
  // height" na may parehong proporsyon sa laptop. Ganun din ang gravity: naka-base sa effective height.
  var gs = 1;
  var reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  var fromLanding = document.documentElement.classList.contains("from-landing");
  var ax,
    ay,
    L,
    cw,
    left = 0,
    sw,
    sh;
  var x,
    y,
    px,
    py,
    tx,
    ty,
    gx = 0,
    gy = 0;
  var dragging = false,
    moved = false,
    sx = 0,
    sy = 0,
    running = false,
    last = 0,
    acc = 0;
  var falling = false,
    gNow = G,
    dropped = false;

  // "DEVELOPER" printed along the lace
  var lace = lanyard.querySelector(".lace-text");
  if (lace) lace.textContent = new Array(14).join("DEVELOPER  \u2022  ");

  function layout() {
    var r = stage.getBoundingClientRect();
    sw = r.width;
    sh = r.height;
    left = r.left;
    var vh = Math.min(sh, window.innerHeight, sw * 1.9); // sw * 1.9: laptop-like na proporsyon
    ax = sw / 2;
    ay = -Math.round(vh * 0.16);
    var avail = vh - vh * 0.38 - 24 - 56;
    cw = Math.max(150, Math.min(360, sw * 0.7, avail * RATIO));
    L = Math.max(110, vh * 0.345);
    gs = Math.max(1, Math.min(3.5, vh / 900));
    G = G0 * gs;
    G_FALL = G_FALL0 * gs;
    gNow = falling ? G_FALL : G;
    stage.style.setProperty("--card-w", cw + "px");
  }
  function rest() {
    x = px = ax;
    y = py = ay + L;
  }
  function startPos() {
    // nasa labas ng screen, sa taas
    var cardH = cw / RATIO + 24;
   
    x = ax + 18;
    px = x - 0.6;
    y = py = -cardH - 60;
  }

  function step() {
    if (dragging) {
      px = x;
      py = y;
      x = tx;
      y = ty;
    } else {
      var damp = falling ? D_FALL : DAMP;
      var vx = (x - px) * damp,
        vy = (y - py) * damp;
      px = x;
      py = y;
      x += vx;
      y += vy + gNow;
    }
    var minX = -left + cw / 2 + 6,
      maxX = window.innerWidth - left - cw / 2 - 6;
    x = Math.max(minX, Math.min(maxX, x));
    if (!falling && y < ay + 20) y = ay + 20;
    var dx = x - ax,
      dy = y - ay,
      d = Math.hypot(dx, dy);
    if (dragging) {
      var over = d - L;
      if (over > 0) {
        var soft = L + 140 * (1 - Math.exp(-over / 140));
        x = ax + (dx / d) * soft;
        y = ay + (dy / d) * soft;
      }
    } else if (d > L) {
      if (falling) {
        // SNAP: biglang hihigpit ang lace, tatalbog ng kaunti, yung gilid na lakas ay magiging swing
        var nx = dx / d,
          ny = dy / d;
        var vx0 = x - px,
          vy0 = y - py;
        x = ax + nx * L;
        y = ay + ny * L;
        var vn = vx0 * nx + vy0 * ny;
        px = x - (vx0 - 1.12 * vn * nx);
        py = y - (vy0 - 1.12 * vn * ny);
        falling = false;
        gNow = G;
      } else {
        var k = d + (L - d) * 0.28;
        x = ax + (dx / d) * k;
        y = ay + (dy / d) * k;
      }
    }
  }
  function render() {
    var dx = x - ax,
      dy = y - ay,
      d = Math.hypot(dx, dy);
    var ang = (-Math.atan2(dx, dy) * 180) / Math.PI;
    lanyard.style.left = ax + "px";
    lanyard.style.top = ay + "px";
    lanyard.style.height = d + "px";
    lanyard.style.transform = "rotate(" + ang + "deg)";
    tag.style.transform =
      "translate3d(" + (x - cw / 2) + "px," + y + "px,0) rotate(" + ang + "deg)";
  }
  function frame(ts) {
    // time-based: kahit lag ang phone, hindi mag-slow-motion ang pagbagsak
    acc += Math.min(ts - last, 140);
    last = ts;
    var n = 0;
    while (acc >= 16.67 && n < 9) {
      step();
      acc -= 16.67;
      n++;
    }
    render();
    var calm =
      !falling &&
      !dragging &&
      Math.abs(x - px) + Math.abs(y - py) < 0.03 &&
      Math.abs(x - ax) < 1.5;
    if (calm) {
      running = false;
      window.__knBusy = false;
      return;
    }
    requestAnimationFrame(frame);
  }
  function wake() {
    if (!running) {
      running = true;
      window.__knBusy = true; // pause the WebGL smoke (phones) while the card moves
      last = performance.now();
      acc = 0;
      requestAnimationFrame(frame);
    }
  }

  function flip() {
    var on = tag.classList.toggle("flipped");
    tag.setAttribute("aria-pressed", on ? "true" : "false");
    if (!reduce) {
      px = x - 1.5;
      wake();
    }
  }
  function pt(e) {
    var r = stage.getBoundingClientRect();
    return { x: e.clientX - r.left, y: e.clientY - r.top };
  }

  tag.addEventListener("pointerdown", function (e) {
    if (e.button !== 0) return;
    tag.setPointerCapture(e.pointerId);
    falling = false;
    gNow = G;
    var p = pt(e);
    dragging = true;
    moved = false;
    sx = e.clientX;
    sy = e.clientY;
    gx = x - p.x;
    gy = y - p.y;
    tx = x;
    ty = y;
    wake();
  });
  tag.addEventListener("pointermove", function (e) {
    if (!dragging) return;
    var p = pt(e);
    tx = p.x + gx;
    ty = p.y + gy;
    if (Math.hypot(e.clientX - sx, e.clientY - sy) > 6) moved = true;
  });
  function release() {
    if (!dragging) return;
    dragging = false;
    if (!moved) flip();
    wake();
  }
  tag.addEventListener("pointerup", release);
  tag.addEventListener("pointercancel", function () {
    dragging = false;
    wake();
  });
  tag.addEventListener("keydown", function (e) {
    if (e.key === "Enter" || e.key === " ") {
      e.preventDefault();
      e.stopPropagation();
      flip();
    }
  });

    layout();
  if (reduce) {
    rest();
    render();
  } else {
    startPos();
    render(); // nakatago sa taas hanggang sa bumagsak

    var started = false;
    function startFall() {
      if (started) return;
      started = true;
      dropped = true;
      falling = true;
      gNow = G_FALL;
      wake();
    }

    var wide = window.matchMedia("(min-width: 901px)").matches;
    if (wide || !("IntersectionObserver" in window)) {
      // desktop: bumabagsak agad pagkatapos ng splash reveal
      // phone sa Desktop mode: mas maikling hintay (mabigat na ang page)
      var coarse = window.matchMedia("(pointer: coarse)").matches;
      setTimeout(startFall, fromLanding ? (coarse ? 1250 : 1700) : (coarse ? 120 : 250));
    } else {
      // phone / tablet: bumabagsak lang kapag na-scroll na papunta sa ID
      new IntersectionObserver(
        function (en, ob) {
          if (!en[0].isIntersecting) return;
          ob.disconnect();
          // kung nasa splash reveal pa lang, hintayin muna matapos
          var wait = Math.max(350, (fromLanding ? 1700 : 0) - performance.now());
          setTimeout(startFall, wait);
        },
        { threshold: 0.35 },
      ).observe(stage);
    }
  }

  var lastW = window.innerWidth, lastH = window.innerHeight;
  window.addEventListener("resize", function () {
    // sa phone, nag-ta-trigger ng resize pag nag-hide/show ang address bar habang nag-scroll.
    // huwag i-reset ang card sa mga ganung maliit na pagbabago.
    if (window.innerWidth === lastW && Math.abs(window.innerHeight - lastH) < 150) return;
    lastW = window.innerWidth; lastH = window.innerHeight;
    layout();
    if (reduce || dropped) rest();
    else startPos();
    render();
  });
})();

/* ===== HOME: animated background (WebGL smoke + mouse glow, or your own video) ===== */
function initBg(bg, canvas, video, cfg) {
  if (!bg || !canvas) return;
  var reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  // 1) If media/home-bg.mp4 exists, play it. Otherwise fall through to the shader.
  function useShader() {
    var COARSE = window.matchMedia("(pointer: coarse)").matches; // phone / tablet (kahit Desktop mode)
    var OCT = COARSE ? 3 : 5; // fewer noise layers = mas magaan sa phone GPU
    var gl = canvas.getContext("webgl", {
      antialias: false,
      alpha: false,
      powerPreference: "low-power",
    });
    if (!gl) return; // CSS blobs stay as fallback
    var vs = "attribute vec2 p;void main(){gl_Position=vec4(p,0.,1.);}";
    var fs = [
      "precision highp float;",
      "uniform vec2 r; uniform float t; uniform vec2 m; uniform float k; uniform float sd;",
      "float h(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453);}",
      "float n(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);",
      "  return mix(mix(h(i),h(i+vec2(1.,0.)),f.x),mix(h(i+vec2(0.,1.)),h(i+vec2(1.,1.)),f.x),f.y);}",
      "float fbm(vec2 p){float v=0.,a=.5;for(int i=0;i<" + OCT + ";i++){v+=a*n(p);p=p*2.03+vec2(1.7,9.2);a*=.5;}return v;}",
      "void main(){",
      "  vec2 uv=gl_FragCoord.xy/r;",
      "  vec2 p=(gl_FragCoord.xy-.5*r)/r.y;",
      "  vec2 mp=(m-.5)*vec2(r.x/r.y,1.);",
      "  float md=length(p-mp);",
      "  p+= (p-mp)*exp(-md*3.)*-.12;", // cursor gently bends the smoke
      "  vec2 q=vec2(fbm(p*2.+t*.06),fbm(p*2.+vec2(5.2,1.3)-t*.05));",
      "  vec2 w=vec2(fbm(p*2.+4.*q+vec2(1.7,9.2)+t*.11),fbm(p*2.+4.*q+vec2(8.3,2.8)-t*.09));",
      "  float f=fbm(p*2.+4.*w);",
      "  float ridge=pow(1.-abs(2.*f-1.),3.);",
      "  vec3 deep=vec3(.30,.04,.0), org=vec3(.99,.31,.02), hot=vec3(1.,.70,.28);",
      "  vec3 col=mix(deep,org,smoothstep(.25,.85,f))*f*1.15;",
      "  col+=org*ridge*.85+hot*pow(ridge,7.)*.7;",
      "  col+=hot*exp(-md*4.5)*.45;", // glow under the cursor
      "  float side=mix(sd,1.,smoothstep(.22,.78,uv.x));", // darker on the left so the text stays readable
      "  float vert=smoothstep(0.,.22,uv.y)*smoothstep(1.,.62,uv.y);",
      "  col*=side*mix(.55,1.,vert)*k;",
      "  col*=1.-.35*length(uv-.5);",
      "  gl_FragColor=vec4(col,1.);",
      "}",
    ].join("\n");
    function sh(type, src) {
      var s = gl.createShader(type);
      gl.shaderSource(s, src);
      gl.compileShader(s);
      return gl.getShaderParameter(s, gl.COMPILE_STATUS) ? s : null;
    }
    var v = sh(gl.VERTEX_SHADER, vs),
      f = sh(gl.FRAGMENT_SHADER, fs);
    if (!v || !f) return;
    var pr = gl.createProgram();
    gl.attachShader(pr, v);
    gl.attachShader(pr, f);
    gl.linkProgram(pr);
    if (!gl.getProgramParameter(pr, gl.LINK_STATUS)) return;
    gl.useProgram(pr);
    var buf = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, buf);
    gl.bufferData(
      gl.ARRAY_BUFFER,
      new Float32Array([-1, -1, 3, -1, -1, 3]),
      gl.STATIC_DRAW,
    );
    var loc = gl.getAttribLocation(pr, "p");
    gl.enableVertexAttribArray(loc);
    gl.vertexAttribPointer(loc, 2, gl.FLOAT, false, 0, 0);
    var uR = gl.getUniformLocation(pr, "r"),
      uT = gl.getUniformLocation(pr, "t"),
      uM = gl.getUniformLocation(pr, "m");
    gl.uniform1f(gl.getUniformLocation(pr, "k"), cfg.k);
    gl.uniform1f(gl.getUniformLocation(pr, "sd"), cfg.sd);

    var SCALE = COARSE ? 0.3 : 0.5; // smaller render = smoky look, much lighter on the GPU
    var sizeW = 0;
    function size() {
      // phone: nag-reresize pag nagtatago/lumalabas ang address bar. Huwag i-reallocate ang canvas dahil doon.
      if (sizeW && Math.abs(bg.clientWidth - sizeW) < 2 && COARSE) return;
      sizeW = bg.clientWidth;
      var w = Math.max(2, Math.round(bg.clientWidth * SCALE)),
        h = Math.max(2, Math.round(bg.clientHeight * SCALE));
      canvas.width = w;
      canvas.height = h;
      gl.viewport(0, 0, w, h);
      gl.uniform2f(uR, w, h);
    }
    size();
    window.addEventListener("resize", size);

    var mx = 0.72,
      my = 0.5,
      tmx = 0.72,
      tmy = 0.5,
      visible = true,
      t0 = performance.now();
    window.addEventListener(
      "pointermove",
      function (e) {
        var r = bg.getBoundingClientRect();
        tmx = (e.clientX - r.left) / r.width;
        tmy = 1 - (e.clientY - r.top) / r.height;
      },
      { passive: true },
    );
    if ("IntersectionObserver" in window) {
      new IntersectionObserver(function (en) {
        visible = en[0].isIntersecting;
        if (visible) loop();
      }).observe(bg);
    }
    var raf = 0,
      lastDraw = 0;
    function draw(now) {
      mx += (tmx - mx) * 0.06;
      my += (tmy - my) * 0.06;
      gl.uniform1f(uT, (now - t0) / 1000 + cfg.offset);
      gl.uniform2f(uM, mx, my);
      gl.drawArrays(gl.TRIANGLES, 0, 3);
    }
    function loop() {
      cancelAnimationFrame(raf);
      if (!visible || document.hidden) return;
      raf = requestAnimationFrame(function (now) {
        // phone: 30fps lang, at pahinga habang gumagalaw ang ID card
        if (COARSE && (window.__knBusy || now - lastDraw < 32)) {
          if (!reduce) loop();
          return;
        }
        lastDraw = now;
        draw(now);
        if (!reduce) loop();
      });
    }
    document.addEventListener("visibilitychange", loop);
    draw(performance.now() + 4000); // first frame right away
    canvas.classList.add("on");
    bg.classList.add("gl-on");
    if (!reduce) loop();
  }

  if (video) {
    video.addEventListener(
      "canplay",
      function () {
        video.classList.add("on");
        bg.classList.add("gl-on");
        video.play();
      },
      { once: true },
    );
    video.addEventListener("error", useShader, { once: true });
    video.src = "media/home-bg.mp4";
    video.load();
  } else {
    useShader();
  }
}

initBg(
  document.getElementById("heroBg"),
  document.getElementById("heroCanvas"),
  document.getElementById("heroVideo"),
  { k: 1, sd: 0.07, offset: 0 },
);

/* ===== ABOUT: scroll reveal + hover-reveal photo ===== */
(function () {
  var items = [].slice.call(document.querySelectorAll(".reveal"));
  if ("IntersectionObserver" in window) {
    var io = new IntersectionObserver(
      function (en) {
        en.forEach(function (e) {
          if (e.isIntersecting) {
            e.target.classList.add("in");
            io.unobserve(e.target);
          }
        });
      },
      { threshold: 0.15 },
    );
    items.forEach(function (el, i) {
      el.style.transitionDelay = (i % 4) * 90 + "ms";
      io.observe(el);
    });
  } else {
    items.forEach(function (el) {
      el.classList.add("in");
    });
  }

  var stack = document.querySelector("#aboutPhoto .photo-stack");
  var top = stack && stack.querySelector(".p-reveal");
  if (!top) return;
  var R = 0,
    tR = 0,
    X = 0,
    Y = 0,
    tX = 0,
    tY = 0,
    raf = 0,
    maxR = 120;

  function size() {
    maxR = Math.max(70, stack.clientWidth * 0.3);
  }
  function tick() {
    R += (tR - R) * 0.16;
    X += (tX - X) * 0.28;
    Y += (tY - Y) * 0.28;
    stack.style.setProperty("--r", R.toFixed(1) + "px");
    stack.style.setProperty("--mx", X.toFixed(1) + "px");
    stack.style.setProperty("--my", Y.toFixed(1) + "px");
    if (
      Math.abs(tR - R) > 0.3 ||
      Math.abs(tX - X) > 0.3 ||
      Math.abs(tY - Y) > 0.3
    )
      raf = requestAnimationFrame(tick);
    else raf = 0;
  }
  function go() {
    if (!raf) raf = requestAnimationFrame(tick);
  }
  function move(e) {
    var r = stack.getBoundingClientRect();
    tX = e.clientX - r.left;
    tY = e.clientY - r.top;
    go();
  }
  stack.addEventListener("pointerenter", function (e) {
    size();
    var r = stack.getBoundingClientRect();
    X = tX = e.clientX - r.left;
    Y = tY = e.clientY - r.top;
    tR = maxR;
    go();
  });
  stack.addEventListener("pointermove", move);
  stack.addEventListener("pointerleave", function () {
    tR = 0;
    go();
  });
  stack.addEventListener("pointerdown", function (e) {
    size();
    tR = maxR;
    move(e);
  });
  window.addEventListener("resize", size);
  size();
})();

/* ===== PROJECTS / CERTIFICATES / TECH STACK ===== */
(function () {
  var work = document.getElementById("projects");
  if (!work || !window.PROJECTS) return;
  var reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  var ICONS = window.TECH_ICONS || {};
  var ARROW =
    '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6"/></svg>';

  function esc(s) {
    return String(s).replace(/[&<>"']/g, function (c) {
      return {
        "&": "&amp;",
        "<": "&lt;",
        ">": "&gt;",
        '"': "&quot;",
        "'": "&#39;",
      }[c];
    });
  }
  function pad(n) {
    return (n < 10 ? "0" : "") + n;
  }

  /* ---------- build the project cards ---------- */
  var grid = document.getElementById("projGrid");
  grid.innerHTML = window.PROJECTS.map(function (p) {
    var no = pad(p.id),
      cover = p.cover || "images/projects/project-" + no + ".png";
    var tags = p.tech
      .slice(0, 4)
      .map(function (t) {
        return "<span>" + (ICONS[t] || "") + esc(t) + "</span>";
      })
      .join("");
    return (
      '<a class="proj-card glow rise" href="project.html?id=' +
      p.id +
      '" aria-label="Open ' +
      esc(p.title) +
      '">' +
      '<div class="proj-media"><div class="ph"><i class="dots"></i><b>' +
      no +
      "</b><small>Screenshot</small></div>" +
      '<img src="' +
      esc(cover) +
      '" alt="" loading="lazy" onerror="this.remove()"></div>' +
      '<div class="proj-body"><div class="proj-meta"><span class="proj-cat">' +
      esc(p.category) +
      '</span><span class="proj-no">' +
      no +
      " / " +
      pad(window.PROJECTS.length) +
      "</span></div>" +
      "<h3>" +
      esc(p.title) +
      "</h3><p>" +
      esc(p.summary) +
      "</p>" +
      '<div class="proj-tags">' +
      tags +
      "</div>" +
      '<span class="proj-more">View project ' +
      ARROW +
      "</span></div></a>"
    );
  }).join("");

  /* ---------- build the tech stack ---------- */
  var techCount = 0,
    fd = 0;
  document.getElementById("techWrap").innerHTML = (window.TECH_GROUPS || [])
    .map(function (g) {
      techCount += g.items.length;
      return (
        '<div class="tech-group"><h3 class="tech-group-title">' +
        esc(g.title) +
        '</h3><div class="tech-grid">' +
        g.items
          .map(function (name) {
            fd += 0.35;
            return (
              '<div class="tech-tile glow rise" style="--fd:-' +
              fd.toFixed(2) +
              's"><span class="tech-logo">' +
              (ICONS[name] || "") +
              '</span><span class="tech-name">' +
              esc(name) +
              "</span></div>"
            );
          })
          .join("") +
        "</div></div>"
      );
    })
    .join("");
  var cp = document.getElementById("countProjects"),
    ct = document.getElementById("countTech");
  if (cp) cp.textContent = window.PROJECTS.length;
  if (ct) ct.textContent = techCount;

  /* ---------- cursor spotlight inside any glow card ---------- */
  work.addEventListener("pointermove", function (e) {
    var c = e.target.closest && e.target.closest(".glow");
    if (!c) return;
    var r = c.getBoundingClientRect();
    c.style.setProperty("--mx", e.clientX - r.left + "px");
    c.style.setProperty("--my", e.clientY - r.top + "px");
  });

  /* ---------- staggered reveal for cards ---------- */
  var io = null;
  if ("IntersectionObserver" in window && !reduce) {
    io = new IntersectionObserver(
      function (en) {
        en.forEach(function (e) {
          if (!e.isIntersecting) return;
          var el = e.target,
            d = parseInt(el.getAttribute("data-d") || "0", 10);
          io.unobserve(el);
          el.classList.add("in");
          setTimeout(function () {
            el.style.transitionDelay = "0ms";
            el.classList.add("done");
          }, 900 + d);
        });
      },
      { threshold: 0.12, rootMargin: "0px 0px -4% 0px" },
    );
  }
  function arm(panel) {
    [].forEach.call(panel.querySelectorAll(".rise"), function (el, i) {
      if (!io) {
        el.classList.add("in", "done");
        return;
      }
      var d = (i % 5) * 90;
      el.classList.remove("in", "done");
      el.setAttribute("data-d", d);
      el.style.transitionDelay = d + "ms";
      io.observe(el);
    });
  }

  /* ---------- tabs ---------- */
  var tabs = [].slice.call(work.querySelectorAll(".tab"));
  var pill = work.querySelector(".tab-pill");
  var panels = {
    projects: document.getElementById("panel-projects"),
    certs: document.getElementById("panel-certs"),
    tech: document.getElementById("panel-tech"),
  };
  var current = "projects",
    busy = false;
  Object.keys(panels).forEach(function (k) {
    arm(panels[k]);
  });

  function place() {
    var a = work.querySelector(".tab.is-active");
    if (!pill || !a) return;
    pill.style.width = a.offsetWidth + "px";
    pill.style.transform = "translateX(" + a.offsetLeft + "px)";
    pill.classList.add("ready");
  }
  function show(name, focus) {
    if (name === current || busy) return;
    busy = true;
    tabs.forEach(function (t) {
      var on = t.getAttribute("data-panel") === name;
      t.classList.toggle("is-active", on);
      t.setAttribute("aria-selected", on ? "true" : "false");
      t.tabIndex = on ? 0 : -1;
      if (on && focus) t.focus();
    });
    place();
    var old = panels[current],
      nw = panels[name];
    old.classList.add("is-out");
    setTimeout(
      function () {
        old.hidden = true;
        old.classList.remove("is-out", "is-active");
        nw.hidden = false;
        nw.classList.add("is-active");
        arm(nw);
        current = name;
        busy = false;
      },
      reduce ? 0 : 260,
    );
  }
  tabs.forEach(function (t, i) {
    t.addEventListener("click", function () {
      show(t.getAttribute("data-panel"));
    });
    t.addEventListener("keydown", function (e) {
      var n = e.key === "ArrowRight" ? 1 : e.key === "ArrowLeft" ? -1 : 0;
      if (!n) return;
      e.preventDefault();
      show(
        tabs[(i + n + tabs.length) % tabs.length].getAttribute("data-panel"),
        true,
      );
    });
  });
  place();
  window.addEventListener("resize", place);
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(place);

  /* ---------- fade out before opening a project page ---------- */
  grid.addEventListener("click", function (e) {
    var a = e.target.closest("a.proj-card");
    if (!a || e.ctrlKey || e.metaKey || e.shiftKey || e.button) return;
    e.preventDefault();
    document.body.classList.add("page-out");
    setTimeout(
      function () {
        location.href = a.href;
      },
      reduce ? 0 : 320,
    );
  });
  window.addEventListener("pageshow", function () {
    document.body.classList.remove("page-out");
  });

  /* ---------- certificate lightbox ---------- */
  var certs = [].slice.call(document.querySelectorAll("#certGrid .cert-card"));
  if (!certs.length) return;
  var X =
    '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><path d="M6 6l12 12M18 6 6 18"/></svg>';
  var L =
    '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m15 5-7 7 7 7"/></svg>';
  var R =
    '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m9 5 7 7-7 7"/></svg>';
  var lb = document.createElement("div");
  lb.className = "lb";
  lb.setAttribute("role", "dialog");
  lb.setAttribute("aria-modal", "true");
  lb.setAttribute("aria-label", "Certificate viewer");
  lb.innerHTML =
    '<button class="lb-btn lb-close" type="button" aria-label="Close">' +
    X +
    "</button>" +
    '<button class="lb-btn lb-prev" type="button" aria-label="Previous certificate">' +
    L +
    "</button>" +
    '<button class="lb-btn lb-next" type="button" aria-label="Next certificate">' +
    R +
    "</button>" +
    '<div class="lb-box"><div class="lb-stage"></div><div class="lb-cap"><b></b><span></span></div></div>';
  document.body.appendChild(lb);
  var stage = lb.querySelector(".lb-stage"),
    capB = lb.querySelector(".lb-cap b"),
    capS = lb.querySelector(".lb-cap span"),
    idx = 0,
    opener = null;

  function fill(i) {
    idx = (i + certs.length) % certs.length;
    var c = certs[idx],
      img = c.querySelector(".cert-frame img"),
      ph = c.querySelector(".cert-ph");
    stage.innerHTML = "";
    if (img) {
      var im = new Image();
      im.src = img.src;
      im.alt = img.alt;
      stage.appendChild(im);
    } else stage.appendChild(ph.cloneNode(true));
    capB.textContent = c.querySelector("h4").textContent;
    capS.textContent = idx + 1 + " / " + certs.length;
  }
  function open(i, from) {
    opener = from;
    fill(i);
    lb.classList.add("open");
    document.body.style.overflow = "hidden";
    lb.querySelector(".lb-close").focus();
  }
  function close() {
    lb.classList.remove("open");
    document.body.style.overflow = "";
    if (opener) opener.focus();
  }
  certs.forEach(function (c, i) {
    c.addEventListener("click", function () {
      open(i, c);
    });
    c.addEventListener("keydown", function (e) {
      if (e.key === "Enter" || e.key === " ") {
        e.preventDefault();
        open(i, c);
      }
    });
  });
  lb.querySelector(".lb-close").addEventListener("click", close);
  lb.querySelector(".lb-prev").addEventListener("click", function () {
    fill(idx - 1);
  });
  lb.querySelector(".lb-next").addEventListener("click", function () {
    fill(idx + 1);
  });
  lb.addEventListener("click", function (e) {
    if (e.target === lb) close();
  });
  document.addEventListener("keydown", function (e) {
    if (!lb.classList.contains("open")) return;
    if (e.key === "Escape") close();
    else if (e.key === "ArrowLeft") fill(idx - 1);
    else if (e.key === "ArrowRight") fill(idx + 1);
  });
})();
