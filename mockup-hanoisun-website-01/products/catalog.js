// Quy tắc của danh mục sản phẩm: đọc công suất từ tên, phân loại biến tần, lọc và sắp xếp. Chỉ là hàm thuần, không đụng tới giao diện.
(() => {
    const HS = (window.HS = window.HS || {});
    const {num, matcher} = HS.util;

    const toNumber = (s) => Number(String(s).replace(",", "."));
    const WATTS = {W: 1, kW: 1000, kWh: 1000, lít: 1};
    const unitOf = (u) => (/^kw$/i.test(u) ? "kW" : "W");

    // "320W–335W", "15-20kw", "575W| 580W| 585W", "150kW" -> {min, max, unit}
    const rangeIn = (text) => {
        const range = text.match(/(\d+(?:[.,]\d+)?)\s*(?:k?w)?\s*[-–]\s*(\d+(?:[.,]\d+)?)\s*(kw|w)\b/i);
        if (range) return {min: toNumber(range[1]), max: toNumber(range[2]), unit: unitOf(range[3])};
        const all = [...text.matchAll(/(\d+(?:[.,]\d+)?)\s*(kw|w)\b/gi)];
        if (!all.length) return null;
        const unit = unitOf(all[0][2]);
        const values = all.filter((m) => unitOf(m[2]) === unit).map((m) => toNumber(m[1]));
        return {min: Math.min(...values), max: Math.max(...values), unit};
    };

    // Công suất hoặc dung lượng của một sản phẩm, đọc từ tên, các lựa chọn hoặc mô tả ngắn.
    const capacity = (p) => {
        if (p.cat === "luu-tru") {
            const m = (p.intro || []).join(" ").match(/(\d+(?:[.,]\d+)?)\s*kWh/);
            return m ? {min: toNumber(m[1]), max: toNumber(m[1]), unit: "kWh"} : null;
        }
        if (p.cat === "nuoc-nong" && p.opts) {
            const values = p.opts.v.map(toNumber);
            return {min: Math.min(...values), max: Math.max(...values), unit: "lít"};
        }
        return rangeIn(p.name) || (p.opts ? rangeIn(p.opts.v.join(" | ")) : null);
    };

    const capacityLabel = (p) => {
        const c = capacity(p);
        if (!c) return "";
        const digits = (v) => (Number.isInteger(v) ? 0 : String(v).split(".")[1].length);
        const one = (v) => num(v, digits(v));
        return c.min === c.max ? `${one(c.min)} ${c.unit}` : `${one(c.min)} – ${one(c.max)} ${c.unit}`;
    };

    // Giá trị để sắp xếp trong cùng một nhóm.
    const capacityRank = (p) => {
        const c = capacity(p);
        return c ? c.max * WATTS[c.unit] : -1;
    };

    // Loại biến tần, đọc từ tên: Hybrid, String, 1 pha, 3 pha.
    const KINDS = [
        {id: "hybrid", label: "Hybrid", test: /hybrid/i},
        {id: "1-pha", label: "1 pha", test: /\b1\s*pha\b|\bX1-/i},
        {id: "3-pha", label: "3 pha", test: /\b3\s*pha\b|\bX3-/i},
    ];
    const kindsOf = (p) => (p.cat === "bien-tan" ? KINDS.filter((k) => k.test.test(p.name)) : []);

    const countBy = (items, keyOf) => {
        const counts = new Map();
        items.forEach((it) => {
            const k = keyOf(it);
            if (k) counts.set(k, (counts.get(k) || 0) + 1);
        });
        return counts;
    };

    const inCat = (products, cat) => (cat ? products.filter((p) => p.cat === cat) : products);

    // Các hãng có trong một nhóm, nhiều sản phẩm đứng trước.
    const brandsIn = (products) => [...countBy(products, (p) => p.brand)].map(([id, count]) => ({id, count})).sort((a, b) => b.count - a.count || a.id.localeCompare(b.id));
    const kindsIn = (products) => KINDS.map((k) => ({...k, count: products.filter((p) => kindsOf(p).some((x) => x.id === k.id)).length})).filter((k) => k.count);

    const SORTS = [
        {id: "moi", label: "Mới đăng"},
        {id: "cao", label: "Công suất cao trước"},
        {id: "thap", label: "Công suất thấp trước"},
    ];

    // filter: {cat, brand, kind, q, sort}
    const select = (products, f) => {
        const hit = f.q ? matcher(f.q) : null;
        const found = inCat(products, f.cat).filter(
            (p) =>
                (!f.brand || p.brand === f.brand) &&
                (!f.kind || kindsOf(p).some((k) => k.id === f.kind)) &&
                (!hit || hit(`${p.name} ${p.brand || ""} ${(p.specs || []).map((s) => s[1]).join(" ")}`)),
        );
        if (f.sort === "cao") return [...found].sort((a, b) => capacityRank(b) - capacityRank(a));
        if (f.sort === "thap") return [...found].sort((a, b) => capacityRank(a) - capacityRank(b));
        return found;
    };

    // Tên trên trang gốc hay kèm mã model sau dấu "|": tách ra để hiển thị gọn.
    // Không tách khi dấu "|" đang ngăn các mức công suất ("575W| 580W| 585W").
    const splitName = (p) => {
        const at = p.name.indexOf("|");
        const model = at < 0 ? "" : p.name.slice(at + 1).trim();
        const isModel = model && !model.includes("|") && !/^\d+\s*W\b/i.test(model);
        return isModel ? {title: p.name.slice(0, at).trim(), model} : {title: p.name, model: ""};
    };

    HS.catalog = {capacity, capacityLabel, capacityRank, kindsOf, brandsIn, kindsIn, inCat, select, splitName, SORTS};
})();
