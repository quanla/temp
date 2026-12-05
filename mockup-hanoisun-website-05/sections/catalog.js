// Product catalog: category tabs with a sliding indicator, tilting cards with glare, and a marquee of the brands carried.
// A card opens the product in the side sheet; "load more" reveals the rest of a category.
(() => {
  const HS5 = (window.HS5 = window.HS5 || {});
  const {library, esc, md} = HS5.util;
  const {icon, motion} = HS5;
  const {site, products} = library;

  const PAGE = 8;
  // Same picks and order as the product grid on the current hanoisun.com home page.
  const FEATURED = [626, 627, 625, 628, 629, 624, 671, 1488];
  const TABS = [
    {id: 'noi-bat', label: 'Nổi bật', icon: 'spark', list: () => FEATURED.map((id) => products.find((p) => p.id === id))},
    ...site.productCats.map((c) => ({id: c.id, label: c.short, icon: c.icon, list: () => products.filter((p) => p.cat === c.id)})),
  ];

  // Short facts for a card: from the spec list when present, otherwise power or capacity read from the name.
  function facts(p) {
    const pick = (re) => p.specs?.find(([k]) => re.test(k))?.[1];
    const out = [];
    const power = pick(/^Công suất/i) || p.name.match(/\d{2,3}\s?W(?:\s?[–-]\s?\d{2,3}\s?W)?|\d+(?:[.,]\d+)?\s?-?\s?\d*\s?kW(?:h)?/i)?.[0];
    if (power) out.push(power.replace(/\s+/g, ' '));
    const eff = pick(/^Hiệu suất/i);
    if (eff && eff.length < 12) out.push(`η ${eff}`);
    const phase = p.name.match(/\d\s?pha/i)?.[0];
    if (phase) out.push(phase.replace(/\s?pha/i, ' pha'));
    return out.slice(0, 2);
  }

  function card(p, i) {
    const isNew = p.id === 625;
    return `<li class="item" style="--d:${i % PAGE}">
      <button type="button" class="prod" data-open-product="${p.id}">
        <span class="glare" aria-hidden="true"></span>
        <span class="pic"><img src="${esc(p.image)}" alt="" loading="lazy"></span>
        <span class="info">
          <span class="brand">${esc(p.brand || 'CTH-E')}${isNew ? '<em>Mới</em>' : ''}</span>
          <b>${esc(p.name)}</b>
          <span class="facts">${facts(p).map((f) => `<i>${md(f)}</i>`).join('')}</span>
          <span class="cta">Liên hệ để báo giá ${icon('arrow', 16)}</span>
        </span>
      </button>
    </li>`;
  }

  function render() {
    const brands = [...new Set(products.map((p) => p.brand).filter(Boolean))];
    const marquee = brands.map((b, i) => `<span class="${i % 2 ? 'outline' : ''}">${esc(b)}</span><i>${icon('spark', 18)}</i>`).join('');
    return `<section class="catalog-t9e" id="san-pham" aria-labelledby="catalog-title">
      <div class="wrap section-head">
        <div>
          <p class="eyebrow on-dark">Sản phẩm</p>
          <h2 id="catalog-title" data-split>Thiết bị chính hãng cho mọi hệ thống</h2>
        </div>
        <p data-reveal>Tấm pin, biến tần, pin lưu trữ và máy nước nóng năng lượng mặt trời từ ${brands.length} thương hiệu. Liên hệ để nhận báo giá theo cấu hình của bạn.</p>
      </div>
      <div class="brands" aria-label="Thương hiệu: ${esc(brands.join(', '))}">
        <div class="roll" aria-hidden="true"><div>${marquee}</div><div>${marquee}</div></div>
      </div>
      <div class="wrap">
        <div class="tabs" role="tablist" aria-label="Danh mục sản phẩm">
          <span class="ink" aria-hidden="true"></span>
          ${TABS.map((t, i) => `<button type="button" role="tab" id="tab-${t.id}" aria-controls="catalog-grid" aria-selected="${i === 0}" data-tab="${t.id}">${icon(t.icon, 16)} ${esc(t.label)} <small>${t.list().length}</small></button>`).join('')}
        </div>
        <ul class="grid" id="catalog-grid" role="tabpanel" aria-labelledby="tab-noi-bat"></ul>
        <div class="more"><button type="button" class="btn btn-glass" data-more hidden>Xem thêm sản phẩm ${icon('down', 18)}</button></div>
      </div>
    </section>`;
  }

  function mount(root) {
    const section = root.querySelector('.catalog-t9e');
    const tabs = section.querySelector('.tabs');
    const ink = tabs.querySelector('.ink');
    const grid = section.querySelector('.grid');
    const more = section.querySelector('[data-more]');
    let tab = TABS[0];
    let shown = PAGE;

    const moveInk = () => {
      const b = tabs.querySelector('[aria-selected="true"]');
      ink.style.width = `${b.offsetWidth}px`;
      ink.style.transform = `translateX(${b.offsetLeft}px)`;
    };

    const draw = (animate = true) => {
      const list = tab.list();
      grid.innerHTML = list.slice(0, shown).map(card).join('');
      grid.setAttribute('aria-labelledby', `tab-${tab.id}`);
      more.hidden = list.length <= shown;
      more.innerHTML = `Xem thêm ${list.length - shown} sản phẩm ${icon('down', 18)}`;
      if (animate) {
        grid.classList.remove('is-in');
        requestAnimationFrame(() => requestAnimationFrame(() => grid.classList.add('is-in')));
      } else {
        grid.classList.add('is-in');
      }
    };

    const onTab = (e) => {
      const b = e.target.closest('[data-tab]');
      if (!b) return;
      tab = TABS.find((t) => t.id === b.dataset.tab);
      shown = PAGE;
      tabs.querySelectorAll('[data-tab]').forEach((x) => x.setAttribute('aria-selected', String(x === b)));
      moveInk();
      draw();
    };
    // Arrow keys move between tabs, as the tab pattern expects.
    const onKey = (e) => {
      if (!['ArrowLeft', 'ArrowRight'].includes(e.key)) return;
      const all = [...tabs.querySelectorAll('[data-tab]')];
      const at = all.indexOf(document.activeElement);
      if (at < 0) return;
      const next = all[(at + (e.key === 'ArrowRight' ? 1 : all.length - 1)) % all.length];
      next.focus();
      next.click();
    };
    const onMore = () => {
      shown += PAGE;
      draw(false);
    };

    tabs.addEventListener('click', onTab);
    tabs.addEventListener('keydown', onKey);
    more.addEventListener('click', onMore);
    addEventListener('resize', moveInk);
    const cleanups = [motion.tilt(grid, '.prod', 10)];
    draw(false);
    requestAnimationFrame(moveInk);
    document.fonts?.ready.then(moveInk);

    return () => {
      tabs.removeEventListener('click', onTab);
      tabs.removeEventListener('keydown', onKey);
      more.removeEventListener('click', onMore);
      removeEventListener('resize', moveInk);
      cleanups.forEach((fn) => fn());
    };
  }

  HS5.catalog = {render, mount};
})();
