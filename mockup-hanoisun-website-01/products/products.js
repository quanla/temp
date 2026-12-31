// Danh mục sản phẩm: chọn nhóm, hãng, loại biến tần, tìm và sắp xếp.
// Bộ lọc nằm trọn trong đường dẫn (#/san-pham?dm=bien-tan&hang=DEYE&loai=hybrid&q=...&xep=cao), trang không giữ state riêng.
(() => {
    const HS = (window.HS = window.HS || {});
    const {html, href, up, on} = HS.util;
    const icon = HS.icon;
    const C = HS.catalog;
    const K = HS.cards;

    // ---------- bộ lọc <-> đường dẫn ----------
    // Giá trị lạ trong đường dẫn thì coi như không lọc. Thứ bậc: nhóm > hãng > loại.
    const filterOf = (query) => {
        const cat = HS.catOf(query.dm) ? query.dm : "";
        const pool = C.inCat(HS.products, cat);
        const brand = C.brandsIn(pool).some((b) => b.id === query.hang) ? query.hang : "";
        const kind = C.kindsIn(pool).some((k) => k.id === query.loai) ? query.loai : "";
        const sort = C.SORTS.some((s) => s.id === query.xep) ? query.xep : C.SORTS[0].id;
        return {cat, brand, kind, q: (query.q || "").trim(), sort};
    };
    const hrefOf = (f) => href("san-pham", {dm: f.cat, hang: f.brand, loai: f.kind, q: f.q, xep: f.sort === C.SORTS[0].id ? "" : f.sort});
    const filterNow = () => filterOf(Object.fromEntries(new URLSearchParams(location.hash.split("?")[1] || "")));

    const current = (active) => (active ? html`aria-current="true"` : "");

    // ---------- nhóm sản phẩm ----------
    const tabs = (f) => html`
        <a class="tab" href="${hrefOf({...f, cat: "", brand: "", kind: ""})}" ${current(!f.cat)}>
          <span class="pic is-all">${icon("spark")}</span>
          <b>Tất cả</b>
          <small class="num">${HS.products.length}</small>
        </a>
        ${HS.productCats.map(
            (c) => html`
            <a class="tab" href="${hrefOf({...f, cat: c.id, brand: "", kind: ""})}" ${current(f.cat === c.id)}>
              ${c.img ? html`<span class="frame is-contain pic"><img src="${up(c.img)}" alt="" loading="lazy"></span>` : html`<span class="pic is-all">${icon(c.icon)}</span>`}
              <b>${c.short}</b>
              <small class="num">${C.inCat(HS.products, c.id).length}</small>
            </a>`,
        )}`;

    // ---------- hãng và loại biến tần ----------
    const chips = (f) => {
        const pool = C.inCat(HS.products, f.cat);
        const brands = C.brandsIn(pool);
        const kinds = C.kindsIn(f.brand ? pool.filter((p) => p.brand === f.brand) : pool);
        return html`
            <div class="row">
              <span class="lbl">Hãng</span>
              <div class="scroll">
                <a class="chip" href="${hrefOf({...f, brand: "", kind: ""})}" ${current(!f.brand)}>Tất cả</a>
                ${brands.map((b) => html`<a class="chip" href="${hrefOf({...f, brand: b.id, kind: ""})}" ${current(f.brand === b.id)}>${b.id}<small>${b.count}</small></a>`)}
              </div>
            </div>
            ${kinds.length > 0 && html`
            <div class="row">
              <span class="lbl">Loại biến tần</span>
              <div class="scroll">
                <a class="chip" href="${hrefOf({...f, kind: ""})}" ${current(!f.kind)}>Tất cả</a>
                ${kinds.map((k) => html`<a class="chip" href="${hrefOf({...f, kind: k.id})}" ${current(f.kind === k.id)}>${k.label}<small>${k.count}</small></a>`)}
              </div>
            </div>`}`;
    };

    // ---------- kết quả ----------
    // "21 biến tần của DEYE, loại hybrid, khớp “10kW”"
    const summary = (f, count) => {
        const what = f.cat ? HS.catOf(f.cat).short.toLowerCase() : "sản phẩm";
        const kind = f.kind && C.kindsIn(HS.products).find((k) => k.id === f.kind).label;
        return [`${count} ${what}`, f.brand && `của ${f.brand}`, kind && `loại ${kind}`, f.q && `khớp “${f.q}”`].filter(Boolean).join(" ");
    };

    const results = (f) => {
        const found = C.select(HS.products, f);
        const filtered = f.cat || f.brand || f.kind || f.q;
        return html`
            <p class="count">
              <b>${summary(f, found.length)}</b>
              ${filtered && html`<a href="${hrefOf({cat: "", brand: "", kind: "", q: "", sort: f.sort})}">${icon("close")}Bỏ lọc</a>`}
            </p>
            ${found.length
                ? html`<div class="grid">${found.map(K.product)}</div>`
                : html`
                <div class="empty">
                  <b>Không có sản phẩm nào khớp</b>
                  <p>Thử bỏ bớt điều kiện lọc, hoặc gọi CTH: nhiều thiết bị chưa kịp đưa lên trang.</p>
                  <a class="btn is-line is-small" href="#/san-pham">Xem tất cả sản phẩm</a>
                </div>`}`;
    };

    const paint = (root, f) => {
        root.querySelector("[data-tabs]").innerHTML = tabs(f);
        root.querySelector("[data-chips]").innerHTML = chips(f);
        root.querySelector("[data-results]").innerHTML = results(f);
        root.querySelector("[data-sort]").value = f.sort;
        const input = root.querySelector("[data-q]");
        if (document.activeElement !== input) input.value = f.q;
    };

    HS.pages = HS.pages || {};
    HS.pages.products = {
        title: "Sản phẩm",
        render: (route) => {
            const f = filterOf(route.query);
            const brands = C.brandsIn(HS.products);
            return html`
            <div class="products-r2d">
              ${HS.shell.pageHead({
                  crumbs: [{label: "Sản phẩm"}],
                  eyebrow: "Sản phẩm",
                  title: "Thiết bị cho cả hệ thống",
                  lead: `${HS.products.length} thiết bị từ ${brands.length} hãng. Trang chưa niêm yết giá: chọn những thứ bạn cần vào danh sách, CTH báo giá cho cả danh sách.`,
                  aside: html`<button class="btn is-night" type="button" data-open-quote>${icon("list")}Danh sách báo giá</button>`,
              })}
              <div class="wrap">
                <nav class="tabs" aria-label="Nhóm sản phẩm" data-tabs>${tabs(f)}</nav>
                <div class="bar">
                  <div class="chips" data-chips>${chips(f)}</div>
                  <div class="tools">
                    <label class="find">
                      ${icon("search")}
                      <input type="search" placeholder="Tìm theo tên, model, công suất" autocomplete="off" spellcheck="false" aria-label="Tìm sản phẩm" value="${f.q}" data-q>
                    </label>
                    <label class="sort">
                      <span>Xếp theo</span>
                      <select data-sort>${C.SORTS.map((s) => html`<option value="${s.id}" ${s.id === f.sort ? "selected" : ""}>${s.label}</option>`)}</select>
                    </label>
                  </div>
                </div>
                <div class="results" data-results aria-live="polite">${results(f)}</div>
              </div>
            </div>`;
        },
        update: (root, route) => paint(root, filterOf(route.query)),
        mount: (root) => {
            // Gõ tìm: thay đường dẫn tại chỗ (không thêm vào lịch sử), bộ định tuyến gọi update().
            const offs = [
                on(root, "input", "[data-q]", (e, input) => location.replace(hrefOf({...filterNow(), q: input.value.trim()}))),
                on(root, "change", "[data-sort]", (e, select) => location.replace(hrefOf({...filterNow(), sort: select.value}))),
            ];
            return () => offs.forEach((off) => off());
        },
    };
})();
