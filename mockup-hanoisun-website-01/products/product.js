// Trang một sản phẩm (#/san-pham/<slug>): ảnh, thông số chính, các mức công suất, bảng thông số đầy đủ và sản phẩm cùng nhóm.
(() => {
    const HS = (window.HS = window.HS || {});
    const {html, up, on} = HS.util;
    const icon = HS.icon;
    const C = HS.catalog;
    const K = HS.cards;
    const S = HS.site;

    const RELATED = 4;
    // Cùng nhóm, ưu tiên cùng hãng.
    const related = (p) => {
        const others = HS.products.filter((x) => x.id !== p.id && x.cat === p.cat);
        return [...others.filter((x) => x.brand === p.brand), ...others.filter((x) => x.brand !== p.brand)].slice(0, RELATED);
    };

    const gallery = (p) => {
        const [first] = p.imgs;
        if (!first) return html`<div class="gallery"><span class="frame main is-broken"></span></div>`;
        return html`
            <div class="gallery">
              <a class="frame is-contain main" href="${up(first.s)}" data-zoom data-fallback="${up(first.m)}" data-alt="${p.name}" data-main>
                <img src="${up(first.s)}" alt="${p.name}">
              </a>
              ${p.imgs.length > 1 && html`
              <div class="thumbs">
                ${p.imgs.map(
                    (img, i) => html`
                    <button class="frame is-contain" type="button" data-thumb="${i}" aria-label="Ảnh ${i + 1}" ${i === 0 ? html`aria-current="true"` : ""}>
                      <img src="${up(img.m)}" alt="" loading="lazy">
                    </button>`,
                )}
              </div>`}
            </div>`;
    };

    const info = (p) => {
        const {title, model} = C.splitName(p);
        const cat = HS.catOf(p.cat);
        const cap = C.capacityLabel(p);
        return html`
            <div class="info">
              <p class="brand">
                ${p.brand && html`<a href="${HS.util.href("san-pham", {dm: p.cat, hang: p.brand})}">${p.brand}</a>`}
                <a href="${HS.util.href("san-pham", {dm: p.cat})}">${cat.short}</a>
                ${C.kindsOf(p).map((k) => html`<i>${k.label}</i>`)}
              </p>
              <h1 class="h2">${title}</h1>
              ${(model || cap) && html`
              <p class="model">
                ${cap && html`<span class="tag is-night num">${cap}</span>`}
                ${model && html`<span class="num">${model}</span>`}
              </p>`}
              ${p.intro && html`<div class="intro">${p.intro.map((line) => html`<p>${line}</p>`)}</div>`}
              ${p.opts && html`
              <div class="opts">
                <span>${p.opts.label}</span>
                <ul>${p.opts.v.map((v) => html`<li class="num">${v}</li>`)}</ul>
              </div>`}
              ${p.specs && html`<dl class="specs">${p.specs.map(([k, v]) => html`<div><dt>${k}</dt><dd>${v}</dd></div>`)}</dl>`}
              ${p.points && html`<ul class="points">${p.points.map((x) => html`<li>${icon("check")}<span>${x}</span></li>`)}</ul>`}

              <div class="buy">
                <p><b>Liên hệ để báo giá</b><span>Giá theo số lượng và thời điểm. Thêm vào danh sách, CTH báo giá cho cả danh sách.</span></p>
                <div class="acts">
                  ${K.addButton(p, {full: true})}
                  <a class="btn is-line" href="tel:${S.phone.tel}">${icon("phone")}<span class="num">${S.phone.display}</span></a>
                </div>
              </div>
            </div>`;
    };

    HS.pages = HS.pages || {};
    HS.pages.product = {
        exists: (route) => Boolean(HS.productBySlug(route.sub)),
        title: (route) => HS.productBySlug(route.sub).name,
        render: (route) => {
            const p = HS.productBySlug(route.sub);
            const cat = HS.catOf(p.cat);
            const more = related(p);
            return html`
            <article class="product-n6c">
              <section class="top">
                <div class="wrap">
                  ${HS.shell.crumbs([{href: "#/san-pham", label: "Sản phẩm"}, {href: HS.util.href("san-pham", {dm: p.cat}), label: cat.label}, {label: p.name}])}
                  <div class="grid">${gallery(p)}${info(p)}</div>
                </div>
              </section>

              ${p.desc.length > 0 && html`
              <section class="detail">
                <div class="wrap">
                  <h2 class="h3">Thông tin chi tiết</h2>
                  ${HS.blocks.render(p.desc)}
                </div>
              </section>`}

              ${more.length > 0 && html`
              <section class="sec more-products">
                <div class="wrap">
                  ${K.head({eyebrow: cat.short, title: "Sản phẩm cùng nhóm", more: {href: HS.util.href("san-pham", {dm: p.cat}), label: `Tất cả ${cat.short.toLowerCase()}`}})}
                  <div class="grid">${more.map(K.product)}</div>
                </div>
              </section>`}
            </article>`;
        },
        mount: (root, route) => {
            const p = HS.productBySlug(route.sub);
            const main = root.querySelector("[data-main]");
            if (!main) return null;
            // Bấm ảnh nhỏ: đổi ảnh lớn.
            return on(root, "click", "[data-thumb]", (e, btn) => {
                const img = p.imgs[Number(btn.dataset.thumb)];
                main.href = up(img.s);
                main.dataset.fallback = up(img.m);
                main.classList.remove("is-broken");
                main.querySelector("img").src = up(img.s);
                root.querySelectorAll("[data-thumb]").forEach((b) => (b === btn ? b.setAttribute("aria-current", "true") : b.removeAttribute("aria-current")));
            });
        },
    };
})();
