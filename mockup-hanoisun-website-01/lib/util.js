// Helpers dùng chung: dựng HTML an toàn, số và ngày tháng kiểu Việt, tìm kiếm không dấu, đường dẫn ảnh về trang gốc.
(() => {
    const HS = (window.HS = window.HS || {});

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

    // Nội dung bài viết đánh dấu chữ đậm bằng **...**.
    const rich = (text) => raw(esc(text).replace(/\*\*(.+?)\*\*/g, "<b>$1</b>").replace(/\*\*/g, ""));
    const plain = (text) => String(text).replace(/\*\*/g, "");

    // ---------- số ----------
    const clamp = (v, min, max) => Math.min(max, Math.max(min, v));
    const lerp = (a, b, t) => a + (b - a) * t;
    const num = (v, digits = 0) => v.toLocaleString("vi-VN", {minimumFractionDigits: digits, maximumFractionDigits: digits});
    const money = (v) => `${num(Math.round(v))} đ`;

    // ---------- ngày giờ ----------
    const pad = (n) => String(n).padStart(2, "0");
    const parseDay = (iso) => {
        const [y, m, d] = iso.split("-").map(Number);
        return new Date(y, m - 1, d);
    };
    const fmtDate = (iso) => {
        const d = parseDay(iso);
        return `${pad(d.getDate())}/${pad(d.getMonth() + 1)}/${d.getFullYear()}`;
    };
    const clock = (hour) => {
        const total = Math.round(hour * 60) % 1440;
        return `${pad(Math.floor(total / 60))}:${pad(total % 60)}`;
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

    // ---------- đường dẫn ----------
    const up = (path) => HS.site.uploads + path;
    // Ảnh trong bài thường là bản thu nhỏ "-600x400"; bỏ hậu tố để lấy ảnh gốc.
    const fullSize = (path) => path.replace(/-\d+x\d+(\.\w+)$/, "$1");
    const href = (path, query = {}) => {
        const qs = Object.entries(query)
            .filter(([, v]) => v != null && v !== "")
            .map(([k, v]) => `${encodeURIComponent(k)}=${encodeURIComponent(v)}`)
            .join("&");
        return `#/${path}${qs ? `?${qs}` : ""}`;
    };

    const groupBy = (items, keyOf) => {
        const groups = new Map();
        items.forEach((it) => {
            const k = keyOf(it);
            if (!groups.has(k)) groups.set(k, []);
            groups.get(k).push(it);
        });
        return groups;
    };

    // Gắn một listener ở gốc, trả về hàm gỡ.
    const on = (root, type, selector, handler, options) => {
        const listener = (e) => {
            const target = e.target.closest(selector);
            if (target && root.contains(target)) handler(e, target);
        };
        root.addEventListener(type, listener, options);
        return () => root.removeEventListener(type, listener, options);
    };

    HS.util = {html, raw, rich, plain, clamp, lerp, num, money, pad, fmtDate, clock, matcher, up, fullSize, href, groupBy, on};
})();
