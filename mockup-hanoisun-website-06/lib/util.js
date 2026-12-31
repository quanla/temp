// Shared helpers: escaping, Vietnamese number and date formatting, asset URLs, content lookups, a seeded random,
// and one frame loop that every scroll-linked effect subscribes to.
(() => {
  const HS6 = (window.HS6 = window.HS6 || {});
  const library = window.HanoiLibrary;

  const ESCAPES = {'&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'};
  const esc = (value) => String(value ?? '').replace(/[&<>"']/g, (c) => ESCAPES[c]);
  // The source text marks bold runs with **…**; keep that and nothing else.
  const md = (value) => esc(value).replace(/\*\*\s*(.+?)\s*\*\*/g, '<strong>$1</strong>');
  const plain = (value) => String(value ?? '').replace(/\*\*/g, '').trim();
  const clamp = (v, lo, hi) => Math.min(hi, Math.max(lo, v));
  const lerp = (a, b, t) => a + (b - a) * t;
  const smooth = (e0, e1, x) => {
    const t = clamp((x - e0) / (e1 - e0), 0, 1);
    return t * t * (3 - 2 * t);
  };
  const pad2 = (n) => String(n).padStart(2, '0');

  // Local assets stay relative; everything else is a path under the site's uploads folder.
  const upload = (path) => (!path ? '' : /^(https?:|assets\/|data:)/.test(path) ? path : library.site.uploads + path);
  const numberVi = (value, digits = 0) =>
    new Intl.NumberFormat('vi-VN', {minimumFractionDigits: digits, maximumFractionDigits: digits}).format(value);
  const dateParts = (iso) => {
    const [y, m, d] = iso.split('-');
    return {d, m, y, short: `${d}.${m}.${y}`};
  };

  // "1.025,75 kWp", "5 MWp", "7,4 kW" → kWp. Voltages ("22 kV") and missing values give null.
  function capacityKwp(text) {
    const match = /^([\d.,]+)\s*(MWp|MW|kWp|kW)$/i.exec(String(text ?? '').trim());
    if (!match) return null;
    const value = Number(match[1].replace(/\./g, '').replace(',', '.'));
    if (!Number.isFinite(value)) return null;
    return /^mw/i.test(match[2]) ? value * 1000 : value;
  }

  // Small deterministic random so generated shapes look the same on every visit.
  function seeded(seed) {
    let a = seed >>> 0;
    return () => {
      a = (a + 0x6d2b79f5) >>> 0;
      let t = a;
      t = Math.imul(t ^ (t >>> 15), t | 1);
      t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
      return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
    };
  }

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

  // Runs fn after resizes settle. Returns the cleanup.
  const onResize = (fn, wait = 140) => {
    let timer = 0;
    const handler = () => {
      clearTimeout(timer);
      timer = setTimeout(fn, wait);
    };
    addEventListener('resize', handler);
    return () => {
      clearTimeout(timer);
      removeEventListener('resize', handler);
    };
  };

  const byDateDesc = (a, b) => (a.date < b.date ? 1 : a.date > b.date ? -1 : 0);
  const posts = library.posts;
  const products = library.products;
  const projects = posts.filter((p) => p.kind === 'project').sort(byDateDesc);
  const articles = posts.filter((p) => p.kind === 'article').sort(byDateDesc);
  const postById = (id) => posts.find((p) => p.id === Number(id));
  const productById = (id) => products.find((p) => p.id === Number(id));
  const serviceById = (id) => library.services.find((s) => s.id === id);
  const fieldOf = (id) => library.site.fields.find((f) => f.id === id);
  const catOf = (id) => library.site.productCats.find((c) => c.id === id);
  const placeOf = (p) => [p.place, p.prov].filter((v, i, a) => v && a.indexOf(v) === i).join(', ');

  HS6.util = {
    library, esc, md, plain, clamp, lerp, smooth, pad2, upload, numberVi, dateParts, capacityKwp, seeded,
    reduced, finePointer, onFrame, stickyProgress, onResize,
    posts, products, projects, articles, postById, productById, serviceById, fieldOf, catOf, placeOf, byDateDesc,
  };
})();
