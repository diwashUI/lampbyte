// LampByte site behaviour
(function () {
  "use strict";
  var reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  /* entrance */
  document.body.classList.add("page-enter");

  /* page transition fallback (View Transitions API handles supported browsers) */
  var overlay = document.getElementById("page-overlay");
  var supportsVT = "onpageswap" in window;
  if (overlay && !supportsVT && !reduced) {
    document.querySelectorAll('a[href$=".html"], a[href="index.html"]').forEach(function (a) {
      a.addEventListener("click", function (e) {
        var href = a.getAttribute("href");
        if (!href || href.charAt(0) === "#" || a.target === "_blank") return;
        if (href === location.pathname.split("/").pop()) return;
        e.preventDefault();
        overlay.classList.add("cover");
        setTimeout(function () { location.href = href; }, 480);
      });
    });
  }
  window.addEventListener("pageshow", function () {
    if (overlay) overlay.classList.remove("cover");
  });

  /* mobile nav */
  var toggle = document.querySelector(".nav-toggle");
  var links = document.querySelector(".nav-links");
  if (toggle && links) {
    toggle.addEventListener("click", function () {
      var open = links.classList.toggle("open");
      toggle.setAttribute("aria-expanded", open ? "true" : "false");
    });
    links.querySelectorAll("a").forEach(function (a) {
      a.addEventListener("click", function () { links.classList.remove("open"); });
    });
  }

  /* header + progress */
  var header = document.querySelector(".site-header");
  var progress = document.getElementById("progress");
  function onScroll() {
    if (header) header.classList.toggle("scrolled", window.scrollY > 24);
    if (progress) {
      var h = document.documentElement.scrollHeight - innerHeight;
      progress.style.width = (h > 0 ? (window.scrollY / h) * 100 : 0) + "%";
    }
  }
  addEventListener("scroll", onScroll, { passive: true });
  onScroll();

  /* scroll reveal, replays scrolling up and down */
  var revealEls = document.querySelectorAll(".reveal");
  if ("IntersectionObserver" in window && !reduced) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        en.target.classList.toggle("in", en.isIntersecting);
      });
    }, { threshold: 0.12, rootMargin: "0px 0px -6% 0px" });
    revealEls.forEach(function (el) { io.observe(el); });
  } else {
    revealEls.forEach(function (el) { el.classList.add("in"); });
  }

  /* animated counters (genuine numbers, replay on re-entry) */
  function animateCount(el) {
    var target = parseFloat(el.getAttribute("data-count"));
    var suffix = el.getAttribute("data-suffix") || "";
    var prefix = el.getAttribute("data-prefix") || "";
    var start = null, dur = 1400;
    function frame(ts) {
      if (!start) start = ts;
      var p = Math.min((ts - start) / dur, 1);
      var eased = 1 - Math.pow(1 - p, 3);
      el.textContent = prefix + Math.round(target * eased).toLocaleString() + suffix;
      if (p < 1) requestAnimationFrame(frame);
    }
    requestAnimationFrame(frame);
  }
  var counters = document.querySelectorAll("[data-count]");
  if ("IntersectionObserver" in window && !reduced) {
    var cio = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (en.isIntersecting) animateCount(en.target);
      });
    }, { threshold: 0.5 });
    counters.forEach(function (el) { cio.observe(el); });
  } else {
    counters.forEach(function (el) {
      el.textContent = (el.getAttribute("data-prefix") || "") +
        Number(el.getAttribute("data-count")).toLocaleString() +
        (el.getAttribute("data-suffix") || "");
    });
  }

  /* card spotlight follows cursor */
  document.querySelectorAll(".card").forEach(function (card) {
    card.addEventListener("mousemove", function (e) {
      var r = card.getBoundingClientRect();
      card.style.setProperty("--mx", ((e.clientX - r.left) / r.width * 100) + "%");
      card.style.setProperty("--my", ((e.clientY - r.top) / r.height * 100) + "%");
    });
  });

  /* magnetic buttons */
  if (!reduced && matchMedia("(pointer:fine)").matches) {
    document.querySelectorAll(".btn").forEach(function (btn) {
      btn.addEventListener("mousemove", function (e) {
        var r = btn.getBoundingClientRect();
        var x = e.clientX - r.left - r.width / 2;
        var y = e.clientY - r.top - r.height / 2;
        btn.style.transform = "translate(" + x * 0.14 + "px," + y * 0.22 + "px)";
      });
      btn.addEventListener("mouseleave", function () { btn.style.transform = ""; });
    });
  }

  /* FAQ accordion */
  document.querySelectorAll(".faq-item").forEach(function (item) {
    var q = item.querySelector(".faq-q");
    var a = item.querySelector(".faq-a");
    if (!q || !a) return;
    q.setAttribute("aria-expanded", "false");
    q.addEventListener("click", function () {
      var open = item.classList.toggle("open");
      q.setAttribute("aria-expanded", open ? "true" : "false");
      a.style.maxHeight = open ? a.scrollHeight + "px" : "0px";
    });
  });

  /* floating amber byte particles in hero */
  var canvas = document.getElementById("particles");
  if (canvas && !reduced) {
    var ctx = canvas.getContext("2d");
    var W, H, parts = [];
    function resize() {
      W = canvas.width = canvas.offsetWidth;
      H = canvas.height = canvas.offsetHeight;
    }
    function make() {
      return {
        x: Math.random() * W, y: H + 20 + Math.random() * H * 0.4,
        s: 2 + Math.random() * 6, v: 0.25 + Math.random() * 0.75,
        drift: (Math.random() - 0.5) * 0.35, a: 0.25 + Math.random() * 0.65,
        rot: Math.random() * Math.PI, vr: (Math.random() - 0.5) * 0.02
      };
    }
    resize();
    addEventListener("resize", resize);
    var N = Math.min(70, Math.max(28, Math.floor(innerWidth / 18)));
    for (var i = 0; i < N; i++) { var p = make(); p.y = Math.random() * H; parts.push(p); }
    (function tick() {
      ctx.clearRect(0, 0, W, H);
      parts.forEach(function (p, idx) {
        p.y -= p.v; p.x += p.drift + Math.sin((p.y + idx * 40) / 60) * 0.25; p.rot += p.vr;
        if (p.y < -24) parts[idx] = make();
        ctx.save();
        ctx.translate(p.x, p.y); ctx.rotate(p.rot);
        ctx.shadowColor = "rgba(245,158,11,.9)"; ctx.shadowBlur = 12;
        ctx.fillStyle = "rgba(251,191,36," + p.a + ")";
        ctx.fillRect(-p.s / 2, -p.s / 2, p.s, p.s);
        ctx.restore();
      });
      requestAnimationFrame(tick);
    })();
  }

  /* contact form opens email client with prefilled message */
  var form = document.getElementById("contact-form");
  if (form) {
    form.addEventListener("submit", function (e) {
      e.preventDefault();
      var name = document.getElementById("cf-name").value.trim();
      var email = document.getElementById("cf-email").value.trim();
      var topic = document.getElementById("cf-topic").value;
      var msg = document.getElementById("cf-message").value.trim();
      var subject = encodeURIComponent("LampByte enquiry: " + topic);
      var body = encodeURIComponent(
        "Name: " + name + "\nEmail: " + email + "\nTopic: " + topic + "\n\n" + msg);
      location.href = "mailto:diwashshrestha160@gmail.com?subject=" + subject + "&body=" + body;
    });
  }
})();
