// Mockup 02 behaviour: the original page's widgets, on native scrolling (no Lenis, no GSAP).
(function () {
  "use strict";

  // Desktop navbar collapses while scrolling down and expands when scrolling up.
  function initNavbar() {
    var layout = document.querySelector(".navbar-2--desktop--layout");
    var nav = document.querySelector(".navbar-2--desktop-nav");
    if (!layout || !nav) return;
    var lastTop = window.scrollY;
    var timer = 0;

    function update() {
      var top = window.scrollY;
      if (top > lastTop && top > 80) {
        if (!layout.classList.contains("short")) {
          clearTimeout(timer);
          layout.classList.add("short");
          nav.classList.add("short");
        }
      } else if (top < lastTop && layout.classList.contains("short")) {
        layout.classList.remove("short");
        timer = setTimeout(function () { nav.classList.remove("short"); }, 500);
      }
      lastTop = top;
    }

    window.addEventListener("scroll", update, { passive: true });
  }

  // "Why choose us": each screenshot tilts in from -30°, sits upright while fully on screen, and
  // tilts out to +30°, fading with how much of it is visible. Driven straight from the native
  // scroll position, so it stops the moment scrolling stops.
  //
  // Same as revivemedia.com: the card is measured by its current tilted bounding box, which is
  // taller than the card, so the swing is spread over ~600px of scrolling instead of the card's own
  // ~370px height. Like the live site, each scroll event takes one step from the current tilt.
  function initCardSwing() {
    var cards = document.querySelectorAll(".why-choose-us__image-container");
    if (!cards.length) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    var MAX = 30;

    // Rotation and opacity for a card whose (tilted) bounding box spans [top, top + height].
    function swing(top, height, vh) {
      var bottom = top + height;
      if (bottom <= 0) return { angle: MAX, origin: "right bottom", opacity: 0 };
      if (top >= vh) return { angle: -MAX, origin: "right top", opacity: 0 };
      if (top > 0 && bottom > vh) {
        var inProgress = (vh - top) / height;
        return { angle: -MAX + Math.min(inProgress, 1) * MAX, origin: "right top", opacity: Math.min(inProgress, 1) };
      }
      if (top < 0 && bottom < vh) {
        var outProgress = -top / height;
        return { angle: Math.min(outProgress, 1) * MAX, origin: "right bottom", opacity: Math.min(bottom / height, 1) };
      }
      return { angle: 0, origin: "center center", opacity: 1 };
    }

    function apply(card, state) {
      card.style.transformOrigin = state.origin;
      card.style.transform = "rotate(" + state.angle.toFixed(3) + "deg)";
      var img = card.querySelector(".why-choose-us--image");
      if (img) img.style.opacity = state.opacity.toFixed(3);
    }

    function update() {
      var vh = window.innerHeight;
      // Read every box first, then write, so the browser recalculates once per scroll event.
      var updates = Array.prototype.map.call(cards, function (card) {
        if (card.offsetParent === null) return null;
        var rect = card.getBoundingClientRect();
        if (rect.bottom < -200 || rect.top > vh + 200) return null;
        return { card: card, state: swing(rect.top, rect.height, vh) };
      });
      updates.forEach(function (u) {
        if (u) apply(u.card, u.state);
      });
    }

    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    update();
  }

  // Mobile menu: hamburger and the "Our Services" accordion.
  function initMobileMenu() {
    var btn = document.querySelector(".navbar-2--dropdown-btn");
    if (btn) {
      btn.addEventListener("click", function () {
        btn.classList.toggle("active");
        [".navbar-2--mobile--container", ".navbar-2--mobile-dropdown", ".navbar-2--mobile-topnav"].forEach(function (sel) {
          var el = document.querySelector(sel);
          if (el) el.classList.toggle("active");
        });
      });
    }
    document.querySelectorAll(".our-services--trigger").forEach(function (trigger) {
      trigger.addEventListener("click", function () {
        trigger.classList.toggle("open");
      });
    });
  }

  // Testimonials: three-card carousel with prev / next buttons.
  function initTestimonials() {
    var cards = document.querySelectorAll(".testimonials-3--card:not(.disabled)");
    var buttons = document.querySelectorAll(".testimonials-3--navigation .nav-button");
    if (!cards.length || buttons.length < 2) return;
    var current = 0;
    var total = cards.length;

    function render() {
      var prev = (current - 1 + total) % total;
      var next = (current + 1) % total;
      cards.forEach(function (card, i) {
        card.classList.toggle("active", i === current);
        card.classList.toggle("prev", i === prev && i !== current);
        card.classList.toggle("next", i === next && i !== current && i !== prev);
      });
    }

    buttons[0].addEventListener("click", function () { current = (current - 1 + total) % total; render(); });
    buttons[1].addEventListener("click", function () { current = (current + 1) % total; render(); });
    render();
  }

  // Demo form: validates locally; nothing is sent anywhere from this mockup.
  function initDemoForm() {
    var form = document.querySelector("[data-demo-form]");
    if (!form) return;
    var status = form.querySelector("[data-demo-status]");
    form.addEventListener("submit", function (e) {
      e.preventDefault();
      var firstInvalid = null;
      form.querySelectorAll(".hs-input").forEach(function (input) {
        var bad = !input.checkValidity();
        input.classList.toggle("invalid-rvm", bad);
        if (bad && !firstInvalid) firstInvalid = input;
      });
      if (firstInvalid) {
        status.textContent = "Please fill in the required fields.";
        firstInvalid.focus();
        return;
      }
      status.textContent = "Thanks! (Mockup only — this form doesn't send anything.)";
      form.reset();
    });
  }

  initNavbar();
  initCardSwing();
  initMobileMenu();
  initTestimonials();
  initDemoForm();
})();
