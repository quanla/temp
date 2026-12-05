// Ba cách trình bày một bài viết, dùng ở trang chủ, bảng tin, tuyển sinh, học tập, góc học sinh.
(() => {
    const CN = (window.CN = window.CN || {});
    const {html, fmtDate, dayParts, ago, upload, postUrl} = CN.util;
    const icon = CN.icon;

    const categoryOf = (id) => CN.categories.find((c) => c.id === id) || {id, name: id, mark: ""};

    // ref: đường dẫn bài (chuỗi) hoặc {c, d} = chuyên mục + ngày đăng.
    const findPost = (ref) => (typeof ref === "string" ? CN.posts.find((p) => p.u === ref) : CN.posts.find((p) => p.c === ref.c && p.d === ref.d));
    const postsIn = (cat) => CN.posts.filter((p) => p.c === cat);

    // Bấm thường mở xem nhanh; giữ Cmd/Ctrl để mở bài gốc ở tab mới.
    const linkAttrs = (post) => html`href="${postUrl(post)}" target="_blank" rel="noopener" data-post="${post.u}"`;

    const photo = (post) => html`
        <span class="photo" data-mark="${categoryOf(post.c).mark}">
          ${post.i && html`<img src="${upload(post.i)}" alt="" loading="lazy" decoding="async">`}
        </span>`;

    const tag = (post) => html`<span class="tag" data-cat="${post.c}">${categoryOf(post.c).name}</span>`;

    const card = (post) => html`
        <a class="post-card-k2m" ${linkAttrs(post)}>
          ${photo(post)}
          <span class="body">
            <span class="meta">${tag(post)}<time datetime="${post.d}">${fmtDate(post.d)}</time></span>
            <strong class="title">${post.t}</strong>
            ${post.x && html`<span class="excerpt">${post.x}</span>`}
          </span>
        </a>`;

    const row = (post) => {
        const d = dayParts(post.d);
        return html`
        <a class="post-row-k2m" ${linkAttrs(post)}>
          <time class="date" datetime="${post.d}"><b>${d.day}</b><i>${d.month} ${d.year}</i></time>
          <span class="body">
            <strong class="title">${post.t}</strong>
            <span class="meta">${tag(post)}<span>${ago(post.d)}</span></span>
          </span>
          ${icon("arrow")}
        </a>`;
    };

    const item = (post) => html`
        <a class="post-item-k2m" ${linkAttrs(post)}>
          ${photo(post)}
          <span class="body">
            <span class="meta">${tag(post)}<time datetime="${post.d}">${fmtDate(post.d)}</time></span>
            <strong class="title">${post.t}</strong>
            ${post.x && html`<span class="excerpt">${post.x}</span>`}
          </span>
        </a>`;

    CN.postViews = {categoryOf, findPost, postsIn, linkAttrs, photo, tag, card, row, item};
})();
