"use strict";

// Mobile navigation toggle
(function () {
  var toggle = document.querySelector(".nav-toggle");
  var nav = document.getElementById("navigasi-utama");
  if (!toggle || !nav) return;

  toggle.addEventListener("click", function () {
    var open = nav.classList.toggle("open");
    toggle.setAttribute("aria-expanded", open ? "true" : "false");
    toggle.setAttribute("aria-label", open ? "Tutup menu navigasi" : "Buka menu navigasi");
  });

  nav.addEventListener("click", function (event) {
    if (event.target.closest("a")) {
      nav.classList.remove("open");
      toggle.setAttribute("aria-expanded", "false");
      toggle.setAttribute("aria-label", "Buka menu navigasi");
    }
  });
})();

// Current year in footer
(function () {
  var el = document.querySelector("[data-year]");
  if (el) el.textContent = String(new Date().getFullYear());
})();

// Light reveal-on-scroll animation, respecting reduced motion.
// Progressive enhancement: content is visible by default in CSS. Only
// after this script runs successfully do we add .js-reveal to <html>,
// which enables the hidden pre-animation state. If JavaScript is
// disabled, fails, or reduced motion is preferred, content stays visible.
(function () {
  var items = document.querySelectorAll(".reveal");
  if (!items.length) return;
  var reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (reduce || !("IntersectionObserver" in window)) {
    items.forEach(function (el) { el.classList.add("visible"); });
    return;
  }
  try {
    document.documentElement.classList.add("js-reveal");
    var observer = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add("visible");
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12 });
    items.forEach(function (el) { observer.observe(el); });
  } catch (err) {
    document.documentElement.classList.remove("js-reveal");
    items.forEach(function (el) { el.classList.add("visible"); });
  }
})();
