// CP2 · The six-step solar process as a marathon course. On wide screens the section pins: scrolling runs a marker along
// a winding route past six aid stations (the steps), the odometer counts to 42.195 km, and after the finish the route
// joins a looping track, because maintenance never ends. On narrow screens the steps form a vertical route that fills.
(() => {
  const HS6 = (window.HS6 = window.HS6 || {});
  const {library, esc, clamp, numberVi, onFrame, onResize, stickyProgress, seeded} = HS6.util;
  const {icon, race} = HS6;
  const KM = race.DISTANCE_KM;
  const steps = library.services.find((s) => s.steps?.length)?.steps || [];
  const FRACS = steps.map((_, i) => i / Math.max(1, steps.length - 1));
  const ROUTE = 'M70 500 C150 505 190 430 270 428 S390 500 470 472 S570 380 515 330 S380 285 400 228 S520 160 600 190 S700 290 760 252 S822 200 845 198';
  const OVAL = {cx: 845, cy: 128, rx: 108, ry: 70};
  const OVAL_PATH = `M${OVAL.cx} ${OVAL.cy + OVAL.ry}a${OVAL.rx} ${OVAL.ry} 0 1 1 0.01 0Z`;
  const ROUTE_END = 0.8; // share of the pinned scroll spent running the route; the rest shows the loop
  // Where each station's label sits so it clears the route: [dx, dy, side].
  const TAGS = [[0, -34, 'mid'], [0, 44, 'mid'], [30, -2, 'right'], [-30, -2, 'left'], [0, -34, 'mid'], [0, 44, 'mid']];

  const kmText = (km) => (km >= KM - 0.01 ? '42,195' : numberVi(km, 1));

  // Faint contour rings behind the route, seeded so they never change.
  function contours() {
    const rnd = seeded(42);
    const centers = [[300, 360, 9], [640, 250, 7], [140, 160, 5]];
    const rings = [];
    for (const [cx, cy, count] of centers) {
      const ph = rnd() * 6.28;
      for (let k = 1; k <= count; k++) {
        const r = k * 26;
        const pts = Array.from({length: 49}, (_, i) => {
          const a = (i / 48) * Math.PI * 2;
          const wob = 1 + 0.12 * Math.sin(a * 3 + ph + k * 0.4) + 0.06 * Math.sin(a * 5 - ph);
          return `${i ? 'L' : 'M'}${(cx + Math.cos(a) * r * 1.35 * wob).toFixed(1)} ${(cy + Math.sin(a) * r * wob).toFixed(1)}`;
        });
        rings.push(`<path class="${k % 4 === 0 ? 'idx' : ''}" d="${pts.join('')}Z"/>`);
      }
    }
    return rings.join('');
  }

  function render() {
    const stations = steps
      .map((st, i) => `<g class="station" data-station="${i}">
        <circle class="ring" r="19"/>
        <circle class="dot" r="13"/>
        <text class="n" y="5">${i + 1}</text>
        <g class="tag is-${(TAGS[i] || TAGS[0])[2]}" transform="translate(${(TAGS[i] || TAGS[0])[0]} ${(TAGS[i] || TAGS[0])[1]})">
          <text class="km">KM ${kmText(FRACS[i] * KM)}</text>
          <text class="t" y="17">${esc(st.t)}</text>
        </g>
      </g>`)
      .join('');
    return `<section class="hs6-course-p6j on-dark" id="lo-trinh" data-cp="CP2" data-cp-label="Lộ trình">
      <div class="track">
        <div class="stage wrap">
          <header class="head">
            <p class="cp"><span class="cp-tag">${icon('flag', 14)} CP2</span><span>Lộ trình triển khai</span><span class="cp-km" data-cp-km></span></p>
            <h2 class="h2" data-split>Một công trình là <em>một cuộc marathon.</em></h2>
            <p class="lede" data-reveal>Sáu trạm tiếp sức, từ cuộc gọi đầu tiên đến ngày bàn giao. Qua vạch đích, chúng tôi vẫn chạy cùng bạn.</p>
            <p class="odo" aria-hidden="true"><b data-odo>0,0</b><span>km<br>/ 42,195</span></p>
          </header>
          <div class="map" aria-hidden="true">
            <svg viewBox="0 0 1000 560">
              <g class="contours">${contours()}</g>
              <path class="oval-base" d="${OVAL_PATH}"/>
              <path class="oval-lit" d="${OVAL_PATH}" pathLength="100"/>
              <text class="oval-label" x="${OVAL.cx}" y="${OVAL.cy - 4}">BẢO TRÌ</text>
              <text class="oval-sub" x="${OVAL.cx}" y="${OVAL.cy + 18}">vòng chạy dài hạn</text>
              <path class="route-base" d="${ROUTE}"/>
              <path class="route-lit" data-route d="${ROUTE}"/>
              <text class="start" x="70" y="544">XUẤT PHÁT</text>
              ${stations}
              <g class="runner" data-runner><circle class="pulse" r="16"/><circle class="body" r="9"/></g>
            </svg>
          </div>
          <ol class="steps" data-steps>
            ${steps
              .map((st, i) => `<li class="step${i === 0 ? ' is-active' : ''}" data-reveal="left">
                <p class="km">${icon('flag', 14)} Trạm ${i + 1} · km ${kmText(FRACS[i] * KM)}</p>
                <h3>${esc(st.t)}</h3>
                <p>${esc(st.d)}</p>
              </li>`)
              .join('')}
            <li class="step loop" data-reveal="left">
              <p class="km">${icon('route', 14)} Sau vạch đích · không giới hạn</p>
              <h3>Chúng tôi vẫn chạy cùng bạn</h3>
              <p>Thiết bị bảo hành 10 năm, tấm pin bền hơn 30 năm và đội kỹ thuật hỗ trợ bảo trì dài hạn suốt quá trình sử dụng.</p>
            </li>
          </ol>
        </div>
      </div>
    </section>`;
  }

  function mount(main) {
    const section = main.querySelector('.hs6-course-p6j');
    const track = section.querySelector('.track');
    const route = section.querySelector('[data-route]');
    const runner = section.querySelector('[data-runner]');
    const odo = section.querySelector('[data-odo]');
    const list = section.querySelector('[data-steps]');
    const items = [...list.children];
    const stations = [...section.querySelectorAll('[data-station]')];
    const wide = matchMedia('(min-width: 961px)');
    const length = route.getTotalLength();
    route.style.strokeDasharray = `${length} ${length}`;

    stations.forEach((g, i) => {
      const p = route.getPointAtLength(FRACS[i] * length);
      g.setAttribute('transform', `translate(${p.x.toFixed(1)} ${p.y.toFixed(1)})`);
    });

    let active = -1;
    const setActive = (index) => {
      if (index === active) return;
      active = index;
      items.forEach((li, k) => {
        li.classList.toggle('is-active', k === index);
        li.classList.toggle('is-past', k < index);
      });
      stations.forEach((g, k) => g.classList.toggle('is-passed', k <= index));
      section.classList.toggle('is-looping', index >= steps.length);
    };

    function update() {
      if (!wide.matches) {
        // Narrow: the route is a line down the list that fills as the list scrolls past the middle of the screen.
        const r = list.getBoundingClientRect();
        const p = clamp((innerHeight * 0.62 - r.top) / r.height, 0, 1);
        list.style.setProperty('--fill', p.toFixed(4));
        route.style.strokeDashoffset = String(length * (1 - p));
        odo.textContent = kmText(p * KM);
        const index = items.findLastIndex((li) => li.getBoundingClientRect().top < innerHeight * 0.62);
        setActive(index);
        return;
      }
      const p = stickyProgress(track);
      const run = clamp(p / ROUTE_END, 0, 1);
      route.style.strokeDashoffset = String(length * (1 - run));
      const pt = route.getPointAtLength(run * length);
      runner.setAttribute('transform', `translate(${pt.x.toFixed(1)} ${pt.y.toFixed(1)})`);
      odo.textContent = kmText(run * KM);
      setActive(p > ROUTE_END + 0.05 ? steps.length : Math.min(steps.length - 1, Math.floor(run * (steps.length - 1) + 1e-6)));
    }

    const stopFrame = onFrame(update);
    const stopResize = onResize(update);
    return () => {
      stopFrame();
      stopResize();
    };
  }

  HS6.course = {render, mount};
})();
