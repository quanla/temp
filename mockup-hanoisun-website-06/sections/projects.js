// CP3 · Projects. First the climb: every kWp of solar CTH installed counts as one metre, so the published portfolio
// becomes an elevation profile from 2018 to today, measured against Fansipan and Everest; every project is a waypoint.
// Then the trail log: projects as activity cards with their stats, filterable by field.
(() => {
  const HS6 = (window.HS6 = window.HS6 || {});
  const {library, esc, clamp, numberVi, dateParts, capacityKwp, seeded, placeOf, fieldOf, projects, onResize, reduced} = HS6.util;
  const {icon} = HS6;
  const {site} = library;
  const PEAKS = [
    {name: 'Fansipan', m: 3147},
    {name: 'Everest', m: 8849},
  ];
  const PAGE = 6;
  const DAY = 86400000;
  const T0 = Date.UTC(2017, 9, 1);
  const T1 = Date.UTC(2027, 1, 1);
  const YMAX = 9700;

  // Projects oldest first, each with the running total of kWp once it is built.
  const climb = (() => {
    let total = 0;
    return [...projects]
      .sort((a, b) => (a.date < b.date ? -1 : a.date > b.date ? 1 : 0))
      .map((p) => {
        const kwp = capacityKwp(p.cap);
        if (kwp) total += kwp;
        return {p, kwp, total, t: Date.parse(p.date)};
      });
  })();
  const TOTAL = climb.length ? climb[climb.length - 1].total : 0;

  // Profile vertices: level ground until shortly before each solar project, then up to the new total.
  const profile = (() => {
    const pts = [[T0, 0]];
    let level = 0;
    for (const c of climb) {
      if (!c.kwp) continue;
      pts.push([Math.max(pts[pts.length - 1][0], c.t - 55 * DAY), level]);
      level = c.total;
      pts.push([c.t, level]);
    }
    pts.push([clamp(Date.now(), pts[pts.length - 1][0], T1), level]);
    return pts;
  })();

  const altAt = (t) => {
    if (t <= profile[0][0]) return 0;
    for (let i = 1; i < profile.length; i++) {
      const [t1, v1] = profile[i];
      const [t0, v0] = profile[i - 1];
      if (t <= t1) return t1 === t0 ? v1 : v0 + ((v1 - v0) * (t - t0)) / (t1 - t0);
    }
    return profile[profile.length - 1][1];
  };

  const provinces = new Set(projects.map((p) => p.prov).filter(Boolean)).size;
  const fieldCount = new Set(projects.map((p) => p.field)).size;

  // ---- chart geometry, in pixels of the current chart box ----
  function geometry(W, H) {
    const narrow = W < 640;
    const pad = {l: narrow ? 46 : 70, r: narrow ? 12 : 24, t: 30, b: 36};
    const x = (t) => pad.l + ((t - T0) / (T1 - T0)) * (W - pad.l - pad.r);
    const tAt = (px) => T0 + ((px - pad.l) / (W - pad.l - pad.r)) * (T1 - T0);
    const y = (v) => H - pad.b - (v / YMAX) * (H - pad.t - pad.b);
    return {W, H, pad, x, y, tAt, narrow};
  }

  function chartSvg(g) {
    const {W, H, pad, x, y, narrow} = g;
    const grid = [0, 2000, 4000, 6000, 8000]
      .map((v) => `<line class="gl" x1="${pad.l}" x2="${W - pad.r}" y1="${y(v).toFixed(1)}" y2="${y(v).toFixed(1)}"/>
        <text class="gt" x="${pad.l - 10}" y="${(y(v) + 4).toFixed(1)}">${numberVi(v)}${narrow ? '' : ' m'}</text>`)
      .join('');
    const years = [];
    for (let yr = 2018; yr <= 2026; yr++) {
      const tx = x(Date.UTC(yr, 0, 1)).toFixed(1);
      years.push(`<line class="yt" x1="${tx}" x2="${tx}" y1="${H - pad.b}" y2="${H - pad.b + 6}"/>
        <text class="yl" x="${tx}" y="${H - pad.b + 22}">${narrow ? `'${String(yr).slice(2)}` : yr}</text>`);
    }
    const peaks = PEAKS.map((pk) => `<g class="peak" data-peak="${pk.m}">
        <line x1="${pad.l}" x2="${W - pad.r}" y1="${y(pk.m).toFixed(1)}" y2="${y(pk.m).toFixed(1)}"/>
        <text x="${W - pad.r - 4}" y="${(y(pk.m) - 9).toFixed(1)}">▲ ${pk.name} · ${numberVi(pk.m)} m</text>
      </g>`).join('');
    const line = profile.map(([t, v], i) => `${i ? 'L' : 'M'}${x(t).toFixed(1)} ${y(v).toFixed(1)}`).join('');
    const end = profile[profile.length - 1];
    const area = `${line}L${x(end[0]).toFixed(1)} ${y(0).toFixed(1)}L${x(T0).toFixed(1)} ${y(0).toFixed(1)}Z`;
    return `<svg class="plot" viewBox="0 0 ${W} ${H}" width="${W}" height="${H}" aria-hidden="true">
      <defs>
        <linearGradient id="hs6-climb-fill" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stop-color="#f8a022" stop-opacity=".5"/>
          <stop offset="1" stop-color="#f8a022" stop-opacity=".02"/>
        </linearGradient>
        <clipPath id="hs6-climb-clip"><rect data-reveal-rect x="0" y="0" width="0" height="${H}"/></clipPath>
      </defs>
      <g class="grid">${grid}</g>
      <g class="years">${years.join('')}</g>
      <g class="peaks">${peaks}</g>
      <g clip-path="url(#hs6-climb-clip)">
        <path class="area" d="${area}"/>
        <path class="line" d="${line}"/>
      </g>
    </svg>`;
  }

  // Waypoint buttons over the plot. Projects on the same spot stack upward like a cairn.
  function waypoints(g) {
    const placed = [];
    return climb
      .map((c) => {
        let px = g.x(c.t);
        let py = g.y(c.total);
        let lift = 0;
        while (placed.some(([qx, qy]) => Math.abs(qx - px) < 12 && Math.abs(qy - (py - lift)) < 14)) lift += 15;
        py -= lift;
        placed.push([px, py]);
        const f = fieldOf(c.p.field);
        return `<button type="button" class="wp ${c.kwp ? 'is-climb' : ''}" style="left:${px.toFixed(1)}px; top:${py.toFixed(1)}px"
          data-open-post="${c.p.id}" data-wp="${c.p.id}" aria-label="${esc(c.p.title)}, ${dateParts(c.p.date).short}">
          ${icon(f?.icon || 'spark', 12)}
        </button>`;
      })
      .join('');
  }

  function tip(c) {
    const p = c.p;
    const f = fieldOf(p.field);
    const place = placeOf(p);
    return `<img src="${esc(p.image)}" alt="">
      <div>
        <p class="meta">${dateParts(p.date).short}${f ? ` · ${esc(f.short || f.label)}` : ''}</p>
        <p class="t">${esc(p.title)}</p>
        <p class="s">${c.kwp ? `<b>+${numberVi(c.kwp, c.kwp % 1 ? 2 : 0)} m</b> · ` : ''}${esc(place || '')}</p>
      </div>`;
  }

  // A made-up GPS squiggle for the card's map thumbnail, seeded by the project id.
  function gps(seed) {
    const rnd = seeded(seed);
    let x = 12 + rnd() * 12;
    let y = 24 + rnd() * 20;
    let a = rnd() * Math.PI * 2;
    const pts = [[x, y]];
    for (let i = 0; i < 24; i++) {
      a += (rnd() - 0.5) * 1.4;
      x += Math.cos(a) * 5.2;
      y += Math.sin(a) * 5.2;
      if (x < 8 || x > 88) a = Math.PI - a;
      if (y < 8 || y > 56) a = -a;
      x = clamp(x, 8, 88);
      y = clamp(y, 8, 56);
      pts.push([x, y]);
    }
    const d = pts.map(([px, py], i) => `${i ? 'L' : 'M'}${px.toFixed(1)} ${py.toFixed(1)}`).join('');
    const [sx, sy] = pts[0];
    const [ex, ey] = pts[pts.length - 1];
    return `<svg class="gps" viewBox="0 0 96 64" aria-hidden="true"><path d="${d}"/><circle class="s" cx="${sx.toFixed(1)}" cy="${sy.toFixed(1)}" r="3"/><circle class="e" cx="${ex.toFixed(1)}" cy="${ey.toFixed(1)}" r="3.6"/></svg>`;
  }

  function card(p, i) {
    const f = fieldOf(p.field);
    const d = dateParts(p.date);
    const place = placeOf(p);
    const stats = [p.cap && ['Công suất', p.cap], p.store && ['Lưu trữ', p.store]].filter(Boolean);
    if (stats.length < 2 && f) stats.push(['Lĩnh vực', f.short || f.label]);
    stats.push(['Năm', d.y]);
    return `<li class="act" style="--d:${(i % PAGE) * 70}">
      <article>
        <header class="who">
          <span class="av"><img src="${esc(site.logo)}" alt=""></span>
          <div>
            <p class="name">CTH-E</p>
            <p class="when">${d.short}${place ? ` · ${esc(place)}` : ''}</p>
          </div>
          <span class="kind" title="${esc(f?.label || '')}">${icon(f?.icon || 'spark', 18)}</span>
        </header>
        <h4><button type="button" data-open-post="${p.id}">${esc(p.title)}</button></h4>
        <dl class="stats">${stats.map(([k, v]) => `<div><dt>${k}</dt><dd>${esc(v)}</dd></div>`).join('')}</dl>
        <figure class="ph"><img src="${esc(p.image)}" alt="" loading="lazy">${gps(p.id)}</figure>
      </article>
    </li>`;
  }

  function render() {
    const fields = site.fields.filter((f) => projects.some((p) => p.field === f.id));
    return `<section class="hs6-projects-w9e" id="du-an" data-cp="CP3" data-cp-label="Dự án">
      <div class="wrap">
        <header class="head">
          <div>
            <p class="cp"><span class="cp-tag">${icon('flag', 14)} CP3</span><span>Dự án</span><span class="cp-km" data-cp-km></span></p>
            <h2 class="h2" data-split>Leo dốc từ 2018. <em>Đã vượt Fansipan.</em></h2>
            <p class="lede" data-reveal>Quy ước của người mê leo núi: mỗi kWp điện mặt trời CTH lắp đặt là một mét leo. Cộng dồn các công trình đã công bố trên hanoisun.com, đường leo vượt đỉnh Fansipan từ năm 2022 và đang hướng tới Everest.</p>
          </div>
          <div class="hud" data-reveal="right">
            <p class="lbl">${icon('mountain', 16)} Độ cao tích lũy</p>
            <p class="alt"><b data-alt>${numberVi(Math.round(TOTAL))}</b><small>m</small></p>
            <dl>
              <div><dt>Công trình</dt><dd>${projects.length}</dd></div>
              <div><dt>Tỉnh thành</dt><dd>${provinces}</dd></div>
              <div><dt>Lĩnh vực</dt><dd>${fieldCount}</dd></div>
              <div><dt>Còn tới Everest</dt><dd>${numberVi(Math.max(0, 8849 - Math.round(TOTAL)))} m</dd></div>
            </dl>
          </div>
        </header>
        <figure class="chart" data-chart data-reveal="scale">
          <div class="box" data-box></div>
          <figcaption>
            <span><i class="key climb"></i> Công trình điện mặt trời (mỗi kWp = 1 m)</span>
            <span><i class="key flat"></i> Công trình khác: điện gió, trạm sạc, hệ thống điện, điều hòa, PCCC</span>
          </figcaption>
        </figure>
        <div class="log" id="nhat-ky">
          <header class="log-head">
            <h3>${icon('route', 22)} Nhật ký hành trình</h3>
            <div class="filters" role="group" aria-label="Lọc theo lĩnh vực">
              <button type="button" class="chip" data-filter="all" aria-pressed="true">Tất cả <span class="n">${projects.length}</span></button>
              ${fields
                .map((f) => `<button type="button" class="chip" data-filter="${esc(f.id)}" aria-pressed="false">${icon(f.icon, 16)} ${esc(f.short || f.label)} <span class="n">${projects.filter((p) => p.field === f.id).length}</span></button>`)
                .join('')}
            </div>
          </header>
          <ul class="feed" data-feed></ul>
          <div class="more"><button type="button" class="btn btn-line" data-more hidden></button></div>
        </div>
      </div>
    </section>`;
  }

  function mount(main) {
    const section = main.querySelector('.hs6-projects-w9e');
    const chart = section.querySelector('[data-chart]');
    const box = section.querySelector('[data-box]');
    const altEl = section.querySelector('[data-alt]');
    const feed = section.querySelector('[data-feed]');
    const more = section.querySelector('[data-more]');
    const log = section.querySelector('.log');
    const filterButtons = [...section.querySelectorAll('[data-filter]')];
    const byId = new Map(climb.map((c) => [String(c.p.id), c]));

    // ---- the climb ----
    let g = null;
    let played = false;
    let progress = 0; // 0..1 of the reveal
    let raf = 0;

    function drawChart() {
      const W = box.clientWidth;
      const H = box.clientHeight;
      if (!W || !H) return;
      g = geometry(W, H);
      box.innerHTML = `${chartSvg(g)}
        <div class="wps">${waypoints(g)}</div>
        <div class="climber" data-climber><span data-climber-alt></span></div>
        <div class="tip" data-tip hidden></div>`;
      setReveal(progress);
    }

    function setReveal(p) {
      if (!g) return;
      const xEdge = g.pad.l + p * (g.W - g.pad.l - g.pad.r);
      box.querySelector('[data-reveal-rect]').setAttribute('width', xEdge.toFixed(1));
      const alt = altAt(g.tAt(xEdge));
      const climber = box.querySelector('[data-climber]');
      climber.style.left = `${xEdge}px`;
      climber.style.top = `${g.y(alt)}px`;
      climber.querySelector('[data-climber-alt]').textContent = `${numberVi(Math.round(alt))} m`;
      climber.classList.toggle('is-done', p >= 1);
      altEl.textContent = numberVi(Math.round(alt));
      box.querySelectorAll('.wp').forEach((wp) => {
        const c = byId.get(wp.dataset.wp);
        wp.classList.toggle('is-on', g.x(c.t) <= xEdge + 1);
      });
      box.querySelectorAll('[data-peak]').forEach((pk) => pk.classList.toggle('is-passed', alt >= Number(pk.dataset.peak)));
    }

    function play() {
      if (played) return;
      played = true;
      if (reduced.matches) {
        progress = 1;
        setReveal(1);
        return;
      }
      const t0 = performance.now();
      const duration = 3400;
      const step = (now) => {
        const t = clamp((now - t0) / duration, 0, 1);
        progress = t < 0.5 ? 2 * t * t : 1 - (-2 * t + 2) ** 2 / 2;
        setReveal(progress);
        if (t < 1) raf = requestAnimationFrame(step);
      };
      raf = requestAnimationFrame(step);
    }

    // Preview card for the waypoint under the pointer or in focus.
    const showTip = (wp) => {
      const tipEl = box.querySelector('[data-tip]');
      const c = byId.get(wp.dataset.wp);
      if (!tipEl || !c) return;
      tipEl.innerHTML = tip(c);
      tipEl.hidden = false;
      const left = clamp(parseFloat(wp.style.left) - 130, 6, box.clientWidth - 266);
      const top = parseFloat(wp.style.top);
      tipEl.style.left = `${left}px`;
      tipEl.classList.toggle('below', top < 200);
      tipEl.style.top = top < 200 ? `${top + 18}px` : `${top - 18}px`;
    };
    const hideTip = () => {
      const tipEl = box.querySelector('[data-tip]');
      if (tipEl) tipEl.hidden = true;
    };
    const over = (e) => {
      const wp = e.target.closest('.wp');
      if (wp) showTip(wp);
    };
    const out = (e) => {
      if (e.target.closest('.wp') && !e.relatedTarget?.closest?.('.wp')) hideTip();
    };
    box.addEventListener('pointerover', over);
    box.addEventListener('pointerout', out);
    box.addEventListener('focusin', over);
    box.addEventListener('focusout', hideTip);

    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          play();
          io.disconnect();
        }
      },
      {threshold: 0.4},
    );
    io.observe(chart);

    // ---- the log ----
    let filter = 'all';
    let expanded = false;
    const cardIo = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (!entry.isIntersecting) continue;
          entry.target.classList.add('is-in');
          cardIo.unobserve(entry.target);
        }
      },
      {rootMargin: '0px 0px -8% 0px'},
    );

    function renderFeed() {
      const list = filter === 'all' ? projects : projects.filter((p) => p.field === filter);
      const shown = expanded ? list : list.slice(0, PAGE);
      feed.innerHTML = shown.map(card).join('');
      feed.querySelectorAll('.act').forEach((li) => cardIo.observe(li));
      const rest = list.length - shown.length;
      more.hidden = rest <= 0;
      more.innerHTML = `${icon('plus', 18)} Xem thêm ${rest} công trình`;
      filterButtons.forEach((b) => b.setAttribute('aria-pressed', String(b.dataset.filter === filter)));
    }

    const onFilter = (e) => {
      const b = e.target.closest('[data-filter]');
      if (!b) return;
      filter = b.dataset.filter;
      expanded = false;
      renderFeed();
    };
    const onMore = () => {
      expanded = true;
      renderFeed();
    };
    const filters = section.querySelector('.filters');
    filters.addEventListener('click', onFilter);
    more.addEventListener('click', onMore);

    drawChart();
    renderFeed();
    const stopResize = onResize(drawChart);

    return () => {
      cancelAnimationFrame(raf);
      io.disconnect();
      cardIo.disconnect();
      stopResize();
      box.removeEventListener('pointerover', over);
      box.removeEventListener('pointerout', out);
      box.removeEventListener('focusin', over);
      box.removeEventListener('focusout', hideTip);
      filters.removeEventListener('click', onFilter);
      more.removeEventListener('click', onMore);
    };
  }

  // Filters the log to one field and brings it into view. Used by the field chips in the services section.
  function showField(id) {
    const button = document.querySelector(`.hs6-projects-w9e [data-filter="${CSS.escape(id)}"]`);
    if (!button) return;
    button.click();
    document.getElementById('nhat-ky')?.scrollIntoView({behavior: reduced.matches ? 'auto' : 'smooth', block: 'start'});
  }

  HS6.projects = {render, mount, showField};
})();
