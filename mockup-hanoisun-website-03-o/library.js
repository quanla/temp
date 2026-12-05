(() => {
  'use strict';

  const {site, products, posts, services, icon, escape, fieldNames, href, postHref, date, productCat, serviceCard, productCard, storyCard, consultBand} = window.HanoiUI;
  const projectList = posts.filter(post => post.kind === 'project');
  const newsList = posts.filter(post => post.kind !== 'service');
  const catalogs = {
    'san-pham': {
      title: 'Danh mục sản phẩm', label: 'Sản phẩm', kicker: 'THIẾT BỊ NĂNG LƯỢNG',
      intro: 'Tra cứu thiết bị theo loại, hãng hoặc mã sản phẩm để chọn cấu hình cho công trình.',
      placeholder: 'Tìm theo tên, hãng, mã sản phẩm…',
      items: [...products].sort((a, b) => {
        const index = p => site.productCats.findIndex(cat => cat.id === p.cat);
        return index(a) - index(b);
      }),
      filters: site.productCats.map(cat => [cat.id, cat.short]), group: item => item.cat,
      search: item => [item.name, item.brand, productCat(item.cat)],
      unit: 'sản phẩm', grid: 'product-grid', card: productCard,
    },
    'du-an': {
      title: 'Công trình đã thực hiện', label: 'Dự án', kicker: 'DỰ ÁN CTH-E',
      intro: 'Khám phá hệ thống thực tế theo lĩnh vực, công suất và địa điểm triển khai.',
      placeholder: 'Tìm công trình, địa điểm, công suất…', items: projectList,
      filters: Object.entries(fieldNames).filter(([key]) => projectList.some(post => post.field === key)),
      group: item => item.field, search: item => [item.title, item.place, item.prov, item.cap, fieldNames[item.field]],
      unit: 'công trình', grid: 'news-grid', card: item => storyCard(item),
    },
    'tin-tuc': {
      title: 'Tin tức & kiến thức', label: 'Tin tức', kicker: 'BẢN TIN CTH-E',
      intro: 'Cập nhật công trình vừa bàn giao và tìm hiểu cách sử dụng thiết bị năng lượng mặt trời.',
      placeholder: 'Tìm bài viết…', items: newsList, filters: [['project', 'Công trình'], ['article', 'Kiến thức']],
      group: item => item.kind, search: item => [item.title, item.excerpt, item.prov],
      unit: 'bài viết', grid: 'news-grid', card: item => storyCard(item, 'news'),
    },
  };

  function crumbs(parts) {
    return `<nav class="crumbs" aria-label="Đường dẫn"><a href="#/">Trang chủ</a>${parts.map(([label, link]) => `${icon('next',12)}${link ? `<a href="${link}">${escape(label)}</a>` : `<span aria-current="page">${escape(label)}</span>`}`).join('')}</nav>`;
  }

  function pageIntro(label, kicker, title, intro) {
    return `<div class="page-intro"><div class="wrap">${crumbs([[label]])}<p class="eyebrow">${kicker}</p><h1>${title}</h1><p class="lede">${intro}</p></div></div>`;
  }

  function libraryPage(key) {
    const config = catalogs[key];
    return `${pageIntro(config.label, config.kicker, config.title, config.intro)}<section class="wrap collection"><div class="search-box">${icon('search',20)}<input type="search" data-search aria-label="${config.placeholder}" placeholder="${config.placeholder}"></div><div class="filters" aria-label="Bộ lọc"><button data-filter="">Tất cả</button>${config.filters.map(([id,label]) => `<button data-filter="${escape(id)}">${escape(label)}</button>`).join('')}</div><p class="result-count" data-count role="status"></p><div data-results class="${config.grid}"></div></section>${consultBand()}`;
  }

  const normalize = value => String(value ?? '').normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/[đĐ]/g, 'd').toLowerCase();

  function bindLibrary(root, key, params) {
    const config = catalogs[key];
    const input = root.querySelector('[data-search]');
    const filters = root.querySelector('.filters');
    const result = root.querySelector('[data-results]');
    const count = root.querySelector('[data-count]');
    let selected = config.filters.some(([id]) => id === params.get('loai')) ? params.get('loai') : '';
    input.value = params.get('q') || '';

    function update(save) {
      const words = normalize(input.value.trim()).split(/\s+/).filter(Boolean);
      const visible = config.items.filter(item => {
        const haystack = normalize(config.search(item).filter(Boolean).join(' '));
        return (!selected || selected === config.group(item)) && words.every(word => haystack.includes(word));
      });
      for (const button of filters.children) button.setAttribute('aria-pressed', String(button.dataset.filter === selected));
      count.textContent = `${visible.length} ${config.unit}`;
      result.innerHTML = visible.length ? visible.map(config.card).join('') : '<div class="empty"><h2>Chưa tìm thấy kết quả</h2><p>Hãy thử từ khóa khác hoặc xem lại toàn bộ danh mục.</p><button class="button outline" data-reset>Xóa bộ lọc</button></div>';
      if (save) {
        const query = new URLSearchParams();
        if (selected) query.set('loai', selected);
        if (input.value.trim()) query.set('q', input.value.trim());
        history.replaceState(null, '', href(key) + (query.size ? '?' + query : ''));
      }
    }

    filters.addEventListener('click', event => {
      const button = event.target.closest('[data-filter]');
      if (!button) return;
      selected = button.dataset.filter;
      update(true);
    });
    input.addEventListener('input', () => update(true));
    result.addEventListener('click', event => {
      if (!event.target.closest('[data-reset]')) return;
      input.value = selected = '';
      update(true);
      input.focus();
    });
    update(false);
  }

  function rich(text) {
    return escape(text).replace(/\*\*(.+?)\*\*/g, '<strong>$1</strong>');
  }

  function sourceMedia(relative) {
    return escape(new URL(relative, site.uploads).href);
  }

  function table(rows, header) {
    return `<div class="table-wrap"><table>${rows.map((row, i) => {
      const cell = header && i === 0 ? 'th' : 'td';
      return `<tr>${row.map(value => `<${cell}>${rich(value)}</${cell}>`).join('')}</tr>`;
    }).join('')}</table></div>`;
  }

  function articleBlocks(blocks = []) {
    return blocks.map(block => {
      switch (block.t) {
        case 'p': return `<p>${rich(block.x)}</p>`;
        case 'h': return `<h3>${rich(block.x)}</h3>`;
        case 'q': return `<blockquote>${rich(block.x)}</blockquote>`;
        case 'ul': return `<ul>${block.i.map(text => `<li>${rich(text)}</li>`).join('')}</ul>`;
        case 'tb': return table(block.r, block.h);
        case 'img': return `<a class="media-link" href="${sourceMedia(block.s)}" target="_blank" rel="noopener">${icon('grid',16)}${escape(block.c || block.a || 'Xem ảnh công trình')}</a>`;
        case 'vid': return `<a class="media-link" href="${sourceMedia(block.s)}" target="_blank" rel="noopener">${icon('grid',16)}Xem video công trình</a>`;
        default: return '';
      }
    }).join('');
  }

  function productDetail(product) {
    return `<div class="wrap detail">${crumbs([['Sản phẩm', '#/san-pham'], [productCat(product.cat), href('san-pham') + '?loai=' + product.cat], [product.brand || 'Thiết bị']])}<div class="product-hero"><div class="detail-photo"><img src="${escape(product.image)}" alt="${escape(product.name)}"></div><div><p class="eyebrow">${escape(product.brand || productCat(product.cat))}</p><h1>${escape(product.name)}</h1>${(product.intro || []).slice(0,1).map(text => `<p class="lede">${rich(text)}</p>`).join('')}${product.opts ? `<p class="options"><b>${escape(product.opts.label)}</b> · ${product.opts.v.map(escape).join(' / ')}</p>` : ''}<p class="price">Liên hệ để báo giá</p><button class="button amber" data-contact="${escape(product.name)}">${icon('mail',17)} Yêu cầu báo giá</button></div></div><div class="reading product-reading"><h2>Thông tin sản phẩm</h2>${(product.intro || []).slice(1).map(text => `<p>${rich(text)}</p>`).join('')}${product.specs?.length ? table(product.specs, false) : ''}${(product.points || []).map(text => `<p>${rich(text)}</p>`).join('')}${articleBlocks(product.desc)}<a class="text-link" href="${escape(product.url)}" target="_blank" rel="noopener">Xem sản phẩm trên Hanoi Sun</a></div></div>${consultBand()}`;
  }

  function postDetail(post, section) {
    const label = section === 'tin-tuc' ? 'Tin tức' : 'Dự án';
    const facts = [[post.prov || post.place, 'Địa điểm'], [post.cap, 'Công suất'], [post.store, 'Lưu trữ']].filter(([value]) => value);
    return `<article class="wrap detail story-detail">${crumbs([[label, href(section)], [fieldNames[post.field] || 'Bài viết']])}<div class="article-grid"><header><p class="eyebrow">${escape(fieldNames[post.field] || label)}</p><h1>${escape(post.title)}</h1><p class="article-date">CTH Hà Nội <i></i> <time datetime="${escape(post.date)}">${date(post.date)}</time></p>${facts.length ? `<dl class="facts">${facts.map(([v,l]) => `<div><dt>${l}</dt><dd>${escape(v)}</dd></div>`).join('')}</dl>` : ''}</header><img src="${escape(post.image)}" alt="${escape(post.title)}"></div><div class="reading">${articleBlocks(post.body)}<a class="text-link" href="${escape(post.url)}" target="_blank" rel="noopener">Xem bài viết gốc</a></div></article>${consultBand()}`;
  }

  function servicesPage() {
    return `${pageIntro('Giải pháp', 'CHUYÊN MÔN CTH-E', 'Giải pháp kỹ thuật', 'Từ khảo sát và thiết kế đến lắp đặt, nghiệm thu và bảo trì cho công trình dân dụng và công nghiệp.')}<section class="section wrap service-grid">${services.map(serviceCard).join('')}</section>${consultBand()}`;
  }

  function serviceDetail(service) {
    const post = posts.find(item => item.id === service.post);
    return `<article class="wrap detail">${crumbs([['Giải pháp', '#/giai-phap'], [service.name]])}<div class="article-grid"><header><p class="eyebrow">GIẢI PHÁP CTH-E</p><h1>${escape(service.name)}</h1><p class="lede">${escape(service.summary)}</p><button class="button amber" data-contact="${escape(service.name)}">${icon('phone',17)} Liên hệ tư vấn</button></header><img src="${escape(service.image)}" alt="${escape(service.name)}"></div><div class="reading"><h2>${escape(service.title)}</h2>${articleBlocks(post?.body)}<a class="text-link" href="${escape(service.url)}" target="_blank" rel="noopener">Xem dịch vụ trên Hanoi Sun</a></div></article>${consultBand()}`;
  }

  function aboutPage() {
    const about = site.about;
    return `${pageIntro('Giới thiệu', 'CTH HÀ NỘI', site.name, site.pitch)}<section class="wrap about-section"><img src="${escape(projectList.find(p => p.id === 995).image)}" alt="Những dãy tấm pin mặt trời tại dự án Lộc Hiệp"><div class="reading"><h2>Về CTH-E</h2><p>${escape(about.model)}</p><p>${escape(about.standard)}</p>${about.values.map(value => `<h3>${escape(value.t)}</h3><p>${escape(value.d)}</p>`).join('')}</div></section>${consultBand()}`;
  }

  function notFound() {
    return '<section class="section wrap empty"><h1>Không tìm thấy trang</h1><p>Nội dung này chưa có trong danh mục.</p><a class="button amber" href="#/">Về trang chủ</a></section>';
  }

  window.HanoiPages = {catalogs, libraryPage, bindLibrary, productDetail, postDetail, servicesPage, serviceDetail, aboutPage, notFound};
})();
