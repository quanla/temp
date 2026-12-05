// Shared helpers: an escaping html`` template tag and a few small utilities.
(() => {
    const RV = (window.RV = window.RV || {});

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
    // Interpolated values are escaped unless they are themselves html`` results.
    const html = (strings, ...vals) => new Safe(strings.reduce((acc, s, i) => acc + s + (i < vals.length ? out(vals[i]) : ""), ""));

    const pad2 = (n) => String(n).padStart(2, "0");
    const initials = (name) =>
        name
            .split(/\s+/)
            .filter(Boolean)
            .slice(0, 2)
            .map((w) => w[0])
            .join("")
            .toUpperCase();

    const LIVE = "https://www.revivemedia.com";

    RV.util = {html, pad2, initials, live: (path) => LIVE + path};
})();
