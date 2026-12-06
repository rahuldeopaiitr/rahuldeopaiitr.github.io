/* ============================================================
   CRaWL — Moving photo strip for the Gallery landing page
   Place at: assets/js/gallery-marquee.js

   Turns any auto-loaded grid tagged with data-marquee into a
   strip that drifts slowly from right to left and loops forever,
   so every photo in the category can be seen without leaving the
   page. The "See more" button is untouched.

       <div class="gallery-grid photo-grid"
            data-gallery="conf" data-order="desc"
            data-marquee                  <- turn the strip on
            data-speed="40"></div>        <- optional, px per second

   Behaviour
   - Pauses on mouse hover, keyboard focus, touch, while the photo
     viewer is open, while the strip is off-screen and while the
     browser tab is hidden.
   - Left / right arrows step one photo at a time.
   - Clicking any photo (including the looped copies) opens the
     same full-screen viewer as before.
   - Visitors who ask for reduced motion get a still strip they
     can scroll sideways instead.
   - If a category has too few photos to fill the row, it stays
     a normal static grid.

   Needs: gallery-auto.js (loads the photos) and
          gallery-lightbox.js (viewer). Load this file after them.
   ============================================================ */
(function () {
  "use strict";

  var DEFAULT_SPEED = 40;   // px per second
  var NUDGE_MS = 450;       // arrow-click glide time
  var RESUME_AFTER = 1500;  // ms of quiet before drifting again after touch/arrows

  var reduceMotion = window.matchMedia &&
    window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  var ARROW =
    '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" ' +
    'stroke-linecap="round" stroke-linejoin="round"><path d="M9 6l6 6-6 6"/></svg>';

  function lightboxOpen() {
    var lb = document.querySelector(".lightbox.is-open");
    return !!lb;
  }

  function Strip(grid) {
    var items = Array.prototype.slice.call(grid.querySelectorAll(".g-item"));
    if (!items.length) return;

    var speed = parseFloat(grid.getAttribute("data-speed")) || DEFAULT_SPEED;

    /* ---- build: viewport > track > [originals][copies] ---- */
    grid.classList.add("is-marquee");

    var viewport = document.createElement("div");
    viewport.className = "gm-viewport";
    var track = document.createElement("div");
    track.className = "gm-track";

    items.forEach(function (el) { track.appendChild(el); });
    viewport.appendChild(track);
    grid.innerHTML = "";
    grid.appendChild(viewport);

    // Too few photos to need movement? Leave it as a still row.
    function overflowing() { return track.scrollWidth > viewport.clientWidth + 4; }
    if (!overflowing()) { grid.classList.add("is-static"); return; }

    if (reduceMotion) { grid.classList.add("is-scrollable"); return; }

    // One looped copy of the set. Copies are NOT .g-item, so the
    // viewer does not list each photo twice; a click on a copy is
    // passed to its original instead.
    items.forEach(function (el) {
      var c = el.cloneNode(true);
      c.className = "g-copy";
      c.setAttribute("aria-hidden", "true");
      c.removeAttribute("tabindex");
      c.removeAttribute("role");
      c.removeAttribute("aria-label");
      var img = c.querySelector("img");
      if (img) img.loading = "lazy";
      c.addEventListener("click", function () { el.click(); });
      track.appendChild(c);
    });

    /* ---- arrows ---- */
    var prev = document.createElement("button");
    prev.type = "button";
    prev.className = "gm-arrow gm-prev";
    prev.setAttribute("aria-label", "Previous photos");
    prev.innerHTML = ARROW;
    var next = document.createElement("button");
    next.type = "button";
    next.className = "gm-arrow gm-next";
    next.setAttribute("aria-label", "Next photos");
    next.innerHTML = ARROW;
    grid.appendChild(prev);
    grid.appendChild(next);

    /* ---- motion ---- */
    var x = 0, setW = 0, last = 0;
    var hover = false, focus = false, held = false, visible = true;
    var glide = null, resumeTimer = null;

    function measure() {
      var firstCopy = track.querySelector(".g-copy");
      setW = firstCopy ? firstCopy.offsetLeft - items[0].offsetLeft : 0;
      wrap();
    }

    function wrap() {
      if (setW <= 0) return;
      while (-x >= setW) x += setW;
      while (x > 0) x -= setW;
    }

    function paint() { track.style.transform = "translate3d(" + x + "px,0,0)"; }

    function stepSize() {
      var gap = parseFloat(getComputedStyle(track).columnGap) || 16;
      return items[0].getBoundingClientRect().width + gap;
    }

    function nudge(dir) {
      held = true;
      clearTimeout(resumeTimer);
      var from = x, to = x - dir * stepSize(), t0 = performance.now();
      glide = function (now) {
        var p = Math.min(1, (now - t0) / NUDGE_MS);
        var e = 1 - Math.pow(1 - p, 3);
        x = from + (to - from) * e;
        if (p >= 1) {
          glide = null;
          resumeTimer = setTimeout(function () { held = false; }, RESUME_AFTER);
        }
      };
    }

    function frame(now) {
      var dt = last ? Math.min(0.05, (now - last) / 1000) : 0;
      last = now;
      if (glide) {
        glide(now);
      } else if (!hover && !focus && !held && visible && !document.hidden && !lightboxOpen()) {
        x -= speed * dt;
      }
      wrap();
      paint();
      requestAnimationFrame(frame);
    }

    prev.addEventListener("click", function () { nudge(-1); });
    next.addEventListener("click", function () { nudge(1); });

    viewport.addEventListener("mouseenter", function () { hover = true; });
    viewport.addEventListener("mouseleave", function () { hover = false; });
    grid.addEventListener("focusin", function () { focus = true; });
    grid.addEventListener("focusout", function () { focus = false; });

    // Touch: hold to pause, swipe to move.
    var tx = null, tStartX = 0;
    viewport.addEventListener("touchstart", function (e) {
      held = true;
      clearTimeout(resumeTimer);
      tx = e.touches[0].clientX;
      tStartX = x;
    }, { passive: true });
    viewport.addEventListener("touchmove", function (e) {
      if (tx === null) return;
      var dx = e.touches[0].clientX - tx;
      if (Math.abs(dx) > 6) { glide = null; x = tStartX + dx; }
    }, { passive: true });
    viewport.addEventListener("touchend", function () {
      tx = null;
      resumeTimer = setTimeout(function () { held = false; }, RESUME_AFTER);
    });

    if ("IntersectionObserver" in window) {
      new IntersectionObserver(function (entries) {
        visible = entries[0].isIntersecting;
      }).observe(grid);
    }

    window.addEventListener("resize", measure);
    measure();
    requestAnimationFrame(frame);
  }

  /* gallery-auto.js fills each grid asynchronously; wait for it. */
  function watch(grid) {
    function ready() {
      return !grid.hasAttribute("data-loading") && grid.querySelector(".g-item");
    }
    function go() {
      if (grid.__gmDone) return;
      grid.__gmDone = true;
      Strip(grid);
    }
    if (ready()) { go(); return; }
    var mo = new MutationObserver(function () {
      if (ready()) { mo.disconnect(); go(); }
    });
    mo.observe(grid, { childList: true, attributes: true, attributeFilter: ["data-loading"] });
  }

  function init() {
    Array.prototype.forEach.call(document.querySelectorAll("[data-marquee]"), watch);
  }

  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", init);
  else init();
})();
