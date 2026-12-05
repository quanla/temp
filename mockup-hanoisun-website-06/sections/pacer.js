// CP4 · About CTH-E, framed by the founder's running and hiking. Three mantra lines slide against each other as the
// page scrolls; the company story sits beside a trail signpost whose five signs are the service chain; then the
// reasons to choose CTH and the company values as trail-blaze cards.
(() => {
  const HS6 = (window.HS6 = window.HS6 || {});
  const {library, esc, clamp, onFrame, reduced, pad2} = HS6.util;
  const {icon} = HS6;
  const {site} = library;
  const {about} = site;

  const MANTRA = ['Chuẩn bị kỹ', 'Giữ nhịp đều', 'Về đích trọn vẹn'];

  const blaze = (item, i, tone) => `<li class="blaze ${tone}" data-reveal style="--d:${i * 110}">
      <span class="mark" aria-hidden="true"><i></i><i></i></span>
      <span class="ico">${icon(item.icon, 22)}</span>
      <h4>${esc(item.t)}</h4>
      <p>${esc(item.d)}</p>
    </li>`;

  function render() {
    const row = (text) => Array.from({length: 4}, () => `<span>${esc(text)}</span><i>✦</i>`).join('');
    return `<section class="hs6-pacer-h3v on-dark" id="ve-chung-toi" data-cp="CP4" data-cp-label="Về chúng tôi">
      <div class="mantra" aria-hidden="true">
        ${MANTRA.map((m, i) => `<p class="row r${i}" data-row="${i}">${row(m)}</p>`).join('')}
      </div>
      <div class="wrap story">
        <div class="text">
          <p class="cp"><span class="cp-tag">${icon('flag', 14)} CP4</span><span>Về chúng tôi</span><span class="cp-km" data-cp-km></span></p>
          <h2 class="h2" data-split>Người dẫn nhịp <em>leo núi và chạy marathon.</em></h2>
          <p class="big" data-reveal>Nhà sáng lập CTH Hà Nội mê leo núi và chạy đường dài. Hai thói quen ấy thành cách chúng tôi làm công trình: <b>chuẩn bị kỹ</b> trước khi xuất phát, <b>giữ nhịp đều</b> suốt chặng, và <b>về đích trọn vẹn</b> rồi vẫn đồng hành.</p>
          <p class="lede" data-reveal>${esc(about.model)}</p>
          <p class="lede" data-reveal>${esc(about.standard)}</p>
          <ul class="promises" data-reveal>
            ${site.promises.map((p) => `<li>${icon('check', 18)} ${esc(p)}</li>`).join('')}
          </ul>
        </div>
        <figure class="post" aria-label="Chuỗi dịch vụ của CTH">
          <div class="pole" aria-hidden="true"></div>
          <p class="cap" data-reveal="scale">${icon('mountain', 18)} Lộ trình dịch vụ CTH</p>
          <ol class="signs">
            ${about.chain
              .map((step, i) => `<li class="sign ${i % 2 ? 'to-left' : 'to-right'}" style="--d:${250 + i * 150}" data-reveal="sign">
                <span class="n">${pad2(i + 1)}</span><span class="t">${esc(step)}</span>
              </li>`)
              .join('')}
          </ol>
          <div class="ground" aria-hidden="true"></div>
        </figure>
      </div>
      <div class="wrap blazes">
        <div class="group">
          <h3 data-reveal>${icon('route', 22)} Vì sao chọn CTH</h3>
          <ul>${site.reasons.map((r, i) => blaze(r, i, 'sun')).join('')}</ul>
        </div>
        <div class="group">
          <h3 data-reveal>${icon('heart', 22)} Giá trị cốt lõi</h3>
          <ul>${about.values.map((v, i) => blaze(v, i, 'sky')).join('')}</ul>
        </div>
      </div>
    </section>`;
  }

  function mount(main) {
    const section = main.querySelector('.hs6-pacer-h3v');
    const rows = [...section.querySelectorAll('[data-row]')];
    if (reduced.matches) return () => {};
    // Rows drift in opposite directions while the section passes through the viewport.
    const stop = onFrame(() => {
      const r = section.getBoundingClientRect();
      if (r.bottom < 0 || r.top > innerHeight) return;
      const p = clamp((innerHeight - r.top) / (innerHeight + r.height), 0, 1);
      rows.forEach((row, i) => {
        const dir = i % 2 ? 1 : -1;
        row.style.transform = `translateX(${(dir * (p - 0.5) * 46 - 12).toFixed(2)}%)`;
      });
    });
    return stop;
  }

  HS6.pacer = {render, mount};
})();
