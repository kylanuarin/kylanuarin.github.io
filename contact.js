/* CONTACT section: builds info + social cards from window.CONTACT (portfolio-data.js) */
(function () {
  var C = window.CONTACT, sec = document.getElementById("contact");
  if (!C || !sec) return;
  var S = 'viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"';
  var F = 'viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"';
  var ICON = {
    mail: '<svg ' + S + '><rect x="3" y="5" width="18" height="14" rx="2"/><path d="m3 7 9 6 9-6"/></svg>',
    phone: '<svg ' + S + '><path d="M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2z"/></svg>',
    pin: '<svg ' + S + '><path d="M12 21s7-6.2 7-11a7 7 0 0 0-14 0c0 4.8 7 11 7 11z"/><circle cx="12" cy="10" r="2.5"/></svg>',
    fb: '<svg ' + F + '><path d="M13.5 21v-7.5h2.6l.4-3h-3V8.6c0-.9.3-1.5 1.5-1.5h1.6V4.4c-.3 0-1.2-.1-2.3-.1-2.3 0-3.8 1.4-3.8 3.9v2.3H8v3h2.5V21z"/></svg>',
    ig: '<svg ' + S + '><rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17.5" cy="6.5" r="1" fill="currentColor"/></svg>',
    tg: '<svg ' + F + '><path d="M21.5 4.3 2.9 11.5c-.9.4-.9 1 0 1.2l4.7 1.5 1.8 5.5c.2.6.4.8.9.8s.7-.2 1-.5l2.3-2.2 4.7 3.5c.9.5 1.5.2 1.7-.8L22.7 5.6c.3-1.2-.4-1.7-1.2-1.3zM9 13.6l9.4-5.9c.4-.3.8-.1.5.2l-7.8 7-.3 3.4z"/></svg>',
    "in": '<svg ' + F + '><path d="M4.5 9h3.6v11H4.5zM6.3 3.5a2.1 2.1 0 1 1 0 4.2 2.1 2.1 0 0 1 0-4.2zM10 9h3.4v1.5c.5-.9 1.7-1.8 3.5-1.8 3.7 0 4.1 2.4 4.1 5.6V20h-3.6v-5.2c0-1.3 0-2.9-1.8-2.9s-2 1.4-2 2.8V20H10z"/></svg>',
    gh: '<svg ' + F + '><path d="M12 2a10 10 0 0 0-3.2 19.5c.5.1.7-.2.7-.5v-1.8c-2.8.6-3.4-1.2-3.4-1.2-.5-1.2-1.1-1.5-1.1-1.5-.9-.6.1-.6.1-.6 1 .1 1.5 1 1.5 1 .9 1.5 2.4 1.1 3 .8.1-.7.4-1.1.6-1.4-2.2-.3-4.6-1.1-4.6-5 0-1.1.4-2 1-2.7-.1-.3-.5-1.3.1-2.7 0 0 .8-.3 2.800 1a9.500 9.500 0 0 1 5 0c1.900-1.300 2.800-1 2.800-1 .6 1.400.2 2.400.1 2.700.6.700 1 1.600 1 2.700 0 3.900-2.400 4.700-4.600 5 .4.300.7.900.7 1.800v2.700c0 .3.2.600.7.500A10 10 0 0 0 12 2z"/></svg>',
    tt: '<svg ' + F + '><path d="M16.6 3c.3 2.300 1.600 3.700 3.900 3.900v3.100c-1.400.1-2.700-.3-3.900-1.100v6.100a5.700 5.700 0 1 1-5.700-5.700c.3 0 .6 0 .9.1v3.200a2.600 2.600 0 1 0 1.800 2.500V3z"/></svg>',
    arrow: '<svg class="arrow" ' + S + '><path d="M7 17 17 7M8 7h9v9"/></svg>'
  };
  function esc(s) { return String(s).replace(/[&<>"']/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]; }); }
  var toastEl = document.getElementById("cToast"), tt;
  function toast(m) { toastEl.textContent = m; toastEl.classList.add("show"); clearTimeout(tt); tt = setTimeout(function () { toastEl.classList.remove("show"); }, 2200); }

  /* info cards: email + phone copy on click, location is static */
  var info = [["mail", "Email", C.email, true], ["phone", "Phone", C.phone, true], ["pin", "Location", C.location, false]];
  document.getElementById("cInfo").innerHTML = info.map(function (i) {
    return '<button type="button" class="c-item glow c-rise" ' + (i[3] ? 'data-copy="' + esc(i[2]) + '"' : 'tabindex="-1"') + '><span class="ic">' + ICON[i[0]] + '</span><span><small>' + i[1] + '</small><b>' + esc(i[2]) + '</b></span>' + (i[3] ? "<em>Click to copy</em>" : "") + "</button>";
  }).join("");
  sec.addEventListener("click", function (e) {
    var b = e.target.closest("[data-copy]"); if (!b) return;
    var v = b.getAttribute("data-copy");
    (navigator.clipboard ? navigator.clipboard.writeText(v) : Promise.reject()).then(function () { toast("Copied: " + v); }, function () { toast(v); });
  });

  /* social cards */
  document.getElementById("cSocials").innerHTML = C.socials.map(function (s) {
    return '<a class="c-soc glow c-rise" href="' + esc(s.url) + '" target="_blank" rel="noopener noreferrer" aria-label="' + esc(s.name) + '"><span class="ic">' + (ICON[s.icon] || "") + '</span><span><small>' + esc(s.name) + "</small><b>" + esc(s.handle) + "</b></span>" + ICON.arrow + "</a>";
  }).join("");

  /* cursor spotlight + magnetic socials */
  var fine = window.matchMedia("(pointer:fine)").matches;
  sec.addEventListener("pointermove", function (e) {
    var g = e.target.closest(".glow"); if (!g) return;
    var r = g.getBoundingClientRect();
    g.style.setProperty("--mx", e.clientX - r.left + "px"); g.style.setProperty("--my", e.clientY - r.top + "px");
    if (fine && g.classList.contains("c-soc")) g.style.transform = "translate(" + ((e.clientX - r.left - r.width / 2) * .06) + "px," + ((e.clientY - r.top - r.height / 2) * .12 - 4) + "px)";
  });
  sec.addEventListener("pointerout", function (e) { var g = e.target.closest(".c-soc"); if (g) g.style.transform = ""; });

  /* reveal on scroll */
  var els = [].slice.call(sec.querySelectorAll(".c-rise"));
  if ("IntersectionObserver" in window) {
    var io = new IntersectionObserver(function (en) { en.forEach(function (x) { if (x.isIntersecting) { x.target.classList.add("in"); io.unobserve(x.target); } }); }, { threshold: .12 });
    els.forEach(function (el, i) { el.style.transitionDelay = (i % 4) * 90 + "ms"; io.observe(el); });
  } else els.forEach(function (el) { el.classList.add("in"); });

  /* form -> opens the visitor's email app with everything filled in */
  var form = document.getElementById("cForm"), note = document.getElementById("cNote");
  form.addEventListener("submit", function (e) {
    e.preventDefault();
    var ok = true;
    [].forEach.call(form.querySelectorAll("[required]"), function (f) {
      var bad = !f.value.trim() || (f.type === "email" && !/^\S+@\S+\.\S+$/.test(f.value));
      f.parentNode.classList.toggle("bad", bad); if (bad) ok = false;
    });
    if (!ok) { note.textContent = "Please fill in your name, a valid email, and your message."; return; }
    var d = new FormData(form), btn = form.querySelector(".c-send");
    var name = d.get("name"), key = C.web3formsKey;
    var subject = d.get("subject") || "General Inquiry";

    /* walang key pa -> fallback sa email app */
    if (!key || key.indexOf("PALITAN") === 0) {
      var body = d.get("message") + "\n\n— " + name + " (" + d.get("email") + ")";
      location.href = "mailto:" + C.email + "?subject=" + encodeURIComponent(subject) + "&body=" + encodeURIComponent(body);
      note.textContent = "Opening your email app…"; return;
    }

    btn.disabled = true; note.textContent = "Sending…";
    fetch("https://api.web3forms.com/submit", {
      method: "POST",
      headers: { "Content-Type": "application/json", Accept: "application/json" },
      body: JSON.stringify({
        access_key: key,
        from_name: "Kyla Nuarin Portfolio",
        subject: "New Portfolio Inquiry: " + subject + " (from " + name + ")",
        replyto: d.get("email"),
        name: name,
        email: d.get("email"),
        message: d.get("message"),
        "Sent on": new Date().toLocaleString("en-PH", { dateStyle: "full", timeStyle: "short" }),
        "Sent from": location.href.split("#")[0],
        "Device": /Mobi|Android/i.test(navigator.userAgent) ? "Phone" : "Computer"
      })
    }).then(function (r) { return r.json(); }).then(function (res) {
      if (res.success) { note.textContent = "Message sent! Thank you, " + name + ". I will get back to you soon."; toast("Message sent ✓"); form.reset(); }
      else throw new Error(res.message);
    }).catch(function () {
      note.textContent = "Something went wrong. Please try again or email me directly at " + C.email + ".";
    }).then(function () { btn.disabled = false; });
  });
  document.getElementById("cYear").textContent = new Date().getFullYear();
})();