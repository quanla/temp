// Composes the page: renders the header, course rail, each checkpoint section and the footer, mounts their behavior,
// and routes the shared buttons (data-open-*, data-kit-*, data-filter-field, data-send-kit) between units.
(() => {
  const HS6 = window.HS6;
  const {header, rail, hero, bibs, course, projects, pacer, gear, finish, footer, sheet, reader, kit, motion} = HS6;

  const SECTIONS = [hero, bibs, course, projects, pacer, gear, finish];

  const headerEl = document.getElementById('site-header');
  const railEl = document.getElementById('site-rail');
  const main = document.getElementById('main');
  const footerEl = document.getElementById('site-footer');

  headerEl.innerHTML = header.render();
  railEl.innerHTML = rail.render();
  main.innerHTML = SECTIONS.map((s) => s.render()).join('');
  footerEl.innerHTML = footer.render();

  SECTIONS.forEach((s) => s.mount(main));
  header.mount(headerEl, {kit, sections: [...main.querySelectorAll('section[id]')]});
  rail.mount(railEl, {main});
  motion.mountReveals(main);

  const bagButton = headerEl.querySelector('[data-open-bag]');

  const bagMessage = () => {
    const lines = kit.items().map((p) => `- ${p.name}${p.brand ? ` (${p.brand})` : ''}`);
    return `Tôi cần báo giá trọn bộ cho các thiết bị sau:\n${lines.join('\n')}`;
  };

  const open = (view) => view && sheet.open(view);

  document.addEventListener('click', (e) => {
    const t = e.target;
    const post = t.closest('[data-open-post]');
    if (post) return open(reader.post(post.dataset.openPost));
    const product = t.closest('[data-open-product]');
    if (product) return open(reader.product(product.dataset.openProduct));
    const service = t.closest('[data-open-service]');
    if (service) return open(reader.service(service.dataset.openService));
    if (t.closest('[data-open-bag]')) return open(reader.bag());

    const toggle = t.closest('[data-kit-toggle]');
    if (toggle) {
      const added = kit.toggle(toggle.dataset.kitToggle);
      if (added) motion.flyTo(toggle.closest('[data-kit-item], .rd-product')?.querySelector('img'), bagButton);
      return;
    }

    const field = t.closest('[data-filter-field]');
    if (field) return projects.showField(field.dataset.filterField);

    if (t.closest('[data-send-kit]')) {
      sheet.close();
      finish.prefill(bagMessage());
      return;
    }
    if (t.closest('[data-close-sheet]')) sheet.close();
  });
})();
