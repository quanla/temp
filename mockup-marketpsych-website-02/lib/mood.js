// The mood tape's numbers and colours.
// The series is SYNTHETIC: a plausible weekly "market mood" since the first day tracked, dipping around well-known
// stress periods. A production build would read the real MarketPsych sentiment index instead.
(() => {
    const MP = (window.MP = window.MP || {});
    const {parseDay, clamp, rng} = MP.util;

    const WEEK = 7 * 864e5;
    const YEAR = 365.25 * 864e5;
    const yearToTime = (year) => (year - 1970) * YEAR;

    // Stress periods: when (decimal year), how deep, how fast it arrives and how slowly it heals (years).
    const ERAS = [
        {at: 2000.3, depth: 0.5, onset: 0.12, recovery: 0.9, label: "Dot-com unwind"},
        {at: 2001.72, depth: 0.7, onset: 0.05, recovery: 0.5},
        {at: 2002.55, depth: 0.6, onset: 0.15, recovery: 0.6},
        {at: 2008.72, depth: 1.25, onset: 0.3, recovery: 0.85, label: "Financial crisis"},
        {at: 2010.35, depth: 0.3, onset: 0.05, recovery: 0.25},
        {at: 2011.6, depth: 0.65, onset: 0.08, recovery: 0.5, label: "Euro debt crisis"},
        {at: 2015.65, depth: 0.45, onset: 0.05, recovery: 0.35},
        {at: 2018.95, depth: 0.5, onset: 0.12, recovery: 0.2},
        {at: 2020.2, depth: 1.3, onset: 0.05, recovery: 0.4, label: "Pandemic"},
        {at: 2022.45, depth: 0.75, onset: 0.4, recovery: 0.7, label: "Rate shock"},
        {at: 2025.27, depth: 0.6, onset: 0.04, recovery: 0.25},
    ];

    const dip = (era, year) => {
        const x = year - era.at;
        return era.depth * (x < 0 ? Math.exp(-(x * x) / (2 * era.onset * era.onset)) : Math.exp(-x / era.recovery));
    };

    // One {time, value} per week from startIso up to `until`; value is in [-1, 1].
    const weeklySeries = (startIso, until) => {
        const start = parseDay(startIso).getTime();
        const count = Math.max(1, Math.ceil((until.getTime() - start) / WEEK));
        const rand = rng(1998);
        let noise = 0;
        return Array.from({length: count}, (_, i) => {
            const time = start + i * WEEK;
            const year = 1970 + time / YEAR;
            noise = noise * 0.86 + (rand() - 0.5) * 0.22;
            const base = 0.3 + 0.14 * Math.sin((year - 1998) * 1.05) + 0.09 * Math.sin((year - 1998) * 3.1 + 1.3);
            const stress = ERAS.reduce((sum, era) => sum + dip(era, year), 0);
            return {time, value: clamp(base + noise - stress, -1, 1)};
        });
    };

    // Diverging scale: fear is cobalt, neutral is bone, optimism is gold. Keep in sync with --scale in base.css.
    const STOPS = [
        [-1, [26, 43, 217]],
        [-0.55, [42, 60, 255]],
        [-0.2, [154, 166, 255]],
        [0, [236, 235, 228]],
        [0.25, [255, 219, 128]],
        [0.6, [255, 194, 51]],
        [1, [255, 140, 20]],
    ];
    const css = (value) => {
        const v = clamp(value, -1, 1);
        const hi = Math.max(1, STOPS.findIndex(([at]) => at >= v));
        const [a, ca] = STOPS[hi - 1];
        const [b, cb] = STOPS[hi];
        const k = (v - a) / (b - a);
        return `rgb(${ca.map((c, i) => Math.round(c + (cb[i] - c) * k)).join(" ")})`;
    };

    const word = (v) => (v <= -0.5 ? "fear" : v <= -0.15 ? "unease" : v < 0.15 ? "neutral" : v < 0.5 ? "optimism" : "euphoria");

    // The whole series as an image one pixel tall, one column per week. CSS stretches it wherever a tape is shown.
    const dataUrl = (weeks) => {
        const canvas = document.createElement("canvas");
        canvas.width = weeks.length;
        canvas.height = 1;
        const ctx = canvas.getContext("2d");
        weeks.forEach((week, i) => {
            ctx.fillStyle = css(week.value);
            ctx.fillRect(i, 0, 1, 1);
        });
        return canvas.toDataURL("image/png");
    };

    // Where a point in time sits along the series, as a 0..100 percentage.
    const position = (weeks, time) => ((time - weeks[0].time) / (weeks.length * WEEK)) * 100;

    const eraLabels = (weeks) => ERAS.filter((era) => era.label).map((era) => ({label: era.label, x: position(weeks, yearToTime(era.at))}));

    const yearTicks = (weeks, every = 4) => {
        const first = new Date(weeks[0].time).getUTCFullYear();
        const last = new Date(weeks[weeks.length - 1].time).getUTCFullYear();
        const ticks = [];
        for (let year = first; year <= last; year += every) ticks.push({year, x: position(weeks, Date.UTC(year, 0, 1))});
        return ticks;
    };

    MP.mood = {weeklySeries, css, word, dataUrl, eraLabels, yearTicks};
})();
