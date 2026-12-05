// Projects reel: on wide screens the section pins and vertical scrolling slides the projects sideways, each with its
// capacity as a giant number. On narrow screens, or with reduced motion, it is a swipeable row.
(() => {
  const HS5 = (window.HS5 = window.HS5 || {});
  const {library, esc, onFrame, stickyProgress, clamp, reduced, pad2, postById, fieldOf} = HS5.util;
  const {icon} = HS5;

  // big: the headline figure (count = numeric value for the count-up), or a word when the project has no capacity.
  const PICKS = [
    {id: 995, big: '5', count: 5, unit: 'MWp', where: 'Lộc Ninh, Bình Phước', note: 'Thiết kế, thi công cụm mini solar farm 5 × 1 MWp tại ấp Hiệp Thành, xã Lộc Thạnh.'},
    {id: 984, big: '1.025,75', count: 1025.75, digits: 2, unit: 'kWp', where: 'KCN Nhơn Hòa, An Nhơn, Bình Định', note: 'Thiết kế, thi công hệ thống điện mặt trời cho CJ Vina Agri Bình Định.'},
    {id: 1767, big: '17,16', count: 17.16, digits: 2, unit: 'kWp', extra: '48,21 kWh lưu trữ', where: 'Hà Đô Charm, Hà Nội', note: '26 tấm AIKO 660 Wp trên mái ngói, biến tần hybrid AUXSOL 15 kW ba pha và ba bộ pin LFP.'},
    {id: 1131, big: '1', count: 1, unit: 'MWp', where: 'Thuận Nam, Ninh Thuận', note: 'Điện mặt trời tại xã Phước Nam, huyện Thuận Nam.'},
    {id: 1000, big: 'Gió', unit: 'tuabin', turbine: true, where: 'Nhà máy Phong điện Bình Thuận', note: 'Lắp đặt tuabin gió cho Nhà máy Phong điện Bình Thuận.'},
    {id: 1679, big: '20,8', count: 20.8, digits: 1, unit: 'kWp', extra: '30,72 kWh lưu trữ', where: 'Hà Nội', note: 'Hệ hybrid 15 kW ba pha, tối ưu diện tích mái và có điện dự phòng khi lưới gián đoạn.'},
    {id: 1005, big: 'EV', unit: 'trạm sạc', where: 'KCN Long Mỹ, Quy Nhơn, Bình Định', note: 'Thiết kế, thi công hệ thống trạm sạc xe nâng điện cho Cargill Việt Nam.'},
    {id: 1160, big: '22', count: 22, unit: 'kV', where: 'Cát Hải, Phù Cát, Bình Định', note: 'Đường dây và trạm biến áp 22 kV cho khu nuôi tôm công nghệ cao.'},
  ];

  const turbine = `<svg class="turbine" viewBox="0 0 120 160" aria-hidden="true">
    <path d="M58 60 L55 158 H65 L62 60 Z" fill="currentColor" opacity=".5"/>
    <g class="blades"><path d="M60 60 L56 8 Q60 2 64 8 Z M60 60 L105 84 Q107 91 100 92 Z M60 60 L15 92 Q10 88 14 82 Z" fill="currentColor"/></g>
    <circle cx="60" cy="60" r="6" fill="#f8a022"/>
  </svg>`;

  function slide(pick, i) {
    const p = postById(pick.id);
    const field = fieldOf(p.field);
    const year = p.date.slice(0, 4);
    const bigText = pick.count !== undefined
      ? `<b data-count="${pick.count}" data-digits="${pick.digits || 0}" data-duration="1800">${esc(pick.big)}</b>`
      : pick.turbine ? turbine : `<b>${esc(pick.big)}</b>`;
    return `<article class="slide" role="listitem">
      <div class="text">
        <p class="meta"><span>${pad2(i + 1)}</span><span class="chip">${icon(field.icon, 14)} ${esc(field.short || field.label)}</span><span>${year}</span></p>
        <div class="big ${pick.big.length > 5 ? 'is-long' : pick.big.length > 2 ? 'is-mid' : ''}">${bigText}<small>${esc(pick.unit)}</small></div>
        ${pick.extra ? `<p class="extra">${icon('battery', 16)} ${esc(pick.extra)}</p>` : ''}
        <h3>${esc(p.title)}</h3>
        <p class="where">${icon('pin', 16)} ${esc(pick.where)}</p>
        <p class="note">${esc(pick.note)}</p>
        <button type="button" class="text-link" data-open-post="${p.id}">Xem công trình ${icon('up-right', 16)}</button>
      </div>
      <figure class="shot"><img src="${esc(p.image)}" alt="${esc(p.title)}" loading="lazy"></figure>
    </article>`;
  }

  function render() {
    const projects = library.posts.filter((p) => p.kind === 'project');
    const provinces = new Set(projects.map((p) => p.prov).filter(Boolean));
    const fields = new Set(projects.map((p) => p.field));
    return `<section class="reel-m6t" id="du-an" aria-labelledby="reel-title">
      <div class="pin">
        <header class="head wrap">
          <div>
            <p class="eyebrow on-dark">Dự án</p>
            <h2 id="reel-title" class="display" data-split>Dấu ấn trên khắp dải đất hình chữ S</h2>
          </div>
          <p class="counter" aria-hidden="true"><b data-current>01</b> / ${pad2(PICKS.length)}</p>
        </header>
        <div class="viewport">
          <div class="track" role="list">
            ${PICKS.map(slide).join('')}
            <article class="slide end" role="listitem">
              <p class="eyebrow on-dark">Tổng quan</p>
              <dl>
                <div><dt>công trình tiêu biểu</dt><dd data-count="${projects.length}">${projects.length}</dd></div>
                <div><dt>tỉnh, thành</dt><dd data-count="${provinces.size}">${provinces.size}</dd></div>
                <div><dt>lĩnh vực</dt><dd data-count="${fields.size}">${fields.size}</dd></div>
              </dl>
              <button type="button" class="btn btn-sun" data-open-library="project">Xem tất cả công trình ${icon('arrow', 18)}</button>
            </article>
          </div>
        </div>
        <div class="rail" aria-hidden="true"><i></i></div>
      </div>
    </section>`;
  }

  function mount(root) {
    const section = root.querySelector('.reel-m6t');
    const pin = section.querySelector('.pin');
    const viewport = section.querySelector('.viewport');
    const track = section.querySelector('.track');
    const slides = [...track.children];
    const current = section.querySelector('[data-current]');
    const rail = section.querySelector('.rail > i');
    const wide = matchMedia('(min-width: 900px)');
    let distance = 0;
    let shown = -1;

    const pinned = () => wide.matches && !reduced.matches;

    const layout = () => {
      section.classList.toggle('is-pinned', pinned());
      if (!pinned()) {
        section.style.height = '';
        track.style.transform = '';
        return;
      }
      // Slide until the last card's right edge rests where the first card's left edge started.
      const style = getComputedStyle(viewport);
      const inner = viewport.clientWidth - parseFloat(style.paddingLeft) - parseFloat(style.paddingRight);
      distance = Math.max(0, track.scrollWidth - inner);
      section.style.height = `${innerHeight + distance}px`;
    };

    const update = () => {
      let p;
      if (pinned()) {
        p = stickyProgress(section);
        track.style.transform = `translate3d(${(-p * distance).toFixed(1)}px,0,0)`;
        // Photos drift against the movement for depth.
        const mid = innerWidth / 2;
        for (const s of slides) {
          const img = s.querySelector('.shot > img');
          if (!img) continue;
          const r = s.getBoundingClientRect();
          img.style.transform = `translateX(${(((r.left + r.width / 2 - mid) / innerWidth) * -60).toFixed(1)}px) scale(1.15)`;
        }
      } else {
        p = viewport.scrollWidth > viewport.clientWidth ? viewport.scrollLeft / (viewport.scrollWidth - viewport.clientWidth) : 0;
      }
      rail.style.transform = `scaleX(${p.toFixed(3)})`;
      const index = clamp(Math.round(p * (slides.length - 1)), 0, PICKS.length - 1);
      if (index !== shown) {
        shown = index;
        current.textContent = pad2(index + 1);
      }
    };

    const ro = new ResizeObserver(() => {
      layout();
      update();
    });
    ro.observe(pin);
    wide.addEventListener('change', layout);
    viewport.addEventListener('scroll', update, {passive: true});
    const stop = onFrame(update);
    return () => {
      ro.disconnect();
      wide.removeEventListener('change', layout);
      viewport.removeEventListener('scroll', update);
      stop();
    };
  }

  HS5.reel = {render, mount};
})();
