// Latest four posts: one large story and three compact ones. All open in the side sheet.
(() => {
  const HS5 = (window.HS5 = window.HS5 || {});
  const {library, esc, dateParts, byDateDesc} = HS5.util;
  const {icon} = HS5;

  function render() {
    const latest = library.posts.filter((p) => p.kind !== 'service').sort(byDateDesc).slice(0, 4);
    const [lead, ...rest] = latest;
    const date = (p) => {
      const d = dateParts(p.date);
      return `<time datetime="${p.date}"><b>${d.d}</b><span>${d.m} ${d.y}</span></time>`;
    };
    return `<section class="news-c4f" id="tin-tuc" aria-labelledby="news-title">
      <div class="wrap section-head">
        <div>
          <p class="eyebrow">Tin tức</p>
          <h2 id="news-title" data-split>Mới từ công trường</h2>
        </div>
        <button type="button" class="btn btn-line" data-open-library="all" data-reveal>Tất cả bài viết ${icon('arrow', 18)}</button>
      </div>
      <div class="wrap board">
        <button type="button" class="lead" data-open-post="${lead.id}" data-reveal>
          <span class="pic"><img src="${esc(lead.image)}" alt="" loading="lazy"></span>
          <span class="body">
            ${date(lead)}
            <b>${esc(lead.title)}</b>
            <span class="ex">${esc(lead.excerpt)}</span>
            <span class="go">Đọc bài ${icon('arrow', 18)}</span>
          </span>
        </button>
        <ul class="list">
          ${rest.map((p, i) => `<li data-reveal style="--d:${i + 1}"><button type="button" class="row" data-open-post="${p.id}">
            <span class="pic"><img src="${esc(p.image)}" alt="" loading="lazy"></span>
            <span class="body">${date(p)}<b>${esc(p.title)}</b></span>
            <span class="arrow">${icon('up-right', 20)}</span>
          </button></li>`).join('')}
        </ul>
      </div>
    </section>`;
  }

  HS5.news = {render, mount: () => () => {}};
})();
