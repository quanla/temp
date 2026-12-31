// Tìm kiếm toàn trang (⌘K): trang, ngoại ngữ, bài viết, văn bản biểu mẫu, thầy cô. Gõ không dấu vẫn tìm được.
(() => {
    const CN = (window.CN = window.CN || {});
    const {html, matcher, fmtDate, upload, fileKind, postUrl} = CN.util;
    const icon = CN.icon;

    const PER_GROUP = 5;

    const pageHits = () => [
        ...CN.nav.flatMap((n) => [{title: n.label, sub: "Trang", href: n.href}, ...(n.children || []).slice(1).map((c) => ({title: c.label, sub: c.hint, href: c.href}))]),
        {title: "Tuyển sinh lớp 10", sub: "Các mốc và thông báo mùa tuyển sinh", href: "#/tuyen-sinh"},
        {title: "Lớp bồi dưỡng kiến thức", sub: "Luyện thi, cấp tốc, luyện đề", href: "#/tuyen-sinh/bdkt"},
        {title: "Thời khóa biểu", sub: "Góc học sinh", href: "#/hoc-sinh"},
        {title: "Văn bản, biểu mẫu", sub: "Góc học sinh", href: "#/hoc-sinh/bieu-mau"},
        {title: "Hành chính một cửa", sub: "flssfasttrack.edu.vn", url: CN.site.oneStop},
    ].map((h) => ({...h, group: "Trang", icon: "compass"}));

    const buildIndex = () => [
        ...pageHits(),
        ...CN.languages.map((l) => ({group: "Ngoại ngữ chuyên", icon: "globe", title: l.vi, sub: `${l.native} · ${l.since}`, href: `#/hoc-tap/${l.id}`})),
        ...CN.posts.map((p) => ({group: "Bài viết", icon: "file", title: p.t, sub: `${CN.postViews.categoryOf(p.c).name} · ${fmtDate(p.d)}`, post: p})),
        ...CN.documents.flatMap((g) => g.items.map((d) => ({group: "Văn bản, biểu mẫu", icon: "download", title: d.name, sub: `${g.name} · ${fileKind(d.file)}`, url: upload(d.file)}))),
        ...CN.departments.flatMap((dep) =>
            dep.subjects.flatMap((s) =>
                s.people.map((p) => ({
                    group: "Thầy cô",
                    icon: "users",
                    title: `${p.d}. ${p.n}`,
                    sub: [dep.name, s.name, p.r].filter(Boolean).join(" · "),
                    href: `#/con-nguoi?q=${encodeURIComponent(p.n)}`,
                })),
            ),
        ),
    ];

    const search = (index, query) => {
        const hit = matcher(query);
        const found = index.filter((it) => hit(`${it.title} ${it.sub}`));
        const groups = CN.util.groupBy(found, (it) => it.group);
        return [...groups].map(([name, items]) => ({name, total: items.length, items: items.slice(0, PER_GROUP)}));
    };

    const suggestions = (index) => [
        {name: "Thường tìm", items: ["Tuyển sinh lớp 10", "Thời khóa biểu", "Văn bản, biểu mẫu", "Hành chính một cửa", "Liên hệ"].map((t) => index.find((it) => it.title === t)).filter(Boolean)},
        {name: "Mới đăng", items: index.filter((it) => it.post).slice(0, 4)},
    ];

    const hitAttrs = (h) => {
        if (h.post) return html`href="${postUrl(h.post)}" target="_blank" rel="noopener" data-post="${h.post.u}"`;
        if (h.url) return html`href="${h.url}" target="_blank" rel="noopener"`;
        return html`href="${h.href}"`;
    };

    const renderGroups = (groups) =>
        groups.length === 0
            ? html`<p class="none">Không tìm thấy kết quả. Thử từ khóa ngắn hơn, ví dụ “học phí”, “Olympic”, “tiếng Nhật”.</p>`
            : groups.map(
                  (g) => html`
            <section class="group">
              <h3>${g.name}${g.total > g.items.length && html`<span>${g.items.length} trong ${g.total}</span>`}</h3>
              ${g.items.map(
                  (h) => html`
              <a class="hit" ${hitAttrs(h)}>
                ${icon(h.icon)}
                <span><b>${h.title}</b><small>${h.sub}</small></span>
                ${icon(h.url ? "out" : "arrow")}
              </a>`,
              )}
            </section>`,
              );

    const renderBox = () => html`
        <div class="panel">
          <label class="bar">
            ${icon("search")}
            <span class="sr-only">Từ khóa</span>
            <input type="search" placeholder="Tìm thông báo, biểu mẫu, thầy cô, ngoại ngữ…" autocomplete="off" spellcheck="false" data-search-input>
            <button type="button" data-close>Esc</button>
          </label>
          <div class="results" data-search-results></div>
          <p class="foot"><span><kbd>↑</kbd><kbd>↓</kbd> di chuyển</span><span><kbd>Enter</kbd> mở</span><span>Gõ không dấu vẫn tìm được</span></p>
        </div>`;

    const mount = () => {
        const box = document.querySelector("[data-search]");
        const index = buildIndex();
        box.innerHTML = renderBox();
        const input = box.querySelector("[data-search-input]");
        const results = box.querySelector("[data-search-results]");
        let active = 0;

        const hits = () => [...results.querySelectorAll(".hit")];
        const setActive = (i) => {
            const all = hits();
            if (!all.length) return;
            active = (i + all.length) % all.length;
            all.forEach((el, n) => el.classList.toggle("is-active", n === active));
            all[active].scrollIntoView({block: "nearest"});
        };
        const refresh = () => {
            const q = input.value.trim();
            results.innerHTML = renderGroups(q ? search(index, q) : suggestions(index));
            setActive(0);
        };
        const open = () => {
            input.value = "";
            refresh();
            if (!box.open) box.showModal();
            input.focus();
        };

        input.addEventListener("input", refresh);
        box.addEventListener("keydown", (e) => {
            if (e.key === "ArrowDown") (e.preventDefault(), setActive(active + 1));
            else if (e.key === "ArrowUp") (e.preventDefault(), setActive(active - 1));
            else if (e.key === "Enter") {
                const el = hits()[active];
                if (el) (e.preventDefault(), el.click());
            }
        });
        box.addEventListener("click", (e) => {
            if (e.target === box || e.target.closest("[data-close]") || e.target.closest(".hit")) box.close();
        });
        document.addEventListener("click", (e) => {
            if (e.target.closest("[data-open-search]")) open();
        });
        document.addEventListener("keydown", (e) => {
            if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") (e.preventDefault(), open());
        });
    };

    CN.search = {mount};
})();
