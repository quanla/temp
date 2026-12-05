// Hộp tìm kiếm toàn trang: dịch vụ, sản phẩm, dự án và bài viết. Mở bằng nút kính lúp, phím "/" hoặc Ctrl/⌘ + K.
(() => {
    const HS = (window.HS = window.HS || {});
    const {html, matcher, fmtDate, on} = HS.util;
    const icon = HS.icon;
    const PER_GROUP = 6;
    const HINTS = ["hybrid", "Canadian", "pin lưu trữ", "Quy Nhơn", "PCCC", "trạm sạc"];

    // Chỉ dựng một lần, khi mở hộp tìm kiếm lần đầu.
    let index = null;
    const buildIndex = () => [
        ...HS.services.map((s) => ({group: "Giải pháp", icon: s.icon, title: s.name, sub: s.title, href: `#/giai-phap/${s.id}`, hay: `${s.name} ${s.title} ${s.summary}`})),
        ...HS.products.map((p) => ({
            group: "Sản phẩm",
            icon: HS.catOf(p.cat).icon,
            title: p.name,
            sub: [p.brand, HS.catOf(p.cat).short, HS.catalog.capacityLabel(p)].filter(Boolean).join(" · "),
            href: HS.productHref(p),
            hay: `${p.name} ${p.brand || ""} ${HS.catOf(p.cat).label}`,
        })),
        ...HS.readable().map((p) => ({
            group: p.kind === "project" ? "Dự án" : "Bài viết",
            icon: HS.fieldOf(p.field).icon,
            title: p.title,
            sub: [p.place, p.prov, p.cap, fmtDate(p.date)].filter(Boolean).join(" · "),
            href: HS.postHref(p),
            hay: `${p.title} ${p.place || ""} ${p.prov || ""} ${p.client || ""} ${HS.fieldOf(p.field).label} ${p.excerpt || ""}`,
        })),
    ];

    const results = (query) => {
        const hit = matcher(query);
        const found = index.filter((it) => hit(it.hay));
        if (!found.length) return html`<p class="none">Không thấy kết quả cho “${query}”. Thử tên hãng, công suất hoặc địa danh.</p>`;
        return [...HS.util.groupBy(found, (it) => it.group)].map(
            ([group, items]) => html`
            <section>
              <h3>${group} <small class="num">${items.length}</small></h3>
              <ul>
                ${items.slice(0, PER_GROUP).map((it) => html`<li><a href="${it.href}"><span class="ic">${icon(it.icon)}</span><b>${it.title}</b><span>${it.sub}</span></a></li>`)}
              </ul>
            </section>`,
        );
    };

    const hints = () => html`
        <div class="hints">
          <p>Thử tìm</p>
          <div>${HINTS.map((h) => html`<button class="chip" type="button" data-hint="${h}">${h}</button>`)}</div>
        </div>`;

    const render = () => html`
        <div class="search-box-c9v" data-search hidden>
          <div class="scrim" data-close-search></div>
          <div class="panel" role="dialog" aria-modal="true" aria-label="Tìm trong trang">
            <label class="field">
              ${icon("search")}
              <input type="search" placeholder="Tìm sản phẩm, dự án, dịch vụ…" autocomplete="off" spellcheck="false" data-input>
              <kbd>Esc</kbd>
            </label>
            <div class="out" data-out></div>
          </div>
        </div>`;

    const mount = () => {
        document.body.insertAdjacentHTML("beforeend", render());
        const root = document.querySelector("[data-search]");
        const input = root.querySelector("[data-input]");
        const out = root.querySelector("[data-out]");
        let returnTo = null;

        const paint = () => {
            const q = input.value.trim();
            out.innerHTML = q ? html`${results(q)}` : hints();
        };
        const open = () => {
            index = index || buildIndex();
            returnTo = document.activeElement;
            root.hidden = false;
            document.documentElement.style.overflow = "hidden";
            input.value = "";
            paint();
            input.focus();
        };
        const close = () => {
            if (root.hidden) return;
            root.hidden = true;
            document.documentElement.style.overflow = "";
            if (returnTo && returnTo.isConnected) returnTo.focus();
        };

        input.addEventListener("input", paint);
        on(root, "click", "[data-close-search]", close);
        on(root, "click", "a[href]", close);
        on(root, "click", "[data-hint]", (e, btn) => {
            input.value = btn.dataset.hint;
            paint();
            input.focus();
        });

        // Mũi tên lên xuống đi giữa ô nhập và các kết quả.
        root.addEventListener("keydown", (e) => {
            if (e.key !== "ArrowDown" && e.key !== "ArrowUp") return;
            const stops = [input, ...out.querySelectorAll("a")];
            const at = stops.indexOf(document.activeElement);
            const next = stops[at + (e.key === "ArrowDown" ? 1 : -1)];
            if (next) {
                e.preventDefault();
                next.focus();
            }
        });

        document.addEventListener("click", (e) => {
            if (e.target.closest("[data-open-search]")) open();
        });
        document.addEventListener("keydown", (e) => {
            const typing = /^(INPUT|TEXTAREA|SELECT)$/.test(e.target.tagName);
            if (e.key === "Escape") close();
            else if ((e.key === "k" && (e.metaKey || e.ctrlKey)) || (e.key === "/" && !typing)) {
                e.preventDefault();
                open();
            }
        });
    };

    HS.search = {mount};
})();
