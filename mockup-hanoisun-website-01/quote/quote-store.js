// Danh sách báo giá: thay cho giỏ hàng, vì không sản phẩm nào niêm yết giá.
// Một nơi giữ dữ liệu ([{id, qty}]), các nơi khác đăng ký nhận thay đổi và tự suy ra phần hiển thị.
(() => {
    const HS = (window.HS = window.HS || {});
    const KEY = "hs-quote-01";
    const MAX_QTY = 9999;

    const valid = (it) => it && Number.isInteger(it.qty) && it.qty > 0 && Boolean(HS.productById(it.id));
    const read = () => {
        try {
            const saved = JSON.parse(localStorage.getItem(KEY));
            return Array.isArray(saved) ? saved.filter(valid).map(({id, qty}) => ({id, qty})) : [];
        } catch {
            return [];
        }
    };
    const write = (items) => {
        try {
            localStorage.setItem(KEY, JSON.stringify(items));
        } catch {
            // Không lưu được (chế độ riêng tư, hết chỗ): danh sách vẫn dùng được trong phiên này.
        }
    };

    let items = read();
    const listeners = new Set();
    const commit = (next) => {
        items = next;
        write(items);
        listeners.forEach((fn) => fn(items));
    };
    const has = (id) => items.some((it) => it.id === id);

    HS.quote = {
        items: () => items,
        has,
        // Kèm sản phẩm đầy đủ cho từng dòng.
        lines: () => items.map((it) => ({product: HS.productById(it.id), qty: it.qty})),
        add: (id) => {
            if (!has(id)) commit([...items, {id, qty: 1}]);
        },
        toggle: (id) => commit(has(id) ? items.filter((it) => it.id !== id) : [...items, {id, qty: 1}]),
        setQty: (id, qty) => {
            const next = Math.min(MAX_QTY, Math.max(1, Math.round(qty) || 1));
            commit(items.map((it) => (it.id === id ? {...it, qty: next} : it)));
        },
        remove: (id) => commit(items.filter((it) => it.id !== id)),
        clear: () => commit([]),
        subscribe: (fn) => {
            listeners.add(fn);
            return () => listeners.delete(fn);
        },
    };
})();
