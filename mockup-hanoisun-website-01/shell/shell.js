// Khung trang: thanh điều hướng nổi, chân trang, thanh liên hệ nhanh trên điện thoại, đầu trang con và hộp phóng to ảnh.
(() => {
    const HS = (window.HS = window.HS || {});
    const {html, up, on} = HS.util;
    const icon = HS.icon;
    const S = HS.site;

    const brand = () => html`
        <a class="brand" href="#/" aria-label="${S.short}, về trang chủ">
          <span class="frame is-contain logo"><img src="${up(S.logo)}" alt="" width="1024" height="683"></span>
          <span class="brand-text"><b>CTH<i>-E</i></b><small>Renewable Energy</small></span>
        </a>`;

    const countIn = (cat) => HS.products.filter((p) => p.cat === cat).length;

    // ---------- thanh điều hướng ----------
    const MENUS = {
        services: () => html`
            <div class="nav-menu is-services">
              ${HS.services.map((s) => html`<a href="#/giai-phap/${s.id}"><span class="ic">${icon(s.icon)}</span><b>${s.name}</b><span>${s.title}</span></a>`)}
            </div>`,
        products: () => html`
            <div class="nav-menu is-products">
              ${HS.productCats
                  .filter((c) => c.img)
                  .map((c) => html`<a href="#/san-pham?dm=${c.id}"><span class="ic">${icon(c.icon)}</span><b>${c.label}</b><span>${countIn(c.id)} sản phẩm</span></a>`)}
              <a class="all" href="#/san-pham"><b>Tất cả ${HS.products.length} sản phẩm</b>${icon("arrow")}</a>
            </div>`,
    };

    const navItem = (item) =>
        item.menu
            ? html`
            <div class="nav-item">
              <a class="nav-link" href="${item.href}" data-nav="${item.id}">${item.label}${icon("down")}</a>
              ${MENUS[item.menu]()}
            </div>`
            : html`<a class="nav-link" href="${item.href}" data-nav="${item.id}">${item.label}</a>`;

    const SHEET_SUBS = {
        services: () => HS.services.map((s) => ({href: `#/giai-phap/${s.id}`, label: s.name})),
        products: () => HS.productCats.filter((c) => c.img).map((c) => ({href: `#/san-pham?dm=${c.id}`, label: c.short})),
    };
    const sheetGroup = (item) => html`
        <div class="sheet-group">
          <a class="sheet-main" href="${item.href}">${item.label}${icon("arrow")}</a>
          ${item.menu && html`<div class="sheet-sub">${SHEET_SUBS[item.menu]().map((c) => html`<a href="${c.href}">${c.label}</a>`)}</div>`}
        </div>`;

    const quoteCount = () => html`<b class="count num" data-quote-count hidden></b>`;

    const renderTop = () => html`
        <header class="site-bar-p4n" data-bar>
          <div class="wrap">
            <div class="bar">
              ${brand()}
              <nav class="nav" aria-label="Điều hướng chính">${HS.nav.map(navItem)}</nav>
              <div class="tools">
                <button class="tool" type="button" data-open-search aria-label="Tìm trong trang (phím /)">${icon("search")}</button>
                <a class="phone" href="tel:${S.phone.tel}">${icon("phone")}<span class="num">${S.phone.display}</span></a>
                <button class="btn is-sun is-small quote" type="button" data-open-quote>${icon("list")}<span>Báo giá</span>${quoteCount()}</button>
                <button class="tool menu-btn" type="button" data-toggle-menu aria-expanded="false" aria-controls="site-sheet" aria-label="Mở menu">
                  ${icon("menu")}${icon("close")}
                </button>
              </div>
            </div>
            <div class="sheet" id="site-sheet" hidden>
              ${HS.nav.map(sheetGroup)}
              <a class="btn is-night is-wide" href="tel:${S.phone.tel}">${icon("phone")}Gọi ${S.phone.display}</a>
            </div>
          </div>
        </header>`;

    // ---------- chân trang ----------
    const footCol = (title, links) => html`
        <div class="col">
          <h3>${title}</h3>
          <ul>${links.map((l) => html`<li><a href="${l.href}">${l.label}</a></li>`)}</ul>
        </div>`;

    const renderBottom = () => html`
        <footer class="site-foot-p4n">
          <div class="wrap">
            <section class="cta" data-foot-cta>
              <div class="copy">
                <p class="eyebrow">${S.tagline}</p>
                <h2 class="h2">Sẵn sàng chuyển đổi sang năng lượng xanh?</h2>
                <p>Hãy liên hệ với chúng tôi ngay hôm nay để nhận tư vấn và báo giá chi tiết.</p>
              </div>
              <div class="acts">
                <a class="btn is-sun" href="#/lien-he">Nhận tư vấn miễn phí${icon("arrow")}</a>
                <a class="btn is-glass" href="tel:${S.phone.tel}">${icon("phone")}<span class="num">${S.phone.display}</span></a>
              </div>
            </section>

            <div class="cols">
              <div class="col about">
                ${brand()}
                <p class="name">${S.name}</p>
                <ul class="contact">
                  <li>${icon("pin")}<span>${S.address}</span></li>
                  <li>${icon("phone")}<a class="num" href="tel:${S.phone.tel}">${S.phone.display}</a></li>
                  <li>${icon("mail")}<a href="mailto:${S.email}">${S.email}</a></li>
                  <li>${icon("facebook")}<a href="${S.facebook}" target="_blank" rel="noopener">facebook.com/cthhanoi</a></li>
                </ul>
              </div>
              ${footCol(
                  "Giải pháp",
                  HS.services.map((s) => ({href: `#/giai-phap/${s.id}`, label: s.name})),
              )}
              ${footCol(
                  "Sản phẩm",
                  HS.productCats.filter((c) => c.img).map((c) => ({href: `#/san-pham?dm=${c.id}`, label: c.label})),
              )}
              ${footCol("Công ty", [
                  {href: "#/du-an", label: "Dự án"},
                  {href: "#/tin-tuc", label: "Tin tức"},
                  {href: "#/gioi-thieu", label: "Giới thiệu"},
                  {href: "#/lien-he", label: "Liên hệ"},
              ])}
            </div>

            <div class="base">
              <p>Copyright 2026 © ${S.short}. Designed by CTHTeam.</p>
              <p>Bản mockup thiết kế lại 01. Nội dung và hình ảnh lấy từ <a href="${S.origin}" target="_blank" rel="noopener">hanoisun.com</a>.</p>
            </div>
          </div>
        </footer>

        <nav class="mobile-bar-p4n" aria-label="Liên hệ nhanh">
          <a href="tel:${S.phone.tel}">${icon("phone")}<span>Gọi</span></a>
          <a href="mailto:${S.email}">${icon("mail")}<span>Email</span></a>
          <button type="button" data-open-quote>${icon("list")}<span>Báo giá</span>${quoteCount()}</button>
        </nav>

        <div class="zoom-p4n" data-zoom-box hidden>
          <button class="close" type="button" data-zoom-close aria-label="Đóng ảnh">${icon("close")}</button>
          <img alt="">
        </div>`;

    // ---------- đầu trang con ----------
    const crumbs = (items) => html`
        <nav class="crumbs-p4n" aria-label="Đường dẫn">
          <a href="#/">Trang chủ</a>
          ${items.map((c) => html`<span aria-hidden="true">/</span>${c.href ? html`<a href="${c.href}">${c.label}</a>` : html`<b>${c.label}</b>`}`)}
        </nav>`;

    const pageHead = ({crumbs: trail = [], eyebrow, title, lead, aside}) => html`
        <section class="page-head-p4n">
          <svg class="arc" viewBox="0 0 600 300" aria-hidden="true">
            <path d="M20 300a280 280 0 0 1 560 0" />
            <circle cx="438" cy="69" r="22" />
          </svg>
          <div class="wrap">
            ${crumbs(trail)}
            <div class="row">
              <div class="titles">
                ${eyebrow && html`<p class="eyebrow">${eyebrow}</p>`}
                <h1 class="h1">${title}</h1>
                ${lead && html`<p class="lead">${lead}</p>`}
              </div>
              ${aside && html`<div class="aside">${aside}</div>`}
            </div>
          </div>
        </section>`;

    // ---------- gắn vào trang ----------
    const mount = () => {
        const top = document.getElementById("shell-top");
        const bottom = document.getElementById("shell-bottom");
        top.innerHTML = renderTop();
        bottom.innerHTML = renderBottom();

        const bar = top.querySelector("[data-bar]");
        const sheet = top.querySelector("#site-sheet");
        const menuBtn = top.querySelector("[data-toggle-menu]");
        const setMenu = (open) => {
            sheet.hidden = !open;
            menuBtn.setAttribute("aria-expanded", String(open));
            menuBtn.setAttribute("aria-label", open ? "Đóng menu" : "Mở menu");
        };
        menuBtn.addEventListener("click", () => setMenu(sheet.hidden));
        window.addEventListener("hashchange", () => setMenu(false));
        // Bấm một mục trong menu thả xuống thì bỏ focus để menu khép lại.
        on(top, "click", ".nav-menu a", () => document.activeElement && document.activeElement.blur());

        const onScroll = () => bar.toggleAttribute("data-scrolled", window.scrollY > 12);
        window.addEventListener("scroll", onScroll, {passive: true});
        onScroll();

        // Số dòng trong danh sách báo giá, hiện ở thanh trên và thanh dưới.
        const paintCount = () => {
            const n = HS.quote.items().length;
            document.querySelectorAll("[data-quote-count]").forEach((el) => {
                el.textContent = n;
                el.hidden = n === 0;
            });
        };
        HS.quote.subscribe(paintCount);
        paintCount();

        // Phóng to ảnh: <a data-zoom href="ảnh gốc" data-fallback="ảnh nhỏ">.
        const box = bottom.querySelector("[data-zoom-box]");
        const big = box.querySelector("img");
        const closeZoom = () => {
            box.hidden = true;
            big.removeAttribute("src");
        };
        document.addEventListener("click", (e) => {
            const link = e.target.closest("[data-zoom]");
            if (link && !e.metaKey && !e.ctrlKey && !e.shiftKey) {
                e.preventDefault();
                big.dataset.fallback = link.dataset.fallback || "";
                big.alt = link.dataset.alt || "";
                big.src = link.href;
                box.hidden = false;
            } else if (e.target.closest("[data-zoom-close]") || e.target === box) {
                closeZoom();
            }
        });
        big.addEventListener("error", () => {
            if (big.dataset.fallback && big.src !== big.dataset.fallback) big.src = big.dataset.fallback;
        });
        document.addEventListener("keydown", (e) => {
            if (e.key === "Escape" && !box.hidden) closeZoom();
        });
    };

    const setActive = (section, {footCta = true} = {}) => {
        document.querySelectorAll("[data-nav]").forEach((a) => (a.dataset.nav === section ? a.setAttribute("aria-current", "page") : a.removeAttribute("aria-current")));
        const cta = document.querySelector("[data-foot-cta]");
        if (cta) cta.hidden = !footCta;
    };

    HS.shell = {mount, setActive, pageHead, crumbs};
})();
