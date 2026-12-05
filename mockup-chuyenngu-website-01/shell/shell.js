// Khung trang: thanh điều hướng, chân trang, đầu trang con, hộp xem nhanh bài viết.
(() => {
    const CN = (window.CN = window.CN || {});
    const {html, fmtDate, ago, postUrl} = CN.util;
    const icon = CN.icon;
    const S = CN.site;

    const isExternal = (href) => /^https?:/.test(href);
    const extAttrs = (href) => (isExternal(href) ? html`target="_blank" rel="noopener"` : "");

    const logo = (size) => html`<span class="logo-mark-q3t" data-size="${size}"><img src="${S.logo}" alt="" width="64" height="64"></span>`;

    // Đường cong "cánh chim, trang sách" của logo, dùng làm mép dưới các khối nền xanh.
    const wing = () => html`
        <svg class="wing-q3t" viewBox="0 0 1440 90" preserveAspectRatio="none" aria-hidden="true">
          <path d="M0 91V46C210 4 470-6 640 30c38 8 62 28 80 54 18-26 42-46 80-54 170-36 430-26 640 16v45z"/>
        </svg>`;

    // ---------- thanh điều hướng ----------
    const navItem = (item) =>
        item.children
            ? html`
            <div class="nav-item">
              <a class="nav-link" href="${item.href}" data-nav="${item.id}">${item.label}${icon("down")}</a>
              <div class="nav-menu">
                ${item.children.map((c) => html`<a href="${c.href}"><b>${c.label}</b><span>${c.hint}</span></a>`)}
              </div>
            </div>`
            : html`<a class="nav-link" href="${item.href}" data-nav="${item.id}">${item.label}</a>`;

    const sheetGroup = (item) => html`
        <div class="sheet-group">
          <a class="sheet-main" href="${item.href}">${item.label}${icon("arrow")}</a>
          ${item.children && html`<div class="sheet-sub">${item.children.slice(1).map((c) => html`<a href="${c.href}">${c.label}</a>`)}</div>`}
        </div>`;

    const renderTop = () => html`
        <header class="site-bar-m8d" data-bar>
          <div class="wrap bar">
            <a class="brand" href="#/" aria-label="${S.name}, về trang chủ">
              ${logo("bar")}
              <span class="brand-text">
                <small>${S.parent}</small>
                <b>THPT Chuyên Ngoại ngữ</b>
              </span>
            </a>
            <nav class="nav" aria-label="Điều hướng chính">${CN.nav.map(navItem)}</nav>
            <div class="tools">
              <button class="search-btn" type="button" data-open-search aria-label="Tìm kiếm trong trang">
                ${icon("search")}<span>Tìm kiếm</span><kbd>⌘K</kbd>
              </button>
              <a class="btn is-flame is-small one-stop" href="${S.oneStop}" target="_blank" rel="noopener">Một cửa${icon("out")}</a>
              <button class="menu-btn" type="button" data-toggle-menu aria-expanded="false" aria-controls="site-sheet" aria-label="Mở menu">
                ${icon("menu")}${icon("close")}
              </button>
            </div>
          </div>
          <div class="sheet" id="site-sheet" hidden>
            <div class="wrap">
              ${CN.nav.map(sheetGroup)}
              <a class="btn is-flame" href="${S.oneStop}" target="_blank" rel="noopener">Hành chính một cửa${icon("out")}</a>
            </div>
          </div>
        </header>`;

    // ---------- chân trang ----------
    const footLinks = (title, links) => html`
        <div class="col">
          <h3>${title}</h3>
          <ul>${links.map((l) => html`<li><a href="${l.href}" ${extAttrs(l.href)}>${l.label}${isExternal(l.href) && icon("out")}</a></li>`)}</ul>
        </div>`;

    const renderBottom = () => html`
        <footer class="site-foot-m8d">
          <div class="wrap">
            <p class="slogan" lang="en">${S.slogan[0]} <em>${S.slogan[1]}</em></p>
            <div class="cols">
              <div class="col about">
                <a class="brand" href="#/">${logo("foot")}<span><small>${S.parent}</small><b>${S.name}</b></span></a>
                <ul class="contact">
                  <li>${icon("pin")}<a href="${S.contact.map}" target="_blank" rel="noopener">${S.contact.address}</a></li>
                  <li>${icon("phone")}<a href="tel:${S.contact.tel.replace(/\s/g, "")}">${S.contact.tel}</a></li>
                  <li>${icon("mail")}<a href="mailto:${S.contact.email}">${S.contact.email}</a></li>
                </ul>
              </div>
              ${footLinks("Khám phá", [
                  {label: "Giới thiệu", href: "#/gioi-thieu"},
                  {label: "Những mốc lịch sử", href: "#/lich-su"},
                  {label: "Con người", href: "#/con-nguoi"},
                  {label: "Học tập", href: "#/hoc-tap"},
                  {label: "Bảng tin", href: "#/bang-tin"},
              ])}
              ${footLinks("Học sinh, phụ huynh", [
                  {label: "Tuyển sinh lớp 10", href: "#/tuyen-sinh"},
                  {label: "Lớp bồi dưỡng kiến thức", href: "#/tuyen-sinh/bdkt"},
                  {label: "Thời khóa biểu", href: "#/hoc-sinh"},
                  {label: "Văn bản, biểu mẫu", href: "#/hoc-sinh/bieu-mau"},
                  {label: "Học bổng, du học", href: "#/bang-tin?cat=hocbong"},
              ])}
              ${footLinks(
                  "Liên kết nhanh",
                  CN.partners.map((p) => ({label: p.name, href: p.url})),
              )}
            </div>
            <div class="legal">
              <span>${S.copyright}</span>
              <span>Bản mockup thiết kế lại. Nội dung lấy từ flss.vnu.edu.vn.</span>
            </div>
          </div>
        </footer>
        <dialog class="post-view-m8d" data-post-view aria-labelledby="post-view-title"></dialog>
        <dialog class="search-box-p5w" data-search aria-label="Tìm kiếm"></dialog>`;

    // ---------- đầu trang con ----------
    const pageHead = ({crumbs = [], title, lead, extra}) => html`
        <header class="page-head-m8d">
          <div class="wrap">
            <nav class="crumbs" aria-label="Đường dẫn">
              <a href="#/">Trang chủ</a>
              ${crumbs.map((c) => html`<i>/</i>${c.href ? html`<a href="${c.href}">${c.label}</a>` : html`<span>${c.label}</span>`}`)}
            </nav>
            <h1 class="h1">${title}</h1>
            ${lead && html`<p class="lead">${lead}</p>`}
            ${extra}
          </div>
          ${wing()}
        </header>`;

    // Thanh mục con dính dưới thanh điều hướng: các mục trong trang hoặc các tab của trang.
    const subnav = (items, active, label = "Trong trang này") => html`
        <nav class="subnav-m8d" aria-label="${label}" data-subnav>
          <div class="wrap">
            ${items.map((it) => html`<a class="chip${it.id === active ? " is-on" : ""}" href="${it.href}" data-sub="${it.id}">${it.label}</a>`)}
          </div>
        </nav>`;
    const setSubnav = (root, active) => {
        root.querySelectorAll("[data-subnav] [data-sub]").forEach((a) => a.classList.toggle("is-on", a.dataset.sub === active));
    };

    // ---------- xem nhanh bài viết ----------
    const renderPostView = (post) => {
        const V = CN.postViews;
        const related = CN.posts.filter((p) => p.c === post.c && p.u !== post.u).slice(0, 3);
        return html`
        <div class="panel">
          <button class="close" type="button" data-close aria-label="Đóng">${icon("close")}</button>
          ${post.i && V.photo(post)}
          <div class="body">
            <p class="meta">${V.tag(post)}<time datetime="${post.d}">${fmtDate(post.d)}</time><span>${ago(post.d)}</span></p>
            <h2 class="h2" id="post-view-title">${post.t}</h2>
            ${post.x && html`<p class="excerpt">${post.x}</p>`}
            <p class="note">Đây là bản xem nhanh của mockup. Toàn văn bài viết nằm trên trang hiện tại của trường.</p>
            <div class="actions">
              <a class="btn is-navy" href="${postUrl(post)}" target="_blank" rel="noopener">Đọc toàn văn${icon("out")}</a>
              <a class="btn is-line" href="#/bang-tin?cat=${post.c}" data-close>Cùng chuyên mục</a>
            </div>
            ${related.length > 0 && html`
            <div class="related">
              <h3>Bài cùng chuyên mục</h3>
              ${related.map(V.row)}
            </div>`}
          </div>
        </div>`;
    };

    const openPost = (slug) => {
        const post = CN.postViews.findPost(slug);
        const box = document.querySelector("[data-post-view]");
        if (!post || !box) return false;
        box.innerHTML = renderPostView(post);
        if (!box.open) box.showModal();
        box.scrollTop = 0;
        return true;
    };

    const setMenuOpen = (bar, open) => {
        const btn = bar.querySelector("[data-toggle-menu]");
        bar.classList.toggle("is-open", open);
        bar.querySelector(".sheet").hidden = !open;
        btn.setAttribute("aria-expanded", String(open));
        btn.setAttribute("aria-label", open ? "Đóng menu" : "Mở menu");
    };

    // Gắn một lần khi khởi động: menu di động, hộp xem nhanh, đổ bóng thanh điều hướng khi cuộn.
    const mount = () => {
        document.getElementById("shell-top").innerHTML = renderTop();
        document.getElementById("shell-bottom").innerHTML = renderBottom();
        const bar = document.querySelector("[data-bar]");
        const box = document.querySelector("[data-post-view]");

        bar.addEventListener("click", (e) => {
            if (e.target.closest("[data-toggle-menu]")) return setMenuOpen(bar, !bar.classList.contains("is-open"));
            if (e.target.closest("a")) {
                setMenuOpen(bar, false);
                // Đóng menu thả xuống sau khi chọn, kể cả khi con trỏ còn nằm trên đó.
                bar.classList.add("is-leaving");
                setTimeout(() => bar.classList.remove("is-leaving"), 350);
                if (document.activeElement) document.activeElement.blur();
            }
        });

        box.addEventListener("click", (e) => {
            if (e.target === box || e.target.closest("[data-close]")) box.close();
        });

        const onScroll = () => bar.classList.toggle("is-stuck", window.scrollY > 8);
        window.addEventListener("scroll", onScroll, {passive: true});
        onScroll();
    };

    // Đánh dấu mục đang xem trên thanh điều hướng.
    const setActive = (section) => {
        const owner = CN.navOwner[section] || section;
        document.querySelectorAll("[data-bar] [data-nav]").forEach((a) => {
            if (a.dataset.nav === owner) a.setAttribute("aria-current", "page");
            else a.removeAttribute("aria-current");
        });
    };

    CN.shell = {mount, setActive, pageHead, subnav, setSubnav, wing, logo, openPost, isExternal, extAttrs};
})();
