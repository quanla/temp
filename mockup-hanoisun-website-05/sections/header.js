// Floating header: glass pill nav with a sliding marker under the section in view, a charge bar for scroll progress,
// a full-screen menu on small screens, and a call/consult dock that appears on phones after the hero.
(() => {
  const HS5 = (window.HS5 = window.HS5 || {});
  const {library, esc, onFrame, clamp} = HS5.util;
  const {icon, motion} = HS5;
  const {site} = library;

  const NAV = [
    ['giai-phap', 'Giải pháp'],
    ['du-an', 'Dự án'],
    ['gioi-thieu', 'Giới thiệu'],
    ['san-pham', 'Sản phẩm'],
    ['tin-tuc', 'Tin tức'],
  ];

  function render() {
    return `<div class="top-k1p">
      <div class="charge" aria-hidden="true"><i></i></div>
      <header class="bar">
        <a class="brand" href="#top" aria-label="${esc(site.short)}, về đầu trang">
          <img src="${esc(site.logo)}" alt="" width="66" height="44">
          <span><b>${esc(site.short)}</b><small>Năng lượng tái tạo</small></span>
        </a>
        <nav class="links" aria-label="Chính">
          <span class="marker" aria-hidden="true"></span>
          ${NAV.map(([id, label]) => `<a href="#${id}" data-nav="${id}">${label}</a>`).join('')}
        </nav>
        <div class="tools">
          <a class="call" href="tel:${site.phone.tel}">${icon('phone', 16)}<span>${esc(site.phone.display)}</span></a>
          <a class="btn btn-sun btn-small" href="#lien-he" data-magnetic>Nhận tư vấn</a>
          <button type="button" class="burger" aria-expanded="false" aria-controls="menu-k1p" aria-label="Mở menu">${icon('menu', 22)}</button>
        </div>
      </header>
      <div class="menu" id="menu-k1p" hidden>
        <nav aria-label="Menu di động">
          ${[...NAV, ['lien-he', 'Liên hệ']].map(([id, label], i) => `<a href="#${id}" style="--i:${i}"><small>0${i + 1}</small>${label}</a>`).join('')}
        </nav>
        <p><a href="tel:${site.phone.tel}">${icon('phone', 18)} ${esc(site.phone.display)}</a><a href="mailto:${site.email}">${icon('mail', 18)} ${esc(site.email)}</a></p>
      </div>
      <div class="dock" aria-hidden="true">
        <a href="tel:${site.phone.tel}" tabindex="-1">${icon('phone', 18)} Gọi ngay</a>
        <a href="#lien-he" tabindex="-1">Nhận tư vấn ${icon('arrow', 18)}</a>
      </div>
    </div>`;
  }

  function mount(root) {
    const top = root.querySelector('.top-k1p');
    const charge = top.querySelector('.charge > i');
    const links = top.querySelector('.links');
    const marker = links.querySelector('.marker');
    const burger = top.querySelector('.burger');
    const menu = top.querySelector('.menu');
    const dock = top.querySelector('.dock');
    const cleanups = [];

    top.querySelectorAll('[data-magnetic]').forEach((el) => cleanups.push(motion.magnetic(el)));

    // Sections are looked up by id when needed; the marker follows whichever one crosses the upper third of the screen.
    let active = '';
    const moveMarker = () => {
      const link = links.querySelector(`[data-nav="${active}"]`);
      links.querySelectorAll('[data-nav]').forEach((a) => a.toggleAttribute('aria-current', a === link));
      if (!link) {
        marker.style.opacity = '0';
        return;
      }
      marker.style.opacity = '1';
      marker.style.width = `${link.offsetWidth}px`;
      marker.style.transform = `translateX(${link.offsetLeft}px)`;
    };

    cleanups.push(
      onFrame(() => {
        const doc = document.documentElement;
        const p = clamp(scrollY / (doc.scrollHeight - innerHeight || 1), 0, 1);
        charge.style.transform = `scaleX(${p.toFixed(4)})`;
        top.classList.toggle('is-scrolled', scrollY > 30);

        const line = innerHeight * 0.35;
        let current = '';
        for (const id of [...NAV.map(([id]) => id), 'lien-he']) {
          const el = document.getElementById(id);
          if (el && el.getBoundingClientRect().top <= line) current = id;
        }
        if (current !== active) {
          active = current;
          moveMarker();
        }

        const contact = document.getElementById('lien-he');
        const nearContact = contact && contact.getBoundingClientRect().top < innerHeight * 0.9;
        dock.classList.toggle('is-shown', scrollY > innerHeight * 0.8 && !nearContact);
      }),
    );

    const setMenu = (open) => {
      burger.setAttribute('aria-expanded', String(open));
      burger.setAttribute('aria-label', open ? 'Đóng menu' : 'Mở menu');
      burger.innerHTML = icon(open ? 'close' : 'menu', 22);
      top.classList.toggle('menu-open', open);
      document.documentElement.classList.toggle('has-menu', open);
      if (open) menu.hidden = false;
      else setTimeout(() => !top.classList.contains('menu-open') && (menu.hidden = true), 400);
    };
    const toggle = () => setMenu(burger.getAttribute('aria-expanded') !== 'true');
    const closeOnLink = (e) => e.target.closest('a') && setMenu(false);
    const escKey = (e) => e.key === 'Escape' && top.classList.contains('menu-open') && setMenu(false);
    burger.addEventListener('click', toggle);
    menu.addEventListener('click', closeOnLink);
    addEventListener('keydown', escKey);
    addEventListener('resize', moveMarker);
    cleanups.push(() => {
      burger.removeEventListener('click', toggle);
      menu.removeEventListener('click', closeOnLink);
      removeEventListener('keydown', escKey);
      removeEventListener('resize', moveMarker);
    });

    return () => cleanups.forEach((fn) => fn());
  }

  HS5.header = {render, mount};
})();
