// "Inside a panel": a pinned 3D solar module that separates into its layers as the page scrolls, names each layer in turn,
// then closes again and starts producing power. The figures below come from the site's solar service page.
(() => {
  const HS5 = (window.HS5 = window.HS5 || {});
  const {library, esc, onFrame, stickyProgress, smooth, clamp, reduced, pad2, productById} = HS5.util;
  const {icon} = HS5;

  // Top (sun side) to bottom. k is the layer's place in the stack, used to spread it out.
  const LAYERS = [
    ['glass', 'Kính cường lực mặt trước', 'Xuyên sáng cao và chịu lực, che chắn tế bào khỏi mưa đá, bụi và tia UV.'],
    ['eva', 'Màng bao bọc EVA/POE', 'Gắn chặt tế bào vào kính và ngăn hơi ẩm, giữ khối pin bền qua nhiều năm nắng mưa.'],
    ['cells', 'Tế bào N-type TOPCon', 'Nơi photon giải phóng electron: ánh nắng thành dòng điện một chiều. Tấm 132 nửa tế bào chia hai nửa để giảm tổn hao.'],
    ['eva', 'Màng bao bọc mặt sau', 'Lớp đệm thứ hai, bảo vệ tế bào từ phía dưới.'],
    ['back', 'Kính mặt sau (hai mặt kính)', 'Đón ánh sáng phản xạ từ mái và mặt đất. Với tấm Canadian Solar 615 W, mặt sau có thể thêm 5–20% công suất.'],
    ['frame', 'Khung nhôm', 'Giữ cứng tấm pin, chịu tải gió và là điểm kẹp khi lắp lên mái hoặc giàn.'],
    ['box', 'Hộp đấu nối', 'Gom dòng điện và dẫn qua cáp tới biến tần để đổi thành điện xoay chiều.'],
  ];
  const FEATURED = [626, 625, 629, 671];

  function render() {
    const solar = library.services.find((s) => s.id === 'dien-mat-troi');
    const photons = Array.from({length: 18}, (_, i) =>
      `<span style="--x:${(8 + ((i * 37) % 84)).toFixed(0)}%;--d:${(-((i * 0.29) % 1.7)).toFixed(2)}s;--t:${(1.3 + (i % 5) * 0.12).toFixed(2)}s"></span>`,
    ).join('');
    // "> 80%" → "&gt; <span data-count="80">80</span>%", so the number can count up.
    const figureCount = (v) => {
      const safe = esc(v);
      const m = safe.match(/\d+/);
      return m ? safe.replace(m[0], `<span data-count="${m[0]}">${m[0]}</span>`) : safe;
    };
    return `<section class="anatomy-k8d" id="tam-pin" aria-labelledby="anatomy-title">
      <div class="track">
        <div class="pin">
          <div class="copy">
            <p class="eyebrow on-dark">Bên trong một tấm pin</p>
            <h2 id="anatomy-title" class="display">Từ photon<br>đến <span class="sun-text">dòng điện</span></h2>
            <p class="intro">Cuộn xuống để tách một tấm pin hai mặt kính N-type TOPCon, loại có trong danh mục của CTH-E, thành từng lớp.</p>
            <ol class="layers">
              ${LAYERS.map(([, t, d], i) => `<li data-layer="${i}"><span class="no">${pad2(i + 1)}</span><div><b>${t}</b><p>${d}</p></div></li>`).join('')}
            </ol>
          </div>
          <div class="stage" aria-hidden="true">
            <div class="photons">${photons}</div>
            <div class="module">
              ${LAYERS.map(([kind], i) => `<div class="layer l-${kind}" style="--k:${3 - i}"><span class="tag">${pad2(i + 1)}</span>${kind === 'box' ? '<i></i>' : ''}</div>`).join('')}
            </div>
            <div class="glow"></div>
          </div>
          <button type="button" class="yield" data-open-product="626" tabindex="-1">
            ${icon('bolt', 18)}<span><b>615 W</b> Canadian Solar N-type Bifacial TOPCon</span>
          </button>
          <div class="progress" aria-hidden="true"><i></i></div>
        </div>
      </div>
      <div class="facts wrap">
        ${solar.figures.map((f, i) => `<div class="fact" data-reveal style="--d:${i}"><b>${figureCount(f.v)}</b><span>${esc(f.l)}</span></div>`).join('')}
        <div class="picks" data-reveal style="--d:3">
          <p>Tấm pin đang có trong danh mục</p>
          <ul>${FEATURED.map((id) => {
            const p = productById(id);
            return `<li><button type="button" data-open-product="${id}"><img src="${esc(p.image)}" alt="" loading="lazy"><span>${esc(p.brand)}<small>${esc(p.name.match(/\d{3}W/)?.[0] || '')}</small></span></button></li>`;
          }).join('')}</ul>
        </div>
      </div>
    </section>`;
  }

  function mount(root) {
    const section = root.querySelector('.anatomy-k8d');
    const track = section.querySelector('.track');
    const pin = section.querySelector('.pin');
    const module = section.querySelector('.module');
    const layers = [...module.children];
    const items = [...section.querySelectorAll('.layers > li')];
    const stage = section.querySelector('.stage');
    const yieldChip = section.querySelector('.yield');
    const bar = section.querySelector('.progress > i');
    let active = -2;

    const update = () => {
      const p = reduced.matches ? 0.6 : stickyProgress(track);
      const explode = smooth(0.04, 0.3, p) * (1 - smooth(0.84, 0.96, p));
      const index = p < 0.26 || p > 0.86 ? -1 : clamp(Math.floor(((p - 0.26) / 0.6) * LAYERS.length), 0, LAYERS.length - 1);
      module.style.setProperty('--e', explode.toFixed(3));
      module.style.setProperty('--rz', `${(-38 + p * 18).toFixed(2)}deg`);
      module.style.setProperty('--rx', `${(56 - explode * 4).toFixed(2)}deg`);
      bar.style.transform = `scaleX(${p.toFixed(3)})`;
      const harvest = p < 0.05 || p > 0.9;
      stage.classList.toggle('is-harvest', harvest);
      pin.classList.toggle('is-powered', p > 0.9);
      yieldChip.tabIndex = p > 0.9 ? 0 : -1;
      if (index !== active) {
        active = index;
        module.classList.toggle('has-active', index >= 0);
        layers.forEach((el, i) => el.classList.toggle('is-active', i === index));
        items.forEach((el, i) => el.classList.toggle('is-active', i === index));
        pin.classList.toggle('has-active', index >= 0);
      }
    };
    return onFrame(update);
  }

  HS5.anatomy = {render, mount};
})();
