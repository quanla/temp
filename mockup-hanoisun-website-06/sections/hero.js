// Start line. A living topographic map whose hill follows the pointer (and rests under the sun), three ridges with a
// trail that draws itself up to the summit, and the sun as a sports-watch face: Hà Nội's daylight on a 24-hour ring
// and what a 10 kWp roof makes right now. A short countdown fires the visitor's race clock.
(() => {
  const HS6 = (window.HS6 = window.HS6 || {});
  const {library, esc, clamp, numberVi, onFrame, onResize, reduced, finePointer, seeded, projects} = HS6.util;
  const {icon, sun, topo, race} = HS6;
  const {site} = library;
  const KWP = 10;
  const DIAL = {c: 160, r: 136};

  const SPLITS = [
    {value: '2016', label: 'Kinh nghiệm thi công từ năm'},
    {value: '35', count: 35, unit: 'kV', label: 'Cấp điện áp thi công'},
    {value: '30', count: 30, unit: '+ năm', label: 'Tuổi thọ tấm pin'},
    {value: '10', count: 10, unit: 'năm', label: 'Bảo hành thiết bị'},
    {value: '80', count: 80, pre: '>', unit: '%', label: 'Hiệu suất sau 25 năm'},
    {value: String(projects.length), count: projects.length, unit: 'công trình', label: 'Tiêu biểu đã công bố'},
  ];

  // Angle on the 24-hour dial: midnight at the bottom, 06 on the left, noon on top, 18 on the right.
  const dialPoint = (hours, r = DIAL.r) => {
    const a = ((hours / 24) * 360 + 180) * (Math.PI / 180);
    return [DIAL.c + r * Math.sin(a), DIAL.c - r * Math.cos(a)];
  };
  const arc = (from, to, r = DIAL.r) => {
    const span = (((to - from) % 24) + 24) % 24;
    const [x1, y1] = dialPoint(from, r);
    const [x2, y2] = dialPoint(from + span, r);
    return `M${x1.toFixed(2)} ${y1.toFixed(2)}A${r} ${r} 0 ${span > 12 ? 1 : 0} 1 ${x2.toFixed(2)} ${y2.toFixed(2)}`;
  };

  function dial() {
    const ticks = Array.from({length: 48}, (_, i) => {
      const h = i / 2;
      const major = i % 12 === 0;
      const hour = i % 2 === 0;
      const [x1, y1] = dialPoint(h, DIAL.r + 12);
      const [x2, y2] = dialPoint(h, DIAL.r + (major ? 22 : hour ? 18 : 15));
      return `<line class="${major ? 'major' : hour ? 'hour' : ''}" x1="${x1.toFixed(1)}" y1="${y1.toFixed(1)}" x2="${x2.toFixed(1)}" y2="${y2.toFixed(1)}"/>`;
    }).join('');
    const labels = [0, 6, 12, 18]
      .map((h) => {
        const [x, y] = dialPoint(h, DIAL.r - 22);
        return `<text x="${x.toFixed(1)}" y="${(y + 4).toFixed(1)}">${String(h).padStart(2, '0')}</text>`;
      })
      .join('');
    return `<svg class="dial" viewBox="0 0 320 320" aria-hidden="true">
      <g class="ticks">${ticks}</g>
      <circle class="track" cx="${DIAL.c}" cy="${DIAL.c}" r="${DIAL.r}"/>
      <path class="night" data-night d=""/>
      <path class="day" data-day d="" pathLength="1"/>
      <g class="labels">${labels}</g>
      <g class="now" data-now><circle r="11"/><circle class="core" r="4.5"/></g>
    </svg>`;
  }

  function render() {
    return `<section class="hs6-hero-k4b on-dark" id="xuat-phat" data-cp="START" data-cp-label="Xuất phát">
      <div class="sky" aria-hidden="true"></div>
      <canvas class="topo" aria-hidden="true"></canvas>
      <div class="glow" aria-hidden="true"></div>
      <div class="stage wrap">
        <div class="copy">
          <p class="cp"><span class="cp-tag">${icon('flag', 14)} Start</span><span>${esc(site.short)} · ${esc(site.slogan)}</span></p>
          <h1 class="title" data-split>Năng lượng cho <span class="em-wrap"><em>chặng đường dài.</em><svg class="squiggle" viewBox="0 0 300 20" preserveAspectRatio="none" aria-hidden="true"><path pathLength="1" d="M2 16 L28 13 L44 15 L70 8 L88 11 L112 4 L130 9 L152 6 L170 12 L196 7 L214 10 L236 5 L258 12 L280 9 L298 14"/></svg></span></h1>
          <p class="lede" data-reveal style="--d:500">${esc(site.name)} tư vấn, thiết kế và thi công điện mặt trời, điện gió, trạm sạc, hệ thống điện, điều hòa thông gió và PCCC. Như một người chạy đường dài, chúng tôi đi cùng công trình từ buổi khảo sát đầu tiên đến nhiều năm bảo trì sau đó.</p>
          <div class="ctas" data-reveal style="--d:700">
            <a class="btn btn-sun" href="#ve-dich">Nhận tư vấn miễn phí ${icon('arrow', 18)}</a>
            <a class="btn btn-ghost" href="#lo-trinh">${icon('route', 18)} Xem lộ trình 42,195 km</a>
          </div>
        </div>
        <div class="sunbox" data-sunbox>
          <p class="live-tag"><span class="dot"></span> Trực tiếp · Mặt trời Hà Nội</p>
          <figure class="watch is-counting" data-watch>
            <span class="halo" aria-hidden="true"></span>
            ${dial()}
            <div class="face">
              <p class="count" data-count-face aria-hidden="true"></p>
              <div class="live" aria-live="polite">
                <p class="where">${icon('pin', 13)} Hà Nội · <span data-clock>--:--</span></p>
                <p class="value"><span data-kw>0,0</span><small>kW</small></p>
                <p class="what" data-what>hệ ${KWP} kWp đang phát, ước tính trời quang</p>
                <p class="meta">
                  <span title="Độ cao mặt trời">${icon('sun', 13)}<b data-alt>--°</b></span>
                  <span title="Mặt trời mọc">↑<b data-rise>--:--</b></span>
                  <span title="Mặt trời lặn">↓<b data-set>--:--</b></span>
                </p>
              </div>
            </div>
          </figure>
        </div>
      </div>
      <svg class="ridges" aria-hidden="true">
        <defs>
          <linearGradient id="hs6-rim" gradientUnits="userSpaceOnUse" data-rim>
            <stop offset="0" stop-color="#f8a022" stop-opacity="0"/>
            <stop offset=".5" stop-color="#ffcf7a" stop-opacity=".95"/>
            <stop offset="1" stop-color="#f8a022" stop-opacity="0"/>
          </linearGradient>
        </defs>
        <g class="layer back" data-layer="back"><path data-ridge="back"/></g>
        <g class="layer mid" data-layer="mid"><path data-ridge="mid"/></g>
        <g class="layer front">
          <path data-ridge="front"/>
          <path class="rim" data-rim-line/>
          <path class="trail-base" data-trail-base/>
          <path class="trail" data-trail/>
          <circle class="lamp" data-lamp r="5"/>
          <g class="summit" data-summit>
            <line x1="0" y1="0" x2="0" y2="-34"/>
            <path class="flag" d="M0 -34 L24 -28 L0 -21 Z"/>
          </g>
        </g>
      </svg>
      <ul class="splits" aria-label="Chỉ số chặng">
        ${SPLITS.map((s, i) => `<li style="--d:${900 + i * 90}">
          <span class="lap">Split ${String(i + 1).padStart(2, '0')}</span>
          <b class="num">${s.pre ? `<i>${s.pre}</i>` : ''}<span${s.count ? ` data-count="${s.count}"` : ''}>${s.value}</span>${s.unit ? `<small>${s.unit}</small>` : ''}</b>
          <span class="lbl">${s.label}</span>
        </li>`).join('')}
      </ul>
    </section>`;
  }

  // One mountain ridge: a pointed peak at (peakX, peakY) settling to `base`, with seeded roughness on its flanks.
  function ridge(W, {seed, base, peakX, peakY, spread, rough}) {
    const rnd = seeded(seed);
    const ph = [rnd(), rnd(), rnd(), rnd()].map((v) => v * Math.PI * 2);
    const points = [];
    for (let x = -30; x <= W + 30; x += 6) {
      const g = Math.exp(-((Math.abs(x - peakX) / spread) ** 1.25));
      const n =
        Math.sin(x * 0.0042 + ph[0]) * 0.5 +
        Math.sin(x * 0.011 + ph[1]) * 0.3 +
        Math.sin(x * 0.029 + ph[2]) * 0.14 +
        Math.sin(x * 0.083 + ph[3]) * 0.06;
      points.push([x, base - (base - peakY) * g + rough * n * (1 - 0.9 * g)]);
    }
    return points;
  }
  const toLine = (pts) => pts.map(([x, y], i) => `${i ? 'L' : 'M'}${x.toFixed(1)} ${y.toFixed(1)}`).join('');
  const toArea = (pts, H) => `${toLine(pts)}L${pts[pts.length - 1][0].toFixed(1)} ${H + 10}L${pts[0][0].toFixed(1)} ${H + 10}Z`;

  function mount(main) {
    const section = main.querySelector('.hs6-hero-k4b');
    const canvas = section.querySelector('.topo');
    const glow = section.querySelector('.glow');
    const sunbox = section.querySelector('[data-sunbox]');
    const watch = section.querySelector('[data-watch]');
    const svg = section.querySelector('.ridges');
    const layers = {back: svg.querySelector('[data-layer="back"]'), mid: svg.querySelector('[data-layer="mid"]')};
    const trail = svg.querySelector('[data-trail]');
    const lamp = svg.querySelector('[data-lamp]');
    const summit = svg.querySelector('[data-summit]');
    const copy = section.querySelector('.copy');
    const q = (sel) => watch.querySelector(sel);
    const ui = {
      day: q('[data-day]'), night: q('[data-night]'), now: q('[data-now]'), clock: q('[data-clock]'), kw: q('[data-kw]'),
      what: q('[data-what]'), alt: q('[data-alt]'), rise: q('[data-rise]'), set: q('[data-set]'), count: q('[data-count-face]'),
    };

    const map = topo.createTopo(canvas);
    let sunPoint = [0, 0];
    let trailLength = 0;
    let trailDrawn = false;
    let lastKw = 0;
    const timers = [];

    // ---- the sun watch ----
    function paint(countFrom) {
      const snap = sun.snapshot(new Date(), site.map, KWP);
      if (snap.rise !== null && snap.set !== null) {
        ui.day.setAttribute('d', arc(snap.rise, snap.set));
        ui.night.setAttribute('d', arc(snap.set, snap.rise));
      }
      const [nx, ny] = dialPoint(snap.hours);
      ui.now.setAttribute('transform', `translate(${nx.toFixed(1)} ${ny.toFixed(1)})`);
      ui.clock.textContent = sun.hhmm(snap.hours);
      ui.alt.textContent = `${Math.round(snap.altitude)}°`;
      ui.rise.textContent = sun.hhmm(snap.rise);
      ui.set.textContent = sun.hhmm(snap.set);
      ui.what.textContent = snap.isDay
        ? `hệ ${KWP} kWp đang phát, ước tính trời quang`
        : `Mặt trời đã lặn. Pin lưu trữ tiếp sức tới ${sun.hhmm(snap.rise)}`;
      watch.classList.toggle('is-night', !snap.isDay);
      section.classList.toggle('is-night', !snap.isDay);
      if (countFrom === undefined) {
        ui.kw.textContent = numberVi(snap.kw, 1);
      } else {
        const t0 = performance.now();
        const step = (now) => {
          const t = clamp((now - t0) / 1100, 0, 1);
          ui.kw.textContent = numberVi(countFrom + (snap.kw - countFrom) * (1 - (1 - t) ** 3), 1);
          if (t < 1) requestAnimationFrame(step);
        };
        requestAnimationFrame(step);
      }
      lastKw = snap.kw;
    }

    // ---- ridges, trail and the summit under the sun ----
    function layout() {
      // Offsets, not bounding boxes: the sun is mid-sunrise and the sunbox carries a parallax transform.
      const W = section.offsetWidth;
      const H = section.offsetHeight;
      const stage = sunbox.offsetParent;
      const sx = stage.offsetLeft + sunbox.offsetLeft + sunbox.offsetWidth / 2;
      const watchTop = stage.offsetTop + sunbox.offsetTop + watch.offsetTop;
      const wh = watch.offsetHeight;
      const sy = Math.min(H - 150, watchTop + wh + 44);
      const narrow = W < 760;
      sunPoint = [sx, watchTop + wh / 2];
      svg.setAttribute('viewBox', `0 0 ${W} ${H}`);
      section.style.setProperty('--sx', `${sx}px`);
      section.style.setProperty('--sy', `${sunPoint[1]}px`);

      const front = ridge(W, {seed: 3, base: H - (narrow ? 70 : 96), peakX: sx, peakY: sy, spread: W * (narrow ? 0.34 : 0.15), rough: narrow ? 18 : 30});
      const mid = ridge(W, {seed: 8, base: H - (narrow ? 120 : 170), peakX: sx - W * 0.3, peakY: sy + (narrow ? 70 : 110), spread: W * 0.2, rough: 36});
      const back = ridge(W, {seed: 21, base: H - (narrow ? 150 : 230), peakX: sx + W * 0.22, peakY: sy + 30, spread: W * 0.24, rough: 44});
      svg.querySelector('[data-ridge="front"]').setAttribute('d', toArea(front, H));
      svg.querySelector('[data-ridge="mid"]').setAttribute('d', toArea(mid, H));
      svg.querySelector('[data-ridge="back"]').setAttribute('d', toArea(back, H));

      const rim = svg.querySelector('[data-rim]');
      rim.setAttribute('x1', sx - W * 0.22);
      rim.setAttribute('x2', sx + W * 0.22);
      svg.querySelector('[data-rim-line]').setAttribute('d', toLine(front.filter(([x]) => Math.abs(x - sx) < W * 0.24)));

      // The trail climbs the front ridge's face from the left edge to the summit, wandering a little.
      const startX = narrow ? 8 : W * 0.04;
      const climb = front.filter(([x]) => x >= startX && x <= sx);
      const path = climb.map(([x, y], i) => [x, y + 9 + Math.sin(i * 0.9) * 3 * (1 - i / climb.length)]);
      path.push([sx, sy + 2]);
      const d = toLine(path);
      svg.querySelector('[data-trail-base]').setAttribute('d', d);
      trail.setAttribute('d', d);
      trailLength = trail.getTotalLength();
      trail.style.strokeDasharray = `${trailLength} ${trailLength}`;
      trail.style.strokeDashoffset = trailDrawn ? '0' : String(trailLength);
      const head = trailDrawn ? trail.getPointAtLength(trailLength) : trail.getPointAtLength(0);
      lamp.setAttribute('cx', head.x);
      lamp.setAttribute('cy', head.y);
      summit.setAttribute('transform', `translate(${sx.toFixed(1)} ${(sy + 2).toFixed(1)})`);

      map.resize();
      map.setTarget(sunPoint[0], sunPoint[1], 0.75, true);
      if (reduced.matches) map.renderOnce();
    }

    function drawTrail() {
      if (reduced.matches || !trailLength) {
        trailDrawn = true;
        layout();
        return;
      }
      const t0 = performance.now();
      const duration = 3200;
      const step = (now) => {
        const t = clamp((now - t0) / duration, 0, 1);
        const eased = 1 - (1 - t) ** 2.4;
        const len = trailLength * eased;
        trail.style.strokeDashoffset = String(trailLength - len);
        const p = trail.getPointAtLength(len);
        lamp.setAttribute('cx', p.x);
        lamp.setAttribute('cy', p.y);
        if (t < 1) requestAnimationFrame(step);
        else {
          trailDrawn = true;
          section.classList.add('is-summited');
        }
      };
      requestAnimationFrame(step);
    }

    // ---- countdown, then the start gun ----
    function go() {
      watch.classList.remove('is-counting');
      section.classList.add('is-started');
      race.start();
      paint(0);
      drawTrail();
    }

    layout();
    paint();
    ui.kw.textContent = '0,0';
    if (reduced.matches) {
      go();
    } else {
      ['3', '2', '1', 'Xuất phát!'].forEach((label, i) => {
        timers.push(setTimeout(() => {
          ui.count.textContent = label;
          ui.count.classList.remove('pop');
          void ui.count.offsetWidth;
          ui.count.classList.add('pop');
          ui.count.classList.toggle('go', i === 3);
        }, 500 + i * 720));
      });
      timers.push(setTimeout(go, 500 + 3 * 720 + 700));
    }
    const clock = setInterval(() => paint(lastKw), 30000);

    // ---- the hill follows the pointer, and goes home to the sun ----
    const onMove = (e) => {
      const r = section.getBoundingClientRect();
      map.setTarget(e.clientX - r.left, e.clientY - r.top, 1.05);
    };
    const onLeave = () => map.setTarget(sunPoint[0], sunPoint[1], 0.75);
    if (finePointer.matches) {
      section.addEventListener('pointermove', onMove);
      section.addEventListener('pointerleave', onLeave);
    }

    // Only animate the map while the hero is on screen.
    const io = new IntersectionObserver(([entry]) => {
      if (reduced.matches) return;
      if (entry.isIntersecting) map.start();
      else map.stop();
    });
    io.observe(section);

    // Depth on scroll: far ridges lag, the sun sinks slower than the page. In the stacked phone layout the watch sits
    // right above the summit, so it stays put there instead of sinking into the mountain.
    const stacked = matchMedia('(max-width: 960px)');
    const stopFrame = onFrame(() => {
      const y = clamp(scrollY / Math.max(1, section.offsetHeight), 0, 1);
      if (y >= 1 || reduced.matches) return;
      layers.back.style.transform = `translateY(${(y * 110).toFixed(1)}px)`;
      layers.mid.style.transform = `translateY(${(y * 60).toFixed(1)}px)`;
      sunbox.style.transform = stacked.matches ? '' : `translateY(${(y * 160).toFixed(1)}px)`;
      glow.style.transform = `translateY(${(y * 140).toFixed(1)}px)`;
      copy.style.opacity = String(1 - y * 0.9);
    });
    const stopResize = onResize(layout);
    if (document.fonts?.ready) document.fonts.ready.then(layout);

    return () => {
      timers.forEach(clearTimeout);
      clearInterval(clock);
      io.disconnect();
      map.destroy();
      stopFrame();
      stopResize();
      section.removeEventListener('pointermove', onMove);
      section.removeEventListener('pointerleave', onLeave);
    };
  }

  HS6.hero = {render, mount};
})();
