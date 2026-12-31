(() => {
  'use strict';

  const {services, products, posts, icon, serviceIcon, escape, href, postHref, productCard, storyCard, consultBand} = window.HanoiUI;
  const projects = [
    [995, 'Lộc Hiệp'],
    [984, 'Nhơn Hòa'],
    [1005, 'Trạm sạc xe nâng'],
    [1000, 'Phong điện Bình Thuận'],
  ].map(([id, name]) => ({post: posts.find(post => post.id === id), name}));
  const catalogGroups = [
    ['', 'Nổi bật', [626, 625, 628, 629]],
    ['tam-pin', 'Tấm pin mặt trời', [627, 624, 671, 1488]],
    ['bien-tan', 'Biến tần', [1579, 1569, 1489, 1465]],
    ['luu-tru', 'Pin lưu trữ', [1600, 1598, 1595, 1588]],
    ['nuoc-nong', 'Máy nước nóng', [1389]],
  ];

  function sectionTitle(label, title, link, linkText) {
    return `<div class="section-heading"><div><p class="eyebrow">${label}</p><h2>${title}</h2></div><a class="text-link" href="${link}">${linkText}${icon('up-right', 18)}</a></div>`;
  }

  function hero() {
    return `<section class="dawn-hero" aria-labelledby="dawn-title">
      <div class="hero-scene" aria-hidden="true">
        <img src="assets/solar-dawn.webp" width="1536" height="1024" alt="" fetchpriority="high">
      </div>
      <div class="hero-shade" aria-hidden="true"></div>
      <div class="solar-dial" aria-hidden="true"><i></i><span></span></div>
      <div class="wrap hero-layout">
        <div class="hero-copy">
          <p class="hero-kicker">${icon('sun', 21)} CTH HÀ NỘI <span></span> NĂNG LƯỢNG TÁI TẠO</p>
          <h1 id="dawn-title">Năng lượng sạch.<br><em>Tương lai xanh.</em></h1>
          <p>Điện mặt trời và giải pháp cơ điện cho mái nhà, nhà máy và công trình trên khắp Việt Nam.</p>
          <div class="hero-actions">
            <button type="button" class="button amber" data-scroll>Khám phá giải pháp ${icon('up-right', 19)}</button>
            <a class="button glass" href="${href('du-an')}">Xem dự án ${icon('arrow', 19)}</a>
          </div>
        </div>
        <div class="hero-bottom">
          <span>${icon('pin', 17)} Trụ sở tại Hà Nội</span>
          <button type="button" data-scroll aria-label="Cuộn xuống xem giải pháp">${icon('down', 21)}</button>
        </div>
      </div>
    </section>
    <nav class="service-shortcuts" aria-label="Lĩnh vực hoạt động"><div class="wrap">
      ${services.map(service => `<a href="${href('giai-phap', service.id)}">${serviceIcon(service.id, 25)} <span>${escape(service.name)}</span>${icon('up-right', 15)}</a>`).join('')}
    </div></nav>`;
  }

  function solutionPhoto(service) {
    return `<a class="solution-photo" href="${href('giai-phap', service.id)}">
      <img src="${escape(service.image)}" alt="" loading="lazy">
      <span><b>${escape(service.name)}</b><span aria-hidden="true">${icon('up-right', 24)}</span></span>
    </a>`;
  }

  function solutions() {
    return `<section class="wrap section solutions-section" id="home-solutions" tabindex="-1">
      ${sectionTitle('Giải pháp', 'Từ mái nhà<br>đến nhà máy.', href('giai-phap'), 'Tất cả giải pháp')}
      <div class="solution-layout">
        <div data-solution-photo>${solutionPhoto(services[0])}</div>
        <div class="solution-options" aria-label="Khám phá giải pháp kỹ thuật">
          ${services.map((service, index) => `<div>
            <h3><button type="button" data-service="${index}" aria-expanded="${index === 0}" aria-controls="service-note-${index}">
              <span>${serviceIcon(service.id, 23)}</span><b>${escape(service.name)}</b><span class="solution-toggle">${icon('down', 19)}</span>
            </button></h3>
            <div id="service-note-${index}"${index ? ' hidden' : ''}>
              <p>${escape(service.summary)}</p>
              <a class="text-link" href="${href('giai-phap', service.id)}">Chi tiết giải pháp ${icon('up-right', 15)}</a>
            </div>
          </div>`).join('')}
        </div>
      </div>
    </section>`;
  }

  function projectPhoto({post}) {
    return `<a class="featured-project" href="${postHref(post)}">
      <img src="${escape(post.image)}" alt="" loading="lazy">
      ${post.cap ? `<b class="project-capacity">${icon('bolt', 17)} ${escape(post.cap)}</b>` : ''}
      <span class="project-caption"><span><small>${icon('pin', 15)} ${escape(post.prov || post.place || 'Việt Nam')}</small><b>${escape(post.title)}</b></span>
      <span class="project-arrow" aria-hidden="true">${icon('up-right', 26)}</span></span>
    </a>`;
  }

  function projectShowcase() {
    return `<section class="projects-section"><div class="wrap section">
      ${sectionTitle('Dự án nổi bật', 'Năng lượng đi vào thực tế.', href('du-an'), 'Tất cả dự án')}
      <div class="project-layout">
        <div id="featured-project" aria-live="polite">${projectPhoto(projects[0])}</div>
        <div class="project-options" role="group" aria-label="Chọn dự án nổi bật">
          ${projects.map(({name, post}, index) => `<button type="button" data-project="${index}" aria-pressed="${index === 0}" aria-controls="featured-project">
            <img src="${escape(post.image)}" alt="" loading="lazy">
            <span><b>${escape(name)}</b><small>${escape(post.prov || post.place)}</small></span>
            ${icon('arrow', 20)}
          </button>`).join('')}
        </div>
      </div>
    </div></section>`;
  }

  function featuredProducts(index) {
    return catalogGroups[index][2].map(id => productCard(products.find(product => product.id === id))).join('');
  }

  function equipment() {
    return `<section class="equipment-section"><div class="wrap section">
      ${sectionTitle('Danh mục sản phẩm', 'Thiết bị cho hệ thống của bạn.', href('san-pham'), 'Toàn bộ sản phẩm')}
      <div class="equipment-options" role="group" aria-label="Loại thiết bị">
        ${catalogGroups.map(([, label], index) => `<button type="button" data-equipment="${index}" aria-pressed="${index === 0}" aria-controls="featured-equipment">${label}</button>`).join('')}
      </div>
      <div class="product-grid" id="featured-equipment" aria-live="polite">${featuredProducts(0)}</div>
      <a class="text-link equipment-more" data-group-link href="${href('san-pham')}" hidden>Xem thêm trong danh mục ${icon('up-right', 18)}</a>
    </div></section>`;
  }

  function newsroom() {
    const stories = [1679, 1655, 1127, 1123].map(id => posts.find(post => post.id === id));
    return `<section class="wrap section">
      ${sectionTitle('Tin tức', 'Chuyện về năng lượng.', href('tin-tuc'), 'Tất cả tin tức')}
      <div class="news-grid">${stories.map(post => storyCard(post, 'news')).join('')}</div>
    </section>`;
  }

  function homePage() {
    return hero() + solutions() + projectShowcase() + equipment() + newsroom() + consultBand();
  }

  function bindChoices(root, selector, update) {
    const choices = [...root.querySelectorAll(selector)];
    choices.forEach((button, index) => button.addEventListener('click', () => {
      if (button.getAttribute('aria-pressed') === 'true') return;
      choices.forEach(choice => choice.setAttribute('aria-pressed', String(choice === button)));
      update(index);
    }));
  }

  function bindHome(root) {
    const hero = root.querySelector('.dawn-hero');
    const solutions = root.querySelector('#home-solutions');
    const motion = matchMedia('(prefers-reduced-motion: reduce)');
    root.querySelectorAll('[data-scroll]').forEach(button => button.addEventListener('click', () => {
      solutions.focus({preventScroll: true});
      solutions.scrollIntoView({behavior: motion.matches ? 'instant' : 'smooth'});
    }));

    hero.addEventListener('pointermove', event => {
      if (motion.matches || event.pointerType !== 'mouse') return;
      const rect = hero.getBoundingClientRect();
      hero.style.setProperty('--drift-x', `${((event.clientX - rect.left) / rect.width - .5) * 24}px`);
      hero.style.setProperty('--drift-y', `${((event.clientY - rect.top) / rect.height - .5) * 16}px`);
    });
    hero.addEventListener('pointerleave', () => {
      hero.style.removeProperty('--drift-x');
      hero.style.removeProperty('--drift-y');
    });

    const solutionPhotoTarget = root.querySelector('[data-solution-photo]');
    const serviceButtons = [...root.querySelectorAll('[data-service]')];
    const solutionNotes = services.map((_, index) => root.querySelector(`#service-note-${index}`));
    serviceButtons.forEach((button, index) => button.addEventListener('click', () => {
      const show = button.getAttribute('aria-expanded') === 'false';
      serviceButtons.forEach((choice, choiceIndex) => {
        const expanded = show && choiceIndex === index;
        choice.setAttribute('aria-expanded', String(expanded));
        solutionNotes[choiceIndex].hidden = !expanded;
      });
      if (show) solutionPhotoTarget.innerHTML = solutionPhoto(services[index]);
    }));
    const projectTarget = root.querySelector('#featured-project');
    bindChoices(root, '[data-project]', index => {
      projectTarget.innerHTML = projectPhoto(projects[index]);
    });
    const productTarget = root.querySelector('#featured-equipment');
    const groupLink = root.querySelector('[data-group-link]');
    bindChoices(root, '[data-equipment]', index => {
      const [group] = catalogGroups[index];
      productTarget.innerHTML = featuredProducts(index);
      groupLink.hidden = !group;
      groupLink.href = group ? `${href('san-pham')}?loai=${group}` : href('san-pham');
    });
  }

  window.HanoiHome = {homePage, bindHome};
})();
