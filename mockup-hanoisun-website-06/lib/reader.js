// Content views for the side sheet: a post (project or article), a product, a service and the gear bag.
// Sections only mark buttons with data-open-*; app.js routes those clicks here and hands the view to the sheet.
(() => {
  const HS6 = (window.HS6 = window.HS6 || {});
  const {esc, md, upload, dateParts, postById, productById, serviceById, fieldOf, catOf, placeOf, projects} = HS6.util;
  const {icon} = HS6;

  function table(rows, headed) {
    const [head, ...rest] = rows;
    const cells = (row, tag) => row.map((c) => `<${tag}>${md(c)}</${tag}>`).join('');
    return `<div class="rd-table"><table>${headed ? `<thead><tr>${cells(head, 'th')}</tr></thead>` : ''}<tbody>${(headed ? rest : rows)
      .map((r) => `<tr>${cells(r, 'td')}</tr>`)
      .join('')}</tbody></table></div>`;
  }

  // Some product pages split one table into many one-row tables; join neighbours back into one.
  function mergeTables(list) {
    const out = [];
    for (const block of list) {
      const prev = out[out.length - 1];
      if (block.t === 'tb' && prev?.t === 'tb' && block.r.length === 1) {
        out[out.length - 1] = {...prev, r: [...prev.r, ...block.r]};
      } else {
        out.push(block);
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
            return `<figure><img src="${esc(upload(b.s))}" alt="${esc(b.a || '')}" loading="lazy">${b.c ? `<figcaption>${esc(b.c)}</figcaption>` : ''}</figure>`;
          case 'vid': return `<video src="${esc(upload(b.s))}" controls preload="none" playsinline></video>`;
          default: return '';
        }
      })
      .join('');
  }

  const facts = (list) =>
    list.length ? `<dl class="rd-facts">${list.map(([k, v]) => `<div><dt>${esc(k)}</dt><dd>${esc(v)}</dd></div>`).join('')}</dl>` : '';

  function post(id) {
    const p = postById(id);
    if (!p) return null;
    const field = fieldOf(p.field);
    const date = dateParts(p.date);
    const place = placeOf(p);
    return {
      label: p.kind === 'project' ? 'Nhật ký công trình' : 'Ghi chép',
      html: `<article class="rd-post">
        <figure class="rd-cover"><img src="${esc(p.image)}" alt=""></figure>
        <p class="rd-meta">
          ${field ? `<span class="rd-chip">${icon(field.icon, 15)} ${esc(field.short || field.label)}</span>` : ''}
          <span>${icon('calendar', 15)} ${date.short}</span>
          ${place ? `<span>${icon('pin', 15)} ${esc(place)}</span>` : ''}
        </p>
        <h2>${esc(p.title)}</h2>
        ${facts([p.cap && ['Công suất', p.cap], p.store && ['Lưu trữ', p.store], place && ['Địa điểm', place]].filter(Boolean))}
        <div class="rd-prose">${blocks(p.body)}</div>
        <footer class="rd-foot">
          <a class="btn btn-sun" href="#ve-dich" data-close-sheet>Tư vấn công trình tương tự ${icon('arrow', 18)}</a>
          <a class="rd-link" href="${esc(p.url)}" target="_blank" rel="noopener">Bài gốc trên hanoisun.com ${icon('up-right', 16)}</a>
        </footer>
      </article>`,
    };
  }

  function product(id) {
    const p = productById(id);
    if (!p) return null;
    const cat = catOf(p.cat);
    const gallery = [p.image, ...(p.imgs || []).slice(1).map((i) => upload(i.s))];
    return {
      label: cat?.short || 'Trang bị',
      html: `<article class="rd-product">
        <div class="rd-gallery">
          <figure class="rd-stage"><img src="${esc(gallery[0])}" alt="${esc(p.name)}" data-stage></figure>
          ${gallery.length > 1 ? `<div class="rd-thumbs">${gallery
            .map((src, i) => `<button type="button" data-thumb="${esc(src)}" aria-label="Ảnh ${i + 1}" ${i === 0 ? 'aria-current="true"' : ''}><img src="${esc(src)}" alt="" loading="lazy"></button>`)
            .join('')}</div>` : ''}
        </div>
        <p class="rd-meta">${p.brand ? `<span class="rd-chip">${esc(p.brand)}</span>` : ''}<span>${esc(cat?.label || '')}</span></p>
        <h2>${esc(p.name)}</h2>
        ${p.specs?.length ? `<dl class="rd-specs">${p.specs.map(([k, v]) => `<div><dt>${md(k)}</dt><dd>${md(v)}</dd></div>`).join('')}</dl>` : ''}
        <div class="rd-prose">
          ${(p.intro || []).map((x) => `<p>${md(x)}</p>`).join('')}
          ${p.points?.length ? `<ul>${p.points.map((x) => `<li>${md(x)}</li>`).join('')}</ul>` : ''}
          ${blocks(p.desc)}
        </div>
        <footer class="rd-foot">
          <button type="button" class="btn btn-sun" data-kit-toggle="${p.id}" data-kit-label>${icon('backpack', 18)} <span>Cho vào ba lô</span></button>
          <a class="rd-link" href="${esc(p.url)}" target="_blank" rel="noopener">Trang sản phẩm gốc ${icon('up-right', 16)}</a>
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
        const stop = HS6.kit.subscribe(() => {
          const btn = root.querySelector('[data-kit-label]');
          const inBag = HS6.kit.has(p.id);
          btn.setAttribute('aria-pressed', String(inBag));
          btn.querySelector('span').textContent = inBag ? 'Đã có trong ba lô' : 'Cho vào ba lô';
        });
        return () => {
          root.removeEventListener('click', pick);
          stop();
        };
      },
    };
  }

  function service(id) {
    const s = serviceById(id);
    if (!s) return null;
    const source = postById(s.post);
    const related = projects.filter((p) => p.field === s.field).slice(0, 4);
    return {
      label: 'Chi tiết cự ly',
      html: `<article class="rd-post">
        <figure class="rd-cover"><img src="${esc(s.image)}" alt=""></figure>
        <p class="rd-meta"><span class="rd-chip">${icon(s.icon, 15)} ${esc(s.name)}</span></p>
        <h2>${esc(s.title)}</h2>
        <p class="rd-lede">${esc(s.summary)}</p>
        ${s.figures?.length ? `<dl class="rd-facts">${s.figures.map((f) => `<div><dt>${esc(f.l)}</dt><dd>${esc(f.v)}</dd></div>`).join('')}</dl>` : ''}
        ${s.steps?.length ? `<ol class="rd-steps">${s.steps.map((st) => `<li><b>${esc(st.t)}</b><span>${esc(st.d)}</span></li>`).join('')}</ol>` : ''}
        ${source ? `<div class="rd-prose">${blocks(source.body)}</div>` : ''}
        ${related.length ? `<h3 class="rd-sub">Công trình cùng cự ly</h3><ul class="rd-related">${related
          .map((p) => `<li><button type="button" data-open-post="${p.id}"><img src="${esc(p.image)}" alt="" loading="lazy"><span>${esc(p.title)}</span></button></li>`)
          .join('')}</ul>` : ''}
        <footer class="rd-foot">
          <a class="btn btn-sun" href="#ve-dich" data-close-sheet>Nhận tư vấn ${esc(s.name.toLowerCase())} ${icon('arrow', 18)}</a>
          <a class="rd-link" href="${esc(s.url)}" target="_blank" rel="noopener">Trang dịch vụ gốc ${icon('up-right', 16)}</a>
        </footer>
      </article>`,
    };
  }

  // The gear bag lists what the visitor picked and the hybrid checklist; it re-renders itself while open.
  function bag() {
    const {kit} = HS6;
    const renderInner = () => {
      const items = kit.items();
      const parts = kit.coverage();
      return `
        <ul class="rd-check">${parts
          .map((part) => `<li class="${part.done ? 'is-done' : ''}">${icon(part.done ? 'check' : part.icon, 18)} ${esc(part.label)}</li>`)
          .join('')}</ul>
        ${items.length
          ? `<ul class="rd-bag">${items
              .map((p) => `<li>
                <img src="${esc(p.image)}" alt="" loading="lazy">
                <div><p>${esc(p.brand || catOf(p.cat)?.short || '')}</p><button type="button" data-open-product="${p.id}">${esc(p.name)}</button></div>
                <button type="button" class="rd-x" data-kit-remove="${p.id}" aria-label="Bỏ ${esc(p.name)} khỏi ba lô">${icon('close', 18)}</button>
              </li>`)
              .join('')}</ul>
            <footer class="rd-foot">
              <button type="button" class="btn btn-sun" data-send-kit>Gửi ba lô để báo giá ${icon('arrow', 18)}</button>
              <button type="button" class="rd-link" data-kit-clear>Bỏ hết</button>
            </footer>`
          : `<div class="rd-empty">${icon('backpack', 40)}<p>Ba lô còn trống.</p><a class="btn btn-line" href="#trang-bi" data-close-sheet>Chọn trang bị</a></div>`}`;
    };
    return {
      label: 'Ba lô trang bị',
      html: `<div class="rd-bagview">
        <h2>Trang bị cho chặng của bạn</h2>
        <p class="rd-lede">Gom thiết bị bạn quan tâm, CTH báo giá trọn bộ kèm phương án lắp đặt.</p>
        <div data-bag-inner>${renderInner()}</div>
      </div>`,
      onMount(root) {
        const inner = root.querySelector('[data-bag-inner]');
        const stop = kit.subscribe(() => {
          inner.innerHTML = renderInner();
        });
        const click = (e) => {
          const remove = e.target.closest('[data-kit-remove]');
          if (remove) kit.remove(remove.dataset.kitRemove);
          if (e.target.closest('[data-kit-clear]')) kit.clear();
        };
        root.addEventListener('click', click);
        return () => {
          stop();
          root.removeEventListener('click', click);
        };
      },
    };
  }

  HS6.reader = {post, product, service, bag};
})();
