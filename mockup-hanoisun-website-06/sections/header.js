// Site header: brand, section links, phone, the gear-bag button and the call to action. It turns solid once the page
// scrolls, marks the link of the section in view, and on small screens folds the links into a menu panel.
(() => {
  const HS6 = (window.HS6 = window.HS6 || {});
  const {library, esc, pad2, onFrame} = HS6.util;
  const {icon} = HS6;
  const {site} = library;

  const LINKS = [
    ['dich-vu', 'Dịch vụ'],
    ['lo-trinh', 'Lộ trình'],
    ['du-an', 'Dự án'],
    ['ve-chung-toi', 'Về chúng tôi'],
    ['trang-bi', 'Trang bị'],
    ['ve-dich', 'Liên hệ'],
  ];

  function render() {
    return `<header class="hs6-header-m2p">
      <div class="bar wrap">
        <a class="brand" href="#xuat-phat" aria-label="CTH-E, về đầu trang">
          <img src="${esc(site.logo)}" alt="CTH-E Renewable Energy" width="64" height="44">
        </a>
        <nav class="links" aria-label="Mục chính">
          <ul>${LINKS.map(([id, label]) => `<li><a href="#${id}" data-link="${id}">${label}</a></li>`).join('')}</ul>
        </nav>
        <div class="tools">
          <a class="phone" href="tel:${esc(site.phone.tel)}">${icon('phone', 17)}<span>${esc(site.phone.display)}</span></a>
          <button type="button" class="bag" data-open-bag aria-label="Ba lô trang bị, 0 món">
            ${icon('backpack', 21)}<span class="count" data-bag-count>0</span>
          </button>
          <a class="btn btn-sun cta" href="#ve-dich">Tư vấn miễn phí</a>
          <button type="button" class="menu" aria-expanded="false" aria-controls="hs6-menu" aria-label="Mở menu">
            ${icon('menu', 24)}
          </button>
        </div>
      </div>
      <div class="drawer" id="hs6-menu" hidden>
        <ul>${LINKS.map(([id, label], i) => `<li style="--i:${i}"><a href="#${id}"><span>CP${pad2(i + 1)}</span>${label}</a></li>`).join('')}</ul>
        <a class="btn btn-sun" href="tel:${esc(site.phone.tel)}">${icon('phone', 18)} ${esc(site.phone.display)}</a>
      </div>
    </header>`;
  }

  function mount(root, {kit, sections}) {
    const header = root.querySelector('.hs6-header-m2p');
    const count = header.querySelector('[data-bag-count]');
    const bag = header.querySelector('[data-open-bag]');
    const menu = header.querySelector('.menu');
    const drawer = header.querySelector('.drawer');
    const links = new Map([...header.querySelectorAll('[data-link]')].map((a) => [a.dataset.link, a]));

    const stopFrame = onFrame(() => header.classList.toggle('is-solid', scrollY > 30));

    const stopKit = kit.subscribe((ids) => {
      count.textContent = ids.length;
      bag.classList.toggle('has-items', ids.length > 0);
      bag.setAttribute('aria-label', `Ba lô trang bị, ${ids.length} món`);
    });

    const setMenu = (open) => {
      menu.setAttribute('aria-expanded', String(open));
      menu.setAttribute('aria-label', open ? 'Đóng menu' : 'Mở menu');
      drawer.hidden = !open;
      header.classList.toggle('menu-open', open);
      document.documentElement.classList.toggle('hs6-locked', open);
    };
    const onMenu = () => setMenu(drawer.hidden);
    const onDrawer = (e) => {
      if (e.target.closest('a')) setMenu(false);
    };
    menu.addEventListener('click', onMenu);
    drawer.addEventListener('click', onDrawer);

    // The link of the section crossing the upper third of the screen is the current one.
    const io = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (!entry.isIntersecting) continue;
          links.forEach((a, id) => a.toggleAttribute('aria-current', id === entry.target.id));
        }
      },
      {rootMargin: '-30% 0px -65% 0px'},
    );
    sections.forEach((s) => io.observe(s));

    return () => {
      stopFrame();
      stopKit();
      io.disconnect();
      menu.removeEventListener('click', onMenu);
      drawer.removeEventListener('click', onDrawer);
    };
  }

  HS6.header = {render, mount};
})();
