(() => {
  'use strict';

  const ui = window.HanoiUI;
  const page = window.HanoiPages;
  const main = document.querySelector('#main');
  const contact = document.querySelector('#contact');
  const header = document.querySelector('#header');
  header.innerHTML = ui.header();
  document.querySelector('#footer').innerHTML = ui.footer();

  const nav = header.querySelector('#site-nav');
  const menu = header.querySelector('[data-menu]');

  function setMenu(open) {
    menu.setAttribute('aria-expanded', String(open));
    menu.setAttribute('aria-label', open ? 'Đóng menu' : 'Mở menu');
    menu.innerHTML = ui.icon(open ? 'close' : 'menu');
    nav.classList.toggle('open', open);
  }

  let dispose;
  function render(initial = false) {
    if (location.hash === '#main') return;
    const [path, query] = location.hash.replace(/^#\/?/, '').split('?');
    const [section, rawSlug] = path.split('/');
    let slug;
    try { slug = decodeURIComponent(rawSlug || ''); } catch { slug = ''; }
    const params = new URLSearchParams(query);
    let content, bind;
    let title = ui.sections.find(([key]) => key === section)?.[1];
    if (!section) {
      content = window.HanoiHome.homePage();
      bind = () => window.HanoiHome.bindHome(main);
    } else if (Object.hasOwn(page.catalogs, section)) {
      if (!slug) {
        content = page.libraryPage(section);
        bind = () => page.bindLibrary(main, section, params);
      } else if (section === 'san-pham') {
        const product = ui.products.find(item => item.slug === slug);
        if (product) { content = page.productDetail(product); title = product.name; }
      } else {
        const post = page.catalogs[section].items.find(item => item.slug === slug);
        if (post) { content = page.postDetail(post, section); title = post.title; }
      }
    } else if (section === 'giai-phap') {
      const service = ui.services.find(item => item.id === slug);
      if (!slug) content = page.servicesPage();
      else if (service) { content = page.serviceDetail(service); title = service.name; }
    } else if (section === 'gioi-thieu' && !slug) {
      content = page.aboutPage();
    }
    if (!content) { content = page.notFound(); title = 'Không tìm thấy trang'; }
    dispose?.();
    main.innerHTML = content;
    dispose = bind?.();
    for (const link of nav.querySelectorAll('a')) {
      if (link.hash === ui.href(section)) link.setAttribute('aria-current', slug ? 'location' : 'page');
      else link.removeAttribute('aria-current');
    }
    setMenu(false);
    if (contact.open) contact.close();
    document.title = section ? title + ' · Hanoi Sun' : 'Hanoi Sun · Giải pháp năng lượng sạch';
    if (!initial) {
      main.focus({preventScroll: true});
      window.scrollTo({top: 0, behavior: 'instant'});
    }
  }

  header.addEventListener('click', event => {
    if (event.target.closest('[data-menu]')) setMenu(menu.getAttribute('aria-expanded') !== 'true');
    if (event.target.closest('#site-nav a')) setMenu(false);
  });
  document.addEventListener('click', event => {
    if (nav.classList.contains('open') && !event.composedPath().includes(header)) setMenu(false);
    const trigger = event.target.closest('[data-contact]');
    if (trigger) {
      setMenu(false);
      contact.innerHTML = ui.contactMarkup(trigger.dataset.contact);
      contact.showModal();
    }
    if (event.target === contact || event.target.closest('[data-close]')) contact.close();
    if (event.target.closest('.skip')) {
      event.preventDefault();
      main.focus();
    }
  });
  document.addEventListener('keydown', event => {
    if (event.key === 'Escape' && nav.classList.contains('open')) {
      setMenu(false);
      menu.focus();
    }
  });
  window.addEventListener('hashchange', () => render());
  render(true);
})();
