// Hash router. A page is {title, render(route), mount?(root, route) -> cleanup, update?(root, route)}.
// update() runs when only the query changes (filters), so the page keeps its scroll position and state.
(() => {
    const RV = window.RV;

    // route segment -> [page key, nav item to highlight]
    const ROUTES = {
        "": ["home", ""],
        channels: ["channels", "channels"],
        work: ["work", "work"],
        difference: ["difference", "difference"],
        story: ["story", "story"],
        careers: ["careers", "careers"],
        blog: ["blog", "blog"],
        demo: ["contact", "contact"],
        contact: ["contact", "contact"],
    };

    const parseRoute = () => {
        const [path, qs = ""] = location.hash.replace(/^#\/?/, "").split("?");
        const parts = path.split("/").filter(Boolean).map(decodeURIComponent);
        const section = ROUTES[parts[0]] ? parts[0] : "";
        return {section, sub: section ? parts[1] || "" : "", query: Object.fromEntries(new URLSearchParams(qs))};
    };

    let currentKey = null;
    let cleanup = null;

    const show = () => {
        const route = parseRoute();
        const [pageKey, navKey] = ROUTES[route.section];
        const page = RV.pages[pageKey];
        const root = document.getElementById("page");
        const key = `${route.section}/${route.sub}`;

        if (key === currentKey && page.update) {
            page.update(root, route);
        } else {
            if (cleanup) cleanup();
            root.innerHTML = page.render(route);
            window.scrollTo({top: 0, behavior: "instant"});
            cleanup = (page.mount && page.mount(root, route)) || null;
            if (currentKey !== null) root.focus({preventScroll: true});
        }
        currentKey = key;

        const title = typeof page.title === "function" ? page.title(route) : page.title;
        document.title = title ? `${title} · Revive (mockup 02)` : "Revive · Ad enablement software for smarter advertising (mockup 02)";
        RV.shell.setActive(navKey);
    };

    // Team photos are hot-linked from the live site; if one fails the avatar falls back to initials.
    document.addEventListener(
        "error",
        (e) => {
            if (e.target.tagName === "IMG" && e.target.parentElement) e.target.parentElement.classList.add("is-broken");
        },
        true,
    );

    RV.shell.mount();
    window.addEventListener("hashchange", show);
    show();
})();
