/* Портфолио карточек: конфиг, галереи кейсов, лайтбокс, анимации появления. */
(function () {
  "use strict";

  // ---------- 1. Конфиг из config.js ----------
  var cfg = window.CARDS_CONFIG || {};
  document.querySelectorAll("[data-cfg]").forEach(function (el) {
    var key = el.getAttribute("data-cfg");
    var value = cfg[key];
    if (typeof value !== "string" || !value) return;
    if (el.tagName === "A" && /^https?:\/\//i.test(value)) {
      el.setAttribute("href", value);
    } else if (el.tagName !== "A") {
      el.textContent = value;
    }
  });
  document.querySelectorAll("[data-cfg-text]").forEach(function (el) {
    var value = cfg[el.getAttribute("data-cfg-text")];
    if (typeof value === "string" && value) el.textContent = value;
  });
  document.querySelectorAll("[data-year]").forEach(function (el) {
    el.textContent = String(new Date().getFullYear());
  });

  // ---------- 2. Шапка при скролле ----------
  var header = document.querySelector(".site-header");
  if (header) {
    var onScroll = function () {
      header.classList.toggle("scrolled", window.scrollY > 12);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
  }

  // ---------- 3. Появление блоков ----------
  var revealEls = Array.prototype.slice.call(document.querySelectorAll(".reveal"));
  if (revealEls.length) {
    if (!("IntersectionObserver" in window)) {
      revealEls.forEach(function (el) { el.classList.add("in"); });
    } else {
      var io = new IntersectionObserver(function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            entry.target.classList.add("in");
            io.unobserve(entry.target);
          }
        });
      }, { rootMargin: "0px 0px -8% 0px", threshold: 0.08 });
      revealEls.forEach(function (el) { io.observe(el); });
    }
  }

  // ---------- 4. Галереи кейсов ----------
  var viewers = Array.prototype.slice.call(document.querySelectorAll("[data-viewer]"));

  function setupViewer(viewer) {
    var thumbs = Array.prototype.slice.call(viewer.querySelectorAll(".thumb"));
    var img = viewer.querySelector(".viewer-img");
    var count = viewer.querySelector(".viewer-count");
    if (!thumbs.length || !img) return;

    var state = {
      index: thumbs.findIndex(function (t) { return t.classList.contains("is-active"); }),
      show: function (i) {
        var n = thumbs.length;
        state.index = ((i % n) + n) % n;
        var t = thumbs[state.index];
        img.src = t.getAttribute("data-src") || (t.querySelector("img") && t.querySelector("img").src) || img.src;
        img.alt = t.getAttribute("data-alt") || t.getAttribute("data-caption") || "";
        if (count) count.textContent = (state.index + 1) + " / " + n;
        thumbs.forEach(function (b, j) {
          b.classList.toggle("is-active", j === state.index);
          b.setAttribute("aria-pressed", j === state.index ? "true" : "false");
        });
      },
      items: function () {
        return thumbs.map(function (t) {
          return {
            src: t.getAttribute("data-src") || (t.querySelector("img") && t.querySelector("img").src) || "",
            alt: t.getAttribute("data-alt") || "",
            caption: t.getAttribute("data-caption") || ""
          };
        });
      }
    };
    if (state.index < 0) state.index = 0;

    thumbs.forEach(function (t, i) {
      t.setAttribute("role", "button");
      t.addEventListener("click", function () { state.show(i); });
    });
    var prev = viewer.querySelector(".viewer-nav.prev");
    var next = viewer.querySelector(".viewer-nav.next");
    if (prev) prev.addEventListener("click", function () { state.show(state.index - 1); });
    if (next) next.addEventListener("click", function () { state.show(state.index + 1); });

    var zoom = viewer.querySelector(".viewer-zoom");
    if (zoom) {
      zoom.addEventListener("click", function () { openLightbox(viewer); });
    }

    img.addEventListener("click", function () { openLightbox(viewer); });
    state.show(state.index);
    viewer._gallery = state;
  }

  // ---------- 5. Лайтбокс ----------
  var lightbox = document.getElementById("lightbox");
  var lbImg = document.getElementById("lb-img");
  var lbCaption = document.getElementById("lb-caption");
  var lbClose = document.getElementById("lb-close");
  var lbPrev = document.getElementById("lb-prev");
  var lbNext = document.getElementById("lb-next");
  var activeViewer = null;
  var lastFocus = null;

  function renderLightbox() {
    if (!activeViewer || !activeViewer._gallery) return;
    var g = activeViewer._gallery;
    var item = g.items()[g.index];
    if (!item) return;
    lbImg.src = item.src;
    lbImg.alt = item.alt || item.caption || "";
    lbCaption.textContent = (g.index + 1) + " / " + g.items().length + (item.caption ? " · " + item.caption : "");
  }

  function openLightbox(viewer) {
    if (!lightbox) return;
    activeViewer = viewer;
    lastFocus = document.activeElement;
    renderLightbox();
    lightbox.classList.add("open");
    document.body.style.overflow = "hidden";
    if (lbClose) lbClose.focus();
  }

  function closeLightbox() {
    if (!lightbox) return;
    lightbox.classList.remove("open");
    document.body.style.overflow = "";
    activeViewer = null;
    if (lastFocus && lastFocus.focus) lastFocus.focus();
  }

  function stepLightbox(delta) {
    if (!activeViewer || !activeViewer._gallery) return;
    activeViewer._gallery.show(activeViewer._gallery.index + delta);
    renderLightbox();
  }

  if (lightbox) {
    lightbox.addEventListener("click", function (e) {
      if (e.target === lightbox) closeLightbox();
    });
    if (lbClose) lbClose.addEventListener("click", closeLightbox);
    if (lbPrev) lbPrev.addEventListener("click", function () { stepLightbox(-1); });
    if (lbNext) lbNext.addEventListener("click", function () { stepLightbox(1); });
    document.addEventListener("keydown", function (e) {
      if (!lightbox.classList.contains("open")) return;
      if (e.key === "Escape") closeLightbox();
      if (e.key === "ArrowLeft") stepLightbox(-1);
      if (e.key === "ArrowRight") stepLightbox(1);
    });
  }

  viewers.forEach(setupViewer);
})();
