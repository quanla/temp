// Pure render functions: state in, HTML string out. No DOM access, no writes.
window.ReviveViews = (() => {
    const D = window.REVIVE;
    const P = window.RevivePlanner;

    const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({"&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;"}[c]));
    const money = (n) => `$${Math.round(n).toLocaleString("en-US")}`;
    const fmtDay = (d) => d.toLocaleDateString("en-US", {month: "short", day: "numeric"});
    const initials = (name) => name.split(" ").map((part) => part[0]).join("").slice(0, 2);

    const ICONS = {
        arrow: '<path d="M5 12h14M13 6l6 6-6 6"/>',
        check: '<path d="M5 12.5l4.5 4.5L19 7.5"/>',
        plus: '<path d="M12 5v14M5 12h14"/>',
        tv: '<rect x="3" y="7" width="18" height="12" rx="2"/><path d="M8 22h8M9 3l3 4 3-4"/>',
        screen: '<rect x="3" y="4" width="18" height="13" rx="2"/><path d="M8 21h8M12 17v4"/>',
        audio: '<path d="M4 10v4M8 7v10M12 4v16M16 8v8M20 10.5v3"/>',
        target: '<circle cx="12" cy="12" r="8"/><circle cx="12" cy="12" r="3"/><path d="M12 2v3M12 19v3M2 12h3M19 12h3"/>',
        spark: '<path d="M11 3l1.9 5.1L18 10l-5.1 1.9L11 17l-1.9-5.1L4 10l5.100-1.900zM18.500 15l.9 2.100 2.100.9-2.100.9-.9 2.100-.9-2.100-2.100-.9 2.100-.9z"/>',
        briefcase: '<rect x="3" y="7" width="18" height="12" rx="2"/><path d="M9 7V5.500A1.500 1.500 0 0 1 10.500 4h3A1.500 1.500 0 0 1 15 5.500V7M3 12.500h18"/>',
        broadcast: '<circle cx="12" cy="12" r="2"/><path d="M7.800 16.200a6 6 0 0 1 0-8.400M16.200 7.800a6 6 0 0 1 0 8.400M5 19a10 10 0 0 1 0-14M19 5a10 10 0 0 1 0 14"/>',
        layers: '<path d="M12 3l9 5-9 5-9-5zM3 13l9 5 9-5M3 17.500l9 5 9-5"/>',
        chart: '<path d="M5 20V11M11 20V4M17 20v-7M2 20h20"/>',
    };
    const icon = (name) => `<svg class="icon" viewBox="0 0 24 24" aria-hidden="true">${ICONS[name]}</svg>`;

    const head = ({eyebrow, title, lede}) => `
        <div class="section-head">
            <p class="eyebrow">${esc(eyebrow)}</p>
            <h2>${title}</h2>
            ${lede ? `<p class="lede">${esc(lede)}</p>` : ""}
        </div>`;

    const statList = (items, className) => `
        <dl class="${className}">
            ${items.map((item) => `<div><dt>${esc(item.label)}</dt><dd>${esc(item.value)}</dd></div>`).join("")}
        </dl>`;

    // ---------- hero planner ----------
    const presets = (brief) => {
        const active = P.presetFor(brief);
        return P.PRESETS.map((preset) => `
            <button type="button" class="chip" data-action="preset" data-id="${preset.id}" aria-pressed="${active === preset}">${esc(preset.label)}</button>`).join("");
    };

    const plan = (p) => `
        <div class="plan-meta">
            <div class="plan-cell"><span class="k">Market</span><b>${esc(p.market)}</b><span class="s">DMA, local reach</span></div>
            <div class="plan-cell"><span class="k">Flight</span><b>${fmtDay(p.flight.start)} – ${fmtDay(p.flight.end)}</b><span class="s">${p.flight.weeks} weeks</span></div>
            <div class="plan-cell"><span class="k">Budget</span><b>${money(p.budget)}</b><span class="s">Itemized below</span></div>
        </div>
        <div class="plan-block">
            <p class="k">Audiences <span>LLM-matched from thousands of DSP options</span></p>
            <ul class="aud-list">
                ${p.audiences.map((a) => `<li><span>${esc(a.label)}</span><i style="--w:${a.score}%"></i><b>${a.score}</b></li>`).join("")}
            </ul>
        </div>
        <div class="plan-block">
            <p class="k">Channel mix <span>adds up to ${money(p.budget)}</span></p>
            <div class="mix-bar">${p.mix.map((m) => `<i class="ch-${m.channel}" style="--w:${m.share}"></i>`).join("")}</div>
            <ul class="mix-legend">
                ${p.mix.map((m) => `<li class="ch-${m.channel}"><span>${esc(D.channels[m.channel].label)}</span><b>${money(m.amount)}</b></li>`).join("")}
            </ul>
        </div>
        <div class="plan-foot">
            <span class="s">Illustrative plan built from sample data.</span>
            <button type="button" class="btn btn-launch" data-action="launch">Launch campaign ${icon("arrow")}</button>
        </div>`;

    // ---------- problem art ----------
    const art = (body) => `<svg viewBox="0 0 220 124" aria-hidden="true">${body}</svg>`;

    const ART = {
        inventory: () => {
            const cells = [];
            for (let r = 0; r < 3; r++) {
                for (let c = 0; c < 4; c++) {
                    const x = 6 + c * 53;
                    const y = 6 + r * 39;
                    const mine = r === 2 && c === 3;
                    cells.push(`<rect class="${r === 0 ? "hot" : mine ? "mine" : "dim"}" x="${x}" y="${y}" width="47" height="33" rx="8"/>`);
                    if (r === 0) cells.push(`<path class="glyph" d="M${x + 17.5} ${y + 16}h12v9h-12zM${x + 20} ${y + 16}v-3.500a3.500 3.500 0 0 1 7 0v3.500"/>`);
                }
            }
            return art(`${cells.join("")}<circle class="dot" cx="188.5" cy="100.5" r="4"/>`);
        },
        manual: () => art(`
            <rect class="dim" x="6" y="6" width="120" height="74" rx="9"/><path class="rule" d="M6 24h120"/>
            <rect class="dim" x="50" y="25" width="120" height="74" rx="9"/><path class="rule" d="M50 43h120"/>
            <rect class="front" x="94" y="44" width="120" height="74" rx="9"/><path class="rule" d="M94 62h120"/>
            <path class="bar" d="M108 77h52M108 90h78M108 103h40"/>
            <circle class="hot" cx="192" cy="82" r="12"/><path class="glyph" d="M192 75v7l4.500 3"/>`),
        budget: () => {
            const heights = [20, 30, 42, 56, 72, 90, 106];
            const LIMIT = 58;
            const BASE = 118;
            const bars = heights.map((h, i) => {
                const x = 12 + i * 29;
                const top = BASE - h;
                const over = Math.max(0, LIMIT - top);
                return `<rect class="dim" x="${x}" y="${Math.max(top, LIMIT)}" width="20" height="${h - over}" rx="4"/>`
                    + (over ? `<rect class="hot" x="${x}" y="${top}" width="20" height="${over - 4}" rx="4"/>` : "");
            }).join("");
            return art(`${bars}<path class="limit" d="M4 ${LIMIT - 2}h212"/><text class="tag" x="6" y="${LIMIT - 10}">BUDGET</text>`);
        },
        price: () => {
            const teeth = Array.from({length: 7}, () => "l-10 8-10-8").join("");
            const rows = [26, 44, 62].map((y, i) => `<path class="bar" d="M56 ${y}h${[46, 34, 54][i]}"/><rect class="hot" x="130" y="${y - 6}" width="${[34, 28, 34][i]}" height="12" rx="3"/>`).join("");
            return art(`
                <path class="front" d="M40 5h140v99${teeth}z"/>
                ${rows}
                <path class="rule" d="M56 78h108"/>
                <text class="tag" x="56" y="96">TOTAL</text><text class="tag tag-hot" x="164" y="97" text-anchor="end">$ ? ? ?</text>`);
        },
    };

    // ---------- solution step visuals ----------
    const MEASURE_BARS = [30, 44, 38, 56, 50, 70, 64, 88];
    const STEP_VIZ = {
        plan: () => `
            <div class="viz viz-plan" aria-hidden="true">
                <div class="viz-prompt">${icon("spark")}<i></i></div>
                <div class="viz-chips"><span>In-market</span><span>Lifestyle</span><span>Local</span></div>
            </div>`,
        activate: () => `
            <div class="viz viz-activate" aria-hidden="true">
                ${Object.entries(D.channels).map(([id, ch]) => `<span class="ch-${id}">${icon(ch.icon)}<b>${esc(ch.label)}</b><i></i></span>`).join("")}
            </div>`,
        measure: () => `
            <div class="viz viz-measure" aria-hidden="true">
                ${MEASURE_BARS.map((h, i) => `<i style="--h:${h}%;--i:${i}"></i>`).join("")}
            </div>`,
    };

    // ---------- "why choose us" stage visuals ----------
    const REPORT_LINES = [
        {channel: "tv", spent: 7400, planned: 11250},
        {channel: "digital", spent: 5900, planned: 8750},
        {channel: "audio", spent: 3000, planned: 5000},
    ];
    const reportTotals = (lines) => {
        const spent = lines.reduce((sum, line) => sum + line.spent, 0);
        const planned = lines.reduce((sum, line) => sum + line.planned, 0);
        return {spent, planned, pct: Math.round((spent / planned) * 100)};
    };

    const HUB_NODES = [
        {channel: "digital", label: "Digital", y: 40},
        {channel: "tv", label: "Streaming & CTV", y: 110},
        {channel: "tv", label: "TV", y: 180},
        {channel: "audio", label: "Audio & radio", y: 250},
    ];

    const FX = {
        llm: () => `
            <div class="fx fx-llm" aria-hidden="true">
                <div class="fx-query">${icon("spark")}<span>families planning a kitchen remodel near Austin</span></div>
                <div class="fx-funnel"><span>Thousands of DSP audience options</span>${icon("arrow")}<b>Best matches</b></div>
                <ul class="fx-matches">
                    ${[["In-market · Kitchen remodeling", 97], ["Lifestyle · Home improvement", 91], ["In-market · Major appliances", 84], ["Households with children", 76]]
                        .map(([label, score]) => `<li><span>${label}</span><i style="--w:${score}%"></i><b>${score}</b></li>`).join("")}
                </ul>
            </div>`,
        channels: () => `
            <div class="fx fx-hub" aria-hidden="true">
                <svg viewBox="0 0 520 290">
                    ${HUB_NODES.map((n) => `<path class="wire ch-${n.channel}" d="M150 145C230 145 210 ${n.y} 288 ${n.y}"/>`).join("")}
                    <rect class="hub" x="40" y="92" width="110" height="106" rx="26"/>
                    <text class="hub-mark" x="95" y="150" text-anchor="middle">r</text>
                    <text class="hub-note" x="95" y="176" text-anchor="middle">ONE LAUNCH</text>
                    ${HUB_NODES.map((n) => `
                        <g class="node ch-${n.channel}">
                            <rect x="288" y="${n.y - 24}" width="224" height="48" rx="14"/>
                            <circle cx="310" cy="${n.y}" r="6"/>
                            <text class="node-name" x="326" y="${n.y + 5}">${n.label}</text>
                            <text class="node-live" x="498" y="${n.y + 4}" text-anchor="end">LIVE</text>
                        </g>`).join("")}
                </svg>
            </div>`,
        data: () => `
            <div class="fx fx-data" aria-hidden="true">
                <div class="fx-sources">
                    <div><b>First-party data</b><span>CRM</span><span>Site visits</span><span>Sales</span></div>
                    <div><b>Third-party data</b><span>Audience segments</span><span>Shopping signals</span></div>
                </div>
                <div class="fx-merge">${icon("arrow")}</div>
                <div class="fx-out">
                    <b>Unified insights</b>
                    <ul>
                        ${[["Audience selection", 88], ["Targeting", 80], ["Spend efficiency", 72]].map(([label, w]) => `<li><span>${label}</span><i style="--w:${w}%"></i></li>`).join("")}
                    </ul>
                </div>
            </div>`,
        report: () => {
            const totals = reportTotals(REPORT_LINES);
            return `
            <div class="fx fx-report" aria-hidden="true">
                <div class="fx-total">
                    <span class="k">Spend to date</span>
                    <b>${money(totals.spent)}</b>
                    <span class="s">of ${money(totals.planned)} budget · ${totals.pct}%</span>
                    <div class="meter"><i style="--w:${totals.pct}%"></i></div>
                </div>
                <ul class="fx-lines">
                    ${REPORT_LINES.map((line) => `
                        <li class="ch-${line.channel}">
                            <span>${esc(D.channels[line.channel].label)}</span>
                            <i style="--w:${Math.round((line.spent / line.planned) * 100)}%"></i>
                            <b>${money(line.spent)}</b>
                        </li>`).join("")}
                </ul>
                <p class="fx-sum">= ${money(totals.spent)} · every line adds up</p>
            </div>`;
        },
    };

    const features = (activeIndex) => {
        const active = D.home.features[activeIndex];
        return `
        <div class="why-tabs" role="tablist" aria-label="Platform strengths" aria-orientation="vertical">
            ${D.home.features.map((f, i) => `
                <button type="button" class="why-tab" role="tab" id="why-tab-${f.id}" aria-selected="${i === activeIndex}" aria-controls="why-stage" tabindex="${i === activeIndex ? 0 : -1}" data-action="feature" data-i="${i}" data-key="feature-${i}">
                    <span class="why-icon">${icon(f.icon)}</span>
                    <span class="why-title">${esc(f.title)}</span>
                    <span class="why-sub">${esc(f.sub)}</span>
                </button>`).join("")}
        </div>
        <div class="why-stage" id="why-stage" role="tabpanel" aria-labelledby="why-tab-${active.id}">
            ${FX[active.id]()}
            <ul class="why-points">
                ${active.points.map((point) => `<li>${icon("check")}<span>${esc(point)}</span></li>`).join("")}
            </ul>
        </div>`;
    };

    const voices = (activeIndex) => {
        const v = D.home.voices[activeIndex];
        return `
        <div class="voices-main">
            <p class="eyebrow">Testimonials</p>
            <h2>What our customers say</h2>
            <figure class="voice" id="voice-panel" role="tabpanel">
                ${v.pull ? `<blockquote>“${esc(v.pull)}”</blockquote>` : ""}
                <p class="voice-text">${esc(v.text)}</p>
                <figcaption>
                    <span class="avatar">${esc(initials(v.name))}</span>
                    <span><b>${esc(v.name)}</b><em>${esc(v.role)} · ${esc(v.company)}</em></span>
                </figcaption>
            </figure>
            <p class="voice-note">Testimonials are summarized for this mockup. Drop in the customers’ own words for launch.</p>
        </div>
        <div class="voice-tabs" role="tablist" aria-label="Customer results">
            ${D.home.voices.map((item, i) => `
                <button type="button" class="voice-tab" role="tab" aria-selected="${i === activeIndex}" aria-controls="voice-panel" tabindex="${i === activeIndex ? 0 : -1}" data-action="voice" data-i="${i}" data-key="voice-${i}">
                    <b>${esc(item.stat)}</b>
                    <span>${esc(item.statLabel)}</span>
                    <em>${esc(item.company)}</em>
                </button>`).join("")}
        </div>`;
    };

    // ---------- shared page pieces ----------
    const pageHero = ({eyebrow, title, lede}) => `
        <section class="page-hero">
            <div class="wrap">
                <p class="eyebrow">${esc(eyebrow)}</p>
                <h1>${title}</h1>
                ${lede ? `<p class="lede">${esc(lede)}</p>` : ""}
            </div>
        </section>`;

    const closing = ({title, text, cta = "Book a demo"}) => `
        <section class="closing">
            <div class="wrap">
                <div class="closing-panel">
                    <h2>${title}</h2>
                    ${text ? `<p>${esc(text)}</p>` : ""}
                    <div class="closing-actions">
                        <button type="button" class="btn btn-launch" data-action="open-drawer" data-mode="demo">${esc(cta)} ${icon("arrow")}</button>
                        <button type="button" class="btn btn-on-dark" data-action="open-drawer" data-mode="contact">Contact us</button>
                    </div>
                    <p class="closing-tag">Where empathy meets expertise</p>
                </div>
            </div>
        </section>`;

    // ---------- home ----------
    const home = (state) => `
        <section class="hero">
            <div class="wrap hero-grid">
                <div class="hero-copy">
                    <p class="pill"><i></i>AI-assisted</p>
                    <h1>Ad enablement software for <em>smarter <span class="wave">advertising</span></em></h1>
                    <p class="hero-lede">One platform to <strong>plan, launch, and optimize ads</strong> across every channel.</p>
                    <div class="hero-cta">
                        <button type="button" class="btn btn-primary" data-action="open-drawer" data-mode="demo">Book a demo ${icon("arrow")}</button>
                        <button type="button" class="btn btn-ghost" data-action="scroll-to" data-target="solution">See how it works</button>
                    </div>
                    <ul class="hero-channels" aria-label="Channels">
                        ${Object.entries(D.channels).map(([id, ch]) => `<li class="ch-${id}">${icon(ch.icon)}${esc(ch.label)}</li>`).join("")}
                    </ul>
                </div>
                <div class="planner" data-planner>
                    <form class="planner-brief" data-form="brief">
                        <div class="planner-top">
                            <label for="brief"><i></i>Try it: describe a campaign</label>
                            <span class="tag">Sample data</span>
                        </div>
                        <div class="brief-field">
                            <textarea id="brief" name="brief" rows="2" maxlength="140" placeholder="e.g. Fall service special for drivers near Chicago, $40k">${esc(state.brief)}</textarea>
                            <button type="submit" class="brief-go" aria-label="Build plan">${icon("arrow")}</button>
                        </div>
                        <div class="preset-row" data-slot="presets">${presets(state.brief)}</div>
                    </form>
                    <div class="planner-plan" data-slot="plan" aria-live="polite">${plan(P.buildPlan(state.brief))}</div>
                </div>
            </div>
            <div class="wrap">${statList(D.home.stats, "stat-strip")}</div>
        </section>

        <section class="problem" id="problem">
            <div class="wrap">
                <div class="problem-panel">
                    ${head({eyebrow: "The problem we solve", title: "Traditional ad buying limits local reach and efficiency"})}
                    <ul class="problem-grid">
                        ${D.home.problems.map((p) => `
                            <li>
                                <div class="problem-art">${ART[p.art]()}</div>
                                <h3>${esc(p.title)}</h3>
                                <p>${esc(p.text)}</p>
                            </li>`).join("")}
                    </ul>
                </div>
            </div>
        </section>

        <section class="solution" id="solution">
            <div class="wrap">
                ${head({eyebrow: "Our solution", title: "A powerful AI-assisted ad enablement platform"})}
                <ol class="steps">
                    ${D.home.steps.map((s, i) => `
                        <li class="step">
                            ${STEP_VIZ[s.id]()}
                            <span class="step-n">0${i + 1}</span>
                            <h3>${esc(s.name)}</h3>
                            <p>${esc(s.text)}</p>
                        </li>`).join("")}
                </ol>
            </div>
        </section>

        <section class="who" id="who">
            <div class="wrap who-grid">
                ${head({eyebrow: "Who we help", title: "Designed for advertisers, agencies, and media companies"})}
                <ul class="persona-list">
                    ${D.home.personas.map((p) => `
                        <li>
                            <button type="button" class="persona" data-action="open-drawer" data-mode="demo">
                                <span class="persona-icon">${icon(p.icon)}</span>
                                <span class="persona-name">${esc(p.name)}</span>
                                <span class="persona-text">${esc(p.text)}</span>
                                <span class="persona-go">${icon("arrow")}</span>
                            </button>
                        </li>`).join("")}
                </ul>
            </div>
        </section>

        <section class="why" id="why">
            <div class="wrap">
                ${head({eyebrow: "Why choose us", title: "Engineered to scale local advertising with precision"})}
                <div class="why-grid" data-slot="features">${features(state.feature)}</div>
            </div>
        </section>

        <section class="voices" id="voices">
            <div class="wrap">
                <div class="voices-panel" data-slot="voices">${voices(state.voice)}</div>
            </div>
        </section>

        <section class="start" id="start">
            <div class="wrap start-grid">
                <h2>Get started with <em>smarter <span class="wave">advertising</span></em></h2>
                <div class="start-card">
                    <p class="eyebrow">Book a 20-minute demo</p>
                    <p class="start-lead">In the demo, you’ll learn how we:</p>
                    <ul class="check-list">
                        ${D.home.demoPoints.map((point) => `<li>${icon("check")}<span>${esc(point)}</span></li>`).join("")}
                    </ul>
                    <div class="start-actions">
                        <button type="button" class="btn btn-primary" data-action="open-drawer" data-mode="demo">Book a demo ${icon("arrow")}</button>
                        <button type="button" class="btn btn-ghost" data-action="open-drawer" data-mode="contact">Contact us</button>
                    </div>
                </div>
            </div>
        </section>`;

    // ---------- the revive difference ----------
    const difference = () => {
        const d = D.difference;
        return `
        ${pageHero({eyebrow: "The Revive Difference", title: `Because being different is what <em>sets us <span class="wave">apart</span></em>`})}

        <section class="pillars">
            <div class="wrap">
                ${head({eyebrow: "Transparency always", title: "A new standard for integrity in partnerships"})}
                <ul class="pillar-grid">
                    ${d.pillars.map((p) => `<li><h3>${esc(p.name)}</h3><p>${esc(p.text)}</p></li>`).join("")}
                </ul>
            </div>
        </section>

        <section class="numbers">
            <div class="wrap">
                <div class="numbers-panel">
                    <p class="eyebrow">The Revive Difference in numbers</p>
                    ${statList(d.numbers, "number-grid")}
                </div>
            </div>
        </section>

        <section class="prose-split">
            <div class="wrap prose-grid">
                <h2>Culture is everything</h2>
                <div>
                    <p>${esc(d.culture)}</p>
                    <a class="text-link" href="#/story">Learn more about us ${icon("arrow")}</a>
                </div>
            </div>
        </section>

        <section class="partner">
            <div class="wrap">
                ${head({eyebrow: "Amazon Ads Advanced Partner", title: "A powerful partnership", lede: d.partnershipIntro})}
                <ul class="card-grid">
                    ${d.partnership.map((p) => `<li class="info-card"><span class="info-icon">${icon(p.icon)}</span><h3>${esc(p.name)}</h3><p>${esc(p.text)}</p></li>`).join("")}
                </ul>
            </div>
        </section>

        <section class="prose-split is-tinted">
            <div class="wrap prose-grid">
                <h2>A vision within reach</h2>
                <div>
                    <p>${esc(d.vision)}</p>
                    <h3>How we will get there</h3>
                    <p>${esc(d.approach)}</p>
                </div>
            </div>
        </section>

        <section class="faq">
            <div class="wrap faq-grid">
                ${head({eyebrow: "Is this you?", title: "Because choosing different is what will set you apart"})}
                <div class="faq-list">
                    ${d.questions.map((item, i) => `
                        <details${i === 0 ? " open" : ""}>
                            <summary><span>${esc(item.q)}</span>${icon("plus")}</summary>
                            <p>${esc(item.a)}</p>
                        </details>`).join("")}
                </div>
            </div>
        </section>

        ${closing({title: "Let’s be different, together", cta: "Start the conversation"})}`;
    };

    // ---------- services ----------
    const serviceExplorer = (activeId) => {
        const s = D.services.find((item) => item.id === activeId) || D.services[0];
        const cards = (items) => `<ul class="svc-cards">${items.map((f) => `<li><h4>${esc(f.name)}</h4><p>${esc(f.text)}</p></li>`).join("")}</ul>`;
        return `
        <nav class="svc-list" aria-label="Services">
            ${D.services.map((item) => `
                <a href="#/services/${item.id}" data-key="svc-${item.id}"${item.id === s.id ? ' aria-current="true"' : ""}>
                    <span>${esc(item.name)}</span><em>${esc(item.kind)}</em>
                </a>`).join("")}
        </nav>
        <article class="svc-detail">
            <p class="eyebrow">${esc(s.name)} · ${esc(s.kind)}</p>
            <h2>${esc(s.headline)}</h2>
            <p class="lede">${esc(s.summary)}</p>
            ${s.about ? `<p class="svc-about">${esc(s.about)}</p>` : ""}
            ${s.stats ? statList(s.stats, "svc-stats") : ""}
            <h3>Key features</h3>
            ${cards(s.features)}
            ${s.extra ? `<h3>${esc(s.extraTitle)}</h3>${cards(s.extra)}` : ""}
            ${s.how ? `<div class="svc-how"><h3>How it works</h3><p>${esc(s.how)}</p></div>` : ""}
            <button type="button" class="btn btn-primary" data-action="open-drawer" data-mode="demo">Book a meeting ${icon("arrow")}</button>
        </article>`;
    };

    const services = (state) => `
        ${pageHero({
            eyebrow: "Our services",
            title: `Full ad support across the <em><span class="wave">Amazon Ads</span></em> ecosystem`,
            lede: "Revive is an Advanced Amazon Ads Partner. Pick a channel to see what it does and how we run it.",
        })}
        <section class="svc">
            <div class="wrap svc-grid" data-slot="service">${serviceExplorer(state.route.param)}</div>
        </section>
        ${closing({title: "Ready for a brand Revive-AI?", text: "Everyone has their own strengths, needs, and vision for their business. We help you translate that into growth."})}`;

    // ---------- case studies ----------
    const caseList = (activeTag) => {
        const count = (tag) => D.cases.filter((c) => c.tags.includes(tag)).length;
        const shown = activeTag === "all" ? D.cases : D.cases.filter((c) => c.tags.includes(activeTag));
        const chip = (tag, label, n) => `
            <button type="button" class="chip" data-action="case-tag" data-tag="${esc(tag)}" data-key="tag-${esc(tag)}" aria-pressed="${tag === activeTag}">${esc(label)}<i>${n}</i></button>`;
        return `
        <div class="chip-row" role="group" aria-label="Filter by product">
            ${chip("all", "All case studies", D.cases.length)}
            ${D.caseTags.map((tag) => chip(tag, tag, count(tag))).join("")}
        </div>
        ${shown.length === 0 ? `
            <div class="empty">
                <h3>No ${esc(activeTag)} case study in this mockup yet</h3>
                <p>The live site has more stories in this category. Want the details for your industry?</p>
                <button type="button" class="btn btn-primary" data-action="open-drawer" data-mode="contact">Ask us about ${esc(activeTag)} ${icon("arrow")}</button>
            </div>` : `
            <ul class="case-list">
                ${shown.map((c) => `
                    <li class="case">
                        <div class="case-main">
                            <p class="case-meta"><b>${esc(c.industry)}</b><span>${esc(c.flight)}</span>${c.tags.map((t) => `<span class="tag">${esc(t)}</span>`).join("")}</p>
                            <h3>${esc(c.title)}</h3>
                            <p>${esc(c.challenge)}</p>
                            <details>
                                <summary><span>Pain points, approach, and outcome</span>${icon("plus")}</summary>
                                <div class="case-more">
                                    <div><h4>Pain points</h4><ul>${c.pains.map((p) => `<li>${esc(p)}</li>`).join("")}</ul></div>
                                    <div><h4>The approach</h4><p>${esc(c.approach)}</p></div>
                                    <div><h4>The outcome</h4><p>${esc(c.outcome)}</p></div>
                                </div>
                            </details>
                        </div>
                        <dl class="case-results">
                            ${c.results.map((r) => `<div${r.lead ? ' class="is-lead"' : ""}><dt>${esc(r.label)}</dt><dd>${esc(r.value)}</dd></div>`).join("")}
                        </dl>
                    </li>`).join("")}
            </ul>`}`;
    };

    const cases = (state) => `
        ${pageHero({eyebrow: "Case studies", title: `See how Revive helps organizations and brands <em>meet their <span class="wave">business goals</span></em>`})}
        <section class="cases">
            <div class="wrap" data-slot="cases">${caseList(state.caseTag)}</div>
        </section>
        ${closing({title: "Ready for a brand Revive-AI?", text: "Everyone has their own strengths, needs, and vision for their business. We help you translate that into growth."})}`;

    // ---------- our story ----------
    const team = (activeDept) => {
        const s = D.story;
        const members = s.team.filter((m) => m.dept === activeDept);
        return `
        <div class="chip-row" role="group" aria-label="Department">
            ${s.departments.map((dept) => `<button type="button" class="chip" data-action="dept" data-dept="${esc(dept)}" data-key="dept-${esc(dept)}" aria-pressed="${dept === activeDept}">${esc(dept)}</button>`).join("")}
        </div>
        ${members.length === 0 ? `<p class="empty-line">The ${esc(activeDept)} roster isn’t loaded in this mockup.</p>` : `
            <ul class="team-grid">
                ${members.map((m) => `<li><span class="avatar">${esc(initials(m.name))}</span><b>${esc(m.name)}</b><em>${esc(m.role)}</em></li>`).join("")}
            </ul>`}`;
    };

    const story = (state) => {
        const s = D.story;
        return `
        ${pageHero({
            eyebrow: "Our story",
            title: `Committed to doing things <em>the <span class="wave">right way</span></em>`,
            lede: "Every day, all day, to the point that it comes without thought.",
        })}

        <section class="manifesto">
            <div class="wrap manifesto-grid">
                <div>
                    <p class="eyebrow">Why we exist</p>
                    <h2>Revive is a business founded on common sense</h2>
                    <p>${esc(s.why)}</p>
                </div>
                <div class="mission">
                    <p class="eyebrow">Our mission</p>
                    <p>${esc(s.mission)}</p>
                </div>
            </div>
        </section>

        <section class="numbers">
            <div class="wrap">
                <div class="numbers-panel">
                    <p class="eyebrow">Measuring what matters</p>
                    ${statList(s.numbers, "number-grid is-four")}
                </div>
            </div>
        </section>

        <section class="history">
            <div class="wrap history-head">
                ${head({eyebrow: "The Revive history", title: "From a Friday leap to the Inc. 5000"})}
                <div class="rail-nav">
                    <button type="button" class="icon-btn is-back" data-action="rail" data-dir="-1" aria-label="Earlier">${icon("arrow")}</button>
                    <button type="button" class="icon-btn" data-action="rail" data-dir="1" aria-label="Later">${icon("arrow")}</button>
                </div>
            </div>
            <div class="wrap">
                <div class="year-scale" data-rail-scale aria-hidden="true">
                    ${s.years.map((y) => `<span>${y}</span>`).join("")}
                    <i></i>
                </div>
            </div>
            <ol class="rail" data-rail tabindex="0" aria-label="Company history, 2019 to 2023">
                ${s.history.map((h) => `<li><span class="rail-date">${esc(h.date)}</span><p>${esc(h.text)}</p></li>`).join("")}
            </ol>
        </section>

        <section class="team">
            <div class="wrap">
                ${head({eyebrow: "Our team", title: "Only as strong as our people", lede: s.teamIntro})}
                <div data-slot="team">${team(state.dept)}</div>
            </div>
        </section>

        <section class="brags">
            <div class="wrap">
                <p class="eyebrow">Our humble brag gallery</p>
                <ul class="brag-list">
                    ${s.brags.map((b) => `<li>${esc(b)}</li>`).join("")}
                </ul>
            </div>
        </section>

        ${closing({title: "Ready for a brand Revive-AI?", text: "Everyone has their own strengths, needs, and vision for their business. We help you translate that into growth."})}`;
    };

    return {home, difference, services, cases, story, plan, presets, features, voices, serviceExplorer, caseList, team};
})();
