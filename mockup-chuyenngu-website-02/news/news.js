// Trang "Bảng tin": mọi bài viết ở một chỗ, lọc theo chuyên mục (#/bang-tin?cat=...) và tìm theo từ khóa.
(() => {
    const CN = (window.CN = window.CN || {});
    const {html, matcher} = CN.util;
    const icon = CN.icon;
    const {sorted, postsOf, catOf, postCard} = CN.postViews;

    const PAGE = 12;

    const pick = ({cat, q}) => {
        const hit = q.trim() ? matcher(q) : () => true;
        return sorted.filter((p) => (!cat || p.c === cat) && hit(`${p.t} ${p.x}`));
    };

    const chips = (cat) => html`
        <a class="chip${cat ? "" : " is-on"}" href="#/bang-tin">Tất cả<small>${sorted.length}</small></a>
        ${CN.categories.map((c) => html`<a class="chip${c.id === cat ? " is-on" : ""}" href="#/bang-tin?cat=${c.id}">${c.name}<small>${postsOf(c.id).length}</small></a>`)}
    `;

    const results = ({cat, q, limit}) => {
        const posts = pick({cat, q});
        if (!posts.length) return html`<p class="none">Không có bài viết nào khớp với “${q}”${cat ? html` trong mục ${catOf(cat).name}` : ""}.</p>`;
        // Bài mới nhất được phóng to khi đang xem toàn bộ một mục (không tìm kiếm).
        const lead = !q.trim() ? posts[0] : null;
        const rest = (lead ? posts.slice(1) : posts).slice(0, limit);
        const left = posts.length - rest.length - (lead ? 1 : 0);
        return html`
            <p class="count"><b>${posts.length}</b> bài viết${cat ? html` trong mục <b>${catOf(cat).name}</b>` : ""}${q.trim() ? html` khớp với “${q}”` : ""}</p>
            ${lead && html`<div class="lead">${postCard(lead, "feature")}</div>`}
            <div class="grid">${rest.map((p) => postCard(p))}</div>
            ${left > 0 && html`<button class="btn is-line" type="button" data-more>Xem thêm ${Math.min(left, PAGE)} bài${icon("down")}</button>`}
        `;
    };

    const validCat = (id) => (CN.categories.some((c) => c.id === id) ? id : "");

    const render = (route) => {
        const cat = validCat(route.query.cat);
        return html`
            ${CN.pageHead({
                crumbs: [{label: "Bảng tin"}],
                title: html`Bảng tin <em>CNN.</em>`,
                lead: "Thông báo, tin tức, tuyển sinh, học bổng và chuyện của các CNNer. Tất cả ở một chỗ, lọc theo mục hoặc gõ để tìm.",
            })}
            <div class="news-page-g9h wrap">
                <div class="tools">
                    <div class="cats" data-cats>${chips(cat)}</div>
                    <label class="find">${icon("search")}<input type="search" placeholder="Tìm trong bảng tin" aria-label="Tìm trong bảng tin"></label>
                </div>
                <div class="results" data-results>${results({cat, q: "", limit: PAGE})}</div>
            </div>
        `;
    };

    // Trạng thái bộ lọc của trang đang mở (null khi trang chưa được dựng).
    let view = null;

    const mount = (root, route) => {
        const page = root.querySelector(".news-page-g9h");
        const catsEl = page.querySelector("[data-cats]");
        const resultsEl = page.querySelector("[data-results]");
        const input = page.querySelector(".find > input");
        const state = {cat: validCat(route.query.cat), q: "", limit: PAGE};

        // Hàng mục cuộn ngang: kéo mục đang chọn vào vùng nhìn thấy (mép phải có đoạn mờ dần).
        const showActiveChip = () => {
            const chip = catsEl.querySelector(".is-on").getBoundingClientRect();
            const box = catsEl.getBoundingClientRect();
            if (chip.left < box.left) catsEl.scrollLeft -= box.left - chip.left + 12;
            else if (chip.right > box.right - 44) catsEl.scrollLeft += chip.right - box.right + 56;
        };
        const draw = () => {
            catsEl.innerHTML = chips(state.cat);
            resultsEl.innerHTML = results(state);
            showActiveChip();
        };
        showActiveChip();
        input.addEventListener("input", () => {
            state.q = input.value;
            state.limit = PAGE;
            draw();
        });
        page.addEventListener("click", (e) => {
            if (!e.target.closest("[data-more]")) return;
            state.limit += PAGE;
            draw();
        });

        view = {
            setCat: (cat) => {
                state.cat = cat;
                state.limit = PAGE;
                draw();
            },
        };
        return () => {
            view = null;
        };
    };

    const update = (root, route) => view.setCat(validCat(route.query.cat));

    (CN.pages = CN.pages || {}).news = {title: "Bảng tin", render, mount, update};
})();
