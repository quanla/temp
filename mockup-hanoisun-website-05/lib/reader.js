// Content views shown in the side sheet: a post (project, article or service), a product, and the library of all posts.
// Sections only mark buttons with data-open-post / data-open-product / data-open-library; app.js routes the clicks here.
(() => {
  const HS5 = (window.HS5 = window.HS5 || {});
  const {library, esc, md, upload, dateParts, postById, productById, fieldOf, byDateDesc} = HS5.util;
  const {icon} = HS5;
  const catOf = (id) => library.site.productCats.find((c) => c.id === id);

  function table(rows, headed = true) {
    const [head, ...rest] = rows;
    const cells = (row, tag) => row.map((c) => `<${tag}>${md(c)}</${tag}>`).join('');
    return `<div class="rd-table"><table>${
      headed ? `<thead><tr>${cells(head, 'th')}</tr></thead>` : ''
    }<tbody>${(headed ? rest : rows).map((r) => `<tr>${cells(r, 'td')}</tr>`).join('')}</tbody></table></div>`;
  }

  // Some product pages split one table into many one-row tables; join neighbours back into one.
  function mergeTables(blocks) {
    const out = [];
    for (const block of blocks) {
      const prev = out[out.length - 1];
      if (block.t === 'tb' && prev?.t === 'tb' && block.r.length === 1 && !prev.closed) {
        out[out.length - 1] = {...prev, r: [...prev.r, ...block.r]};
      } else {
        out.push(block.t === 'tb' ? {...block} : block);
      }
    }
    return out;
  }

  function blocks(list = []) {
    return mergeTables(list)
      .map((b) => {
        switch (b.t) {
          case 'p': return `<p>${md(b.x)}</p>`;
          case 'h': return b.l <= 2 ? `<h3>${md(b.x)}</h3>` : `<h4>${md(b.x)}</h4>`;
          case 'ul': return `<ul>${b.i.map((i) => `<li>${md(i)}</li>`).join('')}</ul>`;
          case 'q': return `<blockquote>${md(b.x)}</blockquote>`;
          case 'tb': return table(b.r, b.r.length > 1);
          case 'img':
            return `<figure><img src="${esc(upload(b.s))}" alt="${esc(b.a || '')}" loading="lazy">${
              b.c ? `<figcaption>${esc(b.c)}</figcaption>` : ''
            }</figure>`;
          case 'vid': return `<video src="${esc(upload(b.s))}" controls preload="none" playsinline></video>`;
          default: return '';
        }
      })
      .join('');
  }

  function post(id) {
    const p = postById(id);
    if (!p) return null;
    const field = fieldOf(p.field);
    const date = dateParts(p.date);
    const facts = [
      p.cap && ['Công suất', p.cap],
      p.store && ['Lưu trữ', p.store],
      p.place && ['Địa điểm', [p.place, p.prov].filter((v, i, a) => v && a.indexOf(v) === i).join(', ')],
    ].filter(Boolean);
    const kindLabel = p.kind === 'project' ? 'Dự án' : p.kind === 'service' ? 'Dịch vụ' : 'Tin tức';
    return {
      label: kindLabel,
      html: `<article class="rd-post">
        <figure class="rd-cover"><img src="${esc(p.image)}" alt=""></figure>
        <p class="rd-meta">
          ${field ? `<span class="chip">${icon(field.icon, 14)} ${esc(field.short || field.label)}</span>` : ''}
          <span>${icon('clock', 15)} ${date.short}</span>
        </p>
        <h2>${esc(p.title)}</h2>
        ${facts.length ? `<dl class="rd-facts">${facts.map(([k, v]) => `<div><dt>${k}</dt><dd>${esc(v)}</dd></div>`).join('')}</dl>` : ''}
        <div class="rd-prose">${blocks(p.body)}</div>
        <footer class="rd-foot">
          <a class="btn btn-sun" href="#lien-he" data-close-sheet>Tư vấn công trình tương tự ${icon('arrow', 18)}</a>
          <a class="text-link" href="${esc(p.url)}" target="_blank" rel="noopener">Bài gốc trên hanoisun.com ${icon('up-right', 16)}</a>
        </footer>
      </article>`,
    };
  }

  function product(id) {
    const p = productById(id);
    if (!p) return null;
    const cat = catOf(p.cat);
    const remote = (p.imgs || []).map((i) => upload(i.s));
    const gallery = [p.image, ...remote.slice(1)];
    return {
      label: cat?.short || 'Sản phẩm',
      html: `<article class="rd-product">
        <div class="rd-gallery">
          <figure class="rd-stage"><img src="${esc(gallery[0])}" alt="${esc(p.name)}" data-stage></figure>
          ${gallery.length > 1 ? `<div class="rd-thumbs">${gallery.map((src, i) => `<button type="button" data-thumb="${esc(src)}" aria-label="Ảnh ${i + 1}" ${i === 0 ? 'aria-current="true"' : ''}><img src="${esc(src)}" alt="" loading="lazy"></button>`).join('')}</div>` : ''}
        </div>
        <p class="rd-meta">${p.brand ? `<span class="chip">${esc(p.brand)}</span>` : ''}<span>${esc(cat?.label || '')}</span></p>
        <h2>${esc(p.name)}</h2>
        ${p.specs?.length ? `<dl class="rd-specs">${p.specs.map(([k, v]) => `<div><dt>${md(k)}</dt><dd>${md(v)}</dd></div>`).join('')}</dl>` : ''}
        <div class="rd-prose">
          ${(p.intro || []).map((x) => `<p>${md(x)}</p>`).join('')}
          ${p.points?.length ? `<ul>${p.points.map((x) => `<li>${md(x)}</li>`).join('')}</ul>` : ''}
          ${blocks(p.desc)}
        </div>
        <footer class="rd-foot">
          <button type="button" class="btn btn-sun" data-quote="${p.id}">Yêu cầu báo giá ${icon('arrow', 18)}</button>
          <a class="text-link" href="${esc(p.url)}" target="_blank" rel="noopener">Trang sản phẩm gốc ${icon('up-right', 16)}</a>
        </footer>
      </article>`,
      onMount(root) {
        const stage = root.querySelector('[data-stage]');
        const pick = (e) => {
          const thumb = e.target.closest('[data-thumb]');
          if (!thumb) return;
          stage.src = thumb.dataset.thumb;
          root.querySelectorAll('[data-thumb]').forEach((b) => b.toggleAttribute('aria-current', b === thumb));
        };
        root.addEventListener('click', pick);
        return () => root.removeEventListener('click', pick);
      },
    };
  }

  // Every project and article, filterable by kind and field.
  function libraryView(initial = 'project') {
    const readable = library.posts.filter((p) => p.kind !== 'service').sort(byDateDesc);
    const filters = [
      ['all', 'Tất cả', () => true],
      ['project', 'Dự án', (p) => p.kind === 'project'],
      ['article', 'Tin tức', (p) => p.kind === 'article'],
      ...library.site.fields.map((f) => [f.id, f.short || f.label, (p) => p.field === f.id]),
    ];
    const card = (p) => {
      const field = fieldOf(p.field);
      return `<li><button type="button" class="rd-item" data-open-post="${p.id}">
        <img src="${esc(p.image)}" alt="" loading="lazy">
        <span>
          <small>${dateParts(p.date).short}${p.prov ? ` · ${esc(p.prov)}` : ''}${field ? ` · ${esc(field.short || field.label)}` : ''}</small>
          <b>${esc(p.title)}</b>
        </span>
      </button></li>`;
    };
    return {
      label: 'Thư viện công trình',
      html: `<div class="rd-library">
        <h2>Công trình và bài viết</h2>
        <div class="rd-filters" role="group" aria-label="Lọc">${filters
          .map(([id, label, test]) => `<button type="button" data-filter="${id}" aria-pressed="${id === initial}">${esc(label)} <small>${readable.filter(test).length}</small></button>`)
          .join('')}</div>
        <ul class="rd-list"></ul>
      </div>`,
      onMount(root) {
        const list = root.querySelector('.rd-list');
        const show = (id) => {
          const test = (filters.find((f) => f[0] === id) || filters[0])[2];
          list.innerHTML = readable.filter(test).map(card).join('');
          root.querySelectorAll('[data-filter]').forEach((b) => b.setAttribute('aria-pressed', String(b.dataset.filter === id)));
        };
        const click = (e) => {
          const b = e.target.closest('[data-filter]');
          if (b) show(b.dataset.filter);
        };
        root.addEventListener('click', click);
        show(initial);
        return () => root.removeEventListener('click', click);
      },
    };
  }

  HS5.reader = {post, product, library: libraryView};
})();
