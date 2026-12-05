// Khung trang: thanh điều hướng nổi, bảng "Về trường", thanh đáy và bảng "Thêm" trên điện thoại, chân trang.
(() => {
    const CN = (window.CN = window.CN || {});
    const {html, pad} = CN.util;
    const icon = CN.icon;
    const site = CN.site;

    const about = CN.nav.find((n) => n.children);

    const top = () => html`
        <header class="cn2-bar-p4m">
            <div class="pill">
                <a class="brand" href="#/" aria-label="${site.name}, về trang chủ">
                    <span class="mark"><img src="${site.logo}" alt="" width="46" height="46"></span>
                    <span class="name"><b>Chuyên Ngoại ngữ</b><small>THPT · ĐHNN – ĐHQGHN</small></span>
                </a>
                <nav class="links" aria-label="Điều hướng chính">
                    ${CN.nav.map((n) =>
                        n.children
                            ? html`<button class="link" type="button" data-nav="${n.id}" data-mega aria-expanded="false" aria-controls="mega">${n.label}${icon("down")}</button>`
                            : html`<a class="link" data-nav="${n.id}" href="${n.href}">${n.label}</a>`,
                    )}
                </nav>
                <div class="tools">
                    <button class="find" type="button" data-palette aria-label="Tìm nhanh">${icon("search")}<span>Tìm nhanh</span><kbd>⌘K</kbd></button>
                    <a class="door" href="${site.oneStop}" target="_blank" rel="noopener">Một cửa${icon("out")}</a>
                </div>
            </div>
            <div class="mega" id="mega" inert>
                <div class="lede">
                    <p class="kicker">Từ năm 1969</p>
                    <p class="t-md">${site.slogan[0]}<br>${site.slogan[1]}</p>
                    <p class="sum">${site.summary}</p>
                </div>
                <ul class="grid">
                    ${about.children.map((c) => html`<li><a href="${c.href}">${icon(c.icon)}<b>${c.label}</b><span>${c.hint}</span></a></li>`)}
                </ul>
            </div>
        </header>
    `;

    const dock = () => html`
        <nav class="cn2-dock-x8v" aria-label="Điều hướng nhanh">
            <a data-nav="" href="#/">${icon("home")}<span>Trang chủ</span></a>
            <a data-nav="tuyen-sinh" href="#/tuyen-sinh">${icon("compass")}<span>Tuyển sinh</span></a>
            <a data-nav="bang-tin" href="#/bang-tin">${icon("news")}<span>Bảng tin</span></a>
            <a data-nav="hoc-sinh" href="#/hoc-sinh">${icon("calendar")}<span>Học sinh</span></a>
            <button type="button" data-sheet aria-expanded="false">${icon("grid")}<span>Thêm</span></button>
        </nav>
    `;

    const sheet = () => html`
        <div class="cn2-sheet-g5n" inert>
            <div class="panel" role="dialog" aria-modal="true" aria-label="Tất cả các mục">
                <div class="head">
                    <p class="t-md">Tất cả các mục</p>
                    <button class="close" type="button" data-sheet-close aria-label="Đóng">${icon("close")}</button>
                </div>
                <ul class="list">
                    ${CN.nav.map(
                        (n, i) => html`
                            <li>
                                <a href="${n.href}"><span>${pad(i + 1)}</span><b>${n.label}</b>${icon("arrow")}</a>
                                ${n.children &&
                                html`<div class="subs">${n.children.slice(1).map((c) => html`<a href="${c.href}">${c.label}</a>`)}</div>`}
                            </li>
                        `,
                    )}
                </ul>
                <div class="foot">
                    <a class="btn is-orange is-sm" href="${site.oneStop}" target="_blank" rel="noopener">Hành chính một cửa${icon("out")}</a>
                    <a class="btn is-glass is-sm" href="tel:${site.contact.tel.replace(/\s/g, "")}">${site.contact.tel}${icon("phone")}</a>
                </div>
            </div>
        </div>
    `;

    const QUICK = [
        {label: "Tuyển sinh lớp 10", href: "#/tuyen-sinh"},
        {label: "Lớp bồi dưỡng kiến thức", href: "#/tuyen-sinh/bdkt"},
        {label: "Thời khóa biểu", href: "#/hoc-sinh/thoi-khoa-bieu"},
        {label: "Văn bản, biểu mẫu", href: "#/hoc-sinh/bieu-mau"},
        {label: "Học bổng, du học", href: "#/bang-tin?cat=hocbong"},
        {label: "Gương mặt CNNer", href: "#/bang-tin?cat=cnner"},
    ];

    const footer = () => html`
        <footer class="cn2-foot-z2r">
            ${CN.ribbons("band")}
            <div class="wrap">
                <p class="slogan t-mega">${site.slogan[0]}<br><em>${site.slogan[1]}</em></p>
                <div class="cols">
                    <div class="col is-contact">
                        <p class="name">${site.name}</p>
                        <p class="parent">${site.parent}</p>
                        <ul>
                            <li>${icon("pin")}<a href="${site.contact.map}" target="_blank" rel="noopener">${site.contact.address}</a></li>
                            <li>${icon("phone")}<a href="tel:${site.contact.tel.replace(/\s/g, "")}">${site.contact.tel}</a></li>
                            <li>${icon("mail")}<a href="mailto:${site.contact.email}">${site.contact.email}</a></li>
                        </ul>
                    </div>
                    <div class="col">
                        <h3>Khám phá</h3>
                        <ul>
                            ${about.children.map((c) => html`<li><a href="${c.href}">${c.label}</a></li>`)}
                            <li><a href="#/hoc-tap">Bảy ngoại ngữ chuyên</a></li>
                        </ul>
                    </div>
                    <div class="col">
                        <h3>Việc thường làm</h3>
                        <ul>
                            ${QUICK.map((q) => html`<li><a href="${q.href}">${q.label}</a></li>`)}
                        </ul>
                    </div>
                    <div class="col">
                        <h3>Liên kết</h3>
                        <ul>
                            ${CN.partners.map((p) => html`<li><a href="${p.url}" target="_blank" rel="noopener">${p.name}</a></li>`)}
                        </ul>
                    </div>
                </div>
                <div class="base">
                    <p>${site.copyright}</p>
                    <p>Mockup thiết kế lại 02 · nội dung lấy từ <a href="${site.origin}" target="_blank" rel="noopener">flss.vnu.edu.vn</a></p>
                </div>
            </div>
        </footer>
    `;

    // Khóa cuộn trang khi có lớp phủ đang mở (bảng "Thêm", ô tìm nhanh, khung đọc bài).
    const locks = new Set();
    const lock = (name, on) => {
        if (on) locks.add(name);
        else locks.delete(name);
        document.body.classList.toggle("is-locked", locks.size > 0);
    };

    let setMega = () => {};
    let setSheet = () => {};

    const mount = () => {
        document.getElementById("shell-top").innerHTML = top();
        document.getElementById("shell-bottom").innerHTML = html`${footer()}${dock()}${sheet()}`;

        const bar = document.querySelector(".cn2-bar-p4m");
        const megaBtn = bar.querySelector("[data-mega]");
        const mega = bar.querySelector(".mega");
        setMega = (open) => {
            bar.classList.toggle("is-mega", open);
            megaBtn.setAttribute("aria-expanded", String(open));
            mega.inert = !open;
        };
        megaBtn.addEventListener("click", () => setMega(!bar.classList.contains("is-mega")));

        const sheetEl = document.querySelector(".cn2-sheet-g5n");
        const sheetBtn = document.querySelector("[data-sheet]");
        setSheet = (open) => {
            const was = sheetEl.classList.contains("is-open");
            sheetEl.classList.toggle("is-open", open);
            sheetEl.inert = !open;
            sheetBtn.setAttribute("aria-expanded", String(open));
            lock("sheet", open);
            if (open) sheetEl.querySelector(".close").focus();
            else if (was) sheetBtn.focus({preventScroll: true});
        };
        sheetBtn.addEventListener("click", () => setSheet(!sheetEl.classList.contains("is-open")));

        document.addEventListener("click", (e) => {
            if (!e.target.closest("[data-mega], .cn2-bar-p4m > .mega")) setMega(false);
            // Bấm ra nền tối hoặc nút đóng thì đóng bảng "Thêm".
            if (e.target === sheetEl || e.target.closest("[data-sheet-close]")) setSheet(false);
        });
        document.addEventListener("keydown", (e) => {
            if (e.key !== "Escape") return;
            setMega(false);
            if (sheetEl.classList.contains("is-open")) setSheet(false);
        });

        const onScroll = () => bar.classList.toggle("is-scrolled", window.scrollY > 16);
        window.addEventListener("scroll", onScroll, {passive: true});
        onScroll();
    };

    // Đánh dấu mục đang xem trên thanh điều hướng và thanh đáy.
    const setActive = (section) => {
        const owner = CN.navOwner[section] || section;
        document.querySelectorAll("[data-nav]").forEach((el) => {
            const on = el.dataset.nav === owner;
            el.classList.toggle("is-on", on);
            if (el.tagName === "A") {
                if (on) el.setAttribute("aria-current", "page");
                else el.removeAttribute("aria-current");
            }
        });
    };

    const closeMenus = () => {
        setMega(false);
        setSheet(false);
    };

    CN.shell = {mount, setActive, closeMenus, lock};
})();
