// Small, reusable motion behaviors. Each mount function attaches listeners to the element it is given and returns a cleanup.
(() => {
  const HS5 = (window.HS5 = window.HS5 || {});
  const {reduced, finePointer, numberVi, clamp} = HS5.util;

  // Wraps every word of an element's text in spans so CSS can stagger them in. Works through nested inline tags like <em>.
  function splitWords(el) {
    let index = 0;
    const walk = (node) => {
      for (const child of [...node.childNodes]) {
        if (child.nodeType === Node.TEXT_NODE) {
          const parts = child.textContent.split(/(\s+)/);
          const frag = document.createDocumentFragment();
          for (const part of parts) {
            if (!part) continue;
            if (/^\s+$/.test(part)) {
              frag.append(document.createTextNode(part));
            } else {
              const word = document.createElement('span');
              word.className = 'wd';
              word.style.setProperty('--i', index++);
              word.textContent = part;
              frag.append(word);
            }
          }
          child.replaceWith(frag);
        } else if (child.nodeType === Node.ELEMENT_NODE && child.tagName !== 'BR') {
          walk(child);
        }
      }
    };
    walk(el);
    el.classList.add('is-split');
    return index;
  }

  // Counts a number up from zero the first time it is revealed. The markup already holds the final value.
  function countUp(el) {
    const target = Number(el.dataset.count);
    const digits = Number(el.dataset.digits || 0);
    if (!Number.isFinite(target) || reduced.matches) return;
    const duration = Number(el.dataset.duration || 1600);
    const start = performance.now();
    const tick = (now) => {
      const t = clamp((now - start) / duration, 0, 1);
      const eased = 1 - Math.pow(2, -10 * t);
      el.textContent = numberVi(target * (t >= 1 ? 1 : eased), digits);
      if (t < 1) requestAnimationFrame(tick);
    };
    el.textContent = numberVi(0, digits);
    requestAnimationFrame(tick);
  }

  // Adds .is-in to [data-reveal] and [data-split] elements, and runs [data-count] numbers, once they scroll into view.
  function mountReveals(root) {
    root.querySelectorAll('[data-split]').forEach(splitWords);
    const targets = [...root.querySelectorAll('[data-reveal], [data-count], [data-split]')];
    if (reduced.matches || !('IntersectionObserver' in window)) {
      targets.forEach((el) => el.classList.add('is-in'));
      return () => {};
    }
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (!entry.isIntersecting) continue;
          const el = entry.target;
          el.classList.add('is-in');
          if (el.dataset.count !== undefined) countUp(el);
          observer.unobserve(el);
        }
      },
      {rootMargin: '0px 0px -10% 0px', threshold: 0.15},
    );
    targets.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }

  // Buttons drift toward the pointer while it hovers them.
  function magnetic(el, strength = 0.28) {
    if (!finePointer.matches || reduced.matches) return () => {};
    const move = (e) => {
      const r = el.getBoundingClientRect();
      const x = (e.clientX - r.left - r.width / 2) * strength;
      const y = (e.clientY - r.top - r.height / 2) * strength * 1.2;
      el.style.transform = `translate(${x.toFixed(1)}px, ${y.toFixed(1)}px)`;
    };
    const leave = () => (el.style.transform = '');
    el.addEventListener('pointermove', move);
    el.addEventListener('pointerleave', leave);
    return () => {
      el.removeEventListener('pointermove', move);
      el.removeEventListener('pointerleave', leave);
    };
  }

  // Feeds the pointer position to CSS (--mx, --my in px) so a card can draw a light that follows it.
  function spotlight(container, selector) {
    const move = (e) => {
      const card = e.target.closest(selector);
      if (!card || !container.contains(card)) return;
      const r = card.getBoundingClientRect();
      card.style.setProperty('--mx', `${(e.clientX - r.left).toFixed(0)}px`);
      card.style.setProperty('--my', `${(e.clientY - r.top).toFixed(0)}px`);
    };
    container.addEventListener('pointermove', move);
    return () => container.removeEventListener('pointermove', move);
  }

  // Tilts cards toward the pointer and moves a glare highlight (--gx, --gy in %).
  function tilt(container, selector, maxDeg = 9) {
    if (!finePointer.matches || reduced.matches) return () => {};
    const move = (e) => {
      const card = e.target.closest(selector);
      if (!card || !container.contains(card)) return;
      const r = card.getBoundingClientRect();
      const px = (e.clientX - r.left) / r.width;
      const py = (e.clientY - r.top) / r.height;
      card.style.setProperty('--rx', `${((0.5 - py) * maxDeg).toFixed(2)}deg`);
      card.style.setProperty('--ry', `${((px - 0.5) * maxDeg).toFixed(2)}deg`);
      card.style.setProperty('--gx', `${(px * 100).toFixed(1)}%`);
      card.style.setProperty('--gy', `${(py * 100).toFixed(1)}%`);
    };
    const leave = (e) => {
      const card = e.target.closest?.(selector);
      if (!card || card.contains(e.relatedTarget)) return;
      card.style.removeProperty('--rx');
      card.style.removeProperty('--ry');
    };
    container.addEventListener('pointermove', move);
    container.addEventListener('pointerout', leave);
    return () => {
      container.removeEventListener('pointermove', move);
      container.removeEventListener('pointerout', leave);
    };
  }

  HS5.motion = {splitWords, countUp, mountReveals, magnetic, spotlight, tilt};
})();
