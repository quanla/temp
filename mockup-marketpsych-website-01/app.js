(() => {
    const D = window.MP;
    const C = window.MPCharts;
    const $ = (sel, root = document) => root.querySelector(sel);
    const $$ = (sel, root = document) => [...root.querySelectorAll(sel)];
    const reduceMotion = matchMedia("(prefers-reduced-motion: reduce)").matches;

    // ---------- pure helpers ----------
    const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({"&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;"}[c]));
    const clamp = (v, lo, hi) => Math.min(hi, Math.max(lo, v));
    const pad = (n, len = 2) => String(n).padStart(len, "0");
    const easeOut = (t) => 1 - Math.pow(1 - t, 3);

    const isAnchor = (href) => href.startsWith("#");
    const url = (href) => (isAnchor(href) || href.startsWith("http") ? href : D.site + href);
    const linkAttrs = (href) => `href="${esc(url(href))}"${isAnchor(href) ? "" : ' target="_blank" rel="noopener"'}`;

    const daysSince = (iso, now = new Date()) => Math.floor((Date.UTC(now.getUTCFullYear(), now.getUTCMonth(), now.getUTCDate()) - Date.parse(iso)) / 864e5);
    const statValue = (stat) => (stat.live === "daysTracked" ? daysSince(D.trackingSince) : stat.value);
    const fmtStat = (stat, value) => {
        const digits = stat.decimals || 0;
        return value.toLocaleString("en-US", {minimumFractionDigits: digits, maximumFractionDigits: digits}) + (stat.suffix || "");
    };
    const fmtDate = (iso) => new Date(`${iso}T00:00:00Z`).toLocaleDateString("en-US", {month: "long", day: "numeric", year: "numeric", timeZone: "UTC"});
    const fmtDay = (d) => d.toLocaleDateString("en-GB", {day: "2-digit", month: "short", year: "numeric", timeZone: "UTC"}).toUpperCase();
    const fmtClock = (d) => `${pad(d.getUTCHours())}:${pad(d.getUTCMinutes())}:${pad(d.getUTCSeconds())}`;
    const fmtStamp = (d) => `${fmtClock(d)}.${pad(d.getUTCMilliseconds(), 3)}`;
    const fmtScore = (v) => `${v < 0 ? "−" : "+"}${Math.abs(v).toFixed(2)}`;

    const searchIndex = (items, query) => {
        const words = query.trim().toLowerCase().split(/\s+/).filter(Boolean);
        if (!words.length) return items;
        return items.filter((it) => {
            const hay = `${it.group} ${it.title} ${it.sub} ${it.more || ""}`.toLowerCase();
            return words.every((w) => hay.includes(w));
        });
    };

    const paletteIndex = () => [
        {group: "Actions", title: "Request demo", sub: "Contact us", href: D.links.demo},
        {group: "Actions", title: "Explore the data app", sub: "Markets · Trends · Radar", href: D.links.app},
        ...D.sections.map((s) => ({group: "On this page", title: s.label, sub: "", href: s.href})),
        ...D.solutions.map((s) => ({group: "Solutions", title: s.title, sub: s.label, more: s.text, href: s.href})),
        ...D.products.map((p) => ({group: "Products", title: `${p.family} ${p.name}`, sub: p.chips.join(" · "), more: p.text, href: p.href})),
        ...D.posts.map((p) => ({group: "Posts", title: p.title, sub: fmtDate(p.date), more: p.text, href: p.href})),
        ...D.footer.company.map((l) => ({group: "Company", title: l.label, sub: "", href: l.href})),
    ];

    // ---------- renderers: data in, markup out ----------
    const TAG_LABEL = {entity: "entity", event: "event", pos: "sent +", neg: "sent −"};

    const renderParts = (parts) => parts
        .map((p) => (typeof p === "string" ? esc(p) : `<span class="tag is-${p[1]}" data-label="${TAG_LABEL[p[1]]}">${esc(p[0])}</span>`))
        .join("");

    const renderStreamRows = (rows) => rows.map((r, i) => `
        <div class="stream-row${i === 0 ? " is-top" : ""}">
            <span class="stream-ts">${r.ts}</span>
            <span class="stream-src">${esc(r.src)}</span>
            <span class="stream-text">${renderParts(r.parts)}</span>
            <span class="stream-score ${r.score < 0 ? "is-neg" : "is-pos"}">
                <i class="stream-meter"><i style="--v:${Math.abs(r.score)}"></i></i>
                <b>${fmtScore(r.score)}</b>
            </span>
        </div>`).join("");

    const renderMenuItem = (item) => `
        <a class="menu-item${item.promo ? " is-promo" : ""}" ${linkAttrs(item.href)}>
            <span class="menu-kicker">${esc(item.kicker)}</span>
            <span class="menu-title">${esc(item.title)}</span>
            ${item.text ? `<span class="menu-text">${esc(item.text)}</span>` : ""}
        </a>`;

    const renderSolutionsMenu = () => `<div class="menu-grid">${D.solutions
        .map((s, i) => renderMenuItem({kicker: `${pad(i + 1)} · ${s.label}`, title: s.title, href: s.href}))
        .join("")}</div>`;

    const renderProductsMenu = () => `<div class="menu-grid">${[
        ...D.products.map((p, i) => ({kicker: `${pad(i + 1)} · ${p.family}`, title: p.name, text: p.chips.join(" · "), href: p.href})),
        {kicker: "Data app", title: "Explore the live data app", text: "Markets · Analytics · Trends · Radar", href: D.links.app, promo: true},
    ].map(renderMenuItem).join("")}</div>`;

    const renderStepTabs = () => D.process.map((s, i) => `
        <button class="step" type="button" role="tab" id="step-tab-${i}" aria-controls="step-panel-${i}" aria-selected="false" tabindex="-1">
            <span class="step-n">${s.n}</span>
            <span class="step-title">${esc(s.title)}</span>
            <span class="step-text">${esc(s.text)}</span>
            <span class="step-bar"><i></i></span>
        </button>`).join("");

    const renderSourcesPanel = () => `
        <div class="clips">
            <article class="clip on-paper">
                <header><b>Reuters</b><small>via LSEG</small></header>
                <ul class="clip-feed">${D.sources.reuters.map((r) => `<li><time>${r.ts}</time><span>${r.kind}</span></li>`).join("")}</ul>
            </article>
            <article class="clip on-paper">
                <header><b>Earnings calls</b><small>transcripts</small></header>
                <div class="clip-talk">${D.sources.speakers.map((who) => `<p><em>${esc(who)}</em><i></i><i></i></p>`).join("")}</div>
            </article>
            <article class="clip on-paper">
                <header><b>Filings</b></header>
                <ul class="clip-chips">${D.sources.filings.map((f) => `<li>${esc(f)}</li>`).join("")}</ul>
                <div class="clip-lines"><i></i><i></i><i></i></div>
            </article>
            <article class="clip on-paper">
                <header><b>News &amp; social</b><small>thousands of sources</small></header>
                <ul class="clip-kinds"><li>article</li><li class="is-spam">bot / spam</li></ul>
            </article>
            <article class="clip is-yours">
                <header><b>Your text</b><small>API / upload</small></header>
                <div class="clip-drop"><svg viewBox="0 0 32 32" aria-hidden="true"><path d="M16 22V6M9 13l7-7 7 7M5 26h22"/></svg></div>
            </article>
        </div>`;

    const renderNlpPanel = () => {
        const s = D.nlp.sample;
        return `
        <div class="nlp">
            <ol class="nlp-steps">${D.nlp.steps.map((t, i) => `<li><span>${pad(i + 1)}</span>${esc(t)}</li>`).join("")}</ol>
            <div class="nlp-work">
                <figure class="nlp-sample">
                    <figcaption>${esc(s.src)}<time>${s.ts}</time></figcaption>
                    <p class="nlp-text">${renderParts(s.parts)}</p>
                </figure>
                <dl class="nlp-record">${s.record.map(([k, v]) => `<div><dt>${esc(k)}</dt><dd>${esc(v)}</dd></div>`).join("")}</dl>
            </div>
        </div>`;
    };

    const renderIntelPanel = () => `
        <div class="intel">
            <figure class="viz">
                <figcaption><b>Event clusters</b><small>themes &amp; narratives</small></figcaption>
                ${C.clusters(D.clusters)}
            </figure>
            <figure class="viz">
                <figcaption><b>Time series</b><small>equities / macro</small></figcaption>
                ${C.timeSeries()}
                <p class="viz-legend"><span>sent</span><span class="is-px">px</span></p>
            </figure>
        </div>`;

    const OUTPUT_BODY = {
        forecast: () => `${C.deciles()}<p class="out-axis"><span>D1</span><span>D10</span></p>`,
        surveillance: (o) => `<ul class="out-chips">${o.chips.map((c) => `<li>${esc(c)}</li>`).join("")}</ul>`,
        mcp: () => `<div class="out-chat"><i></i><i></i><i></i></div>`,
        jupyter: (o) => `<pre class="out-code"><span>In [7]:</span> ${esc(o.code)}\n<span>Out[7]:</span></pre>${C.spark(11, 0.06)}`,
        research: () => `<div class="out-table">${"<i></i>".repeat(24)}</div>`,
        onprem: () => `<div class="out-racks"><i></i><i></i><i></i></div>`,
    };

    const renderActionPanel = () => `<div class="outs">${D.outputs.map((o) => `
        <article class="out">
            <header><b>${esc(o.title)}</b><small>${esc(o.sub)}</small></header>
            <div class="out-body">${OUTPUT_BODY[o.id](o)}</div>
        </article>`).join("")}</div>`;

    const PANEL_BODY = {sources: renderSourcesPanel, nlp: renderNlpPanel, intel: renderIntelPanel, action: renderActionPanel};

    const renderStepPanels = () => D.process.map((s, i) => {
        const next = D.process[(i + 1) % D.process.length];
        return `
        <div class="panel" role="tabpanel" id="step-panel-${i}" aria-labelledby="step-tab-${i}">
            <header class="panel-head"><b>${s.n} / ${esc(s.title)}</b><span>${esc(s.note)}</span></header>
            <div class="panel-body">${PANEL_BODY[s.panel]()}</div>
            <footer class="panel-foot">
                <span>${esc(s.foot)}</span>
                <button class="more" type="button" data-step-go="${(i + 1) % D.process.length}">${i + 1 < D.process.length ? "Next" : "Restart"}: ${esc(next.title)} <i>→</i></button>
            </footer>
        </div>`;
    }).join("");

    const renderVoices = () => D.voices.map((v) => `
        <figure class="voice on-paper">
            <p class="kicker">${esc(v.kind)}</p>
            <p class="voice-text">${esc(v.text)}</p>
            <figcaption><b>${esc(v.who)}</b><span>${esc(v.role)}</span></figcaption>
        </figure>`).join("");

    const renderSolutions = () => D.solutions.map((s, i) => `
        <a class="sol" ${linkAttrs(s.href)}>
            <span class="sol-top"><span class="sol-n">${pad(i + 1)}</span><span class="sol-label">${esc(s.label)}</span></span>
            <span class="sol-glyph">${C.glyph(s.id)}</span>
            <h3>${esc(s.title)}</h3>
            <p>${esc(s.text)}</p>
            <span class="more">Learn more <i>→</i></span>
        </a>`).join("");

    const renderProducts = () => D.products.map((p, i) => `
        <a class="prod" ${linkAttrs(p.href)}>
            <span class="prod-n">${pad(i + 1)}</span>
            <span class="prod-name"><small>${esc(p.family)}</small><b>${esc(p.name)}</b></span>
            <span class="prod-info">
                <span class="prod-text">${esc(p.text)}</span>
                <span class="prod-chips">${p.chips.map((c) => `<i>${esc(c)}</i>`).join("")}</span>
            </span>
            <span class="prod-glyph">${C.glyph(p.id)}</span>
            <span class="more">${esc(p.cta)} <i>→</i></span>
        </a>`).join("");

    const renderCaps = () => D.capabilities.map((c, i) => `
        <article class="cap" data-reveal>
            <div class="cap-body">
                <p class="cap-tag"><span>${String.fromCharCode(65 + i)}</span>${esc(c.label)}</p>
                <h3>${esc(c.title)}</h3>
                <p>${esc(c.text)}</p>
            </div>
            <div class="cap-side">
                <dl class="cap-stats">${c.stats.map((s, j) => `
                    <div>
                        <dt>${esc(s.label)}${s.live ? '<span class="live">live</span>' : ""}</dt>
                        <dd data-count="${i}:${j}">${fmtStat(s, statValue(s))}</dd>
                    </div>`).join("")}
                </dl>
                <p class="cap-foot">${esc(c.foot)}</p>
            </div>
        </article>`).join("");

    const renderLeadFigure = (labels) => {
        const strips = C.squeezeFigure();
        return `
        <figure class="lead-fig on-night">
            ${labels.map((label, i) => `<div class="lead-panel"><span>${esc(label)}</span>${strips[i]}</div>`).join("")}
            <figcaption>Schematic of the post’s three-panel chart.</figcaption>
        </figure>`;
    };

    const renderNews = () => {
        const [lead, ...rest] = D.posts;
        return `
        <article class="lead">
            <p class="dateline"><time datetime="${lead.date}">${fmtDate(lead.date)}</time>${lead.latest ? '<span class="badge">Latest</span>' : ""}</p>
            <h3><a ${linkAttrs(lead.href)}>${esc(lead.title)}</a></h3>
            <div class="lead-cols">
                ${lead.figure ? renderLeadFigure(lead.figure) : ""}
                <div class="lead-copy">
                    <p>${esc(lead.text)}</p>
                    <a class="more" ${linkAttrs(lead.href)}>Read more <i>→</i></a>
                </div>
            </div>
        </article>
        <div class="briefs">${rest.map((p) => `
            <article class="brief">
                <p class="dateline"><time datetime="${p.date}">${fmtDate(p.date)}</time></p>
                <h3><a ${linkAttrs(p.href)}>${esc(p.title)}</a></h3>
                <p class="brief-text">${esc(p.text)}</p>
                <a class="more" ${linkAttrs(p.href)}>Read more <i>→</i></a>
            </article>`).join("")}
        </div>`;
    };

    const renderLinks = (items) => items.map((l) => `<li><a ${linkAttrs(l.href)}>${esc(l.label)}</a></li>`).join("");

    const renderPalette = (items, active) => {
        if (!items.length) return `<li class="palette-empty">Nothing matches. Try “sentiment”, “ESG” or “risk”.</li>`;
        return items.map((it, i) => `
            ${i === 0 || items[i - 1].group !== it.group ? `<li class="palette-group" role="presentation">${esc(it.group)}</li>` : ""}
            <li role="option" id="palette-opt-${i}" aria-selected="${i === active}">
                <a ${linkAttrs(it.href)} tabindex="-1" data-palette-opt="${i}"><span>${esc(it.title)}</span><small>${esc(it.sub)}</small></a>
            </li>`).join("");
    };

    // ---------- units: each owns its state, listeners and timers ----------

    // Paints the layer a second time as "structured signal" and lets --seam decide which shows.
    // The clone is inert, so clicks and focus always land on the original underneath it.
    const mountSeam = (root) => {
        const base = $("[data-seam-layer]", root);
        const intel = base.cloneNode(true);
        intel.classList.remove("on-paper");
        intel.classList.add("on-night", "is-intel", "is-tagged");
        intel.setAttribute("aria-hidden", "true");
        intel.inert = true;
        base.after(intel);

        // Keep hover visible on both paints of a control.
        const twins = $$("a, button", intel);
        $$("a, button", base).forEach((el, i) => {
            el.addEventListener("pointerenter", () => twins[i].classList.add("is-hover"));
            el.addEventListener("pointerleave", () => twins[i].classList.remove("is-hover"));
        });

        const handle = $("[data-seam-handle]", root);
        const rest = Number(root.dataset.seamStart) || 50;
        let pct = rest;
        let glideFrame = 0;

        const set = (value) => {
            pct = clamp(value, 0, 100);
            root.style.setProperty("--seam", `${pct}%`);
            if (handle) {
                handle.setAttribute("aria-valuenow", String(Math.round(pct)));
                handle.setAttribute("aria-valuetext", `${Math.round(pct)}% raw text, ${100 - Math.round(pct)}% structured signal`);
            }
        };
        const pctAt = (clientX) => {
            const box = root.getBoundingClientRect();
            return ((clientX - box.left) / box.width) * 100;
        };
        const glide = (to, ms) => {
            cancelAnimationFrame(glideFrame);
            if (reduceMotion) return set(to);
            const from = pct;
            const t0 = performance.now();
            const step = (now) => {
                const t = clamp((now - t0) / ms, 0, 1);
                set(from + (to - from) * easeOut(t));
                if (t < 1) glideFrame = requestAnimationFrame(step);
            };
            glideFrame = requestAnimationFrame(step);
        };

        if (handle) {
            const KEY_STEP = {ArrowLeft: -4, ArrowRight: 4, Home: -100, End: 100};
            const touched = () => {
                cancelAnimationFrame(glideFrame);
                root.classList.add("is-touched");
            };
            const release = () => root.classList.remove("is-dragging");
            handle.addEventListener("pointerdown", (e) => {
                touched();
                handle.setPointerCapture(e.pointerId);
                root.classList.add("is-dragging");
            });
            handle.addEventListener("pointermove", (e) => {
                if (handle.hasPointerCapture(e.pointerId)) set(clamp(pctAt(e.clientX), 4, 96));
            });
            handle.addEventListener("pointerup", release);
            handle.addEventListener("pointercancel", release);
            handle.addEventListener("dblclick", () => glide(rest, 500));
            handle.addEventListener("keydown", (e) => {
                if (!(e.key in KEY_STEP)) return;
                e.preventDefault();
                touched();
                set(clamp(pct + KEY_STEP[e.key], 4, 96));
            });
            // Opening move: the page starts as raw text and gets read.
            set(100);
            setTimeout(() => glide(rest, 1500), 350);
        } else {
            set(rest);
        }

        if (root.dataset.seam === "follow" && !reduceMotion) {
            let target = rest;
            let chaseFrame = 0;
            const chase = () => {
                const next = pct + (target - pct) * 0.14;
                const arrived = Math.abs(target - next) < 0.05;
                set(arrived ? target : next);
                chaseFrame = arrived ? 0 : requestAnimationFrame(chase);
            };
            const aim = (value) => {
                target = value;
                if (!chaseFrame) chaseFrame = requestAnimationFrame(chase);
            };
            root.addEventListener("pointermove", (e) => {
                if (e.pointerType === "mouse") aim(pctAt(e.clientX));
            });
            root.addEventListener("pointerleave", () => aim(rest));
        }

        return [base, intel];
    };

    // The hero feed. Both paints get the same rows so the seam can cut through them.
    const mountStream = (root, layers) => {
        const VISIBLE = 4;
        const targets = layers.map((layer) => $("[data-stream-rows]", layer));
        const zone = $("[data-stream]", layers[0]);
        let cursor = VISIBLE;
        let rows = D.feed.slice(0, VISIBLE).map((item, i) => ({...item, ts: fmtStamp(new Date(Date.now() - 140 - i * 730))}));

        const paint = (ticking) => {
            const html = `<div class="stream-list${ticking ? " is-ticking" : ""}">${renderStreamRows(rows)}</div>`;
            targets.forEach((el) => {
                el.innerHTML = html;
            });
        };
        paint(false);
        if (reduceMotion) return;

        const tick = () => {
            // One spare row stays below the fold so it can slide out.
            rows = [{...D.feed[cursor % D.feed.length], ts: fmtStamp(new Date())}, ...rows].slice(0, VISIBLE + 1);
            cursor += 1;
            paint(true);
        };

        let timer = 0;
        let inView = false;
        let hovered = false;
        const sync = () => {
            const run = inView && !hovered && !document.hidden;
            if (run && !timer) timer = setInterval(tick, 3400);
            if (!run && timer) {
                clearInterval(timer);
                timer = 0;
            }
        };
        new IntersectionObserver(([entry]) => {
            inView = entry.isIntersecting;
            sync();
        }, {threshold: 0.25}).observe(root);
        zone.addEventListener("pointerenter", () => {
            hovered = true;
            sync();
        });
        zone.addEventListener("pointerleave", () => {
            hovered = false;
            sync();
        });
        document.addEventListener("visibilitychange", sync);
    };

    const mountBar = (bar) => {
        const clock = $("[data-clock]", bar);
        const paintClock = () => {
            const now = new Date();
            clock.textContent = `${fmtDay(now)} · ${fmtClock(now)} UTC`;
        };
        paintClock();
        setInterval(paintClock, 1000);

        let queued = false;
        const paintScroll = () => {
            queued = false;
            const max = document.documentElement.scrollHeight - innerHeight;
            bar.style.setProperty("--progress", max > 0 ? (scrollY / max).toFixed(4) : "0");
        };
        addEventListener("scroll", () => {
            if (queued) return;
            queued = true;
            requestAnimationFrame(paintScroll);
        }, {passive: true});
        paintScroll();
    };

    const mountMenus = (bar) => {
        const menus = $$("[data-menu]", bar).map((el) => ({name: el.dataset.menu, el, btn: $(".menu-btn", el), panel: $(".menu-panel", el)}));
        let open = null;
        let closeTimer = 0;
        let lastPointer = "";

        const set = (name) => {
            clearTimeout(closeTimer);
            open = name;
            menus.forEach((m) => {
                const on = m.name === name;
                m.btn.setAttribute("aria-expanded", String(on));
                m.panel.hidden = !on;
            });
        };

        menus.forEach((m) => {
            m.btn.addEventListener("pointerdown", (e) => {
                lastPointer = e.pointerType;
            });
            // A mouse has already opened the panel by hovering, so a click must not toggle it shut.
            m.btn.addEventListener("click", (e) => {
                const byMouse = e.detail > 0 && lastPointer === "mouse";
                set(byMouse || open !== m.name ? m.name : null);
            });
            m.el.addEventListener("pointerenter", (e) => {
                if (e.pointerType === "mouse") set(m.name);
            });
            m.el.addEventListener("pointerleave", (e) => {
                if (e.pointerType !== "mouse") return;
                clearTimeout(closeTimer);
                closeTimer = setTimeout(() => set(null), 220);
            });
        });

        document.addEventListener("click", (e) => {
            if (open && !e.target.closest("[data-menu]")) set(null);
        });
        document.addEventListener("keydown", (e) => {
            if (e.key !== "Escape" || !open) return;
            const current = menus.find((m) => m.name === open);
            set(null);
            current.btn.focus();
        });
    };

    const mountSteps = (root) => {
        const tabs = $$(".step", root);
        const panels = $$(".panel", root);
        let active = 0;

        const show = (i) => {
            active = i;
            tabs.forEach((tab, j) => {
                const on = j === i;
                tab.classList.toggle("is-active", on);
                tab.setAttribute("aria-selected", String(on));
                tab.tabIndex = on ? 0 : -1;
            });
            panels.forEach((panel, j) => {
                const on = j === i;
                panel.classList.toggle("is-active", on);
                panel.inert = !on;
            });
        };
        // Autoplay is only an invitation; the first deliberate move ends it.
        const takeOver = (i) => {
            root.classList.remove("is-auto");
            show(i);
        };

        root.addEventListener("click", (e) => {
            const tab = e.target.closest(".step");
            if (tab) return takeOver(tabs.indexOf(tab));
            const go = e.target.closest("[data-step-go]");
            if (!go) return;
            takeOver(Number(go.dataset.stepGo));
            tabs[active].focus({preventScroll: true});
        });
        $(".steps-tabs", root).addEventListener("keydown", (e) => {
            const dir = {ArrowRight: 1, ArrowLeft: -1}[e.key];
            if (!dir) return;
            e.preventDefault();
            takeOver((active + dir + tabs.length) % tabs.length);
            tabs[active].focus();
        });
        root.addEventListener("animationend", (e) => {
            if (e.animationName === "mp-step-fill" && root.classList.contains("is-auto")) show((active + 1) % tabs.length);
        });

        // Panels only share one height on wide screens; elsewhere autoplay would shift the page.
        if (!reduceMotion && matchMedia("(min-width: 981px)").matches) {
            root.classList.add("is-auto");
            new IntersectionObserver(([entry]) => root.classList.toggle("is-playing", entry.isIntersecting), {threshold: 0.35}).observe(root);
        }
        show(0);
    };

    const mountPalette = (dialog) => {
        const input = $("[data-palette-input]", dialog);
        const list = $("[data-palette-list]", dialog);
        const index = paletteIndex();
        let results = index;
        let active = 0;

        const paint = () => {
            list.innerHTML = renderPalette(results, active);
            input.setAttribute("aria-activedescendant", results.length ? `palette-opt-${active}` : "");
            $(`#palette-opt-${active}`, list)?.scrollIntoView({block: "nearest"});
        };
        const open = () => {
            if (dialog.open) return;
            input.value = "";
            results = index;
            active = 0;
            dialog.showModal();
            paint();
            list.scrollTop = 0;
            input.focus();
        };
        const move = (dir) => {
            if (!results.length) return;
            active = (active + dir + results.length) % results.length;
            paint();
        };

        input.addEventListener("input", () => {
            results = searchIndex(index, input.value);
            active = 0;
            paint();
        });
        input.addEventListener("keydown", (e) => {
            if (e.key === "ArrowDown" || e.key === "ArrowUp") {
                e.preventDefault();
                move(e.key === "ArrowDown" ? 1 : -1);
            }
            if (e.key === "Enter") {
                e.preventDefault();
                $(`[data-palette-opt="${active}"]`, list)?.click();
            }
        });
        list.addEventListener("pointermove", (e) => {
            const opt = e.target.closest("[data-palette-opt]");
            if (!opt || Number(opt.dataset.paletteOpt) === active) return;
            active = Number(opt.dataset.paletteOpt);
            $$('[role="option"]', list).forEach((li, i) => li.setAttribute("aria-selected", String(i === active)));
        });
        dialog.addEventListener("click", (e) => {
            // Following a result or clicking the backdrop both close the palette.
            if (e.target === dialog || e.target.closest("[data-palette-opt]")) dialog.close();
        });

        $$("[data-open-palette]").forEach((btn) => btn.addEventListener("click", open));
        document.addEventListener("keydown", (e) => {
            const typing = /^(INPUT|TEXTAREA|SELECT)$/.test(document.activeElement?.tagName || "");
            const combo = (e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k";
            if (!combo && !(e.key === "/" && !typing)) return;
            e.preventDefault();
            open();
        });
    };

    const mountVideo = (dialog) => {
        $$("[data-open-video]").forEach((btn) => btn.addEventListener("click", () => dialog.showModal()));
        dialog.addEventListener("click", (e) => {
            if (e.target === dialog || e.target.closest("[data-close-video]")) dialog.close();
        });
    };

    // Counts each capability's figures up the first time its row scrolls into view.
    const mountCounters = (root) => {
        if (reduceMotion) return;
        const run = (el) => {
            const [i, j] = el.dataset.count.split(":").map(Number);
            const stat = D.capabilities[i].stats[j];
            const to = statValue(stat);
            const t0 = performance.now();
            const step = (now) => {
                const t = clamp((now - t0) / 1300, 0, 1);
                el.textContent = fmtStat(stat, t < 1 ? to * easeOut(t) : to);
                if (t < 1) requestAnimationFrame(step);
            };
            requestAnimationFrame(step);
        };
        const io = new IntersectionObserver((entries) => entries.forEach((entry) => {
            if (!entry.isIntersecting) return;
            io.unobserve(entry.target);
            $$("[data-count]", entry.target).forEach(run);
        }), {threshold: 0.3});
        $$(".cap", root).forEach((cap) => io.observe(cap));
    };

    const mountReveal = () => {
        const els = $$("[data-reveal]");
        if (reduceMotion) return els.forEach((el) => el.classList.add("is-in"));
        const io = new IntersectionObserver((entries) => entries.forEach((entry) => {
            if (!entry.isIntersecting) return;
            io.unobserve(entry.target);
            entry.target.classList.add("is-in");
        }), {rootMargin: "0px 0px -8% 0px", threshold: 0.08});
        els.forEach((el) => io.observe(el));
    };

    // ---------- boot ----------
    $("[data-menu-solutions]").innerHTML = renderSolutionsMenu();
    $("[data-menu-products]").innerHTML = renderProductsMenu();
    $("[data-steps-tabs]").innerHTML = renderStepTabs();
    $("[data-steps-stage]").innerHTML = renderStepPanels();
    $("[data-voices]").innerHTML = renderVoices();
    $("[data-solutions]").innerHTML = renderSolutions();
    $("[data-products]").innerHTML = renderProducts();
    $("[data-caps]").innerHTML = renderCaps();
    $("[data-news]").innerHTML = renderNews();
    $('[data-foot="products"]').innerHTML = renderLinks(D.products.map((p) => ({label: p.short, href: p.href})));
    $('[data-foot="solutions"]').innerHTML = renderLinks(D.footer.solutions);
    $('[data-foot="company"]').innerHTML = renderLinks(D.footer.company);
    $('[data-foot="legal"]').innerHTML = renderLinks(D.footer.legal);

    const hero = $("#top");
    mountStream(hero, mountSeam(hero));
    mountSeam($("#contact"));
    mountBar($("[data-bar]"));
    mountMenus($("[data-bar]"));
    mountSteps($("[data-steps]"));
    mountPalette($("[data-palette]"));
    mountVideo($("[data-video]"));
    mountCounters($("[data-caps]"));
    document.body.classList.add("has-js");
    mountReveal();
})();
