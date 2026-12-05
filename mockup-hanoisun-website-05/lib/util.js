// Shared helpers: escaping, Vietnamese number and date formatting, asset URLs, and one frame loop for scroll-linked effects.
(() => {
  const HS5 = (window.HS5 = window.HS5 || {});
  const library = window.HanoiLibrary;

  const ESCAPES = {'&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'};
  const esc = (value) => String(value ?? '').replace(/[&<>"']/g, (c) => ESCAPES[c]);
  // The source text marks bold runs with **…**; keep that and nothing else.
  const md = (value) => esc(value).replace(/\*\*\s*(.+?)\s*\*\*/g, '<strong>$1</strong>');
  const clamp = (v, lo, hi) => Math.min(hi, Math.max(lo, v));
  const lerp = (a, b, t) => a + (b - a) * t;
  const smooth = (e0, e1, x) => {
    const t = clamp((x - e0) / (e1 - e0), 0, 1);
    return t * t * (3 - 2 * t);
  };
  // Local assets stay relative; everything else is a path under the site's uploads folder.
  const upload = (path) => (!path ? '' : /^(https?:|assets\/|data:)/.test(path) ? path : library.site.uploads + path);
  const numberVi = (value, digits = 0) =>
    new Intl.NumberFormat('vi-VN', {minimumFractionDigits: digits, maximumFractionDigits: digits}).format(value);
  const dateParts = (iso) => {
    const [y, m, d] = iso.split('-');
    return {d, m: `Th${Number(m)}`, y, short: `${d}.${m}.${y}`};
  };
  const pad2 = (n) => String(n).padStart(2, '0');

  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)');
  const finePointer = window.matchMedia('(hover: hover) and (pointer: fine)');

  // Scroll-linked units subscribe here; a single requestAnimationFrame per scroll or resize runs them all.
  const subscribers = new Set();
  let queued = false;
  const run = () => {
    queued = false;
    for (const fn of subscribers) fn();
  };
  const request = () => {
    if (queued) return;
    queued = true;
    requestAnimationFrame(run);
  };
  addEventListener('scroll', request, {passive: true});
  addEventListener('resize', request);
  const onFrame = (fn) => {
    subscribers.add(fn);
    request();
    return () => subscribers.delete(fn);
  };

  // 0 while the element's top is below the viewport top, 1 once its bottom reaches the viewport bottom. For tall sticky tracks.
  const stickyProgress = (el) => {
    const r = el.getBoundingClientRect();
    const span = r.height - innerHeight;
    return span > 0 ? clamp(-r.top / span, 0, 1) : r.top < 0 ? 1 : 0;
  };

  const posts = library.posts;
  const products = library.products;
  const postById = (id) => posts.find((p) => p.id === Number(id));
  const productById = (id) => products.find((p) => p.id === Number(id));
  const fieldOf = (id) => library.site.fields.find((f) => f.id === id);
  const byDateDesc = (a, b) => b.date.localeCompare(a.date);

  HS5.util = {
    library, esc, md, clamp, lerp, smooth, upload, numberVi, dateParts, pad2,
    reduced, finePointer, onFrame, request, stickyProgress,
    postById, productById, fieldOf, byDateDesc,
  };
})();
