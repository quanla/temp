// Trang "không tìm thấy": đường dẫn lạ, hoặc bài viết, sản phẩm không có trong dữ liệu.
(() => {
    const HS = (window.HS = window.HS || {});
    const {html} = HS.util;
    const icon = HS.icon;

    HS.pages = HS.pages || {};
    HS.pages.missing = {
        title: "Không tìm thấy trang",
        render: () => html`
            <section class="missing-v8d">
              <div class="wrap">
                <span class="sun" aria-hidden="true"></span>
                <p class="eyebrow">Lỗi 404</p>
                <h1 class="h2">Trang này đã lặn sau đường chân trời</h1>
                <p class="lead">Đường dẫn không còn hoặc chưa từng có trong bản mockup. Bạn có thể tìm trong trang, hoặc quay về một trong các mục dưới đây.</p>
                <div class="acts">
                  <a class="btn is-sun" href="#/">Về trang chủ${icon("arrow")}</a>
                  <button class="btn is-line" type="button" data-open-search>${icon("search")}Tìm trong trang</button>
                </div>
                <nav aria-label="Các mục chính">${HS.nav.map((n) => html`<a class="chip" href="${n.href}">${n.label}</a>`)}</nav>
              </div>
            </section>`,
    };
})();
