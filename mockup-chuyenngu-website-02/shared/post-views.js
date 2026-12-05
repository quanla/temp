// Các cách hiển thị một bài viết dùng ở nhiều trang: ảnh bìa, thẻ, dòng.
// Phần tử có data-post sẽ mở khung đọc nhanh khi bấm (xem app.js); href vẫn trỏ về bài gốc.
(() => {
    const CN = (window.CN = window.CN || {});
    const {html, fmtDate, dayParts, upload, postUrl} = CN.util;
    const icon = CN.icon;

    const catOf = (id) => CN.categories.find((c) => c.id === id);

    // Bài mới nhất trước. Dữ liệu gốc xếp theo chuyên mục nên cần sắp lại một lần.
    const sorted = [...CN.posts].sort((a, b) => (a.d < b.d ? 1 : a.d > b.d ? -1 : 0));
    const postsOf = (catId) => sorted.filter((p) => p.c === catId);
    const findPost = ({c, d}) => sorted.find((p) => p.c === c && p.d === d);

    // Ảnh bìa: luôn có nền thay thế phía dưới, ảnh thật phủ lên khi tải được.
    const cover = (post) => html`
        <span class="cover-f5t is-${post.c}">
            <span class="ph" aria-hidden="true">${catOf(post.c).mark}</span>
            ${post.i && html`<img src="${upload(post.i)}" alt="" loading="lazy">`}
        </span>
    `;

    const meta = (post) => html`
        <span class="meta">
            <span class="tag is-${post.c}">${catOf(post.c).name}</span>
            <time datetime="${post.d}">${fmtDate(post.d)}</time>
        </span>
    `;

    // variant: "" (dọc), "wide" (ảnh bên trái), "feature" (ảnh làm nền).
    const postCard = (post, variant = "") => html`
        <a class="post-card-v8n${variant ? ` is-${variant}` : ""}" href="${postUrl(post)}" data-post="${post.u}">
            ${cover(post)}
            <span class="text">
                ${meta(post)}
                <span class="title">${post.t}</span>
                ${post.x && html`<span class="excerpt">${post.x}</span>`}
            </span>
        </a>
    `;

    const postRow = (post) => {
        const d = dayParts(post.d);
        return html`
            <a class="post-row-q2d" href="${postUrl(post)}" data-post="${post.u}">
                <time datetime="${post.d}"><b>${d.day}</b><span>${d.month} ${d.year}</span></time>
                <span class="text">
                    <span class="tag is-${post.c}">${catOf(post.c).name}</span>
                    <span class="title">${post.t}</span>
                </span>
                ${icon("arrow")}
            </a>
        `;
    };

    CN.postViews = {sorted, postsOf, findPost, catOf, cover, postCard, postRow};
})();
