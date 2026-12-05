// Trang đọc một bài (#/du-an/<slug> hoặc #/tin-tuc/<slug>): nội dung, bảng tóm tắt công trình, bài liền trước, liền sau và bài cùng lĩnh vực.
(() => {
    const HS = (window.HS = window.HS || {});
    const {html, up, fmtDate, fullSize} = HS.util;
    const icon = HS.icon;
    const K = HS.cards;
    const S = HS.site;

    const SECTIONS = {"du-an": "Dự án", "tin-tuc": "Tin tức"};
    const COVER_MIN_WIDTH = 300; // ảnh đại diện nhỏ hơn mức này thì không đưa lên đầu bài
    const RELATED = 3;

    // Tên tệp ảnh, bỏ hậu tố kích thước và đuôi, để nhận ra cùng một ảnh ở hai cỡ.
    const imageKey = (path) => fullSize(path).replace(/(-\d+)?\.\w+$/, "");

    // Ảnh đại diện chỉ lên đầu bài khi đủ lớn và chưa có sẵn trong nội dung.
    const coverOf = (post) => {
        const img = post.img;
        if (!img || img.w < COVER_MIN_WIDTH) return null;
        const inBody = HS.blocks.images(post.body).some((b) => imageKey(b.s) === imageKey(img.s));
        return inBody ? null : img;
    };

    const factsOf = (post) =>
        [
            ["Lĩnh vực", HS.fieldOf(post.field).label],
            ["Địa điểm", K.whereOf(post)],
            ["Công suất", post.cap],
            ["Pin lưu trữ", post.store],
            ["Khách hàng", post.client],
            ["Ngày đăng", fmtDate(post.date)],
        ].filter(([, v]) => v);

    // Bài cùng lĩnh vực trước, thiếu thì lấy thêm bài mới.
    const relatedTo = (post) => {
        const others = HS.readable().filter((p) => p.id !== post.id);
        return [...others.filter((p) => p.field === post.field), ...others.filter((p) => p.field !== post.field)].slice(0, RELATED);
    };

    const neighbours = (post) => {
        const all = HS.readable();
        const at = all.indexOf(post);
        return at < 0 ? {} : {newer: all[at - 1], older: all[at + 1]};
    };

    const side = (post) => html`
        <aside class="side">
          <dl class="facts">${factsOf(post).map(([k, v]) => html`<div><dt>${k}</dt><dd>${v}</dd></div>`)}</dl>
          <div class="cta">
            <b>${post.kind === "project" ? "Bạn có công trình tương tự?" : "Cần tư vấn thêm?"}</b>
            <p>Hãy liên hệ với chúng tôi ngay hôm nay để nhận tư vấn và báo giá chi tiết.</p>
            <a class="btn is-sun is-wide" href="#/lien-he">Nhận tư vấn miễn phí${icon("arrow")}</a>
            ${post.field === "solar" && html`<a class="btn is-glass is-wide" href="#/?muc=calc">Tính hệ cho mái nhà bạn</a>`}
            <a class="phone" href="tel:${S.phone.tel}">${icon("phone")}<span class="num">${S.phone.display}</span></a>
          </div>
        </aside>`;

    const pager = (post) => {
        const {newer, older} = neighbours(post);
        const link = (p, label, cls) =>
            p
                ? html`<a class="${cls}" href="${HS.postHref(p)}"><span>${label}</span><b>${p.title}</b></a>`
                : html`<span class="${cls}"></span>`;
        return html`<nav class="pager" aria-label="Bài liền kề">${link(newer, "Bài mới hơn", "newer")}${link(older, "Bài cũ hơn", "older")}</nav>`;
    };

    HS.pages = HS.pages || {};
    HS.pages.article = {
        exists: (route) => Boolean(HS.postBySlug(route.sub)),
        title: (route) => HS.postBySlug(route.sub).title,
        render: (route) => {
            const post = HS.postBySlug(route.sub);
            const cover = coverOf(post);
            const where = K.whereOf(post);
            return html`
            <article class="article-u9s">
              <header class="head">
                <div class="wrap">
                  ${HS.shell.crumbs([{href: `#/${route.section}`, label: SECTIONS[route.section]}, {label: post.title}])}
                  <p class="tags">${K.fieldTag(post)}${K.capTags(post)}</p>
                  <h1 class="h1">${post.title}</h1>
                  <p class="meta">
                    ${where && html`${icon("pin")}<span>${where}</span><i aria-hidden="true">·</i>`}
                    <time datetime="${post.date}">Đăng ngày ${fmtDate(post.date)}</time>
                  </p>
                </div>
              </header>

              <div class="wrap body">
                <div class="main">
                  ${cover && html`
                  <a class="frame cover" href="${up(cover.s)}" data-zoom data-fallback="${up(cover.m)}" data-alt="${post.title}">
                    <img src="${up(cover.s)}" alt="${post.title}" width="${cover.w}" height="${cover.h}">
                  </a>`}
                  ${HS.blocks.render(post.body)}
                  <p class="source">
                    Nội dung và hình ảnh lấy từ bài gốc trên
                    <a href="${S.origin}/?p=${post.id}" target="_blank" rel="noopener">hanoisun.com${icon("out")}</a>
                  </p>
                  ${pager(post)}
                </div>
                ${side(post)}
              </div>

              <section class="sec related">
                <div class="wrap">
                  ${K.head({eyebrow: "Xem thêm", title: "Bài cùng lĩnh vực", more: {href: `#/${route.section}`, label: `Tất cả ${SECTIONS[route.section].toLowerCase()}`}})}
                  <div class="grid">${relatedTo(post).map((p) => K.post(p))}</div>
                </div>
              </section>
            </article>`;
        },
    };
})();
