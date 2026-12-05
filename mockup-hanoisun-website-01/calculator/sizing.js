// Ước tính sơ bộ quy mô hệ điện mặt trời từ tiền điện hàng tháng. Hàm thuần, mọi giả định ghi rõ ở đây.
(() => {
    const HS = (window.HS = window.HS || {});
    const C = HS.catalog;

    // Số ước tính thiết kế của CTH cho công trình Hà Đô Charm: 17,16 kWp ≈ 18.800 kWh/năm.
    const REFERENCE = {kwp: 17.16, kwhPerYear: 18800, post: 1767};
    const KWH_PER_KWP_YEAR = REFERENCE.kwhPerYear / REFERENCE.kwp;
    // "Cứ 1 kWh điện mặt trời tiết kiệm sẽ giảm phát thải 0,6612 kg CO2" (Bộ Tài nguyên và Môi trường, dẫn trong bài Điện mặt trời áp mái Hoài Nhơn).
    const CO2_KG_PER_KWH = 0.6612;
    const CO2_POST = 1237;
    const DEFAULT_PRICE = 3000; // đ/kWh, giá điện bình quân giả định, người xem chỉnh được
    const PANEL_PRODUCT = 627; // Canadian Solar N-type Bifacial TOPCon 620W
    const EVENING_SHARE = 0.4; // phần điện trong ngày dùng sau khi mặt trời lặn
    const DC_AC_RATIO = 1.15;
    const SHARES = [
        {id: "nua", label: "Một nửa", value: 0.5},
        {id: "phan-lon", label: "Phần lớn", value: 0.75},
        {id: "gan-het", label: "Gần hết", value: 0.95},
    ];

    const specOf = (product, key) => ((product.specs || []).find(([k]) => k.toLowerCase().startsWith(key)) || [])[1] || "";

    // Công suất và diện tích một tấm pin, đọc từ thông số của sản phẩm trong danh mục.
    const panelOf = (product) => {
        const watts = Number((specOf(product, "công suất").match(/\d+/) || [0])[0]);
        const [length, width] = (specOf(product, "kích thước").match(/\d{3,4}/g) || []).map(Number);
        return {product, watts, size: `${length} × ${width} mm`, area: (length * width) / 1e6};
    };

    const size = ({bill, price, share, panel}) => {
        const monthlyKwh = bill / price;
        const panels = Math.max(1, Math.ceil((monthlyKwh * 12 * share) / KWH_PER_KWP_YEAR / (panel.watts / 1000)));
        const kwp = (panels * panel.watts) / 1000;
        const yearlyKwh = kwp * KWH_PER_KWP_YEAR;
        return {
            monthlyKwh,
            panels,
            kwp,
            yearlyKwh,
            area: panels * panel.area,
            co2Tons: (yearlyKwh * CO2_KG_PER_KWH) / 1000,
            // Phần hóa đơn hệ gánh được nếu dùng hết điện tạo ra.
            covered: Math.min(1, yearlyKwh / 12 / monthlyKwh),
            dailyKwh: (monthlyKwh * 12) / 365,
        };
    };

    // Biến tần trong danh mục có dải công suất hợp với hệ: hybrid nếu có lưu trữ, 1 pha cho hệ nhỏ.
    const pickInverter = (products, kwp, withStorage) => {
        const target = kwp / DC_AC_RATIO;
        const phase = target <= 8 ? "1-pha" : "3-pha";
        const isHybrid = (p) => C.kindsOf(p).some((k) => k.id === "hybrid");
        const pool = products.filter((p) => p.cat === "bien-tan" && isHybrid(p) === withStorage && C.capacity(p));
        const fits = (p) => C.capacity(p).max >= target;
        const byMax = (a, b) => C.capacity(a).max - C.capacity(b).max;
        const samePhase = pool.filter((p) => C.kindsOf(p).some((k) => k.id === phase));
        return [...samePhase.filter(fits)].sort(byMax)[0] || [...pool.filter(fits)].sort(byMax)[0] || [...pool].sort(byMax).pop() || null;
    };

    // Pin lưu trữ: đủ cho phần điện buổi tối, ít bộ nhất và ít dư nhất.
    const pickStorage = (products, dailyKwh) => {
        const need = dailyKwh * EVENING_SHARE;
        const options = products
            .filter((p) => p.cat === "luu-tru" && C.capacity(p))
            .map((p) => {
                const each = C.capacity(p).max;
                const count = Math.max(1, Math.ceil(need / each));
                return {product: p, count, kwh: count * each};
            });
        return options.sort((a, b) => a.count - b.count || a.kwh - b.kwh)[0] || null;
    };

    HS.sizing = {REFERENCE, KWH_PER_KWP_YEAR, CO2_KG_PER_KWH, CO2_POST, DEFAULT_PRICE, PANEL_PRODUCT, SHARES, panelOf, size, pickInverter, pickStorage};
})();
