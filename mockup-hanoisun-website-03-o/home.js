(() => {
  const { site, products, posts, services, icon, href, postHref, escape, heading, productCard, storyCard, consultBand } = window.HanoiUI;
  const link = (section, label) => `<a class="text-link" href="${href(section)}">${label}</a>`;
  const serviceSymbols = ['panel', 'bolt', 'wind', 'fire'];

  function instrument() {
    return `<figure class="instrument"><div class="plate-head"><span>NGUYÊN LÝ QUANG ĐIỆN</span><span>CTH / PV</span></div><canvas aria-label="Minh họa quỹ đạo mặt trời phía trên dàn pin quang điện" role="img"></canvas><figcaption><label for="solar-hour">${icon('sun',17)} Góc nắng</label><input id="solar-hour" type="range" min="6" max="18" step=".25" value="10.5"><output for="solar-hour">10:30</output></figcaption></figure>`;
  }

  function hero() {
    return `<section class="atlas-hero"><div class="wrap hero-spread"><div class="opening"><p class="imprint"><i></i> CTH HÀ NỘI <span>/</span> NĂNG LƯỢNG TÁI TẠO</p><h1>Đón nắng.<br><em>Tạo điện.</em></h1><p class="intro">Giải pháp điện mặt trời và cơ điện cho gia đình, nhà máy và công trình trên khắp Việt Nam.</p><div class="actions"><a class="primary" href="#/giai-phap">Khám phá giải pháp</a><a class="text-link" href="#/du-an">Xem dự án</a></div></div>${instrument()}</div></section>`;
  }

  function serviceRail() {
    return `<nav class="fields" aria-label="Lĩnh vực hoạt động"><div class="wrap">${services.map((s,i) => `<a href="${href('giai-phap',s.id)}">${icon(serviceSymbols[i],30)}<span>${escape(s.name)}</span></a>`).join('')}</div></nav>`;
  }

  const features = [
    [995, 'Cụm điện mặt trời Lộc Hiệp', '5 MWp', 'Lộc Ninh, Bình Phước'],
    [984, 'Điện mặt trời Nhơn Hòa', '1.025,75 kWp', 'KCN Nhơn Hòa, Bình Định'],
    [1000, 'Lắp đặt tuabin gió', 'Điện gió', 'Nhà máy Phong điện Bình Thuận'],
    [1005, 'Trạm sạc xe nâng điện', 'Trạm sạc', 'KCN Long Mỹ, Quy Nhơn'],
  ];

  function projectCard([id, title, value, location]) {
    const post = posts.find(p => p.id === id);
    return `<a class="field-photo" href="${postHref(post)}"><img src="${post.image}" loading="lazy" alt=""><div class="field-caption"><small>${icon('pin',16)} ${location}</small><h3>${title}</h3><b>${value}</b></div></a>`;
  }

  function homePage() {
    const categories = site.productCats.filter(c => c.id !== 'khac');
    const picks = [628,1579,1600,1389].map(id => products.find(p => p.id === id));
    return `${hero()}${serviceRail()}<section class="section wrap fieldwork">${heading('CÔNG TRÌNH THỰC TẾ','Dấu ấn dự án',link('du-an','Tất cả dự án'))}<div class="project-stage"><div data-project>${projectCard(features[0])}</div><div class="project-selector" aria-label="Chọn công trình">${features.map((f,i) => `<button data-project-index="${i}" aria-pressed="${i === 0}"><small>${f[3]}</small><strong>${f[1]}</strong></button>`).join('')}</div></div></section><section class="equipment"><div class="section wrap">${heading('THIẾT BỊ NĂNG LƯỢNG','Danh mục sản phẩm',link('san-pham','Tất cả sản phẩm'))}<div class="cat-bar">${categories.map(c => `<a href="#/san-pham?loai=${c.id}">${escape(c.short)}</a>`).join('')}</div><div class="product-grid">${picks.map(productCard).join('')}</div></div></section><section class="section wrap">${heading('BẢN TIN CTH-E','Tin tức năng lượng',link('tin-tuc','Tất cả tin tức'))}<div class="news-grid">${posts.slice(0,4).map(p=>storyCard(p,'news')).join('')}</div></section>${consultBand()}`;
  }

  function bindHome(root) {
    const dispose = window.bindSolarInstrument(root.querySelector('.instrument'));
    const selector = root.querySelector('.project-selector');
    selector.addEventListener('click', event => {
      const button = event.target.closest('[data-project-index]');
      if (!button) return;
      selector.querySelectorAll('button').forEach(b => b.setAttribute('aria-pressed', String(b === button)));
      root.querySelector('[data-project]').innerHTML = projectCard(features[Number(button.dataset.projectIndex)]);
    });
    return dispose;
  }

  window.HanoiHome = {homePage, bindHome};
})();
