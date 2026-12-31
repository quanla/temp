// Ngăn kéo "Danh sách báo giá" và các nút "thêm vào báo giá" trên toàn trang.
(() => {
    const HS = (window.HS = window.HS || {});
    const {html, up, on} = HS.util;
    const icon = HS.icon;
    const C = HS.catalog;

    const line = ({product: p, qty}) => html`
        <li class="line" data-id="${p.id}">
          <a class="frame is-contain thumb" href="${HS.productHref(p)}">${p.imgs[0] && html`<img src="${up(p.imgs[0].m)}" alt="" loading="lazy">`}</a>
          <div class="info">
            <a class="name" href="${HS.productHref(p)}">${p.name}</a>
            <span class="meta">${[p.brand, C.capacityLabel(p)].filter(Boolean).join(" · ")}</span>
            <div class="row">
              <div class="qty">
                <button type="button" data-step="-1" aria-label="Bớt một">${icon("minus")}</button>
                <input class="num" type="number" inputmode="numeric" min="1" value="${qty}" aria-label="Số lượng">
                <button type="button" data-step="1" aria-label="Thêm một">${icon("plus")}</button>
              </div>
              <button class="remove" type="button" data-remove aria-label="Bỏ khỏi danh sách">${icon("trash")}</button>
            </div>
          </div>
        </li>`;

    const body = (lines) =>
        lines.length
            ? html`<ul class="lines">${lines.map(line)}</ul>`
            : html`
            <div class="empty">
              <span class="sun" aria-hidden="true"></span>
              <b>Danh sách còn trống</b>
              <p>Sản phẩm trên trang chưa niêm yết giá. Chọn các thiết bị bạn quan tâm, CTH sẽ báo giá cho cả danh sách.</p>
              <a class="btn is-line is-small" href="#/san-pham">Xem sản phẩm${icon("arrow")}</a>
            </div>`;

    const render = () => html`
        <div class="quote-panel-w2e" data-quote-panel hidden>
          <div class="scrim" data-close-quote></div>
          <aside class="panel" role="dialog" aria-modal="true" aria-labelledby="quote-title" tabindex="-1">
            <header>
              <h2 id="quote-title">Danh sách báo giá <span class="num" data-total></span></h2>
              <button class="close" type="button" data-close-quote aria-label="Đóng">${icon("close")}</button>
            </header>
            <div class="body" data-body></div>
            <footer data-foot>
              <p>Gửi danh sách này kèm thông tin liên hệ, CTH sẽ báo giá chi tiết.</p>
              <a class="btn is-sun is-wide" href="#/lien-he?bao-gia=1">Gửi yêu cầu báo giá${icon("arrow")}</a>
              <button class="clear" type="button" data-clear>Xóa cả danh sách</button>
            </footer>
          </aside>
        </div>`;

    // Trạng thái của mọi nút "thêm vào báo giá" đang có trên trang, suy ra từ danh sách.
    const sync = (root = document) => {
        root.querySelectorAll("[data-quote-add]").forEach((btn) => {
            const inList = HS.quote.has(Number(btn.dataset.quoteAdd));
            btn.setAttribute("aria-pressed", String(inList));
            const label = btn.querySelector("[data-label]");
            if (label) label.textContent = inList ? btn.dataset.on || "Đã chọn" : btn.dataset.off || "Báo giá";
        });
    };

    const mount = () => {
        document.body.insertAdjacentHTML("beforeend", render());
        const root = document.querySelector("[data-quote-panel]");
        const panel = root.querySelector(".panel");
        let returnTo = null;

        const paint = () => {
            const lines = HS.quote.lines();
            root.querySelector("[data-body]").innerHTML = body(lines);
            root.querySelector("[data-total]").textContent = lines.length || "";
            root.querySelector("[data-foot]").hidden = !lines.length;
            sync();
        };
        const open = () => {
            returnTo = document.activeElement;
            root.hidden = false;
            document.documentElement.style.overflow = "hidden";
            panel.focus();
        };
        const close = () => {
            if (root.hidden) return;
            root.hidden = true;
            document.documentElement.style.overflow = "";
            if (returnTo && returnTo.isConnected) returnTo.focus();
        };

        const idOf = (el) => Number(el.closest("[data-id]").dataset.id);
        const qtyOf = (id) => HS.quote.items().find((it) => it.id === id).qty;
        on(root, "click", "[data-step]", (e, btn) => HS.quote.setQty(idOf(btn), qtyOf(idOf(btn)) + Number(btn.dataset.step)));
        on(root, "change", ".qty > input", (e, input) => HS.quote.setQty(idOf(input), Number(input.value)));
        on(root, "click", "[data-remove]", (e, btn) => HS.quote.remove(idOf(btn)));
        on(root, "click", "[data-clear]", () => HS.quote.clear());
        on(root, "click", "[data-close-quote]", close);
        on(root, "click", "a[href]", close);

        document.addEventListener("click", (e) => {
            if (e.target.closest("[data-open-quote]")) return open();
            const add = e.target.closest("[data-quote-add]");
            if (add) {
                e.preventDefault();
                HS.quote.toggle(Number(add.dataset.quoteAdd));
            }
        });
        document.addEventListener("keydown", (e) => {
            if (e.key === "Escape") close();
        });

        HS.quote.subscribe(paint);
        paint();
    };

    HS.quotePanel = {mount, sync};
})();
