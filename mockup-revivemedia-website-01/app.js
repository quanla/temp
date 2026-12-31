// State, routing and event wiring. Rendering lives in views.js; planning rules in planner.js.
(() => {
    const D = window.REVIVE;
    const P = window.RevivePlanner;
    const V = window.ReviveViews;

    const $ = (sel, el = document) => el.querySelector(sel);
    const $$ = (sel, el = document) => [...el.querySelectorAll(sel)];
    const reducedMotion = () => matchMedia("(prefers-reduced-motion: reduce)").matches;

    const TYPE_INTERVAL_MS = 20;
    const TYPE_CHARS_PER_TICK = 2;
    const TOAST_MS = 2600;
    const RAIL_CARDS_PER_STEP = 2;

    const ROUTES = {
        "": {render: V.home, title: "Revive | Ad enablement software for smarter advertising"},
        difference: {render: V.difference, title: "The Revive Difference | Revive"},
        services: {render: V.services, title: "Our Services | Revive"},
        "case-studies": {render: V.cases, title: "Case Studies | Revive"},
        story: {render: V.story, title: "Our Story | Revive"},
    };

    const DRAWER_COPY = {
        demo: {
            title: "Book a 20-minute demo",
            lede: "In the demo, you’ll learn how we automate targeting with AI, run multi-channel campaigns in one platform, and give you full transparency into spend and ROI.",
            submit: "Request demo",
        },
        contact: {
            title: "Revive how you advertise",
            lede: "Exploring new media channels, scaling your campaigns, or just curious about what we do? This is the place to start.",
            submit: "Send message",
        },
    };

    const parseRoute = (hash) => {
        const [view = "", param = ""] = hash.replace(/^#\/?/, "").split("/");
        return ROUTES[view] ? {view, param} : {view: "", param: ""};
    };

    const state = {
        route: parseRoute(location.hash),
        brief: P.PRESETS[0].text,
        feature: 0,
        voice: 0,
        caseTag: "all",
        dept: D.story.departments[0],
        drawer: {mode: "demo", status: "form", firstName: "", email: ""},
        menuOpen: false,
    };

    const header = $("[data-header]");
    const view = $("[data-view]");
    const drawer = $("[data-drawer]");
    const leadForm = $('[data-form="lead"]', drawer);
    const toastEl = $("[data-toast]");

    // ---------- rendering ----------
    const SLOTS = {
        presets: () => V.presets(state.brief),
        plan: () => V.plan(P.buildPlan(state.brief)),
        features: () => V.features(state.feature),
        voices: () => V.voices(state.voice),
        service: () => V.serviceExplorer(state.route.param),
        cases: () => V.caseList(state.caseTag),
        team: () => V.team(state.dept),
    };

    const refresh = (...names) => {
        names.forEach((name) => {
            const slot = $(`[data-slot="${name}"]`);
            if (!slot) return;
            const focusKey = slot.contains(document.activeElement) ? document.activeElement.dataset.key : null;
            slot.innerHTML = SLOTS[name]();
            if (focusKey) $(`[data-key="${CSS.escape(focusKey)}"]`, slot)?.focus();
        });
    };

    const syncNav = () => {
        $$("[data-nav]").forEach((link) => {
            if (link.dataset.nav === state.route.view) link.setAttribute("aria-current", "page");
            else link.removeAttribute("aria-current");
        });
    };

    const syncMenu = () => {
        header.toggleAttribute("data-menu-open", state.menuOpen);
        $(".menu-toggle", header).setAttribute("aria-expanded", String(state.menuOpen));
    };

    const syncDrawer = () => {
        const {mode, status, firstName, email} = state.drawer;
        const copy = DRAWER_COPY[mode];
        drawer.dataset.mode = mode;
        drawer.dataset.status = status;
        $$('[role="tab"]', drawer).forEach((tab) => tab.setAttribute("aria-selected", String(tab.dataset.mode === mode)));
        $("[data-drawer-title]", drawer).textContent = copy.title;
        $("[data-drawer-lede]", drawer).textContent = copy.lede;
        $("[data-drawer-submit]", drawer).textContent = copy.submit;
        $("[data-sent-name]", drawer).textContent = firstName;
        $("[data-sent-email]", drawer).textContent = email;
    };

    // ---------- hero planner ----------
    let typingTimer = null;

    const stopTyping = () => {
        clearInterval(typingTimer);
        typingTimer = null;
        $("[data-planner]")?.removeAttribute("data-busy");
    };

    const setBrief = (text, {animate}) => {
        const field = $("#brief");
        stopTyping();
        state.brief = text;
        refresh("presets");
        if (!animate || reducedMotion()) {
            field.value = text;
            refresh("plan");
            return;
        }
        let shown = 0;
        field.value = "";
        $("[data-planner]").setAttribute("data-busy", "");
        typingTimer = setInterval(() => {
            shown += TYPE_CHARS_PER_TICK;
            field.value = text.slice(0, shown);
            if (shown < text.length) return;
            stopTyping();
            refresh("plan");
        }, TYPE_INTERVAL_MS);
    };

    // ---------- drawer ----------
    const openDrawer = (mode, comments) => {
        if (state.drawer.status === "sent") leadForm.reset();
        state.drawer = {...state.drawer, mode, status: "form"};
        if (comments) leadForm.elements.comments.value = comments;
        syncDrawer();
        if (!drawer.open) drawer.showModal();
    };

    const setDrawerMode = (mode) => {
        if (mode === "demo") {
            const contactOnly = $('input[value="question"]', leadForm);
            contactOnly.checked = false;
        }
        state.drawer = {...state.drawer, mode};
        syncDrawer();
    };

    // ---------- toast ----------
    let toastTimer = null;
    const toast = (message) => {
        toastEl.textContent = message;
        toastEl.setAttribute("data-show", "");
        clearTimeout(toastTimer);
        toastTimer = setTimeout(() => toastEl.removeAttribute("data-show"), TOAST_MS);
    };

    // ---------- actions ----------
    const ACTIONS = {
        "open-drawer": (el) => openDrawer(el.dataset.mode),
        "close-drawer": () => drawer.close(),
        "drawer-mode": (el) => setDrawerMode(el.dataset.mode),
        preset: (el) => setBrief(P.PRESETS.find((preset) => preset.id === el.dataset.id).text, {animate: true}),
        launch: () => openDrawer("demo", `Campaign brief: ${state.brief}`),
        feature: (el) => {
            state.feature = Number(el.dataset.i);
            refresh("features");
        },
        voice: (el) => {
            state.voice = Number(el.dataset.i);
            refresh("voices");
        },
        "case-tag": (el) => {
            state.caseTag = el.dataset.tag;
            refresh("cases");
        },
        dept: (el) => {
            state.dept = el.dataset.dept;
            refresh("team");
        },
        "scroll-to": (el) => {
            document.getElementById(el.dataset.target)?.scrollIntoView({behavior: reducedMotion() ? "auto" : "smooth"});
        },
        rail: (el) => {
            const rail = $("[data-rail]");
            const step = rail.firstElementChild.getBoundingClientRect().width * RAIL_CARDS_PER_STEP;
            rail.scrollBy({left: Number(el.dataset.dir) * step, behavior: reducedMotion() ? "auto" : "smooth"});
        },
        "toggle-menu": () => {
            state.menuOpen = !state.menuOpen;
            syncMenu();
        },
        "mock-link": () => toast("That page isn’t part of this mockup."),
    };

    // ---------- routing ----------
    const renderView = () => {
        stopTyping();
        const route = ROUTES[state.route.view];
        view.innerHTML = route.render(state);
        view.dataset.view = state.route.view || "home";
        document.title = route.title;
        syncNav();
    };

    const onRouteChange = () => {
        const next = parseRoute(location.hash);
        const sameView = next.view === state.route.view;
        state.route = next;
        state.menuOpen = false;
        syncMenu();
        if (sameView) {
            refresh("service");
            return;
        }
        renderView();
        window.scrollTo(0, 0);
        view.focus({preventScroll: true});
    };

    // ---------- listeners (started once, live for the page) ----------
    document.addEventListener("click", (event) => {
        const el = event.target.closest("[data-action]");
        const run = el && ACTIONS[el.dataset.action];
        if (!run) return;
        if (el.tagName === "A") event.preventDefault();
        run(el);
    });

    document.addEventListener("submit", (event) => {
        const form = event.target;
        if (form.dataset.form === "brief") {
            event.preventDefault();
            const text = form.elements.brief.value.trim();
            if (text) setBrief(text, {animate: false});
        }
        if (form.dataset.form === "lead") {
            event.preventDefault();
            const data = new FormData(form);
            state.drawer = {
                ...state.drawer,
                status: "sent",
                firstName: String(data.get("firstName")).trim(),
                email: String(data.get("email")).trim(),
            };
            syncDrawer();
        }
    });

    document.addEventListener("keydown", (event) => {
        if (event.key === "Enter" && !event.shiftKey && event.target.id === "brief") {
            event.preventDefault();
            event.target.form.requestSubmit();
            return;
        }
        const tab = event.target.closest?.('[role="tab"]');
        const dir = {ArrowRight: 1, ArrowDown: 1, ArrowLeft: -1, ArrowUp: -1}[event.key];
        if (!tab || !dir) return;
        const tabs = $$('[role="tab"]', tab.closest('[role="tablist"]'));
        const next = tabs[(tabs.indexOf(tab) + dir + tabs.length) % tabs.length];
        event.preventDefault();
        next.focus();
        next.click();
    });

    // Scroll events do not bubble, so the history rail is observed in the capture phase.
    document.addEventListener("scroll", (event) => {
        const rail = event.target;
        if (!(rail instanceof Element) || !rail.matches("[data-rail]")) return;
        const max = rail.scrollWidth - rail.clientWidth;
        $("[data-rail-scale]")?.style.setProperty("--p", max > 0 ? (rail.scrollLeft / max).toFixed(3) : "0");
    }, true);

    window.addEventListener("scroll", () => {
        header.toggleAttribute("data-scrolled", window.scrollY > 8);
    }, {passive: true});

    // A click on the backdrop lands on the dialog element itself.
    drawer.addEventListener("click", (event) => {
        if (event.target === drawer) drawer.close();
    });

    window.addEventListener("hashchange", onRouteChange);

    renderView();
    syncDrawer();
})();
