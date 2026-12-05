// The gear bag: products the visitor picked for one quote. Kept in localStorage when the browser allows it,
// otherwise only for this visit. Also answers which parts of a hybrid system the bag already covers.
(() => {
  const HS6 = (window.HS6 = window.HS6 || {});
  const {productById} = HS6.util;
  const KEY = 'hs6-gear-bag';

  // The three things a hybrid rooftop system needs, keyed by product category.
  const HYBRID_PARTS = [
    {cat: 'tam-pin', label: 'Tấm pin mặt trời', icon: 'panel'},
    {cat: 'bien-tan', label: 'Biến tần', icon: 'bolt'},
    {cat: 'luu-tru', label: 'Pin lưu trữ', icon: 'battery'},
  ];

  const read = () => {
    try {
      const value = JSON.parse(localStorage.getItem(KEY) || '[]');
      return Array.isArray(value) ? value.map(Number).filter((id) => productById(id)) : [];
    } catch {
      return [];
    }
  };
  const write = (ids) => {
    try {
      localStorage.setItem(KEY, JSON.stringify(ids));
    } catch {
      /* Storage may be blocked; the bag still works for this visit. */
    }
  };

  let ids = read();
  const subscribers = new Set();
  const set = (next) => {
    ids = next;
    write(ids);
    for (const fn of subscribers) fn(ids);
  };

  const has = (id) => ids.includes(Number(id));
  const toggle = (id) => {
    const n = Number(id);
    set(has(n) ? ids.filter((x) => x !== n) : [...ids, n]);
    return has(n);
  };
  const remove = (id) => set(ids.filter((x) => x !== Number(id)));
  const clear = () => set([]);
  const items = () => ids.map(productById).filter(Boolean);
  const coverage = () => {
    const cats = new Set(items().map((p) => p.cat));
    return HYBRID_PARTS.map((part) => ({...part, done: cats.has(part.cat)}));
  };
  const subscribe = (fn) => {
    subscribers.add(fn);
    fn(ids);
    return () => subscribers.delete(fn);
  };

  HS6.kit = {has, toggle, remove, clear, items, coverage, subscribe, count: () => ids.length};
})();
