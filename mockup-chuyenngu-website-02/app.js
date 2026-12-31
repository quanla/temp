// Điều hướng theo hash. Mỗi trang là một object: {title, render(route), mount?(root, route) -> cleanup, update?(root, route)}.
// update() được gọi khi vẫn ở trang đó nhưng đổi mục con hoặc tham số (không dựng lại cả trang).
(() => {
    const CN = window.CN;

    const ROUTES = {
        "": "home",
        "ve-truong": "about",
        "lich-su": "history",
        "con-nguoi": "people",
        "hoc-tap": "study",
        "tuyen-sinh": "admissions",
        "bang-tin": "news",
        "hoc-sinh": "students",
        "lien-he": "contact",
    };

    const parseRoute = () => {
        const [path, qs = ""] = location.hash.replace(/^#\/?/, "").split("?");
        const parts = path.split("/").filter(Boolean).map(decodeURIComponent);
        const section = ROUTES[parts[0]] ? parts[0] : "";
        return {section, sub: section ? parts[1] || "" : "", query: Object.fromEntries(new URLSearchParams(qs))};
    };

    // Cuộn tới một mục trong trang (ví dụ #/ve-truong/chien-luoc).
    CN.scrollToSection = (root, id, behavior = "smooth") => {
        const el = id && root.querySelector(`[data-section="${CSS.escape(id)}"]`);
        if (el) el.scrollIntoView({behavior, block: "start"});
        return Boolean(el);
    };

    let current = null;
    let cleanup = null;
    let stopFx = null;

    const show = () => {
        const route = parseRoute();
        const page = CN.pages[ROUTES[route.section]];
        const root = document.getElementById("page");
        CN.shell.closeMenus();

        if (current === route.section && page.update) {
            page.update(root, route);
        } else {
            if (cleanup) cleanup();
            if (stopFx) stopFx();
            root.innerHTML = page.render(route);
            window.scrollTo({top: 0, behavior: "instant"});
            cleanup = (page.mount && page.mount(root, route)) || null;
            stopFx = CN.fx.observe(root);
            if (current !== null) root.focus({preventScroll: true});
        }
        current = route.section;
        document.title = page.title ? `${page.title} · ${CN.site.name}` : `${CN.site.name} · mockup thiết kế lại 02`;
        CN.shell.setActive(route.section);
    };

    CN.shell.mount();
    CN.palette.mount();
    CN.reader.mount();

    // Bấm vào một bài viết: mở khung đọc nhanh. Giữ Cmd/Ctrl/Shift hoặc bấm chuột giữa thì mở bài gốc.
    document.addEventListener("click", (e) => {
        const link = e.target.closest("[data-post]");
        if (!link || e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
        if (CN.reader.open(link.dataset.post)) e.preventDefault();
    });

    // Ảnh lấy từ trang gốc: nếu không tải được thì hiện nền thay thế của khung chứa.
    document.addEventListener(
        "error",
        (e) => {
            if (e.target.tagName === "IMG" && e.target.parentElement) e.target.parentElement.classList.add("is-broken");
        },
        true,
    );

    window.addEventListener("hashchange", show);
    show();
})();
