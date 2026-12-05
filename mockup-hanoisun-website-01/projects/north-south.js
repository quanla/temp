// Dải Bắc Nam: các tỉnh thành có công trình, xếp theo vĩ độ. Dùng ở trang chủ (dẫn sang trang Dự án) và ở trang Dự án (bộ lọc).
(() => {
    const HS = (window.HS = window.HS || {});
    const {html} = HS.util;

    const PX_PER_DEGREE = 26;
    const MIN_GAP = 46;

    // Vị trí từng tỉnh trên dải: theo vĩ độ, nhưng không để hai tên chồng lên nhau.
    const layout = (provinces) => {
        const north = provinces[0].lat;
        let prev = -MIN_GAP;
        return provinces.map((p) => {
            const y = Math.max((north - p.lat) * PX_PER_DEGREE, prev + MIN_GAP);
            prev = y;
            return {...p, y};
        });
    };

    const countsByProvince = () => HS.util.groupBy(HS.projects().filter((p) => p.prov), (p) => p.prov);

    // active: tỉnh đang chọn ("" là chưa chọn), hrefOf(id): đường dẫn khi bấm vào một tỉnh
    const render = ({active = "", hrefOf}) => {
        const groups = countsByProvince();
        const rows = layout(HS.provinces).map((p) => ({...p, count: (groups.get(p.id) || []).length}));
        return html`
            <nav class="north-south-j2v" aria-label="Công trình theo tỉnh thành, từ Bắc vào Nam" style="--h:${rows[rows.length - 1].y + MIN_GAP}px">
              <span class="end">Bắc</span>
              <ol>
                ${rows.map(
                    (r) => html`
                    <li style="--y:${r.y}px">
                      <a href="${hrefOf(r.id === active ? "" : r.id)}" ${r.id === active ? html`aria-current="true"` : ""}>
                        <i style="--s:${10 + Math.sqrt(r.count) * 6}px"></i>
                        <b>${r.id}</b>
                        <small class="num">${r.count} công trình</small>
                      </a>
                    </li>`,
                )}
              </ol>
              <span class="end">Nam</span>
            </nav>`;
    };

    HS.northSouth = {render, countsByProvince};
})();
