(() => {
  'use strict';

  const {products, posts, services, icon, escape, href, postHref, heading, serviceCard, productCard, storyCard, consultBand} = window.HanoiUI;
  const byId = id => posts.find(item => item.id === id);
  const slides = [
    {
      topic: 'Điện mặt trời', kicker: 'NĂNG LƯỢNG TÁI TẠO',
      title: 'Năng lượng sạch.', accent: 'Tương lai xanh.',
      description: 'CTH Hà Nội tư vấn, thiết kế và thi công hệ thống năng lượng tái tạo cho gia đình và doanh nghiệp.',
      photo: 'assets/solar-horizon.webp', position: 'solar',
      link: '#/giai-phap', action: 'Khám phá giải pháp',
    },
    {
      topic: 'Điện gió', kicker: 'ĐIỆN GIÓ BÌNH THUẬN',
      title: 'Đón nguồn gió.', accent: 'Dựng tuabin.',
      description: 'Từ những cột đo gió đến công tác lắp đặt tuabin tại Nhà máy Phong điện Bình Thuận.',
      photo: byId(1000).image, position: 'wind',
      link: postHref(byId(1000)), action: 'Khám phá công trình',
    },
    {
      topic: 'Điện áp mái', kicker: 'ĐIỆN MẶT TRỜI GIA ĐÌNH',
      title: 'Một mái nhà.', accent: 'Hai nguồn điện.',
      description: 'Tại Hà Đô Charm, hệ điện mặt trời 17,16 kWp kết hợp pin lưu trữ 48,21 kWh phục vụ cả ban ngày và buổi tối.',
      photo: byId(1767).image, position: 'roof',
      link: postHref(byId(1767)), action: 'Xem hệ thống thực tế',
    },
  ];
  const benefits = [
    ['plan', 'Tư vấn & thiết kế', 'Theo nhu cầu sử dụng'],
    ['panel', 'Thi công lắp đặt', 'Dân dụng và công nghiệp'],
    ['shield', 'Bảo hành & bảo trì', 'Hỗ trợ kỹ thuật dài hạn'],
    ['chip', 'Thiết bị năng lượng', 'Tấm pin, biến tần và lưu trữ'],
  ];

  function slideCopy(slide) {
    return `<p class="hero-kicker"><span></span>${slide.kicker}</p><h1>${slide.title}<br><em>${slide.accent}</em></h1><p class="hero-intro">${slide.description}</p><div class="hero-actions"><a href="${slide.link}" class="button amber">${icon(slide.position === 'solar' ? 'sun' : 'book',18)}${slide.action}</a><a class="button glass" href="#/du-an">${icon('folder',17)}Xem dự án</a></div>`;
  }

  function hero() {
    return `<section class="hero" aria-label="Giải pháp và công trình nổi bật" aria-roledescription="băng chuyền"><div class="hero-media" aria-hidden="true"><img data-hero-image src="${slides[0].photo}" alt="" fetchpriority="high"></div><div class="wrap hero-layout"><div class="hero-copy" data-hero-copy>${slideCopy(slides[0])}</div><div class="hero-controls"><div class="hero-progress"><b data-slide-number>01</b><span class="slide-track" aria-hidden="true"><i class="current"></i><i></i><i></i></span><span>03</span><strong data-slide-topic>Điện mặt trời</strong></div><div class="hero-pager"><button aria-label="Trang trình chiếu trước" data-slide="-1">${icon('prev',18)}</button><button aria-label="Trang trình chiếu tiếp theo" data-slide="1">${icon('next',18)}</button></div></div></div><p class="sr-only" aria-live="polite" data-slide-status></p></section>`;
  }

  function bindHero(root) {
    let index = 0;
    const controls = root.querySelector('.hero-controls');
    controls.addEventListener('click', event => {
      const control = event.target.closest('[data-slide]');
      if (!control) return;
      index = (index + Number(control.dataset.slide) + slides.length) % slides.length;
      const slide = slides[index];
      const image = root.querySelector('[data-hero-image]');
      image.src = slide.photo;
      image.className = slide.position;
      root.querySelector('[data-hero-copy]').innerHTML = slideCopy(slide);
      root.querySelector('[data-slide-number]').textContent = String(index + 1).padStart(2, '0');
      root.querySelector('[data-slide-topic]').textContent = slide.topic;
      root.querySelector('[data-slide-status]').textContent = `Trang ${index + 1} trên 3. ${slide.title} ${slide.accent}`;
      root.querySelectorAll('.slide-track > i').forEach((bar, i) => bar.classList.toggle('current', i === index));
    });
  }

  function benefitsStrip() {
    return `<div class="benefits"><div class="wrap">${benefits.map(([symbol, title, desc]) => `<div>${icon(symbol,32)}<div><b>${title}</b><small>${desc}</small></div></div>`).join('')}</div></div>`;
  }

  function projectSpotlight() {
    const project = byId(995);
    return `<section class="project-feature"><div class="wrap">${heading('DỰ ÁN TIÊU BIỂU', 'Dấu ấn công trình', '<a class="text-link" href="#/du-an">Tất cả dự án</a>')}<div class="project-layout"><a class="project-lead" href="${postHref(project)}"><img src="${project.image}" loading="lazy" alt=""><div><span>${icon('pin',16)} Lộc Ninh, Bình Phước</span><h3>Cụm điện mặt trời Lộc Hiệp</h3><p>5 MWp <i></i> 5 nhà máy điện mặt trời</p></div></a><div class="project-pair">${[984,1000].map(id => storyCard(byId(id))).join('')}</div></div></div></section>`;
  }

  function homePage() {
    const picks = [628, 1579, 1600, 1389].map(id => products.find(p => p.id === id));
    return `${hero()}${benefitsStrip()}<section class="section wrap"><div class="service-heading">${heading('LĨNH VỰC HOẠT ĐỘNG', 'Giải pháp cho mọi công trình', '<a class="text-link" href="#/giai-phap">Tất cả giải pháp</a>')}</div><div class="service-grid">${services.map(serviceCard).join('')}</div></section>${projectSpotlight()}<section class="section wrap">${heading('DANH MỤC THIẾT BỊ', 'Sản phẩm tiêu biểu', '<a class="text-link" href="#/san-pham">Tất cả sản phẩm</a>')}<div class="product-grid">${picks.map(productCard).join('')}</div></section><section class="journal"><div class="section wrap">${heading('BẢN TIN CTH-E', 'Tin mới nhất', '<a class="text-link" href="#/tin-tuc">Tất cả tin tức</a>')}<div class="news-grid">${posts.slice(0,3).map(post => storyCard(post, 'news')).join('')}</div></div></section>${consultBand()}`;
  }

  window.HanoiHome = {homePage, bindHero};
})();
