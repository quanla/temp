// Two crossing tapes of scrolling text: the site's four promises on orange, the fields of work on navy.
// Scroll speed pushes the tapes faster and skews them a little.
(() => {
  const HS5 = (window.HS5 = window.HS5 || {});
  const {library, esc, clamp, lerp, reduced} = HS5.util;
  const {icon} = HS5;
  const {site} = library;

  const run = (items, mark) => {
    const once = items.map((t) => `<span>${esc(t)}</span>${mark}`).join('');
    // Two identical halves let the strip loop seamlessly at -50%.
    return `<div class="strip"><div class="half">${once}</div><div class="half" aria-hidden="true">${once}</div></div>`;
  };

  function render() {
    const fields = site.fields.map((f) => f.short || f.label);
    return `<section class="tapes-h6b" aria-label="Cam kết của CTH-E">
      <div class="tape tape-sun">${run(site.promises, icon('sun', 34))}</div>
      <div class="tape tape-navy" aria-hidden="true">${run(fields, icon('bolt', 28))}</div>
    </section>`;
  }

  function mount(root) {
    const section = root.querySelector('.tapes-h6b');
    const strips = [...section.querySelectorAll('.strip')];
    if (reduced.matches) return () => {};
    let offset = 0;
    let velocity = 0;
    let lastY = scrollY;
    let last = performance.now();
    let frame = 0;
    let visible = false;

    const tick = (now) => {
      const dt = Math.min(now - last, 50);
      last = now;
      const dy = scrollY - lastY;
      lastY = scrollY;
      velocity = lerp(velocity, clamp(dy, -60, 60), 0.12);
      offset += dt * 0.035 + Math.abs(velocity) * 0.6;
      strips.forEach((strip, i) => {
        const width = strip.firstElementChild.offsetWidth || 1;
        const x = (offset * (i ? 0.8 : 1)) % width;
        strip.style.transform = `translate3d(${i ? x - width : -x}px,0,0) skewX(${(-velocity * 0.25).toFixed(2)}deg)`;
      });
      frame = visible ? requestAnimationFrame(tick) : 0;
    };
    const io = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      if (visible && !frame) {
        last = performance.now();
        frame = requestAnimationFrame(tick);
      }
    });
    io.observe(section);
    return () => {
      io.disconnect();
      cancelAnimationFrame(frame);
    };
  }

  HS5.tapes = {render, mount};
})();
