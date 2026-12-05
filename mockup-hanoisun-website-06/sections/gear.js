// CP5 · The product catalog as a gear list. Category tabs and brand chips filter the grid; each item can go into the
// gear bag for one combined quote, and a mandatory-kit card checks off what a hybrid system needs. Articles from the
// site close the section as notes from the trail.
(() => {
  const HS6 = (window.HS6 = window.HS6 || {});
  const {library, esc, plain, dateParts, products, articles, catOf, reduced} = HS6.util;
  const {icon, kit} = HS6;
  const {site} = library;
  const PAGE = 8;

  // Up to two headline specs for a card, picked from the spec list or the first spec table.
  const SPEC_KEYS = [
    [/^công suất|^công suất danh định|^công suất đầu ra/i, 'Công suất'],
    [/^dung lượng/i, 'Dung lượng'],
    [/^hiệu suất/i, 'Hiệu suất'],
    [/mppt|mttp/i, 'MPPT'],
    [/^bảo hành/i, 'Bảo hành'],
  ];
  function headlineSpecs(p) {
    const rows = [...(p.specs || [])];
    for (const block of p.desc || []) if (block.t === 'tb') rows.push(...block.r);
    const picked = [];
    for (const [pattern, label] of SPEC_KEYS) {
      const row = rows.find(([k, v]) => pattern.test(plain(k)) && v && plain(v).length < 40);
      if (row) picked.push([label, plain(row[1])]);
      if (picked.length === 2) break;
    }
    return picked;
  }

  const cats = site.productCats
    .map((c) => ({...c, items: products.filter((p) => p.cat === c.id)}))
    .filter((c) => c.items.length);
  const brands = [...new Set(products.map((p) => p.brand).filter(Boolean))];

  function item(p, i) {
    const specs = headlineSpecs(p);
    return `<li class="item" data-kit-item style="--d:${(i % PAGE) * 50}">
      <figure class="pic"><img src="${esc(p.image)}" alt="" loading="lazy"></figure>
      <p class="brand">${esc(p.brand || catOf(p.cat)?.short || '')}</p>
      <h3>${esc(p.name)}</h3>
      ${specs.length ? `<dl class="specs">${specs.map(([k, v]) => `<div><dt>${k}</dt><dd>${esc(v)}</dd></div>`).join('')}</dl>` : ''}
      <div class="acts">
        <button type="button" class="peek" data-open-product="${p.id}">Xem nhanh</button>
        <button type="button" class="add" data-kit-toggle="${p.id}" aria-pressed="${kit.has(p.id)}" aria-label="Cho ${esc(p.name)} vào ba lô">
          ${icon('plus', 16)}${icon('check', 16)}<span>Ba lô</span>
        </button>
      </div>
    </li>`;
  }

  function note(p, i) {
    const d = dateParts(p.date);
    return `<li data-reveal style="--d:${i * 100}">
      <button type="button" class="note" data-open-post="${p.id}">
        <span class="pic"><img src="${esc(p.image)}" alt="" loading="lazy"></span>
        <span class="date">${d.short}</span>
        <span class="t">${esc(p.title)}</span>
        <span class="more">Đọc ghi chép ${icon('arrow', 16)}</span>
      </button>
    </li>`;
  }

  function render() {
    return `<section class="hs6-gear-b2q" id="trang-bi" data-cp="CP5" data-cp-label="Trang bị">
      <div class="wrap">
        <header class="head">
          <p class="cp"><span class="cp-tag">${icon('flag', 14)} CP5</span><span>Sản phẩm</span><span class="cp-km" data-cp-km></span></p>
          <h2 class="h2" data-split>Đóng ba lô <em>trước giờ xuất phát.</em></h2>
          <p class="lede" data-reveal>${products.length} thiết bị từ ${brands.slice(0, 6).map(esc).join(', ')} và nhiều hãng khác. Cho thiết bị vào ba lô, CTH báo giá trọn bộ kèm phương án lắp đặt.</p>
        </header>
        <div class="layout">
          <aside class="kitcard" data-kitcard data-reveal="left">
            <p class="eyebrow">${icon('backpack', 16)} Kiểm tra trang bị bắt buộc</p>
            <h3>Hệ hybrid cần đủ ba món</h3>
            <ul class="checks" data-checks></ul>
            <div class="meter" aria-hidden="true"><span data-meter></span></div>
            <p class="hint" data-hint></p>
            <button type="button" class="btn btn-sun" data-open-bag>${icon('backpack', 18)} Mở ba lô · <b data-bag-n>0</b> món</button>
            <p class="small">Hệ hòa lưới chỉ cần tấm pin và biến tần.</p>
          </aside>
          <div class="shop">
            <div class="tabs" role="group" aria-label="Danh mục">
              ${cats
                .map((c) => `<button type="button" class="tab" data-cat="${esc(c.id)}" aria-pressed="false">${icon(c.icon, 18)} ${esc(c.short)} <span class="n">${c.items.length}</span></button>`)
                .join('')}
            </div>
            <div class="brands" role="group" aria-label="Hãng" data-brands></div>
            <ul class="grid" data-grid></ul>
            <div class="more"><button type="button" class="btn btn-line" data-more hidden></button></div>
          </div>
        </div>
        ${articles.length ? `<div class="notes">
          <h3 data-reveal>${icon('route', 22)} Ghi chép bên đường</h3>
          <ul>${articles.slice(0, 3).map(note).join('')}</ul>
        </div>` : ''}
      </div>
    </section>`;
  }

  function mount(main) {
    const section = main.querySelector('.hs6-gear-b2q');
    const grid = section.querySelector('[data-grid]');
    const brandsEl = section.querySelector('[data-brands]');
    const more = section.querySelector('[data-more]');
    const tabs = [...section.querySelectorAll('[data-cat]')];
    const card = section.querySelector('[data-kitcard]');
    const checks = card.querySelector('[data-checks]');
    const meter = card.querySelector('[data-meter]');
    const hint = card.querySelector('[data-hint]');
    const bagN = card.querySelector('[data-bag-n]');

    let cat = cats[0]?.id;
    let brand = 'all';
    let expanded = false;

    const io = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (!entry.isIntersecting) continue;
          entry.target.classList.add('is-in');
          io.unobserve(entry.target);
        }
      },
      {rootMargin: '0px 0px -6% 0px'},
    );

    function renderGrid() {
      const inCat = cats.find((c) => c.id === cat)?.items || [];
      const catBrands = [...new Set(inCat.map((p) => p.brand).filter(Boolean))];
      if (brand !== 'all' && !catBrands.includes(brand)) brand = 'all';
      brandsEl.innerHTML = catBrands.length > 1
        ? [['all', 'Tất cả hãng'], ...catBrands.map((b) => [b, b])]
            .map(([id, label]) => `<button type="button" class="chip" data-brand="${esc(id)}" aria-pressed="${id === brand}">${esc(label)}</button>`)
            .join('')
        : '';
      const list = brand === 'all' ? inCat : inCat.filter((p) => p.brand === brand);
      const shown = expanded ? list : list.slice(0, PAGE);
      grid.innerHTML = shown.map(item).join('');
      grid.querySelectorAll('.item').forEach((li) => (reduced.matches ? li.classList.add('is-in') : io.observe(li)));
      const rest = list.length - shown.length;
      more.hidden = rest <= 0;
      more.innerHTML = `${icon('plus', 18)} Xem thêm ${rest} thiết bị`;
      tabs.forEach((t) => t.setAttribute('aria-pressed', String(t.dataset.cat === cat)));
    }

    function renderKit(ids) {
      const parts = kit.coverage();
      const done = parts.filter((p) => p.done);
      checks.innerHTML = parts
        .map((part) => `<li class="${part.done ? 'is-done' : ''}"><span class="box">${icon('check', 16)}</span>${icon(part.icon, 18)} ${esc(part.label)}</li>`)
        .join('');
      meter.style.setProperty('--p', String(done.length / parts.length));
      bagN.textContent = ids.length;
      const missing = parts.filter((p) => !p.done).map((p) => p.label.toLowerCase());
      hint.textContent = !ids.length
        ? 'Ba lô còn trống. Bấm “Ba lô” trên thiết bị để thêm.'
        : missing.length
          ? `Còn thiếu: ${missing.join(', ')}.`
          : 'Đủ trang bị cho hệ hybrid. Gửi ba lô để nhận báo giá trọn bộ.';
      card.classList.toggle('is-complete', !missing.length);
      grid.querySelectorAll('[data-kit-toggle]').forEach((b) => b.setAttribute('aria-pressed', String(kit.has(b.dataset.kitToggle))));
    }

    const onClick = (e) => {
      const tab = e.target.closest('[data-cat]');
      if (tab) {
        cat = tab.dataset.cat;
        brand = 'all';
        expanded = false;
        renderGrid();
        return;
      }
      const b = e.target.closest('[data-brand]');
      if (b) {
        brand = b.dataset.brand;
        expanded = false;
        renderGrid();
        return;
      }
      if (e.target.closest('[data-more]')) {
        expanded = true;
        renderGrid();
      }
    };
    section.addEventListener('click', onClick);

    renderGrid();
    const stopKit = kit.subscribe(renderKit);

    return () => {
      section.removeEventListener('click', onClick);
      stopKit();
      io.disconnect();
    };
  }

  HS6.gear = {render, mount};
})();
