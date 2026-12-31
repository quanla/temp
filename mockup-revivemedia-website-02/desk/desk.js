// The mix desk: eight channel faders and a screen. Load a real client mix ("scene"), or push channels up
// yourself and the screen shows which case studies ran that mix. It is the home page's signature piece.
(() => {
    const RV = (window.RV = window.RV || {});
    const {html, pad2} = RV.util;
    const icon = RV.icon;
    const P = RV.parts;

    const SCENE_INTERVAL_MS = 5200;
    const LONG_VALUE_CHARS = 5;
    const CLOSEST_COUNT = 3;

    // ---------- rules (no DOM) ----------
    const scenes = () => RV.deskScenes.map((slug) => RV.caseBySlug[slug]);

    const casesRunningAll = (ids) => RV.cases.filter((c) => ids.every((id) => c.channels.includes(id)));

    const closestCases = (ids) =>
        RV.cases
            .map((c) => ({c, shared: ids.filter((id) => c.channels.includes(id)).length}))
            .filter((x) => x.shared > 0)
            .sort((a, b) => b.shared - a.shared)
            .slice(0, CLOSEST_COUNT)
            .map((x) => x.c);

    const mixName = (ids) => ids.map((id) => RV.channelById[id].name).join(" + ");

    // Channels in desk order, whatever order they were switched on in.
    const ordered = (set) => RV.channels.map((c) => c.id).filter((id) => set.has(id));

    // ---------- views ----------
    const strip = (ch) => html`
        <div class="strip ch-${ch.id}" data-strip="${ch.id}">
          <button type="button" class="fader" data-toggle="${ch.id}" aria-pressed="false" aria-label="${ch.long}">
            <span class="meter"></span>
            <span class="slot"><span class="cap"></span></span>
            <span class="code">${ch.code}</span>
          </button>
          <a class="n num" href="#/channels/${ch.id}" aria-label="About ${ch.long}">${pad2(ch.num)}</a>
        </div>`;

    const bigValue = (value) => html`<p class="big num ${value.length > LONG_VALUE_CHARS && "is-long"}">${value}</p>`;

    const hit = (c) => html`
        <li>
          <a href="#/work/${c.slug}">
            <b class="num">${c.stats[0] ? c.stats[0].value : "→"}</b>
            <span>${c.stats[0] ? `${c.stats[0].label} · ` : ""}${c.client}</span>
          </a>
        </li>`;

    const sceneScreen = (c, index, total) => {
        const [head, ...rest] = c.stats;
        return html`
        <p class="status label"><span>Scene ${P.count(index + 1, total)}</span><span>Real client mix</span></p>
        <p class="client">${c.client}</p>
        ${bigValue(head.value)}
        <p class="what">${head.label}${head.note && html`<small>${head.note}</small>`}</p>
        <ul class="also">
          ${rest.slice(0, 2).map((s) => html`<li><b class="num">${s.value}</b><span>${s.label}</span></li>`)}
        </ul>
        <div class="foot">
          <span class="chip-row">${c.channels.map((id) => html`<span class="chip ch-${id}">${RV.channelById[id].name}</span>`)}</span>
          <a class="btn is-light is-small" href="#/work/${c.slug}">Read the case study${icon("arrow")}</a>
        </div>`;
    };

    const customScreen = (ids) => {
        if (!ids.length) {
            return html`
            <p class="status label"><span>Custom mix</span><span>No channels up</span></p>
            <p class="client">Nothing in the mix</p>
            <p class="what">Push a channel up, or load one of the scenes below to see a real client mix and what it returned.</p>`;
        }
        const exact = casesRunningAll(ids);
        const list = exact.length ? exact.slice(0, CLOSEST_COUNT) : closestCases(ids);
        return html`
        <p class="status label"><span>Custom mix</span><span>${ids.length} ${ids.length === 1 ? "channel" : "channels"} up</span></p>
        <p class="client">${mixName(ids)}</p>
        ${bigValue(String(exact.length))}
        <p class="what">${exact.length === 1 ? "case study ran this mix" : "case studies ran this mix"}${!exact.length && html`<small>Closest matches:</small>`}</p>
        <ul class="hits">${list.map(hit)}</ul>
        ${exact.length > CLOSEST_COUNT &&
        html`<div class="foot"><a class="btn is-light is-small" href="#/work?mix=${ids.join(",")}">See all ${exact.length}${icon("arrow")}</a></div>`}`;
    };

    const render = () => html`
        <section class="desk-k2m" data-desk aria-label="Mix desk: explore channel mixes and their results">
          <header class="head">
            <span class="label"><b>Mix desk</b><span> · every channel, one platform</span></span>
            <span class="live label"><i></i>Live</span>
          </header>
          <div class="body">
            <div class="strips">${RV.channels.map(strip)}</div>
            <div class="screen" data-screen></div>
          </div>
          <footer class="scenes">
            <span class="label">Load a scene</span>
            <div class="list">
              ${scenes().map((c) => html`<button type="button" class="scene" data-scene="${c.slug}" aria-pressed="false">${c.client}</button>`)}
            </div>
          </footer>
        </section>`;

    // ---------- behaviour ----------
    const mount = (root) => {
        const desk = root.querySelector("[data-desk]");
        if (!desk) return null;
        const screen = desk.querySelector("[data-screen]");
        const all = scenes();
        const state = {scene: all[0].slug, on: new Set(all[0].channels)};
        let timer = null;

        const sync = () => {
            desk.querySelectorAll("[data-strip]").forEach((el) => {
                const on = state.on.has(el.dataset.strip);
                el.classList.toggle("is-on", on);
                el.querySelector("[data-toggle]").setAttribute("aria-pressed", String(on));
            });
            desk.querySelectorAll("[data-scene]").forEach((el) => el.setAttribute("aria-pressed", String(el.dataset.scene === state.scene)));
            const index = all.findIndex((c) => c.slug === state.scene);
            screen.innerHTML = index >= 0 ? sceneScreen(all[index], index, all.length) : customScreen(ordered(state.on));
        };

        const loadScene = (slug) => {
            state.scene = slug;
            state.on = new Set(RV.caseBySlug[slug].channels);
            sync();
        };

        const stopCycle = () => {
            clearInterval(timer);
            timer = null;
            screen.setAttribute("aria-live", "polite");
        };

        const onClick = (e) => {
            const toggle = e.target.closest("[data-toggle]");
            const scene = e.target.closest("[data-scene]");
            if (!toggle && !scene) return;
            stopCycle();
            if (scene) return loadScene(scene.dataset.scene);
            const id = toggle.dataset.toggle;
            if (state.on.has(id)) state.on.delete(id);
            else state.on.add(id);
            state.scene = null;
            sync();
        };

        desk.addEventListener("click", onClick);
        sync();

        // Until someone touches the desk it steps through the scenes by itself.
        if (!matchMedia("(prefers-reduced-motion: reduce)").matches) {
            timer = setInterval(() => {
                if (desk.matches(":hover, :focus-within")) return;
                const next = (all.findIndex((c) => c.slug === state.scene) + 1) % all.length;
                loadScene(all[next].slug);
            }, SCENE_INTERVAL_MS);
        }

        return () => {
            clearInterval(timer);
            desk.removeEventListener("click", onClick);
        };
    };

    RV.desk = {render, mount, casesRunningAll};
})();
