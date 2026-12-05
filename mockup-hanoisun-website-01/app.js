// Điều hướng theo hash. Mỗi trang là một object:
//   {title | title(route), render(route), mount?(root, route) -> cleanup, update?(root, route), exists?(route), footCta?}
// update() được gọi khi vẫn ở trang đó nhưng đổi tham số (bộ lọc nằm trong đường dẫn), để không dựng lại cả trang.
(() => {
    const HS = window.HS;

    // Mục đầu của đường dẫn -> tên trang. Mục có trang con (#/san-pham/<slug>) chọn trang theo phần sau dấu "/".
    const ROUTES = {
        "": () => "home",
        "giai-phap": (sub) => (sub ? "service" : "services"),
        "san-pham": (sub) => (sub ? "product" : "products"),
        "du-an": (sub) => (sub ? "article" : "projects"),
        "tin-tuc": (sub) => (sub ? "article" : "news"),
        "gioi-thieu": () => "about",
        "lien-he": () => "contact",
    };

    const parseRoute = () => {
        const [path, qs = ""] = location.hash.replace(/^#\/?/, "").split("?");
        const parts = path.split("/").filter(Boolean).map(decodeURIComponent);
        const known = Object.hasOwn(ROUTES, parts[0] || "");
        const section = known ? parts[0] || "" : "";
        const sub = known ? parts[1] || "" : "";
        return {section, sub, query: Object.fromEntries(new URLSearchParams(qs)), name: known ? ROUTES[section](sub) : "missing"};
    };

    const pageOf = (route) => {
        const page = HS.pages[route.name];
        return page.exists && !page.exists(route) ? HS.pages.missing : page;
    };

    let shown = null; // {page, key} của trang đang hiển thị
    let cleanup = null;

    const show = () => {
        const route = parseRoute();
        const page = pageOf(route);
        const key = `${route.section}/${route.sub}`;
        const root = document.getElementById("page");

        if (shown && shown.page === page && shown.key === key && page.update) {
            page.update(root, route);
        } else {
            if (cleanup) cleanup();
            root.innerHTML = page.render(route);
            window.scrollTo({top: 0, behavior: "instant"});
            cleanup = (page.mount && page.mount(root, route)) || null;
            if (shown) root.focus({preventScroll: true});
        }
        shown = {page, key};

        const title = typeof page.title === "function" ? page.title(route) : page.title;
        document.title = title ? `${title} · ${HS.site.short}` : `${HS.site.short} · ${HS.site.tagline} · mockup thiết kế lại 01`;
        HS.shell.setActive(route.section, {footCta: page.footCta !== false});
        HS.quotePanel.sync(root);
    };

    HS.shell.mount();
    HS.quotePanel.mount();
    HS.search.mount();

    // Ảnh lấy từ trang gốc: nếu không tải được thì khung chứa hiện nền thay thế.
    document.addEventListener(
        "error",
        (e) => {
            const frame = e.target.tagName === "IMG" && e.target.parentElement;
            if (frame && frame.classList.contains("frame")) frame.classList.add("is-broken");
        },
        true,
    );

    window.addEventListener("hashchange", show);
    show();
})();
