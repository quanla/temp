// Các thẻ dùng ở nhiều trang: thẻ bài viết/công trình, thẻ sản phẩm, đầu khối.
(() => {
    const HS = (window.HS = window.HS || {});
    const {html, up, fmtDate} = HS.util;
    const icon = HS.icon;
    const C = HS.catalog;

    const TINY = 200; // ảnh hẹp hơn mức này thì không kéo giãn, đặt nguyên cỡ trên nền mờ

    // ---------- bài viết, công trình ----------
    const whereOf = (post) => [post.place, post.prov].filter((v, i, all) => v && all.indexOf(v) === i).join(", ");

    const fieldTag = (post) => {
        const f = HS.fieldOf(post.field);
        return html`<span class="tag">${icon(f.icon)}${f.short || f.label}</span>`;
    };
    const capTags = (post) => html`
        ${post.cap && html`<span class="tag is-sun num">${post.cap}</span>`}
        ${post.store && html`<span class="tag is-plain num">+ ${post.store} lưu trữ</span>`}`;

    const postPic = (post, size) => {
        const img = post.img;
        if (!img) return html`<span class="frame pic is-broken"></span>`;
        const src = up(size === "lg" ? img.s : img.m);
        return img.w < TINY
            ? html`<span class="frame pic is-tiny" style="--bg:url('${src}')"><img src="${src}" alt="" loading="lazy" width="${img.w}" height="${img.h}"></span>`
            : html`<span class="frame pic"><img src="${src}" alt="" loading="lazy"></span>`;
    };

    // size: "md" (ảnh trên, chữ dưới), "lg" (bài nổi bật), "row" (ảnh nhỏ bên trái)
    const post = (p, size = "md") => html`
        <a class="post-card-t5h" href="${HS.postHref(p)}" data-size="${size}">
          ${postPic(p, size)}
          <span class="body">
            <span class="tags">${fieldTag(p)}${capTags(p)}</span>
            <b class="title">${p.title}</b>
            ${size === "lg" && p.excerpt && html`<span class="excerpt">${p.excerpt}</span>`}
            <span class="where">
              ${whereOf(p) && html`${icon("pin")}<span>${whereOf(p)}</span><i aria-hidden="true">·</i>`}
              <time datetime="${p.date}">${fmtDate(p.date)}</time>
            </span>
          </span>
        </a>`;

    // ---------- sản phẩm ----------
    const FACT_KEYS = ["hiệu suất", "bảo hành", "công nghệ", "loại cell", "kích thước"];
    // Hai ba ý ngắn nhất định có trên thẻ: ưu tiên thông số, rồi tới gạch đầu dòng, cuối cùng là câu giới thiệu.
    const cardFacts = (p) => {
        const specs = FACT_KEYS.map((key) => (p.specs || []).find(([k]) => k.toLowerCase().startsWith(key))).filter(Boolean);
        if (specs.length) return specs.slice(0, 2).map(([k, v]) => `${k}: ${v}`);
        if (p.points) return p.points.slice(0, 2);
        return (p.intro || []).slice(0, 1);
    };

    const addButton = (p, {full = false} = {}) => html`
        <button class="add-quote-t5h${full ? " is-full" : ""}" type="button" data-quote-add="${p.id}" data-off="${full ? "Thêm vào danh sách báo giá" : "Báo giá"}" data-on="${full ? "Đã có trong danh sách báo giá" : "Đã chọn"}" aria-pressed="false">
          ${icon("plus")}${icon("check")}<span data-label>${full ? "Thêm vào danh sách báo giá" : "Báo giá"}</span>
        </button>`;

    const product = (p) => {
        const {title, model} = C.splitName(p);
        const cap = C.capacityLabel(p);
        return html`
        <article class="product-card-t5h">
          <span class="frame is-contain pic">${p.imgs[0] && html`<img src="${up(p.imgs[0].m)}" alt="" loading="lazy">`}</span>
          ${cap && html`<span class="tag is-night num cap">${cap}</span>`}
          <div class="body">
            <span class="brand">${p.brand || HS.catOf(p.cat).short}${C.kindsOf(p).map((k) => html`<i>${k.label}</i>`)}</span>
            <a class="name" href="${HS.productHref(p)}">${title}</a>
            ${model && html`<span class="model num">${model}</span>`}
            <ul class="facts">${cardFacts(p).map((f) => html`<li>${f}</li>`)}</ul>
          </div>
          <div class="foot">
            <span class="price">Liên hệ để báo giá</span>
            ${addButton(p)}
          </div>
        </article>`;
    };

    // ---------- đầu khối ----------
    const head = ({eyebrow, title, lead, more}) => html`
        <header class="sec-head">
          <div class="titles">
            ${eyebrow && html`<p class="eyebrow">${eyebrow}</p>`}
            <h2 class="h2">${title}</h2>
            ${lead && html`<p class="lead">${lead}</p>`}
          </div>
          ${more && html`<a class="more" href="${more.href}">${more.label}${icon("arrow")}</a>`}
        </header>`;

    HS.cards = {post, product, head, addButton, fieldTag, capTags, whereOf};
})();
