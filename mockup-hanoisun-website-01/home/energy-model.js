// Mô phỏng một ngày của hệ điện mặt trời hybrid: mái phát bao nhiêu, nhà dùng bao nhiêu, pin nạp hay xả, có phải mua điện lưới không.
// Chỉ để minh họa cách hệ vận hành; đường cong nắng và phụ tải là giả định, không phải số đo.
(() => {
    const HS = (window.HS = window.HS || {});

    const STEP = 0.1; // giờ
    const COUNT = Math.round(24 / STEP);

    // Cấu hình thật của công trình Hà Đô Charm (bài đăng ngày 25/11/2026).
    const SYSTEM = {pvKwp: 17.16, panels: 26, inverterKw: 15, battKwh: 48.21, battUsableKwh: 43.4, post: 1767};
    const SUN = {rise: 5.6, set: 17.9};
    // Phần công suất tấm pin thật sự phát ra lúc giữa trưa.
    const WEATHER = {sunny: 0.62, cloudy: 0.2};
    // Khi mất lưới, biến tần chỉ cấp cho các tải ưu tiên.
    const PRIORITY_SHARE = 0.45;

    const bump = (h, at, spread) => Math.exp(-0.5 * ((h - at) / spread) ** 2);

    const pvAt = (h, weather) => {
        if (h <= SUN.rise || h >= SUN.set) return 0;
        return SYSTEM.pvKwp * WEATHER[weather] * Math.sin((Math.PI * (h - SUN.rise)) / (SUN.set - SUN.rise)) ** 1.4;
    };

    // Nhà có ba lúc dùng nhiều: sáng sớm, giữa trưa (điều hòa, bếp) và buổi tối.
    const loadAt = (h) => 0.9 + 1.6 * bump(h, 6.5, 0.8) + 2.4 * bump(h, 12.5, 2) + 4.2 * (bump(h, 19.5, 1.6) + bump(h + 24, 19.5, 1.6));

    // Trả về COUNT mẫu của một ngày ổn định: {h, pv, sun, load, want, batt (+ nạp, - xả), grid, soc}
    const simulate = ({weather = "sunny", outage = false} = {}) => {
        const reserve = SYSTEM.battKwh - SYSTEM.battUsableKwh;
        let soc = SYSTEM.battKwh * 0.5;
        let day = [];
        // Chạy vài ngày liên tiếp để mức pin đầu ngày khớp với cuối ngày.
        for (let d = 0; d < 4; d++) {
            day = [];
            for (let i = 0; i < COUNT; i++) {
                const h = i * STEP;
                const sun = pvAt(h, weather);
                const want = loadAt(h) * (outage ? PRIORITY_SHARE : 1);
                let pv = sun;
                let batt = 0;
                let grid = 0;
                if (sun >= want) {
                    batt = Math.min(sun - want, SYSTEM.inverterKw, (SYSTEM.battKwh - soc) / STEP);
                    pv = want + batt; // pin đầy thì hệ giảm công suất phát
                } else {
                    const fromBatt = Math.min(want - sun, SYSTEM.inverterKw, Math.max(0, soc - reserve) / STEP);
                    batt = -fromBatt;
                    grid = outage ? 0 : want - sun - fromBatt;
                }
                soc += batt * STEP;
                day.push({h, pv, sun, want, load: pv - batt + grid, batt, grid, soc});
            }
        }
        return day;
    };

    // Giá trị tại một thời điểm bất kỳ, nội suy giữa hai mẫu kề nhau.
    const sampleAt = (day, hour) => {
        const pos = (((hour % 24) + 24) % 24) / STEP;
        const a = day[Math.floor(pos) % COUNT];
        const b = day[(Math.floor(pos) + 1) % COUNT];
        const t = pos - Math.floor(pos);
        const mix = (key) => a[key] + (b[key] - a[key]) * t;
        return {h: hour, pv: mix("pv"), sun: mix("sun"), want: mix("want"), load: mix("load"), batt: mix("batt"), grid: mix("grid"), soc: mix("soc")};
    };

    const totals = (day) => {
        const sum = (key) => day.reduce((acc, s) => acc + s[key] * STEP, 0);
        return {pv: sum("pv"), load: sum("load"), grid: sum("grid")};
    };

    const EPS = 0.05;
    // Tình huống hệ đang ở, để phần hiển thị chọn lời giải thích.
    const situation = (s, {outage}) => {
        if (outage && s.load < s.want - EPS) return "outage-empty";
        if (outage) return s.pv > EPS ? "outage-day" : "outage-night";
        if (s.sun > s.pv + EPS) return "full";
        if (s.batt > EPS) return "charging";
        if (s.pv > EPS && s.grid > EPS) return "sun-and-grid";
        if (s.pv > EPS) return "sun-and-battery";
        if (s.grid > EPS) return "grid";
        return "battery";
    };

    HS.energy = {SYSTEM, SUN, STEP, simulate, sampleAt, totals, situation};
})();
