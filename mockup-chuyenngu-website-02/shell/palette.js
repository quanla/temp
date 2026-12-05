// Ô tìm nhanh (⌘K hoặc phím /): một chỗ để tìm trang, bài viết, thầy cô và biểu mẫu. Gõ không dấu vẫn tìm được.
(() => {
    const CN = (window.CN = window.CN || {});
    const {html, matcher, fmtDate, upload, postUrl, fileKind} = CN.util;
    const icon = CN.icon;

    // ---------- chỉ mục ----------
    // Mỗi mục: {icon, label, hint, hay (chuỗi để so khớp), href | url (mở tab mới) | post (mở khung đọc)}.
    const buildIndex = () => {
        const pages = [];
        const seen = new Set();
        const addPage = (p) => {
            const key = p.href || p.url || p.label;
            if (seen.has(key)) return;
            seen.add(key);
            pages.push({...p, hay: `${p.label} ${p.hint || ""}`});
        };
        addPage({icon: "home", label: "Trang chủ", hint: "Hôm nay ở Chuyên Ngoại ngữ", href: "#/"});
        CN.nav.forEach((n) => {
            addPage({icon: "arrow", label: n.label, href: n.href});
            (n.children || []).forEach((c) => addPage({icon: c.icon, label: c.label, hint: c.hint, href: c.href}));
        });
        CN.audiences.forEach((a) =>
            a.tasks.forEach((t) => {
                if (t.href) addPage({icon: t.icon, label: t.title, hint: t.hint, href: t.href});
                else if (t.url) addPage({icon: t.icon, label: t.title, hint: t.hint, url: t.url});
            }),
        );
        CN.languages.forEach((l) => addPage({icon: "globe", label: `${l.vi} · ${l.native}`, hint: l.since, href: `#/hoc-tap/${l.id}`}));

        const posts = CN.postViews.sorted.map((p) => ({
            icon: "news",
            label: p.t,
            hint: `${CN.postViews.catOf(p.c).name} · ${fmtDate(p.d)}`,
            hay: `${p.t} ${p.x}`,
            url: postUrl(p),
            post: p.u,
        }));

        const people = CN.departments.flatMap((dept) =>
            dept.subjects.flatMap((sub) =>
                sub.people.map((p) => ({
                    icon: "users",
                    label: `${p.d}. ${p.n}`,
                    hint: [p.r, sub.name, dept.name].filter(Boolean).join(" · "),
                    hay: `${p.n} ${p.r} ${sub.name}`,
                    href: `#/con-nguoi?q=${encodeURIComponent(p.n)}`,
                })),
            ),
        );

        const files = [...CN.documents.flatMap((g) => g.items.map((f) => ({...f, group: g.name}))), ...CN.disclosure.items.map((f) => ({...f, group: "Hồ sơ công khai"}))].map((f) => ({
            icon: "download",
            label: f.name,
            hint: `${f.group} · ${fileKind(f.file)}`,
            hay: f.name,
            url: upload(f.file),
        }));

        return [
            {name: "Trang", items: pages, max: 6},
            {name: "Bài viết", items: posts, max: 6},
            {name: "Thầy cô", items: people, max: 6},
            {name: "Văn bản, biểu mẫu", items: files, max: 5},
        ];
    };

    const SUGGEST = ["#/tuyen-sinh", "#/hoc-sinh/thoi-khoa-bieu", "#/hoc-sinh/bieu-mau", "#/bang-tin?cat=thongbao", "#/con-nguoi", "#/lich-su"];

    const item = (it) => html`
        <a
            class="item"
            role="option"
            href="${it.href || it.url}"
            ${it.post ? html`data-post="${it.post}"` : ""}
            ${it.url && !it.post ? html`target="_blank" rel="noopener"` : ""}
        >
            ${icon(it.icon)}
            <span class="label">${it.label}</span>
            ${it.hint && html`<span class="hint">${it.hint}</span>`}
            ${icon(it.url && !it.post ? "out" : "arrow", "go")}
        </a>
    `;

    const group = (name, items) => html`
        <section class="group">
            <h3>${name}</h3>
            ${items.map(item)}
        </section>
    `;

    const results = (index, query) => {
        if (!query.trim()) {
            const pages = index[0].items;
            const picks = SUGGEST.map((href) => pages.find((p) => p.href === href)).filter(Boolean);
            return html`${group("Hay dùng", picks)}${group("Mới đăng", index[1].items.slice(0, 4))}`;
        }
        const hit = matcher(query);
        const groups = index.map((g) => ({name: g.name, items: g.items.filter((it) => hit(it.hay)).slice(0, g.max)})).filter((g) => g.items.length);
        if (!groups.length) return html`<p class="empty">Không tìm thấy gì cho “${query}”. Thử một từ khác, ví dụ “thời khóa biểu” hoặc “tuyển sinh”.</p>`;
        return html`${groups.map((g) => group(g.name, g.items))}`;
    };

    const mount = () => {
        const index = buildIndex();
        const el = document.createElement("div");
        el.className = "cn2-palette-d7s";
        el.inert = true;
        el.innerHTML = html`
            <div class="box" role="dialog" aria-modal="true" aria-label="Tìm nhanh">
                <label class="field">
                    ${icon("search")}
                    <input type="text" placeholder="Tìm trang, bài viết, thầy cô, biểu mẫu…" autocomplete="off" spellcheck="false" aria-label="Từ khóa">
                    <kbd>Esc</kbd>
                </label>
                <div class="results" role="listbox"></div>
                <p class="foot"><span><kbd>↑</kbd><kbd>↓</kbd>chọn</span><span><kbd>↵</kbd>mở</span><span>Gõ không dấu vẫn tìm được</span></p>
            </div>
        `;
        document.getElementById("overlays").append(el);

        const input = el.querySelector("input");
        const list = el.querySelector(".results");
        let opener = null;

        const items = () => [...list.querySelectorAll(".item")];
        const setCurrent = (target) => {
            items().forEach((it) => {
                const on = it === target;
                it.classList.toggle("is-cur", on);
                it.setAttribute("aria-selected", String(on));
            });
            if (target) target.scrollIntoView({block: "nearest"});
        };
        const render = () => {
            list.innerHTML = results(index, input.value);
            list.scrollTop = 0;
            setCurrent(items()[0]);
        };

        const isOpen = () => el.classList.contains("is-open");
        const open = () => {
            if (isOpen()) return;
            opener = document.activeElement;
            CN.shell.closeMenus();
            el.classList.add("is-open");
            el.inert = false;
            CN.shell.lock("palette", true);
            input.value = "";
            render();
            input.focus();
        };
        const close = ({restoreFocus = true} = {}) => {
            if (!isOpen()) return;
            el.classList.remove("is-open");
            el.inert = true;
            CN.shell.lock("palette", false);
            if (restoreFocus && opener && opener.isConnected) opener.focus({preventScroll: true});
        };

        input.addEventListener("input", render);
        input.addEventListener("keydown", (e) => {
            const all = items();
            const at = all.findIndex((it) => it.classList.contains("is-cur"));
            if (e.key === "ArrowDown" || e.key === "ArrowUp") {
                e.preventDefault();
                if (!all.length) return;
                const step = e.key === "ArrowDown" ? 1 : -1;
                setCurrent(all[(at + step + all.length) % all.length]);
            } else if (e.key === "Enter" && all[at]) {
                e.preventDefault();
                all[at].click();
            }
        });
        list.addEventListener("pointermove", (e) => {
            const it = e.target.closest(".item");
            if (it && !it.classList.contains("is-cur")) setCurrent(it);
        });
        el.addEventListener("click", (e) => {
            // Chọn một kết quả hoặc bấm ra nền tối thì đóng. Kết quả tự điều hướng bằng href / data-post.
            if (e.target === el || e.target.closest(".item")) close({restoreFocus: false});
        });

        document.addEventListener("click", (e) => {
            if (e.target.closest("[data-palette]")) open();
        });
        document.addEventListener("keydown", (e) => {
            const typing = /^(INPUT|TEXTAREA|SELECT)$/.test(e.target.tagName) || e.target.isContentEditable;
            if ((e.key === "k" || e.key === "K") && (e.metaKey || e.ctrlKey)) {
                e.preventDefault();
                if (isOpen()) close();
                else open();
            } else if (e.key === "/" && !typing && !e.metaKey && !e.ctrlKey && !e.altKey) {
                e.preventDefault();
                open();
            } else if (e.key === "Escape" && isOpen()) {
                e.stopPropagation();
                close();
            }
        });
    };

    CN.palette = {mount};
})();
