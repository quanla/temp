// Trang Tin tức: mọi bài đã đăng (công trình và bài viết), xếp theo dòng thời gian từng năm.
// Bộ lọc nằm trong đường dẫn: #/tin-tuc?loai=project | article.
(() => {
    const HS = (window.HS = window.HS || {});
    const {html, href, groupBy} = HS.util;
    const K = HS.cards;

    const KINDS = [
        {id: "project", label: "Công trình"},
        {id: "article", label: "Bài viết"},
    ];
    const filterOf = (query) => ({kind: KINDS.some((k) => k.id === query.loai) ? query.loai : ""});
    const select = (posts, f) => (f.kind ? posts.filter((p) => p.kind === f.kind) : posts);

    const chips = (f, posts) => html`
        <a class="chip" href="#/tin-tuc" ${!f.kind ? html`aria-current="true"` : ""}>Tất cả<small>${posts.length}</small></a>
        ${KINDS.map(
            (k) => html`
            <a class="chip" href="${href("tin-tuc", {loai: k.id})}" ${f.kind === k.id ? html`aria-current="true"` : ""}>
              ${k.label}<small>${posts.filter((p) => p.kind === k.id).length}</small>
            </a>`,
        )}`;

    // Bài mới nhất đứng riêng ở trên, phần còn lại gom theo năm.
    const timeline = (f, posts) => {
        const [lead, ...rest] = select(posts, f);
        const years = [...groupBy(rest, (p) => p.date.slice(0, 4))];
        return html`
            <div class="lead-post">${K.post(lead, "lg")}</div>
            ${years.map(
                ([year, items]) => html`
                <section class="year">
                  <h2><b class="num">${year}</b><span>${items.length} bài</span></h2>
                  <div class="list">${items.map((p) => K.post(p, "row"))}</div>
                </section>`,
            )}`;
    };

    HS.pages = HS.pages || {};
    HS.pages.news = {
        title: "Tin tức",
        render: (route) => {
            const f = filterOf(route.query);
            const posts = HS.readable();
            return html`
            <div class="news-d4w">
              ${HS.shell.pageHead({
                  crumbs: [{label: "Tin tức"}],
                  eyebrow: "Tin tức",
                  title: "Công trình mới và bài viết kỹ thuật",
                  lead: "Nhật ký công trình của CTH và các bài viết về điện mặt trời, máy nước nóng năng lượng mặt trời.",
              })}
              <div class="wrap">
                <nav class="kinds" aria-label="Loại bài" data-kinds>${chips(f, posts)}</nav>
                <div class="timeline" data-timeline aria-live="polite">${timeline(f, posts)}</div>
              </div>
            </div>`;
        },
        update: (root, route) => {
            const f = filterOf(route.query);
            const posts = HS.readable();
            root.querySelector("[data-kinds]").innerHTML = chips(f, posts);
            root.querySelector("[data-timeline]").innerHTML = timeline(f, posts);
        },
    };
})();
