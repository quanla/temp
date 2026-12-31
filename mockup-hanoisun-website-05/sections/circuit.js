// Services as a circuit: a wire runs down the page through a node on each service card. Scrolling pushes current along
// the wire; each card switches on as the spark reaches its node.
(() => {
  const HS5 = (window.HS5 = window.HS5 || {});
  const {library, esc, onFrame, pad2} = HS5.util;
  const {icon, motion} = HS5;
  const {site, services} = library;

  const ICONS = {'dien-mat-troi': 'sun', 'he-thong-dien': 'bolt', 'dieu-hoa-thong-gio': 'fan', pccc: 'flame'};

  function render() {
    const rows = services
      .map((s, i) => `<article class="svc ${i % 2 ? 'flip' : ''}" data-node>
        <figure class="photo"><img src="${esc(s.image)}" alt="" loading="lazy"></figure>
        <div class="card">
          <span class="node" aria-hidden="true"></span>
          <p class="idx">${pad2(i + 1)}<i class="led" aria-hidden="true"></i></p>
          <h3><span class="ico ico-${ICONS[s.id]}">${icon(ICONS[s.id], 26)}</span>${esc(s.name)}</h3>
          <p class="title">${esc(s.title)}</p>
          <p class="sum">${esc(s.summary)}</p>
          <dl class="figs">${s.figures.map((f) => `<div><dt>${esc(f.l)}</dt><dd>${esc(f.v)}</dd></div>`).join('')}</dl>
          <button type="button" class="text-link" data-open-post="${s.post}">Xem chi tiết dịch vụ ${icon('up-right', 16)}</button>
        </div>
      </article>`)
      .join('');
    const more = site.fields.filter((f) => !f.service);
    return `<section class="circuit-v3n" id="giai-phap" aria-labelledby="circuit-title">
      <div class="wrap section-head">
        <div>
          <p class="eyebrow">Giải pháp</p>
          <h2 id="circuit-title" data-split>Một đầu mối cho cả công trình</h2>
        </div>
        <p data-reveal>Hợp nhất các đơn vị dịch vụ kỹ thuật và vật tư công trình: từ mái pin mặt trời, đường dây và trạm biến áp, ống gió đến hệ thống PCCC.</p>
      </div>
      <div class="board wrap">
        <svg class="wire" aria-hidden="true">
          <defs>
            <linearGradient id="wire-grad-v3n" gradientUnits="userSpaceOnUse" x1="0" y1="0" x2="0" y2="1000">
              <stop offset="0" stop-color="#f8a022"/>
              <stop offset=".55" stop-color="#ffb648"/>
              <stop offset="1" stop-color="#1f9de2"/>
            </linearGradient>
          </defs>
          <path class="track"/>
          <path class="live" stroke="url(#wire-grad-v3n)"/>
          <circle class="halo" r="22"/>
          <circle class="spark" r="6"/>
        </svg>
        ${rows}
        <article class="svc more" data-node>
          <div class="card">
            <span class="node" aria-hidden="true"></span>
            <p class="idx">+<i class="led" aria-hidden="true"></i></p>
            <h3>Và hơn thế nữa</h3>
            <p class="sum">CTH-E còn triển khai ${more.map((f) => `<b>${icon(f.icon, 16)} ${esc(f.label.toLowerCase())}</b>`).join(' và ')}: lắp tuabin tại Nhà máy Phong điện Bình Thuận, trạm sạc xe nâng điện tại KCN Long Mỹ, Quy Nhơn.</p>
            <button type="button" class="text-link" data-open-library="project">Xem các công trình ${icon('up-right', 16)}</button>
          </div>
        </article>
      </div>
    </section>`;
  }

  function mount(root) {
    const section = root.querySelector('.circuit-v3n');
    const board = section.querySelector('.board');
    const svg = board.querySelector('.wire');
    const track = svg.querySelector('.track');
    const live = svg.querySelector('.live');
    const spark = svg.querySelector('.spark');
    const halo = svg.querySelector('.halo');
    const grad = svg.querySelector('linearGradient');
    const rows = [...board.querySelectorAll('[data-node]')];
    const cleanups = [motion.spotlight(board, '.card')];

    let total = 0;
    let samples = [];
    let nodesY = [];

    // Builds the wire from the top of the board through every card's node, then measures it.
    const layout = () => {
      const b = board.getBoundingClientRect();
      const w = b.width;
      const h = b.height;
      svg.setAttribute('viewBox', `0 0 ${w} ${h}`);
      svg.setAttribute('width', w);
      svg.setAttribute('height', h);
      grad.setAttribute('y2', h);
      const points = rows.map((row) => {
        const r = row.querySelector('.node').getBoundingClientRect();
        return [r.left + r.width / 2 - b.left, r.top + r.height / 2 - b.top];
      });
      nodesY = points.map((p) => p[1]);
      const narrow = w < 760;
      let d = `M ${narrow ? points[0][0] : w / 2} 0`;
      let prev = [narrow ? points[0][0] : w / 2, 0];
      for (const pt of points) {
        const dy = pt[1] - prev[1];
        d += ` C ${prev[0]} ${prev[1] + dy * 0.55}, ${pt[0]} ${pt[1] - dy * 0.55}, ${pt[0]} ${pt[1]}`;
        prev = pt;
      }
      d += ` L ${prev[0]} ${h}`;
      track.setAttribute('d', d);
      live.setAttribute('d', d);
      total = live.getTotalLength();
      live.style.strokeDasharray = `${total} ${total}`;
      samples = [];
      for (let len = 0; len <= total; len += 6) samples.push([len, live.getPointAtLength(len).y]);
      update();
    };

    // The spark sits where the wire crosses 62% of the viewport height.
    let powered = -1;
    const update = () => {
      if (!total) return;
      const b = board.getBoundingClientRect();
      const targetY = innerHeight * 0.62 - b.top;
      let len = 0;
      for (const [l, y] of samples) {
        if (y > targetY) break;
        len = l;
      }
      if (targetY >= b.height) len = total;
      live.style.strokeDashoffset = (total - len).toFixed(1);
      const pt = live.getPointAtLength(len);
      spark.setAttribute('cx', pt.x.toFixed(1));
      spark.setAttribute('cy', pt.y.toFixed(1));
      halo.setAttribute('cx', pt.x.toFixed(1));
      halo.setAttribute('cy', pt.y.toFixed(1));
      svg.classList.toggle('is-live', len > 2 && len < total - 2);
      const count = nodesY.filter((y) => y <= targetY + 4).length;
      if (count !== powered) {
        powered = count;
        rows.forEach((row, i) => row.classList.toggle('is-powered', i < count));
      }
    };

    const ro = new ResizeObserver(layout);
    ro.observe(board);
    // Images change row heights as they load.
    board.querySelectorAll('img').forEach((img) => img.addEventListener('load', layout, {once: true}));
    cleanups.push(() => ro.disconnect(), onFrame(update));
    return () => cleanups.forEach((fn) => fn());
  }

  HS5.circuit = {render, mount};
})();
