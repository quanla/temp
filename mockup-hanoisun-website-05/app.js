// Composes the page: renders each section in order, mounts its behavior, and routes the shared "open" buttons
// (data-open-post, data-open-product, data-open-library, data-quote) to the side sheet and the contact form.
(() => {
  const HS5 = window.HS5;
  const {motion, drawer, reader, contact} = HS5;
  const {productById} = HS5.util;

  const SECTIONS = [HS5.hero, HS5.tapes, HS5.anatomy, HS5.circuit, HS5.reel, HS5.creed, HS5.catalog, HS5.news, HS5.contact];

  const header = document.getElementById('site-header');
  const main = document.getElementById('main');
  const footer = document.getElementById('site-footer');

  header.innerHTML = HS5.header.render();
  main.innerHTML = SECTIONS.map((s) => s.render()).join('');
  footer.innerHTML = HS5.footer.render();

  HS5.header.mount(header);
  SECTIONS.forEach((s) => s.mount(main));
  HS5.footer.mount(footer);
  motion.mountReveals(main);

  const openView = (view) => view && drawer.open(view);

  document.addEventListener('click', (e) => {
    const post = e.target.closest('[data-open-post]');
    if (post) return openView(reader.post(post.dataset.openPost));
    const product = e.target.closest('[data-open-product]');
    if (product) return openView(reader.product(product.dataset.openProduct));
    const lib = e.target.closest('[data-open-library]');
    if (lib) return openView(reader.library(lib.dataset.openLibrary));
    const quote = e.target.closest('[data-quote]');
    if (quote) {
      const p = productById(quote.dataset.quote);
      drawer.close();
      contact.prefill(`Tôi cần báo giá: ${p.name}`);
      return;
    }
    if (e.target.closest('[data-close-sheet]')) drawer.close();
  });
})();
