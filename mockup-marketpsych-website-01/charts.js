// Pure SVG builders for the MarketPsych mockup. Each returns a markup string;
// colours and strokes are set in style.css. All series are illustrative.
window.MPCharts = (() => {
    // Small seeded PRNG so every chart draws the same on each load.
    const rng = (seed) => () => {
        seed = (seed + 0x6D2B79F5) | 0;
        let t = Math.imul(seed ^ (seed >>> 15), 1 | seed);
        t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
        return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
    };

    const walk = (seed, n, drift = 0, vol = 1) => {
        const next = rng(seed);
        const out = [];
        let v = 0;
        for (let i = 0; i < n; i++) {
            v += (next() - 0.5) * vol + drift;
            out.push(v);
        }
        return out;
    };

    const toPoints = (values, w, h, pad = 3) => {
        const min = Math.min(...values);
        const span = Math.max(...values) - min || 1;
        return values.map((v, i) => [
            pad + (i / (values.length - 1)) * (w - pad * 2),
            h - pad - ((v - min) / span) * (h - pad * 2),
        ]);
    };

    const toPath = (values, w, h, pad) => toPoints(values, w, h, pad)
        .map(([x, y], i) => `${i ? "L" : "M"}${x.toFixed(1)} ${y.toFixed(1)}`)
        .join("");

    const stretch = (w, h, body, cls) => `<svg class="chart ${cls}" viewBox="0 0 ${w} ${h}" preserveAspectRatio="none" aria-hidden="true">${body}</svg>`;

    const gridLines = (w, h, rows) => Array.from({length: rows}, (_, i) => {
        const y = ((i + 1) / (rows + 1)) * h;
        return `<path class="c-grid" d="M0 ${y.toFixed(1)}H${w}"/>`;
    }).join("");

    const timeSeries = () => {
        const w = 520;
        const h = 220;
        const sent = walk(7, 64, 0.07, 1);
        // Price follows sentiment a few steps later, with its own noise.
        const noise = walk(19, 64, 0, 0.5);
        const px = sent.map((_, i) => sent[Math.max(0, i - 5)] * 0.8 + noise[i]);
        return stretch(w, h, `
            ${gridLines(w, h, 4)}
            <path class="c-line c-px" d="${toPath(px, w, h, 10)}"/>
            <path class="c-line c-sent" d="${toPath(sent, w, h, 10)}"/>`, "is-series");
    };

    const spark = (seed, drift = 0) => stretch(160, 36, `<path class="c-line c-sent" d="${toPath(walk(seed, 36, drift, 1), 160, 36, 3)}"/>`, "is-spark");

    const DECILES = [-0.92, -0.66, -0.47, -0.3, -0.12, 0.09, 0.24, 0.43, 0.64, 0.95];

    const deciles = () => {
        const w = 200;
        const h = 72;
        const mid = h / 2;
        const slot = w / DECILES.length;
        const bars = DECILES.map((v, i) => {
            const size = Math.abs(v) * (mid - 3);
            return `<rect class="${v < 0 ? "d-neg" : "d-pos"}" x="${(i * slot + 3).toFixed(1)}" y="${(v < 0 ? mid : mid - size).toFixed(1)}" width="${(slot - 6).toFixed(1)}" height="${size.toFixed(1)}"/>`;
        }).join("");
        return stretch(w, h, `<path class="c-grid" d="M0 ${mid}H${w}"/>${bars}`, "is-deciles");
    };

    const clusters = (items) => {
        const body = items.map((c, i) => {
            const next = rng(101 + i * 17);
            const radius = 14 + Math.sqrt(c.n) * 3.2;
            const dots = Array.from({length: Math.round(c.n / 5)}, () => {
                const a = next() * Math.PI * 2;
                const d = Math.sqrt(next()) * radius * 0.84;
                return `<circle class="k-dot" cx="${(c.x + Math.cos(a) * d).toFixed(1)}" cy="${(c.y + Math.sin(a) * d).toFixed(1)}" r="${(1.2 + next() * 1.6).toFixed(1)}"/>`;
            }).join("");
            return `
                <g class="k-${c.tone}">
                    <circle class="k-ring" cx="${c.x}" cy="${c.y}" r="${radius.toFixed(1)}"/>
                    ${dots}
                    <text class="k-label" x="${c.x}" y="${(c.y - radius - 9).toFixed(1)}" text-anchor="middle">${c.label} <tspan class="k-n">n=${c.n}</tspan></text>
                </g>`;
        }).join("");
        return `<svg class="chart is-clusters" viewBox="0 0 520 300" aria-hidden="true">${body}</svg>`;
    };

    // Three stacked panels: price, a burst of mentions, and sentiment drifting up.
    const squeezeFigure = () => {
        const w = 300;
        const h = 54;
        const n = 44;
        const jitter = walk(31, n, 0, 0.35);
        const price = jitter.map((v, i) => v + (i < 14 ? -i * 0.05 : (i - 14) * 0.2));
        const burst = rng(47);
        const mentions = Array.from({length: n}, (_, i) => {
            const peak = Math.exp(-Math.pow((i - 9) / 3.2, 2)) * 0.9 + Math.exp(-Math.pow((i - 27) / 5, 2)) * 0.35;
            return 0.06 + peak + burst() * 0.08;
        });
        const slot = w / n;
        const bars = mentions.map((v, i) => `<rect class="c-bar" x="${(i * slot + 1).toFixed(1)}" y="${(h - v * h).toFixed(1)}" width="${(slot - 2).toFixed(1)}" height="${(v * h).toFixed(1)}"/>`).join("");
        return [
            stretch(w, h, `<path class="c-line c-px" d="${toPath(price, w, h, 4)}"/>`, "is-strip"),
            stretch(w, h, bars, "is-strip"),
            stretch(w, h, `<path class="c-line c-sent" d="${toPath(walk(53, n, 0.09, 0.8), w, h, 4)}"/>`, "is-strip"),
        ];
    };

    const dot = (cls, [x, y], r) => `<circle class="${cls}" cx="${x}" cy="${y}" r="${r}"/>`;
    const hbar = (cls, x, y, len) => `<path class="${cls}" d="M${x} ${y}h${len}"/>`;

    const GLYPHS = {
        // Solutions
        thematic: () => [
            ...[[8, 10], [16, 38], [54, 8], [58, 31], [30, 5], [47, 43], [6, 26]].map((p) => dot("g-f", p, 1.6)),
            ...[[26, 20], [35, 28], [40, 18], [30, 33], [22, 28]].map((p) => dot("g-af", p, 2.3)),
            `<ellipse class="g-a g-dash" cx="31" cy="25.5" rx="16" ry="13"/>`,
        ],
        nlp: () => [
            hbar("", 6, 11, 52),
            hbar("", 6, 24, 13),
            hbar("g-a", 27, 24, 17),
            hbar("", 52, 24, 6),
            hbar("", 6, 37, 34),
            `<path class="g-a" d="M26 18h-3v12h3M45 18h3v12h-3"/>`,
            `<path class="g-a" d="M35.5 18v-6"/><rect class="g-af" x="33" y="6" width="5" height="5"/>`,
        ],
        commodities: () => [
            `<path d="M4 30C12 16 18 18 24 28s14 12 20-2 12-12 16-8"/>`,
            `<path class="g-a g-dash" d="M24 8v34M44 8v34"/>`,
            dot("g-af", [24, 28], 2.6),
            dot("g-af", [44, 26], 2.6),
        ],
        equities: () => [
            `<rect class="g-af" x="6" y="6" width="50" height="4"/>`,
            ...[[40, 16], [31, 25], [22, 34], [12, 43]].map(([len, y]) => `<rect x="6" y="${y - 2}" width="${len}" height="4"/>`),
        ],
        risk: () => [
            ...[12, 22, 32].map((r) => `<path d="M${32 - r} 44a${r} ${r} 0 0 1 ${r * 2} 0"/>`),
            `<path class="g-a" d="M32 44L52 19"/>`,
            dot("g-af", [45, 24], 2.6),
            dot("g-a", [45, 24], 5.5),
        ],
        reputation: () => [
            `<path d="M32 23L12 11M32 23L33 6M32 23L53 13M32 23L19 38M32 23L45 37M12 11L19 38M53 13L45 37"/>`,
            ...[[12, 11], [33, 6], [53, 13], [19, 38], [32, 23]].map((p) => dot("g-f", p, 2.2)),
            dot("g-af", [45, 37], 2.8),
            dot("g-a", [45, 37], 6),
        ],
        // Products
        ma: () => [
            `<path class="g-dash" d="M4 26h56"/>`,
            `<path class="g-a" d="M4 35l8-4 6 3 8-11 6 4 8-12 8 4 12-10"/>`,
            dot("g-af", [60, 9], 2.6),
        ],
        esg: () => [
            `<path d="M6 42h52"/>`,
            `<rect x="11" y="20" width="9" height="22"/>`,
            `<rect class="g-af" x="27.5" y="9" width="9" height="33"/>`,
            `<rect x="44" y="27" width="9" height="15"/>`,
        ],
        transcripts: () => [
            hbar("", 6, 8, 32),
            hbar("", 6, 15, 22),
            hbar("g-a", 24, 25, 34),
            hbar("g-a", 32, 32, 26),
            hbar("", 6, 42, 36),
        ],
        engine: () => [
            `<path d="M22 13L10 24l12 11M42 13l12 11-12 11"/>`,
            `<path class="g-a" d="M36 9L28 39"/>`,
        ],
        mms: () => [
            ...[5, 8, 12, 15, 20, 24, 29].map((size, i) => `<rect x="${6 + i * 7}" y="${42 - size}" width="4" height="${size}"/>`),
            `<rect class="g-af" x="55" y="8" width="4" height="34"/>`,
        ],
    };

    const glyph = (id) => `<svg class="glyph" viewBox="0 0 64 48" aria-hidden="true">${(GLYPHS[id] ? GLYPHS[id]() : []).join("")}</svg>`;

    return {timeSeries, spark, deciles, clusters, squeezeFigure, glyph};
})();
