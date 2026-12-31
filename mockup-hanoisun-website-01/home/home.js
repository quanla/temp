// Trang chủ: một ngày của hệ hybrid, bốn mảng dịch vụ, máy tính quy mô hệ, công trình từ Bắc vào Nam, thiết bị, cam kết và tin mới.
(() => {
    const HS = (window.HS = window.HS || {});
    const {html} = HS.util;
    const icon = HS.icon;
    const K = HS.cards;
    const S = HS.site;

    const FEATURED_PRODUCTS = [627, 1328, 1600, 1389]; // mỗi nhóm thiết bị một đại diện
    const solar = () => HS.serviceById("dien-mat-troi");

    // ---------- đầu trang: một ngày của hệ hybrid ----------
    const hero = () => {
        const project = HS.postById(HS.energy.SYSTEM.post);
        return html`
        <section class="hero" data-hero>
          <div class="wrap">
            <div class="grid">
              <div class="copy">
                <p class="eyebrow">${S.tagline}</p>
                <h1 class="h1">Giải pháp năng lượng <em>mặt trời</em>, kiến tạo tương lai xanh.</h1>
                <p class="sub">${S.pitch}</p>
                <div class="acts">
                  <button class="btn is-sun" type="button" data-goto="calc">Tính hệ cho mái nhà bạn${icon("arrow")}</button>
                  <a class="btn is-glass" href="tel:${S.phone.tel}">${icon("phone")}<span class="num">${S.phone.display}</span></a>
                </div>
                <ul class="promises">${S.promises.map((p) => html`<li>${icon("check")}${p}</li>`)}</ul>
              </div>
              ${HS.dayScene.renderScene()}
            </div>
            ${HS.dayScene.renderConsole()}
            <p class="note">
              Kéo thanh thời gian để xem hệ hybrid vận hành trong một ngày. Mô phỏng minh họa theo cấu hình công trình
              <a href="${HS.postHref(project)}">${project.place}: ${project.cap}, pin lưu trữ ${project.store}</a>.
            </p>
          </div>
        </section>`;
    };

    // ---------- bốn mảng dịch vụ ----------
    const worksOf = (service) => HS.projects().filter((p) => p.field === service.field).length;

    const services = () => html`
        <section class="sec services">
          <div class="wrap">
            ${K.head({
                eyebrow: "Dịch vụ",
                title: "Một đầu mối cho cả công trình",
                lead: "Dịch vụ được chuẩn hóa từ khâu tư vấn giải pháp, thiết kế, lựa chọn thiết bị, thi công lắp đặt đến bảo hành, bảo trì dài hạn.",
                more: {href: "#/giai-phap", label: "Tất cả giải pháp"},
            })}
            <div class="rail">
              ${HS.services.map(
                  (s) => html`
                  <a class="pane" href="#/giai-phap/${s.id}">
                    <span class="frame bg"><img src="${HS.util.up(s.img)}" alt="" loading="lazy"></span>
                    <span class="top"><span class="ic">${icon(s.icon)}</span><span class="count num">${worksOf(s)} công trình</span></span>
                    <span class="text">
                      <b class="name">${s.name}</b>
                      <span class="more-text">
                        <span class="title">${s.title}</span>
                        <span class="sum">${s.summary}</span>
                        <span class="go">Xem giải pháp${icon("arrow")}</span>
                      </span>
                    </span>
                  </a>`,
              )}
            </div>
          </div>
        </section>`;

    // ---------- máy tính quy mô hệ ----------
    const calculator = () => html`
        <section class="sec calc" data-section="calc">
          <div class="wrap">
            ${K.head({
                eyebrow: "Tính thử",
                title: "Mái nhà bạn cần hệ bao nhiêu kWp?",
                lead: "Kéo tới mức tiền điện hàng tháng của bạn. Kết quả là ước tính sơ bộ, kèm thiết bị có sẵn trong danh mục của CTH.",
            })}
            ${HS.calculator.render()}
          </div>
        </section>`;

    // ---------- công trình ----------
    const projects = () => {
        const all = HS.projects();
        const featured = all.filter((p) => p.cats.includes("du-an"));
        const provinces = HS.northSouth.countsByProvince().size;
        return html`
        <section class="sec projects">
          <div class="wrap">
            ${K.head({
                eyebrow: "Dự án",
                title: "Từ mái nhà ở Hà Nội tới trang trại điện mặt trời 5 MWp",
                lead: `${all.length} công trình đã đăng trên trang, ở ${provinces} tỉnh thành từ Bắc vào Nam.`,
                more: {href: "#/du-an", label: "Tất cả dự án"},
            })}
            <div class="split">
              ${HS.northSouth.render({hrefOf: (prov) => HS.util.href("du-an", {tinh: prov})})}
              <div class="cards">${featured.map((p) => K.post(p))}</div>
            </div>
          </div>
        </section>`;
    };

    // ---------- thiết bị ----------
    const products = () => {
        const brands = HS.catalog.brandsIn(HS.products);
        return html`
        <section class="sec products">
          <div class="wrap">
            ${K.head({
                eyebrow: "Sản phẩm",
                title: "Thiết bị cho cả hệ thống",
                lead: `${HS.products.length} thiết bị từ ${brands.length} hãng. Chọn những thứ bạn cần vào danh sách, CTH báo giá cho cả danh sách.`,
                more: {href: "#/san-pham", label: "Tất cả sản phẩm"},
            })}
            <div class="cats">
              ${HS.productCats
                  .filter((c) => c.img)
                  .map(
                      (c) => html`
                      <a class="cat" href="#/san-pham?dm=${c.id}">
                        <span class="frame is-contain"><img src="${HS.util.up(c.img)}" alt="" loading="lazy"></span>
                        <b>${c.label}</b>
                        <small class="num">${HS.catalog.inCat(HS.products, c.id).length} sản phẩm</small>
                        ${icon("arrow")}
                      </a>`,
                  )}
            </div>
            <p class="brands">
              <span>Hãng có trong danh mục</span>
              ${brands.map((b) => html`<a href="${HS.util.href("san-pham", {hang: b.id})}">${b.id}</a>`)}
            </p>
            <div class="grid">${FEATURED_PRODUCTS.map((id) => K.product(HS.productById(id)))}</div>
          </div>
        </section>`;
    };

    // ---------- cam kết và quy trình ----------
    const why = () => html`
        <section class="why">
          <div class="wrap">
            <header class="top">
              <div class="titles">
                <p class="eyebrow">Cam kết</p>
                <h2 class="h2">Tại sao chọn chúng tôi?</h2>
              </div>
              <ul class="figures">
                ${solar().figures.map((f) => html`<li><b class="num">${f.v}</b><span>${f.l}</span></li>`)}
              </ul>
            </header>

            <ul class="reasons">
              ${HS.reasons.map((r) => html`<li><span class="ic">${icon(r.icon)}</span><b>${r.t}</b><p>${r.d}</p></li>`)}
            </ul>

            <div class="process">
              <h3>Quy trình làm một hệ điện mặt trời</h3>
              <ol>
                ${solar().steps.map((s, i) => html`<li><span class="n num">${HS.util.pad(i + 1)}</span><b>${s.t}</b><p>${s.d}</p></li>`)}
              </ol>
            </div>
          </div>
        </section>`;

    // ---------- tin mới ----------
    const news = () => {
        const [first, ...rest] = HS.readable().slice(0, 5);
        return html`
        <section class="sec news">
          <div class="wrap">
            ${K.head({eyebrow: "Tin tức", title: "Công trình và bài viết mới", more: {href: "#/tin-tuc", label: "Tất cả tin tức"}})}
            <div class="layout">
              ${K.post(first, "lg")}
              <div class="list">${rest.map((p) => K.post(p, "row"))}</div>
            </div>
          </div>
        </section>`;
    };

    HS.pages = HS.pages || {};
    HS.pages.home = {
        title: "",
        render: () => html`<div class="home-q8r">${hero()}${services()}${calculator()}${projects()}${products()}${why()}${news()}</div>`,
        mount: (root, route) => {
            const stopScene = HS.dayScene.mount(root.querySelector("[data-hero]"));
            const stopCalc = HS.calculator.mount(root);
            const goTo = (id, behavior) => {
                const target = root.querySelector(`[data-section="${CSS.escape(id)}"]`);
                if (target) target.scrollIntoView({behavior, block: "start"});
            };
            const off = HS.util.on(root, "click", "[data-goto]", (e, btn) => goTo(btn.dataset.goto, "smooth"));
            // Các trang khác dẫn thẳng tới máy tính bằng #/?muc=calc.
            if (route.query.muc) goTo(route.query.muc, "instant");
            return () => {
                stopScene();
                stopCalc();
                off();
            };
        },
    };
})();
