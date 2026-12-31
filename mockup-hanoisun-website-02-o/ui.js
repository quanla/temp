(() => {
  'use strict';

  const {site, products, posts, services} = window.HanoiLibrary;
  const drawings = {
    sun: '<circle cx="12" cy="12" r="4"/><path d="M12 2v2m0 16v2M2 12h2m16 0h2M4.9 4.9l1.4 1.4m11.4 11.4 1.4 1.4m0-14.2-1.4 1.4M6.3 17.7l-1.4 1.4"/>',
    phone: '<path d="m7 3 3 4-2.2 2.5a14.2 14.2 0 0 0 6.8 6.8L17 14l4 3-1 3c-.3 1-1.4 1.5-2.4 1.3C10 20 4 14 2.7 6.4 2.5 5.4 3 4.3 4 4z"/>',
    mail: '<rect x="2.5" y="4.5" width="19" height="15" rx="2"/><path d="m3.5 6 8.5 7 8.5-7"/>',
    pin: '<path d="M19.5 9.5C19.5 15 12 21 12 21S4.5 15 4.5 9.5a7.5 7.5 0 1 1 15 0Z"/><circle cx="12" cy="9.5" r="2.5"/>',
    panel: '<path d="M5 4h14l3 12H2L5 4Zm-1.4 6h16.8M10 4 8.5 16M14 4l1.5 12M9 16l-1 4m7-4 1 4m-10 0h12"/>',
    bolt: '<path d="M14 2 4 14h7l-1 8L20 9h-7l1-7Z"/>',
    wind: '<path d="M3 8h12a3 3 0 1 0-3-3M2 12h17a2.8 2.8 0 1 1-2.8 2.8M4 16h6a2.8 2.8 0 1 1-2.8 2.8"/>',
    fire: '<path d="M12 2c1 4-1.5 5.5-2.5 7 0 0-1.5-.5-2-2C5 10 4 12.5 4 15a8 8 0 0 0 16 0c0-3.2-2-6.5-4-8-.1 2.2-1.3 3.4-1.3 3.4C15 7 14 4 12 2Z"/><path d="M12 13c1.3 1.9 3 3 3 5a3 3 0 0 1-6 0c0-2 1.5-3 3-5Z"/>',
    plan: '<path d="m16 3 5 5-11 11-6 1 1-6L16 3Zm-2 2 5 5M4 20H2m10 1h10"/>',
    shield: '<path d="m12 2 8 3v6c0 5-3.8 8.5-8 11-4.2-2.5-8-6-8-11V5l8-3Z"/><path d="m8.5 11.5 2.5 2.6 4.8-5"/>',
    chip: '<rect x="5" y="5" width="14" height="14" rx="2"/><path d="M9 2v3m6-3v3M9 19v3m6-3v3M2 9h3m-3 6h3m14-6h3m-3 6h3"/><rect x="9" y="9" width="6" height="6" rx="1"/>',
    grid: '<rect x="3" y="3" width="7" height="7" rx="1"/><rect x="14" y="3" width="7" height="7" rx="1"/><rect x="3" y="14" width="7" height="7" rx="1"/><rect x="14" y="14" width="7" height="7" rx="1"/>',
    folder: '<path d="M3 7V5a1.5 1.5 0 0 1 1.5-1.5H10L12 6h7.5A1.5 1.5 0 0 1 21 7.5v11a1.5 1.5 0 0 1-1.5 1.5h-15A1.5 1.5 0 0 1 3 18.5V7Z"/><path d="M3 9h18"/>',
    next: '<path d="m9 5 7 7-7 7"/>', prev: '<path d="m15 5-7 7 7 7"/>',
    down: '<path d="m5 9 7 7 7-7"/>', close: '<path d="m5 5 14 14M19 5 5 19"/>',
    menu: '<path d="M3 6h18M3 12h18M3 18h18"/>',
    search: '<circle cx="10.5" cy="10.5" r="6.5"/><path d="m16 16 5 5"/>',
    book: '<path d="M4 4h13a2 2 0 0 1 2 2v15H6a3 3 0 0 1-3-3V6a2 2 0 0 1 1-2Zm-.5 13h15M7 8h8m-8 4h5"/>',
  };

  function icon(name, size = 20) {
    return `<svg aria-hidden="true" width="${size}" height="${size}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.65" stroke-linecap="round" stroke-linejoin="round">${drawings[name] || drawings.sun}</svg>`;
  }

  function escape(value) {
    return String(value ?? '').replace(/[&<>"']/g, character => ({
      '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;',
    })[character]);
  }

  const sections = [
    ['', 'Trang chủ'], ['gioi-thieu', 'Giới thiệu'], ['giai-phap', 'Giải pháp'],
    ['san-pham', 'Sản phẩm'], ['du-an', 'Dự án'], ['tin-tuc', 'Tin tức'],
  ];
  const fieldNames = {solar: 'Điện mặt trời', electric: 'Hệ thống điện', wind: 'Điện gió', ev: 'Trạm sạc', hvac: 'Thông gió', fire: 'PCCC'};
  const serviceIcons = ['panel', 'bolt', 'wind', 'fire'];
  const href = (section, slug) => `#/${section}${slug ? '/' + encodeURIComponent(slug) : ''}`;
  const postHref = post => href(post.kind === 'article' ? 'tin-tuc' : 'du-an', post.slug);
  const date = value => value ? value.split('-').reverse().join('.') : '';
  const productCat = id => site.productCats.find(cat => cat.id === id)?.short || id;

  function brand() {
    return `<a class="brand" href="#/" aria-label="CTH-E Hà Nội – Trang chủ"><img src="${escape(site.logo)}" alt="CTH-E"><span><b>CTH HÀ NỘI</b><small>RENEWABLE ENERGY</small></span></a>`;
  }

  function header() {
    return `<div class="utility"><div class="wrap"><span>${icon('sun',15)} Giải pháp năng lượng sạch</span><div><a href="tel:${site.phone.tel}">${icon('phone',13)} ${site.phone.display}</a><a href="mailto:${site.email}">${icon('mail',15)} ${site.email}</a></div></div></div>
    <div class="mast"><div class="wrap">${brand()}<nav id="site-nav" aria-label="Điều hướng chính">${sections.map(([link,label]) => `<a href="${href(link)}">${label}</a>`).join('')}</nav><div class="mast-actions"><button class="button amber header-contact" data-contact>${icon('phone',16)} <span>Liên hệ tư vấn</span></button><button class="menu-button icon-button" aria-expanded="false" aria-controls="site-nav" aria-label="Mở menu" data-menu>${icon('menu')}</button></div></div></div>`;
  }

  function footer() {
    return `<div class="wrap footer-grid"><section>${brand()}<p>${escape(site.name)}</p></section><section><h2>Khám phá</h2>${sections.slice(1).map(([key,label]) => `<a href="${href(key)}">${label}</a>`).join('')}</section><section><h2>Liên hệ CTH-E</h2><a href="tel:${site.phone.tel}">${icon('phone',16)} ${site.phone.display}</a><a href="mailto:${site.email}">${icon('mail',16)} ${site.email}</a><a href="${mapUrl()}" target="_blank" rel="noopener">${icon('pin',17)} ${escape(site.address)}</a></section></div><div class="wrap copyright">© ${new Date().getFullYear()} CTH Hà Nội Renewable Energy, JSC</div>`;
  }

  function mapUrl() {
    return `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(site.address)}`;
  }

  function contactMarkup(subject) {
    const email = 'mailto:' + site.email + '?subject=' + encodeURIComponent(subject ? 'Tư vấn – ' + subject : 'Tư vấn giải pháp năng lượng');
    return `<div class="contact-inner"><button class="icon-button dismiss" data-close aria-label="Đóng">${icon('close')}</button><span class="contact-mark">${icon('sun',32)}</span><p class="eyebrow">CTH HÀ NỘI</p><h2 id="contact-title">Liên hệ tư vấn</h2><p>${subject ? 'Yêu cầu tư vấn về <strong>' + escape(subject) + '</strong>.' : 'Trao đổi với CTH-E về thiết kế, thiết bị và thi công cho công trình của bạn.'}</p><a class="contact-row" href="tel:${site.phone.tel}">${icon('phone',23)}<span><small>Hotline tư vấn</small><b>${site.phone.display}</b></span></a><a class="contact-row" href="${escape(email)}">${icon('mail',23)}<span><small>Gửi email</small><b>${site.email}</b></span></a><a class="contact-row" href="${mapUrl()}" target="_blank" rel="noopener">${icon('pin',23)}<span><small>Xem bản đồ</small><b>${escape(site.address)}</b></span></a></div>`;
  }

  function heading(kicker, title, action = '') {
    return `<div class="section-heading"><div><p class="eyebrow">${kicker}</p><h2>${title}</h2></div>${action}</div>`;
  }

  function serviceCard(service) {
    return `<a class="service-card" href="${href('giai-phap', service.id)}"><div class="service-photo"><img loading="lazy" src="${escape(service.image)}" alt=""></div><div class="service-info"><span class="service-icon">${icon(serviceIcons[services.indexOf(service)],23)}</span><h3>${escape(service.name)}</h3><p>${escape(service.summary)}</p></div></a>`;
  }

  function productCard(product) {
    return `<a class="product-card" href="${href('san-pham', product.slug)}"><div class="product-photo"><img loading="lazy" src="${escape(product.image)}" alt=""></div><div><small>${escape(product.brand || productCat(product.cat))}</small><h3>${escape(product.name)}</h3><span>Liên hệ báo giá</span></div></a>`;
  }

  function storyCard(post, type = 'project') {
    return `<a class="story-card" href="${postHref(post)}"><div class="story-image"><img loading="lazy" src="${escape(post.image)}" alt="">${type === 'project' && post.cap ? `<span>${icon('bolt',14)} ${escape(post.cap)}</span>` : ''}</div><div><small>${type === 'project' ? escape([fieldNames[post.field], post.prov].filter(Boolean).join(' · ')) : date(post.date)}</small><h3>${escape(post.title)}</h3></div></a>`;
  }

  function consultBand() {
    return `<section class="consult"><div class="wrap"><div><p class="eyebrow">TƯ VẤN THIẾT KẾ</p><h2>Giải pháp nào phù hợp với bạn?</h2></div><button class="button amber" data-contact>${icon('phone',17)} Trao đổi với CTH-E</button></div></section>`;
  }

  window.HanoiUI = {site, products, posts, services, icon, escape, sections, fieldNames, href, postHref, date, productCat, header, footer, contactMarkup, heading, serviceCard, productCard, storyCard, consultBand};
})();
