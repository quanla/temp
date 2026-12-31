// Cảnh "một ngày của hệ hybrid" ở đầu trang chủ: kéo mặt trời qua 24 giờ để xem mái nhà, pin lưu trữ và lưới điện phối hợp ra sao.
// Đơn vị này giữ trạng thái (giờ, thời tiết, mất lưới, đang chạy) và hai phần hiển thị: renderScene() và renderConsole().
// Trang chủ quyết định đặt hai phần ở đâu, rồi gọi mount(hero) một lần.
(() => {
    const HS = (window.HS = window.HS || {});
    const {html, raw, num, clock, clamp, lerp} = HS.util;
    const icon = HS.icon;
    const E = HS.energy;

    const PLAY_HOURS_PER_SECOND = 0.9;
    const ARC = {cx: 380, cy: 300, rx: 320, ry: 250};
    const DAY_SPAN = E.SUN.set - E.SUN.rise;

    // ---------- bầu trời theo giờ: [giờ, đỉnh trời, lưng trời, chân trời, độ rõ của sao] ----------
    const SKY = [
        [0, "#030d1a", "#071d30", "#0c2f4d", 1],
        [4.6, "#030d1a", "#071d30", "#0c2f4d", 1],
        [5.6, "#0a2744", "#b8632a", "#ffc56a", 0.25],
        [7, "#0f5ea8", "#3aa2e0", "#ffe3b3", 0],
        [9, "#0d5aa6", "#1f9de2", "#c4e8fb", 0],
        [15, "#0d5aa6", "#1f9de2", "#c4e8fb", 0],
        [16.8, "#0f5a9f", "#3d9fdb", "#ffdca0", 0],
        [17.9, "#0a2744", "#c9642a", "#ffb04a", 0.2],
        [19, "#030d1a", "#071d30", "#0c2f4d", 1],
        [24, "#030d1a", "#071d30", "#0c2f4d", 1],
    ];
    const OVERCAST = [128, 148, 168];
    const rgb = (hex) => [1, 3, 5].map((i) => parseInt(hex.slice(i, i + 2), 16));
    const mixRgb = (a, b, t) => a.map((v, i) => Math.round(lerp(v, b[i], t)));
    const css = (c) => `rgb(${c.join(" ")})`;

    const skyAt = (hour, weather) => {
        const next = SKY.findIndex((k) => k[0] >= hour);
        const b = SKY[Math.max(1, next)];
        const a = SKY[Math.max(1, next) - 1];
        const t = clamp((hour - a[0]) / (b[0] - a[0]), 0, 1);
        const stars = lerp(a[4], b[4], t);
        const haze = weather === "cloudy" ? 0.45 * (1 - stars) : 0;
        const tone = (i) => css(mixRgb(mixRgb(rgb(a[i]), rgb(b[i]), t), OVERCAST, haze));
        return {top: tone(1), mid: tone(2), low: tone(3), stars};
    };

    // Vị trí trên quỹ đạo: mặt trời đi từ lúc mọc tới lúc lặn, mặt trăng đi phần còn lại của ngày.
    const onArc = (progress) => ({
        x: ARC.cx - ARC.rx * Math.cos(Math.PI * progress),
        y: ARC.cy - ARC.ry * Math.sin(Math.PI * progress),
    });
    const sunProgress = (hour) => (hour - E.SUN.rise) / DAY_SPAN;
    const moonProgress = (hour) => ((hour - E.SUN.set + 24) % 24) / (24 - DAY_SPAN);

    const hanoiHour = () => {
        const parts = new Intl.DateTimeFormat("en-GB", {timeZone: "Asia/Ho_Chi_Minh", hour: "2-digit", minute: "2-digit", hour12: false}).formatToParts(new Date());
        const get = (type) => Number(parts.find((p) => p.type === type).value);
        return (get("hour") % 24) + get("minute") / 60;
    };

    // ---------- lời giải thích cho từng tình huống ----------
    const STORY = {
        charging: "Nắng tốt: mái nhà đủ điện cho cả nhà, phần dư đang nạp vào pin.",
        full: "Pin đã đầy: mái nhà cấp đủ cho cả nhà, hệ tự giảm công suất phát.",
        "sun-and-battery": "Nắng còn yếu: mái nhà và pin lưu trữ cùng cấp điện cho nhà.",
        "sun-and-grid": "Trời nhiều mây: mái nhà phát được một phần, phần thiếu lấy từ lưới.",
        battery: "Trời tối: nhà dùng điện đã tích trong pin từ ban ngày.",
        grid: "Pin đã về mức dự trữ: nhà dùng điện lưới cho tới khi có nắng.",
        "outage-day": "Mất điện lưới: mái nhà và pin vẫn cấp điện cho các tải ưu tiên.",
        "outage-night": "Mất điện lưới: biến tần tự chuyển sang pin, các tải ưu tiên vẫn có điện.",
        "outage-empty": "Mất điện lưới và pin đã cạn: tải ưu tiên tạm ngừng cho tới khi có nắng.",
    };

    // ---------- hình vẽ ----------
    // Mặt mái là một hình bình hành; (u, v) chạy dọc nóc mái và xuôi theo mái.
    const roofPoint = (u, v) => `${(304 + 180 * u + 36 * v).toFixed(1)},${(186 + 52 * v).toFixed(1)}`;
    const PANEL_COLS = 6;
    const PANEL_ROWS = 2;
    const panels = () =>
        Array.from({length: PANEL_COLS * PANEL_ROWS}, (_, i) => {
            const col = i % PANEL_COLS;
            const row = Math.floor(i / PANEL_COLS);
            const u0 = 0.07 + (col * 0.86) / PANEL_COLS;
            const u1 = u0 + 0.86 / PANEL_COLS - 0.014;
            const v0 = 0.13 + (row * 0.74) / PANEL_ROWS;
            const v1 = v0 + 0.74 / PANEL_ROWS - 0.05;
            return `<polygon points="${roofPoint(u0, v0)} ${roofPoint(u1, v0)} ${roofPoint(u1, v1)} ${roofPoint(u0, v1)}"/>`;
        }).join("");

    const STARS = [
        [84, 62, 1.4], [150, 128, 1], [212, 44, 1.2], [268, 104, 0.9], [342, 36, 1.5], [420, 84, 1], [486, 30, 1.2],
        [548, 112, 0.9], [604, 58, 1.4], [668, 136, 1], [706, 40, 1.1], [42, 170, 0.9], [318, 150, 0.8], [590, 176, 0.8],
    ];
    const tickAt = (hour) => {
        const p = onArc(sunProgress(hour));
        return `<circle cx="${p.x.toFixed(1)}" cy="${p.y.toFixed(1)}" r="2.4"/>`;
    };

    const renderScene = () => html`
        <div class="day-scene-h3x" data-scene>
          <svg viewBox="0 0 760 400" role="img" aria-label="Minh họa ngôi nhà có tấm pin trên mái, pin lưu trữ và cột điện lưới">
            <defs>
              <radialGradient id="ds-sun"><stop offset="0" stop-color="#fff3cf"/><stop offset=".55" stop-color="#ffd27a"/><stop offset="1" stop-color="#f8a022"/></radialGradient>
              <mask id="ds-crescent"><rect x="-20" y="-20" width="40" height="40" fill="#fff"/><circle cx="7" cy="-5" r="12" fill="#000"/></mask>
            </defs>

            <g class="stars">${raw(STARS.map(([x, y, r]) => `<circle cx="${x}" cy="${y}" r="${r}"/>`).join(""))}</g>
            <path class="arc" d="M60 300A320 250 0 0 1 700 300"/>
            <g class="ticks">${raw([8, 10, 12, 14, 16].map(tickAt).join(""))}</g>

            <g class="moon" data-moon><circle r="14" mask="url(#ds-crescent)"/></g>
            <g class="sun" data-sun>
              <circle class="halo" r="62"/>
              <circle class="halo" r="40"/>
              <circle r="21" fill="url(#ds-sun)"/>
            </g>

            <rect class="ground" x="0" y="300" width="760" height="100"/>
            <path class="horizon" d="M0 300h760"/>

            <!-- cột điện lưới và dây vào nhà -->
            <g class="pole">
              <path d="M626 300V204M604 220h44M610 236h32"/>
              <path class="wire" d="M648 220C690 238 730 238 760 224"/>
            </g>
            <path class="cable" d="M604 220C580 240 552 240 522 240"/>
            <path class="flow is-grid" data-flow="grid" d="M604 220C580 240 552 240 522 240"/>

            <!-- pin lưu trữ và cáp tới biến tần -->
            <g class="battery">
              <rect x="134" y="226" width="16" height="7" rx="2"/>
              <rect class="case" x="114" y="232" width="56" height="68" rx="9"/>
              <g data-cells>${raw([0, 1, 2, 3].map((i) => `<rect x="124" y="${284 - i * 14}" width="36" height="9" rx="3"/>`).join(""))}</g>
            </g>
            <path class="cable" d="M170 270H294"/>
            <path class="flow is-batt" data-flow="batt" d="M170 270H294"/>

            <!-- ngôi nhà: tường hồi, tường bên, mặt mái có tấm pin -->
            <g class="house">
              <path class="wall is-gable" d="M268 300V238L304 186L340 238V300z"/>
              <rect class="wall" x="340" y="238" width="180" height="62"/>
              <g class="windows"><rect x="362" y="254" width="34" height="30" rx="3"/><rect x="412" y="254" width="34" height="30" rx="3"/><rect x="462" y="254" width="34" height="30" rx="3"/></g>
              <path class="roof" d="M304 186H484L520 238H340z"/>
              <g class="panels">${raw(panels())}</g>
              <path class="ridge" d="M262 246L304 185H485L523 240"/>
              <path class="cable" d="M304 204V258"/>
              <path class="flow is-pv" data-flow="pv" d="M304 204V258"/>
              <rect class="inverter" x="294" y="256" width="20" height="28" rx="4"/>
              <circle class="led" cx="304" cy="264" r="2.4"/>
            </g>
          </svg>
        </div>`;

    const meter = (kind, ic, label, unit) => html`
        <div class="meter is-${kind}">
          <span class="ic">${icon(ic)}</span>
          <span class="lbl">${label}</span>
          <span class="val"><b class="num" data-val="${kind}">0</b><i>${unit}</i></span>
          <small data-note="${kind}"></small>
        </div>`;

    const renderConsole = () => html`
        <div class="day-console-h3x" data-console>
          <div class="top">
            <div class="time">
              <button class="play" type="button" data-play aria-pressed="false" aria-label="Chạy cả ngày">${icon("play")}${icon("pause")}</button>
              <div class="clock">
                <small>Hà Nội</small>
                <b class="num" data-clock>12:00</b>
              </div>
            </div>
            <div class="track">
              <svg viewBox="0 0 240 56" preserveAspectRatio="none" aria-hidden="true">
                <rect class="night" x="0" y="0" width="${E.SUN.rise * 10}" height="56"/>
                <rect class="night" x="${E.SUN.set * 10}" y="0" width="${(24 - E.SUN.set) * 10}" height="56"/>
                <path class="pv" data-curve="pv"/>
                <path class="load" data-curve="load"/>
              </svg>
              <input type="range" min="0" max="24" step="0.1" value="12" data-hour aria-label="Giờ trong ngày">
              <div class="hours num" aria-hidden="true"><span>0h</span><span>6h</span><span>12h</span><span>18h</span><span>24h</span></div>
            </div>
            <div class="opts">
              <button class="now" type="button" data-now>${icon("now")}Bây giờ</button>
              <div class="seg" role="group" aria-label="Thời tiết">
                <button type="button" data-weather="sunny" aria-pressed="true">${icon("sun")}Nắng đẹp</button>
                <button type="button" data-weather="cloudy" aria-pressed="false">${icon("cloud")}Nhiều mây</button>
              </div>
              <button class="switch" type="button" role="switch" aria-checked="false" data-outage><i></i>Mất điện lưới</button>
            </div>
          </div>

          <p class="story" data-story></p>

          <div class="meters">
            ${meter("pv", "sun", "Mái nhà phát", "kW")}
            ${meter("load", "home", "Nhà đang dùng", "kW")}
            ${meter("batt", "battery", "Pin lưu trữ", "%")}
            ${meter("grid", "pylon", "Lưới điện", "kW")}
          </div>

          <p class="legend">
            <span><i class="k-pv"></i>Mái nhà phát</span>
            <span><i class="k-load"></i>Nhà dùng</span>
            <span data-totals></span>
          </p>
        </div>`;

    // ---------- gắn vào trang ----------
    const curve = (day, key, peak, close) => {
        const pts = day.filter((_, i) => i % 3 === 0).map((s) => `${(s.h * 10).toFixed(1)},${(52 - (s[key] / peak) * 46).toFixed(1)}`);
        return close ? `M0,52L${pts.join("L")}L240,52z` : `M${pts.join("L")}L240,${(52 - (day[0][key] / peak) * 46).toFixed(1)}`;
    };

    // hero: phần tử chứa cả hai phần hiển thị; màu trời được đặt lên chính nó.
    const mount = (hero) => {
        const scene = hero.querySelector("[data-scene]");
        const panel = hero.querySelector("[data-console]");
        const $ = (sel) => hero.querySelector(sel);
        const el = {
            sun: $("[data-sun]"),
            moon: $("[data-moon]"),
            cells: [...$("[data-cells]").children],
            flows: Object.fromEntries([...hero.querySelectorAll("[data-flow]")].map((f) => [f.dataset.flow, f])),
            vals: Object.fromEntries([...hero.querySelectorAll("[data-val]")].map((f) => [f.dataset.val, f])),
            notes: Object.fromEntries([...hero.querySelectorAll("[data-note]")].map((f) => [f.dataset.note, f])),
            clock: $("[data-clock]"),
            story: $("[data-story]"),
            totals: $("[data-totals]"),
            hour: $("[data-hour]"),
            play: $("[data-play]"),
            outage: $("[data-outage]"),
            weather: [...hero.querySelectorAll("[data-weather]")],
            curves: Object.fromEntries([...hero.querySelectorAll("[data-curve]")].map((f) => [f.dataset.curve, f])),
        };

        const state = {hour: Math.round(hanoiHour() * 10) / 10, weather: "sunny", outage: false, playing: false};
        const days = new Map();
        const dayOf = () => {
            const key = `${state.weather}|${state.outage}`;
            if (!days.has(key)) days.set(key, E.simulate(state));
            return days.get(key);
        };

        const setFlow = (name, power, back) => {
            el.flows[name].style.setProperty("--on", power > 0.05 ? 1 : 0);
            el.flows[name].dataset.dir = back ? "back" : "fwd";
        };

        // Phần đổi theo từng khung hình khi kéo hoặc chạy.
        const paintMoment = () => {
            const s = E.sampleAt(dayOf(), state.hour);
            const sky = skyAt(state.hour, state.weather);
            const isDay = state.hour > E.SUN.rise && state.hour < E.SUN.set;
            hero.style.setProperty("--sky-top", sky.top);
            hero.style.setProperty("--sky-mid", sky.mid);
            hero.style.setProperty("--sky-low", sky.low);
            hero.style.setProperty("--stars", sky.stars.toFixed(2));

            const sun = onArc(sunProgress(state.hour));
            const moon = onArc(moonProgress(state.hour));
            el.sun.setAttribute("transform", `translate(${sun.x.toFixed(1)} ${sun.y.toFixed(1)})`);
            el.moon.setAttribute("transform", `translate(${moon.x.toFixed(1)} ${moon.y.toFixed(1)})`);
            scene.dataset.time = isDay ? "day" : "night";
            scene.dataset.lit = String(s.load > 0.05);
            scene.style.setProperty("--pv", clamp(s.pv / (E.SYSTEM.pvKwp * 0.62), 0, 1).toFixed(2));

            const socShare = s.soc / E.SYSTEM.battKwh;
            el.cells.forEach((cell, i) => cell.style.setProperty("--fill", clamp(socShare * el.cells.length - i, 0.12, 1).toFixed(2)));
            setFlow("pv", s.pv, false);
            setFlow("batt", Math.abs(s.batt), s.batt > 0);
            setFlow("grid", s.grid, false);

            el.vals.pv.textContent = num(s.pv, 1);
            el.vals.load.textContent = num(s.load, 1);
            el.vals.batt.textContent = num(socShare * 100);
            el.vals.grid.textContent = num(s.grid, 1);
            el.notes.pv.textContent = isDay ? `của ${num(E.SYSTEM.pvKwp, 2)} kWp trên mái` : "chờ mặt trời mọc";
            el.notes.load.textContent = state.outage ? "chỉ các tải ưu tiên" : "cả nhà";
            el.notes.batt.textContent = s.batt > 0.05 ? `đang nạp ${num(s.batt, 1)} kW` : s.batt < -0.05 ? `đang xả ${num(-s.batt, 1)} kW` : "đang nghỉ";
            el.notes.grid.textContent = state.outage ? "đang mất điện" : s.grid > 0.05 ? "đang mua điện" : "không cần mua";
            panel.dataset.grid = state.outage ? "down" : s.grid > 0.05 ? "on" : "idle";

            const story = STORY[E.situation(s, state)];
            el.clock.textContent = clock(state.hour);
            el.story.textContent = story;
            el.hour.value = state.hour;
            el.hour.setAttribute("aria-valuetext", `${clock(state.hour)}. ${story}`);
        };

        // Phần chỉ đổi khi đổi thời tiết hoặc bật tắt lưới.
        const paintDay = () => {
            const day = dayOf();
            const peak = E.SYSTEM.pvKwp * 0.66;
            el.curves.pv.setAttribute("d", curve(day, "pv", peak, true));
            el.curves.load.setAttribute("d", curve(day, "load", peak, false));
            const t = E.totals(day);
            el.totals.textContent = `Cả ngày: mái phát ${num(t.pv)} kWh, nhà dùng ${num(t.load)} kWh, mua lưới ${num(t.grid)} kWh`;
            el.weather.forEach((b) => b.setAttribute("aria-pressed", String(b.dataset.weather === state.weather)));
            el.outage.setAttribute("aria-checked", String(state.outage));
            scene.dataset.grid = state.outage ? "down" : "up";
            scene.dataset.sky = state.weather;
            paintMoment();
        };

        // Tự chạy: một vòng đồng hồ duy nhất, do đơn vị này giữ và dừng khi rời trang.
        let frame = 0;
        let last = 0;
        const tick = (now) => {
            state.hour = (state.hour + ((now - last) / 1000) * PLAY_HOURS_PER_SECOND) % 24;
            last = now;
            paintMoment();
            frame = requestAnimationFrame(tick);
        };
        const setPlaying = (playing) => {
            state.playing = playing;
            cancelAnimationFrame(frame);
            el.play.setAttribute("aria-pressed", String(playing));
            el.play.setAttribute("aria-label", playing ? "Tạm dừng" : "Chạy cả ngày");
            if (playing) {
                last = performance.now();
                frame = requestAnimationFrame(tick);
            }
        };

        el.hour.addEventListener("input", () => {
            setPlaying(false);
            state.hour = Number(el.hour.value) % 24;
            paintMoment();
        });
        el.play.addEventListener("click", () => setPlaying(!state.playing));
        $("[data-now]").addEventListener("click", () => {
            setPlaying(false);
            state.hour = hanoiHour();
            paintMoment();
        });
        el.weather.forEach((b) =>
            b.addEventListener("click", () => {
                state.weather = b.dataset.weather;
                paintDay();
            }),
        );
        el.outage.addEventListener("click", () => {
            state.outage = !state.outage;
            paintDay();
        });

        paintDay();
        return () => cancelAnimationFrame(frame);
    };

    HS.dayScene = {renderScene, renderConsole, mount};
})();
