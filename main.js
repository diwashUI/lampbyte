// LampByte. Small script: mobile menu, gentle fade-in, contact form mailto.
document.documentElement.classList.add("js");

// Mobile menu
var toggle = document.querySelector(".nav-toggle");
var links = document.querySelector(".nav-links");
if (toggle && links) {
  toggle.addEventListener("click", function () {
    var open = links.classList.toggle("open");
    toggle.setAttribute("aria-expanded", open ? "true" : "false");
  });
}

// Gentle fade and rise as sections arrive, replaying up and down.
var reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
var items = document.querySelectorAll(".reveal");
if (reduced || !("IntersectionObserver" in window)) {
  items.forEach(function (el) { el.classList.add("in"); });
} else {
  var io = new IntersectionObserver(function (entries) {
    entries.forEach(function (entry) {
      entry.target.classList.toggle("in", entry.isIntersecting);
    });
  }, { threshold: 0.1, rootMargin: "0px 0px -32px 0px" });
  items.forEach(function (el) { io.observe(el); });
}

// Contact form: open the visitor's email app with the message ready.
var form = document.getElementById("contact-form");
if (form) {
  form.addEventListener("submit", function (e) {
    e.preventDefault();
    var name = document.getElementById("cf-name").value.trim();
    var email = document.getElementById("cf-email").value.trim();
    var topic = document.getElementById("cf-topic").value;
    var message = document.getElementById("cf-message").value.trim();
    var subject = encodeURIComponent("LampByte: " + topic);
    var body = encodeURIComponent(
      message + "\n\nFrom: " + name + (email ? " (" + email + ")" : "")
    );
    window.location.href =
      "mailto:diwashshrestha160@gmail.com?subject=" + subject + "&body=" + body;
  });
}
