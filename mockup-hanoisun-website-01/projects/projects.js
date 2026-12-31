// Trang Dự án: mọi công trình đã đăng, lọc theo tỉnh thành (dải Bắc Nam) và theo lĩnh vực.
// Bộ lọc nằm trong đường dẫn: #/du-an?tinh=Bình Định&linh-vuc=solar.
(() => {
    const HS = (window.HS = window.HS || {});
    const {html, href, groupBy} = HS.util;
    const icon = HS.icon;
    const K = HS.cards;

    const filterOf = (query) => ({
        prov: HS.provinces.some((p) => p.id === query.tinh) ? query.tinh : "",
        field: HS.fieldOf(query["linh-vuc"]) ? query["linh-vuc"] : "",
    });
    const hrefOf = (f) => href("du-an", {tinh: f.prov, "linh-vuc": f.field});

    const inProv = (projects, prov) => (prov ? projects.filter((p) => p.prov === prov) : projects);
    const select = (projects, f) => inProv(projects, f.prov).filter((p) => !f.field || p.field === f.field);

    // Số liệu ở đầu trang, đếm từ dữ liệu.
    const figures = (projects) => {
        const years = projects.map((p) => Number(p.date.slice(0, 4)));
        return [
            {v: projects.length, l: "công trình đã đăng"},
            {v: HS.northSouth.countsByProvince().size, l: "tỉnh thành"},
            {v: groupBy(projects, (p) => p.field).size, l: "lĩnh vực"},
            {v: `${Math.min(...years)} – ${Math.max(...years)}`, l: "năm đăng bài"},
        ];
    };

    // Chip lĩnh vực: số đếm theo tỉnh đang chọn, bỏ lĩnh vực không có công trình nào.
    const fieldChips = (f, projects) => {
        const pool = inProv(projects, f.prov);
        const counts = groupBy(pool, (p) => p.field);
        return html`
            <a class="chip" href="${hrefOf({...f, field: ""})}" ${!f.field ? html`aria-current="true"` : ""}>Tất cả<small>${pool.length}</small></a>
            ${HS.fields
                .filter((x) => counts.has(x.id) || x.id === f.field)
                .map(
                    (x) => html`
                    <a class="chip" href="${hrefOf({...f, field: x.id})}" ${f.field === x.id ? html`aria-current="true"` : ""}>
                      ${icon(x.icon)}${x.short || x.label}<small>${(counts.get(x.id) || []).length}</small>
                    </a>`,
                )}`;
    };

    const summary = (f, count) => {
        const field = f.field && (HS.fieldOf(f.field).short || HS.fieldOf(f.field).label).toLowerCase();
        return [`${count} công trình`, field, f.prov && `ở ${f.prov}`].filter(Boolean).join(" ");
    };

    const results = (f, projects) => {
        const found = select(projects, f);
        return html`
            <p class="count">
              <b>${summary(f, found.length)}</b>
              ${(f.prov || f.field) && html`<a href="#/du-an">${icon("close")}Bỏ lọc</a>`}
            </p>
            ${found.length
                ? html`<div class="grid">${found.map((p) => K.post(p))}</div>`
                : html`
                <div class="empty">
                  <b>Chưa có công trình nào khớp</b>
                  <p>Thử chọn tỉnh thành hoặc lĩnh vực khác.</p>
                  <a class="btn is-line is-small" href="#/du-an">Xem tất cả công trình</a>
                </div>`}`;
    };

    const strip = (f) => HS.northSouth.render({active: f.prov, hrefOf: (prov) => hrefOf({...f, prov})});

    HS.pages = HS.pages || {};
    HS.pages.projects = {
        title: "Dự án",
        render: (route) => {
            const f = filterOf(route.query);
            const projects = HS.projects();
            return html`
            <div class="projects-y5g">
              ${HS.shell.pageHead({
                  crumbs: [{label: "Dự án"}],
                  eyebrow: "Dự án",
                  title: "Công trình từ Bắc vào Nam",
                  lead: "Điện mặt trời áp mái và trang trại, tuabin gió, trạm sạc, trạm biến áp, thông gió, phòng cháy chữa cháy: những công trình CTH đã thi công và đăng trên trang.",
              })}
              <div class="wrap">
                <ul class="figures">${figures(projects).map((x) => html`<li><b>${x.v}</b><span>${x.l}</span></li>`)}</ul>
                <div class="split">
                  <aside class="where">
                    <p class="lbl">Theo tỉnh thành</p>
                    <div data-strip>${strip(f)}</div>
                  </aside>
                  <div class="main">
                    <nav class="fields" aria-label="Lĩnh vực" data-fields>${fieldChips(f, projects)}</nav>
                    <div class="results" data-results aria-live="polite">${results(f, projects)}</div>
                  </div>
                </div>
              </div>
            </div>`;
        },
        update: (root, route) => {
            const f = filterOf(route.query);
            const projects = HS.projects();
            root.querySelector("[data-strip]").innerHTML = strip(f);
            root.querySelector("[data-fields]").innerHTML = fieldChips(f, projects);
            root.querySelector("[data-results]").innerHTML = results(f, projects);
        },
    };
})();
