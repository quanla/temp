// CP1 · Services as race bibs. Each of the four services is a pinned bib with its number, a barcode, its key figures
// on the tear-off stub, and a button that opens the full service in the side sheet. The six fields of work sit above
// as chips; app.js routes a chip click to the project log's filter.
(() => {
  const HS6 = (window.HS6 = window.HS6 || {});
  const {library, esc, pad2, seeded, projects} = HS6.util;
  const {icon, motion} = HS6;
  const {site, services} = library;

  const LOOKS = [
    {band: 'var(--sun)', ink: 'var(--navy-950)', tilt: -2.2},
    {band: 'var(--sky)', ink: '#fff', tilt: 1.7},
    {band: 'var(--navy-800)', ink: '#fff', tilt: 1.2},
    {band: 'var(--ember)', ink: '#fff', tilt: -1.5},
  ];

  // A decorative barcode, seeded by the bib number so each bib keeps its own.
  function barcode(seed) {
    const rnd = seeded(seed * 977);
    const bars = [];
    for (let x = 0; x < 140; ) {
      const w = 1 + Math.floor(rnd() * 3);
      if (rnd() > 0.3) bars.push(`<rect x="${x}" width="${w}" height="24"/>`);
      x += w + 1;
    }
    return `<svg class="code" viewBox="0 0 140 24" preserveAspectRatio="none" aria-hidden="true">${bars.join('')}</svg>`;
  }

  function bib(s, i) {
    const look = LOOKS[i % LOOKS.length];
    const figures = (s.figures || []).slice(0, 2);
    return `<li class="slot" data-reveal="drop" style="--d:${i * 140}">
      <article class="bib" style="--band:${look.band}; --band-ink:${look.ink}; --tilt:${look.tilt}deg" data-tilt>
        <span class="pins" aria-hidden="true"><i></i><i></i><i></i><i></i></span>
        <header class="band">
          <span>CTH-E Run · 2026</span>
          <span>${icon(s.icon, 15)} Cự ly ${pad2(i + 1)}</span>
        </header>
        <div class="body">
          <p class="no" aria-hidden="true">${pad2(i + 1)}</p>
          <div class="who">
            <h3>${esc(s.name)}</h3>
            <p class="sum">${esc(s.summary)}</p>
            ${barcode(i + 1)}
          </div>
        </div>
        <footer class="stub">
          <dl>${figures.map((f) => `<div><dt>${esc(f.l)}</dt><dd>${esc(f.v)}</dd></div>`).join('')}</dl>
          <button type="button" class="go" data-open-service="${esc(s.id)}">Chi tiết cự ly ${icon('arrow', 17)}</button>
        </footer>
      </article>
    </li>`;
  }

  function render() {
    const fields = site.fields.map((f) => ({...f, count: projects.filter((p) => p.field === f.id).length}));
    return `<section class="hs6-bibs-f2n" id="dich-vu" data-cp="CP1" data-cp-label="Dịch vụ">
      <div class="wrap">
        <header class="head">
          <div>
            <p class="cp"><span class="cp-tag">${icon('flag', 14)} CP1</span><span>Dịch vụ</span><span class="cp-km" data-cp-km></span></p>
            <h2 class="h2" data-split>Bốn cự ly. <em>Một tinh thần bền bỉ.</em></h2>
          </div>
          <p class="lede" data-reveal>Mỗi dịch vụ là một cự ly với đội ngũ riêng, nhưng cùng một chuẩn: tư vấn giải pháp, thiết kế, chọn thiết bị, thi công lắp đặt, rồi bảo hành và bảo trì dài hạn.</p>
        </header>
        <div class="fields" data-reveal>
          <p class="label">${icon('route', 16)} Sáu lĩnh vực trên đường chạy. Chạm để xem công trình.</p>
          <ul>${fields
            .map((f) => `<li><button type="button" class="chip" data-filter-field="${esc(f.id)}">${icon(f.icon, 17)} ${esc(f.label)} <span class="n">${f.count}</span></button></li>`)
            .join('')}</ul>
        </div>
        <ol class="bibs">${services.map(bib).join('')}</ol>
      </div>
    </section>`;
  }

  function mount(main) {
    const section = main.querySelector('.hs6-bibs-f2n');
    const cleanups = [...section.querySelectorAll('[data-tilt]')].map((el) => motion.mountTilt(el, 5));
    return () => cleanups.forEach((fn) => fn());
  }

  HS6.bibs = {render, mount};
})();
