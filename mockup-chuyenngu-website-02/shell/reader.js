// Khung đọc nhanh: bấm vào một bài viết ở bất kỳ đâu thì mở ngăn bên phải với trích đoạn, không rời trang đang xem.
(() => {
    const CN = (window.CN = window.CN || {});
    const {html, fmtDate, ago, postUrl} = CN.util;
    const icon = CN.icon;

    const body = (post) => {
        const {catOf, cover, postsOf, postRow} = CN.postViews;
        const more = postsOf(post.c)
            .filter((p) => p !== post)
            .slice(0, 3);
        return html`
            <div class="bar">
                <span class="tag is-${post.c}">${catOf(post.c).name}</span>
                <button class="close" type="button" data-reader-close aria-label="Đóng">${icon("close")}</button>
            </div>
            <div class="scroll">
                ${cover(post)}
                <p class="when"><time datetime="${post.d}">${fmtDate(post.d)}</time><span>${ago(post.d)}</span></p>
                <h2 class="t-md" id="reader-title">${post.t}</h2>
                ${post.x && html`<p class="excerpt">${post.x}</p>`}
                <p class="note">Bản mockup chỉ lưu tiêu đề và trích đoạn. Toàn văn, tệp đính kèm và ảnh nằm ở bài gốc.</p>
                <a class="btn is-navy" href="${postUrl(post)}" target="_blank" rel="noopener">Đọc toàn văn ở trang gốc${icon("out")}</a>
                ${more.length > 0 &&
                html`
                    <div class="more-list">
                        <h3>Cùng chuyên mục</h3>
                        ${more.map(postRow)}
                    </div>
                `}
            </div>
        `;
    };

    let el = null;
    let panel = null;
    let opener = null;

    const isOpen = () => el.classList.contains("is-open");

    const open = (u) => {
        const post = CN.posts.find((p) => p.u === u);
        if (!post) return false;
        if (!isOpen()) opener = document.activeElement;
        panel.innerHTML = body(post);
        panel.querySelector(".scroll").scrollTop = 0;
        el.classList.add("is-open");
        el.inert = false;
        CN.shell.lock("reader", true);
        panel.querySelector(".close").focus();
        return true;
    };

    const close = () => {
        if (!isOpen()) return;
        el.classList.remove("is-open");
        el.inert = true;
        CN.shell.lock("reader", false);
        if (opener && opener.isConnected) opener.focus({preventScroll: true});
    };

    const mount = () => {
        el = document.createElement("div");
        el.className = "cn2-reader-y3h";
        el.inert = true;
        el.innerHTML = html`<aside class="panel" role="dialog" aria-modal="true" aria-labelledby="reader-title"></aside>`;
        document.getElementById("overlays").append(el);
        panel = el.querySelector(".panel");

        el.addEventListener("click", (e) => {
            if (e.target === el || e.target.closest("[data-reader-close]")) close();
        });
        document.addEventListener("keydown", (e) => {
            if (e.key === "Escape") close();
        });
        // Đổi trang (ví dụ bấm một kết quả trong ô tìm nhanh) thì đóng khung đọc.
        window.addEventListener("hashchange", close);
    };

    CN.reader = {mount, open, close};
})();
