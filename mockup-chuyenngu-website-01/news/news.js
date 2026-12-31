// Bảng tin: mọi chuyên mục của trang cũ gom về một dòng, lọc theo chuyên mục và từ khóa (không cần gõ dấu).
(() => {
    const CN = (window.CN = window.CN || {});
    const {html, matcher, fmtDate, ago} = CN.util;
    const icon = CN.icon;

    const PAGE = 10;

    const matchQuery = (posts, q) => {
        const hit = matcher(q);
        return posts.filter((p) => hit(`${p.t} ${p.x || ""}`));
    };
    const filterPosts = (posts, {cat, q}) => matchQuery(posts, q).filter((p) => !cat || p.c === cat);
    const stateOf = (route) => ({cat: CN.categories.some((c) => c.id === route.query.cat) ? route.query.cat : "", q: route.query.q || "", shown: PAGE});
    const hashOf = ({cat, q}) => {
        const qs = new URLSearchParams({...(cat && {cat}), ...(q && {q})}).toString();
        return `#/bang-tin${qs ? `?${qs}` : ""}`;
    };

    const catChips = (state) => {
        const matched = matchQuery(CN.posts, state.q);
        const count = (id) => matched.filter((p) => p.c === id).length;
        return html`
        <button class="chip" type="button" data-cat="" aria-pressed="${String(!state.cat)}">Tất cả<b>${matched.length}</b></button>
        ${CN.categories.map((c) => html`<button class="chip" type="button" data-cat="${c.id}" aria-pressed="${String(state.cat === c.id)}">${c.name}<b>${count(c.id)}</b></button>`)}`;
    };

    const feature = (post) => {
        const V = CN.postViews;
        return html`
        <a class="feature" ${V.linkAttrs(post)}>
          ${V.photo(post)}
          <span class="body">
            <span class="meta">${V.tag(post)}<time datetime="${post.d}">${fmtDate(post.d)}</time><span>${ago(post.d)}</span></span>
            <strong class="title">${post.t}</strong>
            ${post.x && html`<span class="excerpt">${post.x}</span>`}
            <span class="more">Xem nhanh${icon("arrow")}</span>
          </span>
        </a>`;
    };

    // Chèn tiêu đề năm mỗi khi danh sách bước sang một năm khác.
    const withYears = (posts, startYear) => {
        let year = startYear;
        return posts.flatMap((p) => {
            const y = p.d.slice(0, 4);
            const head = y !== year ? [html`<h3 class="year num">${y}</h3>`] : [];
            year = y;
            return [...head, CN.postViews.item(p)];
        });
    };

    const feed = (state) => {
        const found = filterPosts(CN.posts, state);
        const visible = found.slice(0, state.shown);
        const lead = !state.q && visible.length > 0 ? visible[0] : null;
        const rest = lead ? visible.slice(1) : visible;
        const left = found.length - visible.length;
        const cat = CN.postViews.categoryOf(state.cat);
        return html`
        <p class="count" aria-live="polite">
          <span><b class="num">${found.length}</b> bài viết${state.cat && html` trong <em>${cat.name}</em>`}${state.q && html` khớp với “${state.q}”`}</span>
          ${(state.cat || state.q) && html`<button type="button" data-clear>${icon("close")}Bỏ lọc</button>`}
        </p>
        ${found.length === 0 && html`<p class="empty">Không có bài viết nào khớp. Thử từ khóa ngắn hơn hoặc chọn chuyên mục khác.</p>`}
        ${lead && feature(lead)}
        <div class="list">${withYears(rest, lead ? lead.d.slice(0, 4) : "")}</div>
        ${left > 0 && html`
        <div class="more-row">
          <button class="btn is-line" type="button" data-more>Xem thêm ${Math.min(PAGE, left)} bài${icon("down")}</button>
          <span class="num">Đang hiện ${visible.length}/${found.length}</span>
        </div>`}`;
    };

    const render = (route) => {
        const state = stateOf(route);
        return html`
        <div class="news-j8s">
          ${CN.shell.pageHead({
              crumbs: [{label: "Bảng tin"}],
              title: "Bảng tin",
              lead: "Thông báo, tin tức, tuyển sinh, học bổng, thời khóa biểu và câu chuyện của CNNer nằm chung một dòng. Chọn chuyên mục hoặc gõ từ khóa để lọc.",
          })}
          <section class="sec is-tight">
            <div class="wrap layout">
              <aside class="side">
                <label class="field">
                  ${icon("search")}
                  <span class="sr-only">Tìm trong bảng tin</span>
                  <input type="search" placeholder="Tìm trong bảng tin" value="${state.q}" autocomplete="off" data-q>
                </label>
                <div class="chips" data-cats>${catChips(state)}</div>
              </aside>
              <div class="feed" data-feed>${feed(state)}</div>
            </div>
          </section>
        </div>`;
    };

    const mount = (root, route) => {
        const feedBox = root.querySelector("[data-feed]");
        const chips = root.querySelector("[data-cats]");
        const input = root.querySelector("[data-q]");
        let state = stateOf(route);

        const refresh = ({keepUrl = false} = {}) => {
            chips.innerHTML = html`${catChips(state)}`;
            feedBox.innerHTML = feed(state);
            // Giữ địa chỉ khớp với bộ lọc để có thể gửi cho người khác, không tạo thêm bước trong lịch sử.
            if (!keepUrl) history.replaceState(null, "", hashOf(state));
        };

        const onClick = (e) => {
            const chip = e.target.closest("[data-cat]");
            if (chip) {
                state = {...state, cat: chip.dataset.cat, shown: PAGE};
                refresh();
                return;
            }
            if (e.target.closest("[data-more]")) {
                state = {...state, shown: state.shown + PAGE};
                refresh({keepUrl: true});
                return;
            }
            if (e.target.closest("[data-clear]")) {
                state = {cat: "", q: "", shown: PAGE};
                input.value = "";
                refresh();
            }
        };
        const onInput = () => {
            state = {...state, q: input.value.trim(), shown: PAGE};
            refresh();
        };
        root.addEventListener("click", onClick);
        input.addEventListener("input", onInput);

        // Vẫn ở Bảng tin nhưng địa chỉ đổi (bấm liên kết ở chân trang, hộp tìm kiếm...).
        root.setRoute = (next) => {
            state = stateOf(next);
            input.value = state.q;
            refresh({keepUrl: true});
            window.scrollTo({top: 0, behavior: "smooth"});
        };
        return () => {
            root.removeEventListener("click", onClick);
            input.removeEventListener("input", onInput);
            delete root.setRoute;
        };
    };

    CN.pages = CN.pages || {};
    CN.pages.news = {
        title: "Bảng tin",
        render,
        mount,
        update: (root, route) => root.setRoute && root.setRoute(route),
    };
})();
