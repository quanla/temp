// The side sheet that shows a post, product, service or the gear bag. A view is {label, html, onMount?(body) → cleanup}.
// It owns its own markup, focus handling and the page scroll lock; app.js decides what opens in it.
(() => {
  const HS6 = (window.HS6 = window.HS6 || {});
  const {icon} = HS6;
  const FOCUSABLE = 'a[href], button:not([disabled]), input, select, textarea, [tabindex]:not([tabindex="-1"])';

  let root = null;
  let panel = null;
  let body = null;
  let label = null;
  let cleanup = null;
  let lastFocus = null;
  let hideTimer = 0;

  const isOpen = () => Boolean(root?.classList.contains('is-open'));

  function trapFocus(e) {
    if (e.key !== 'Tab') return;
    const items = [...panel.querySelectorAll(FOCUSABLE)].filter((el) => el.offsetParent !== null);
    if (!items.length) return;
    const first = items[0];
    const last = items[items.length - 1];
    if (e.shiftKey && document.activeElement === first) {
      e.preventDefault();
      last.focus();
    } else if (!e.shiftKey && document.activeElement === last) {
      e.preventDefault();
      first.focus();
    }
  }

  function ensure() {
    if (root) return;
    root = document.createElement('div');
    root.className = 'hs6-sheet-v8n';
    root.hidden = true;
    root.innerHTML = `
      <div class="scrim" data-close-sheet></div>
      <aside class="panel" role="dialog" aria-modal="true" aria-labelledby="hs6-sheet-label" tabindex="-1">
        <header class="head">
          <p class="label" id="hs6-sheet-label"></p>
          <button type="button" class="close" data-close-sheet aria-label="Đóng">${icon('close', 22)}</button>
        </header>
        <div class="body"></div>
      </aside>`;
    document.body.append(root);
    panel = root.querySelector('.panel');
    body = root.querySelector('.body');
    label = root.querySelector('.label');
    panel.addEventListener('keydown', trapFocus);
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && isOpen()) close();
    });
  }

  function open(view) {
    ensure();
    clearTimeout(hideTimer);
    cleanup?.();
    cleanup = null;
    if (!isOpen()) lastFocus = document.activeElement;
    label.textContent = view.label || '';
    body.innerHTML = view.html;
    body.scrollTop = 0;
    root.hidden = false;
    // Let the hidden → shown change paint once so the slide-in transition runs.
    requestAnimationFrame(() => requestAnimationFrame(() => root.classList.add('is-open')));
    document.documentElement.classList.add('hs6-locked');
    cleanup = view.onMount?.(body) || null;
    panel.focus({preventScroll: true});
  }

  function close() {
    if (!root || root.hidden) return;
    root.classList.remove('is-open');
    document.documentElement.classList.remove('hs6-locked');
    cleanup?.();
    cleanup = null;
    hideTimer = setTimeout(() => {
      root.hidden = true;
      body.innerHTML = '';
    }, 420);
    lastFocus?.focus?.({preventScroll: true});
  }

  HS6.sheet = {open, close, isOpen};
})();
