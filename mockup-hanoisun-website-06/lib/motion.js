// Small, reusable motion behaviors. Each mount function attaches to the element it is given and returns a cleanup.
(() => {
  const HS6 = (window.HS6 = window.HS6 || {});
  const {reduced, finePointer, numberVi, clamp} = HS6.util;

  // Wraps every word of an element's text in spans so CSS can stagger them in. Works through nested inline tags like <em>.
  function splitWords(el) {
    let index = 0;
    const walk = (node) => {
      for (const child of [...node.childNodes]) {
        if (child.nodeType === Node.TEXT_NODE) {
          const frag = document.createDocumentFragment();
          for (const part of child.textContent.split(/(\s+)/)) {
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
  }

  // Counts a number up the first time it is revealed. The markup already holds the final value for no-JS and readers.
  function countUp(el, duration = 1500) {
    const target = Number(el.dataset.count);
    const digits = Number(el.dataset.digits || 0);
    if (!Number.isFinite(target) || reduced.matches) return;
    const t0 = performance.now();
    const frame = (now) => {
      const t = clamp((now - t0) / duration, 0, 1);
      const eased = 1 - Math.pow(1 - t, 4);
      el.textContent = numberVi(target * eased, digits);
      if (t < 1) requestAnimationFrame(frame);
    };
    requestAnimationFrame(frame);
  }

  // Marks [data-reveal], [data-split] and [data-count] elements with .is-in as they enter the viewport, once.
  function mountReveals(root) {
    root.querySelectorAll('[data-split]').forEach(splitWords);
    const targets = root.querySelectorAll('[data-reveal], [data-split], [data-count]');
    if (!('IntersectionObserver' in window)) {
      targets.forEach((el) => el.classList.add('is-in'));
      return () => {};
    }
    const io = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (!entry.isIntersecting) continue;
          entry.target.classList.add('is-in');
          if (entry.target.dataset.count) countUp(entry.target);
          io.unobserve(entry.target);
        }
      },
      {rootMargin: '0px 0px -10% 0px'},
    );
    targets.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }

  // Tilts an element toward the pointer in 3D through --rx/--ry, and moves a highlight through --mx/--my.
  function mountTilt(el, max = 7) {
    if (!finePointer.matches || reduced.matches) return () => {};
    const move = (e) => {
      const r = el.getBoundingClientRect();
      const x = (e.clientX - r.left) / r.width;
      const y = (e.clientY - r.top) / r.height;
      el.style.setProperty('--ry', `${(x - 0.5) * max * 2}deg`);
      el.style.setProperty('--rx', `${(0.5 - y) * max * 2}deg`);
      el.style.setProperty('--mx', `${x * 100}%`);
      el.style.setProperty('--my', `${y * 100}%`);
    };
    const leave = () => {
      el.style.setProperty('--rx', '0deg');
      el.style.setProperty('--ry', '0deg');
    };
    el.addEventListener('pointermove', move);
    el.addEventListener('pointerleave', leave);
    return () => {
      el.removeEventListener('pointermove', move);
      el.removeEventListener('pointerleave', leave);
    };
  }

  // Flies a ghost copy of an image into a target (the gear bag), then lets the target bounce.
  function flyTo(source, target) {
    if (!source || !target || reduced.matches) return;
    const from = source.getBoundingClientRect();
    const to = target.getBoundingClientRect();
    if (!from.width || !to.width) return;
    const ghost = source.cloneNode(true);
    ghost.removeAttribute('loading');
    Object.assign(ghost.style, {
      position: 'fixed', left: `${from.left}px`, top: `${from.top}px`, width: `${from.width}px`, height: `${from.height}px`,
      objectFit: 'contain', zIndex: 200, pointerEvents: 'none', borderRadius: '16px', margin: 0,
    });
    document.body.append(ghost);
    const dx = to.left + to.width / 2 - (from.left + from.width / 2);
    const dy = to.top + to.height / 2 - (from.top + from.height / 2);
    const anim = ghost.animate(
      [
        {transform: 'translate(0, 0) scale(1)', opacity: 1},
        {transform: `translate(${dx * 0.55}px, ${dy * 0.35 - 80}px) scale(.55) rotate(-12deg)`, opacity: 1, offset: 0.55},
        {transform: `translate(${dx}px, ${dy}px) scale(.08) rotate(-30deg)`, opacity: 0.2},
      ],
      {duration: 760, easing: 'cubic-bezier(.5, 0, .3, 1)'},
    );
    anim.onfinish = () => {
      ghost.remove();
      target.animate(
        [{transform: 'scale(1)'}, {transform: 'scale(1.25) rotate(-8deg)'}, {transform: 'scale(.95)'}, {transform: 'scale(1)'}],
        {duration: 480, easing: 'ease-out'},
      );
    };
  }

  HS6.motion = {splitWords, countUp, mountReveals, mountTilt, flyTo};
})();
