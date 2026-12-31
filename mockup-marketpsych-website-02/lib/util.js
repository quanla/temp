// Shared helpers: escaped HTML templating, dates, numbers, seeded randomness, viewport hooks.
(() => {
    const MP = (window.MP = window.MP || {});

    // ---------- html templating (values are escaped unless wrapped in raw()) ----------
    class Safe {
        constructor(s) {
            this.s = s;
        }
        toString() {
            return this.s;
        }
    }
    const ENT = {"&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;"};
    const esc = (v) => String(v).replace(/[&<>"']/g, (c) => ENT[c]);
    const out = (v) => {
        if (v == null || v === false || v === true) return "";
        if (v instanceof Safe) return v.s;
        if (Array.isArray(v)) return v.map(out).join("");
        return esc(v);
    };
    const html = (strings, ...vals) => new Safe(strings.reduce((acc, s, i) => acc + s + (i < vals.length ? out(vals[i]) : ""), ""));
    const raw = (s) => new Safe(String(s));

    // ---------- dates (UTC days, so "days tracked" does not depend on the viewer's clock offset) ----------
    const DAY = 864e5;
    const MONTHS = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
    const parseDay = (iso) => {
        const [y, m, d] = iso.split("-").map(Number);
        return new Date(Date.UTC(y, m - 1, d));
    };
    const todayUtc = () => {
        const n = new Date();
        return new Date(Date.UTC(n.getFullYear(), n.getMonth(), n.getDate()));
    };
    const daysSince = (iso, now = todayUtc()) => Math.round((now - parseDay(iso)) / DAY);
    const fmtDate = (date) => `${date.getUTCDate()} ${MONTHS[date.getUTCMonth()]} ${date.getUTCFullYear()}`;

    // ---------- numbers ----------
    const fmtNum = (v, decimals = 0) => v.toLocaleString("en-US", {minimumFractionDigits: decimals, maximumFractionDigits: decimals});
    const signed = (v) => `${v > 0 ? "+" : v < 0 ? "−" : ""}${Math.abs(v).toFixed(2)}`;
    const clamp = (v, min, max) => Math.min(max, Math.max(min, v));

    // Deterministic pseudo-random numbers in [0, 1), so illustrative charts look the same on every load.
    const rng = (seed) => {
        let a = seed >>> 0;
        return () => {
            a = (a + 0x6d2b79f5) >>> 0;
            let t = a;
            t = Math.imul(t ^ (t >>> 15), t | 1);
            t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
            return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
        };
    };
    const seedOf = (text) => [...text].reduce((sum, ch) => sum * 31 + ch.charCodeAt(0), 7) >>> 0;

    // ---------- viewport ----------
    const reducedMotion = () => matchMedia("(prefers-reduced-motion: reduce)").matches;

    // Calls cb(el) once, the first time el scrolls into view.
    const onceVisible = (els, cb, rootMargin = "0px 0px -10% 0px") => {
        const io = new IntersectionObserver(
            (entries) => {
                entries.forEach((entry) => {
                    if (!entry.isIntersecting) return;
                    io.unobserve(entry.target);
                    cb(entry.target);
                });
            },
            {rootMargin},
        );
        els.forEach((el) => io.observe(el));
    };

    // ---------- links to the live site ----------
    const live = (path) => (/^https?:/.test(path) ? path : MP.site.origin + path);
    const ext = (path) => html`href="${live(path)}" target="_blank" rel="noopener"`;

    MP.util = {html, raw, esc, parseDay, todayUtc, daysSince, fmtDate, fmtNum, signed, clamp, rng, seedOf, reducedMotion, onceVisible, live, ext};

    // ---------- small shared view pieces ----------
    const SECTIONS = 7;
    MP.ui = {
        secHead: ({n, label, title, aside, action}) => html`
          <header class="sec-head" data-reveal>
            <p class="label"><span>${label}</span><b>${n} / 0${SECTIONS}</b></p>
            <h2>${title}</h2>
            ${aside ? html`<p class="aside">${aside}</p>` : ""}
            ${action || ""}
          </header>`,
    };
})();
