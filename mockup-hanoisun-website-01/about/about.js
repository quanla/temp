// Trang Giới thiệu: mô hình công ty, chuỗi dịch vụ, bốn mảng việc, con người và an toàn, cùng vài con số đếm từ dữ liệu của trang.
(() => {
    const HS = (window.HS = window.HS || {});
    const {html, up, groupBy, pad} = HS.util;
    const icon = HS.icon;
    const K = HS.cards;
    const S = HS.site;

    // Con số đếm từ chính nội dung trên trang, không phải số liệu công ty công bố.
    const figures = () => [
        {v: HS.projects().length, l: "công trình đã đăng", href: "#/du-an"},
        {v: HS.northSouth.countsByProvince().size, l: "tỉnh thành có công trình", href: "#/du-an"},
        {v: HS.products.length, l: "thiết bị trong danh mục", href: "#/san-pham"},
        {v: HS.catalog.brandsIn(HS.products).length, l: "hãng thiết bị", href: "#/san-pham"},
    ];

    // Số công trình đăng theo từng năm, năm cũ trước.
    const byYear = () => {
        const groups = groupBy(HS.projects(), (p) => p.date.slice(0, 4));
        const years = [...groups].map(([year, items]) => ({year, count: items.length})).sort((a, b) => a.year.localeCompare(b.year));
        const max = Math.max(...years.map((y) => y.count));
        return years.map((y) => ({...y, share: y.count / max}));
    };

    HS.pages = HS.pages || {};
    HS.pages.about = {
        title: "Giới thiệu",
        render: () => {
            const A = HS.about;
            return html`
            <div class="about-g7j">
              ${HS.shell.pageHead({
                  crumbs: [{label: "Giới thiệu"}],
                  eyebrow: "Giới thiệu",
                  title: S.name,
                  lead: S.intro,
              })}

              <div class="wrap">
                <span class="frame banner"><img src="${up(A.banner)}" alt=""></span>

                <section class="model">
                  <p class="big">${A.model}</p>
                  <div class="chain">
                    <p>${A.standard}</p>
                    <ol>${A.chain.map((c, i) => html`<li><span class="num">${pad(i + 1)}</span>${c}</li>`)}</ol>
                  </div>
                </section>

                <ul class="figures">
                  ${figures().map((f) => html`<li><a href="${f.href}"><b>${f.v}</b><span>${f.l}</span></a></li>`)}
                </ul>
              </div>

              <section class="sec services">
                <div class="wrap">
                  ${K.head({eyebrow: "Dịch vụ", title: "Các dịch vụ của chúng tôi", more: {href: "#/giai-phap", label: "Tất cả giải pháp"}})}
                  <div class="tiles">
                    ${HS.services.map(
                        (s) => html`
                        <a class="tile" href="#/giai-phap/${s.id}">
                          <span class="ic">${icon(s.icon)}</span>
                          <b>${s.title}</b>
                          <span class="go">${s.name}${icon("arrow")}</span>
                        </a>`,
                    )}
                  </div>
                </div>
              </section>

              <section class="values">
                <div class="wrap">
                  <header>
                    <p class="eyebrow">Con người</p>
                    <h2 class="h2">Cạnh tranh bằng tài năng, phát triển bằng thực lực, vươn lên bằng sự tự tin</h2>
                  </header>
                  <ul>${A.values.map((v) => html`<li><span class="ic">${icon(v.icon)}</span><b>${v.t}</b><p>${v.d}</p></li>`)}</ul>
                </div>
              </section>

              <section class="sec years">
                <div class="wrap">
                  ${K.head({eyebrow: "Dự án", title: "Công trình đăng trên trang, theo năm", more: {href: "#/du-an", label: "Tất cả dự án"}})}
                  <ol>
                    ${byYear().map(
                        (y) => html`
                        <li>
                          <span class="bar" style="--share:${y.share}"><b class="num">${y.count}</b></span>
                          <span class="year num">${y.year}</span>
                        </li>`,
                    )}
                  </ol>
                </div>
              </section>
            </div>`;
        },
    };
})();
