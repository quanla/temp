// Helpers dùng chung: dựng HTML an toàn, ngày tháng, tìm kiếm không dấu.
(() => {
    const CN = (window.CN = window.CN || {});

    // ---------- html templating (escape mặc định) ----------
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

    // ---------- ngày tháng ----------
    const pad = (n) => String(n).padStart(2, "0");
    const parseDay = (iso) => {
        const [y, m, d] = iso.split("-").map(Number);
        return new Date(y, m - 1, d);
    };
    const today = () => {
        const n = new Date();
        return new Date(n.getFullYear(), n.getMonth(), n.getDate());
    };
    const daysBetween = (from, to) => Math.round((to - from) / 864e5);
    const fmtDate = (iso) => {
        const d = parseDay(iso);
        return `${pad(d.getDate())}/${pad(d.getMonth() + 1)}/${d.getFullYear()}`;
    };
    const dayParts = (iso) => {
        const d = parseDay(iso);
        return {day: pad(d.getDate()), month: `Th${d.getMonth() + 1}`, year: d.getFullYear()};
    };
    const ago = (iso, now = today()) => {
        const days = daysBetween(parseDay(iso), now);
        if (days <= 0) return "hôm nay";
        if (days === 1) return "hôm qua";
        if (days < 7) return `${days} ngày trước`;
        if (days < 31) return `${Math.floor(days / 7)} tuần trước`;
        if (days < 365) return `${Math.floor(days / 30)} tháng trước`;
        return `${Math.floor(days / 365)} năm trước`;
    };

    // ---------- tìm kiếm không phân biệt dấu ----------
    const fold = (s) =>
        String(s)
            .normalize("NFD")
            .replace(/[̀-ͯ]/g, "")
            .replace(/đ/g, "d")
            .replace(/Đ/g, "D")
            .toLowerCase();
    const matcher = (query) => {
        const words = fold(query).split(/\s+/).filter(Boolean);
        return (hay) => {
            const h = fold(hay);
            return words.every((w) => h.includes(w));
        };
    };

    // ---------- đường dẫn về trang gốc ----------
    const upload = (path) => CN.site.uploads + path;
    const postUrl = (post) => `${CN.site.origin}${post.u}/`;
    const fileKind = (path) => (path.split(".").pop() || "").toUpperCase();

    const groupBy = (items, keyOf) => {
        const groups = new Map();
        items.forEach((it) => {
            const k = keyOf(it);
            if (!groups.has(k)) groups.set(k, []);
            groups.get(k).push(it);
        });
        return groups;
    };

    CN.util = {html, raw, esc, pad, parseDay, today, daysBetween, fmtDate, dayParts, ago, fold, matcher, upload, postUrl, fileKind, groupBy};
})();
