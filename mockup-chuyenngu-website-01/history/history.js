// Những mốc lịch sử: dòng thời gian lọc được theo loại mốc, nhảy theo thập niên, và người đứng đầu qua các thời kỳ.
(() => {
    const CN = (window.CN = window.CN || {});
    const {html, today} = CN.util;
    const icon = CN.icon;

    const KINDS = [
        {id: "org", name: "Tổ chức"},
        {id: "lead", name: "Lãnh đạo"},
        {id: "prog", name: "Đào tạo"},
        {id: "award", name: "Khen thưởng"},
        {id: "event", name: "Sự kiện"},
        {id: "place", name: "Nơi học"},
    ];
    const kindName = (id) => KINDS.find((k) => k.id === id).name;

    const decadeOf = (y) => Math.floor(y / 10) * 10;
    const decadeLabel = (d) => (d === 1960 ? "Khởi đầu" : `Thập niên ${d}`);
    const yearSpan = (years) => {
        const first = years[0].y;
        const last = years[years.length - 1].y;
        return first === last ? `${first}` : `${first}–${last}`;
    };

    // Chỉ giữ các mốc thuộc loại đang chọn, bỏ những năm không còn mốc nào.
    const filterYears = (years, kind) =>
        years.map((y) => ({y: y.y, e: kind ? y.e.filter((e) => e.k === kind) : y.e})).filter((y) => y.e.length > 0);

    const countByKind = (years) => {
        const counts = {};
        years.forEach((y) => y.e.forEach((e) => (counts[e.k] = (counts[e.k] || 0) + 1)));
        return counts;
    };

    const yearBlock = (y) => html`
        <li class="year" data-section="${y.y}">
          <h3 class="num">${y.y}</h3>
          <ul>
            ${y.e.map(
                (e) => html`
            <li data-kind="${e.k}">
              <span class="when">${e.w || "Trong năm"}<i>${kindName(e.k)}</i></span>
              <p>${e.t}</p>
            </li>`,
            )}
          </ul>
        </li>`;

    const timeline = (years) => {
        const groups = CN.util.groupBy(years, (y) => decadeOf(y.y));
        return years.length === 0
            ? html`<p class="empty">Không có mốc nào thuộc loại này.</p>`
            : [...groups].map(
                  ([d, list]) => html`
            <li class="decade" data-decade="${d}">
              <h2><span>${decadeLabel(d)}</span><i class="num">${yearSpan(list)}</i></h2>
              <ol>${list.map(yearBlock)}</ol>
            </li>`,
              );
    };

    const side = (kind) => {
        const counts = countByKind(CN.history);
        const total = Object.values(counts).reduce((a, b) => a + b, 0);
        const decades = [...new Set(CN.history.map((y) => decadeOf(y.y)))];
        return html`
        <aside class="side">
          <div class="block">
            <h2>Lọc theo loại mốc</h2>
            <div class="chips">
              <button class="chip" type="button" data-kind="" aria-pressed="${String(!kind)}">Tất cả<b>${total}</b></button>
              ${KINDS.map((k) => html`<button class="chip" type="button" data-kind="${k.id}" aria-pressed="${String(kind === k.id)}"><i data-dot="${k.id}"></i>${k.name}<b>${counts[k.id] || 0}</b></button>`)}
            </div>
          </div>
          <div class="block jump">
            <h2>Đi tới</h2>
            ${decades.map((d) => html`<button type="button" data-jump="${d}">${d === 1960 ? "1969" : `${d}s`}</button>`)}
          </div>
        </aside>`;
    };

    const heads = (now) => {
        const span = (p) => (p.to || now) - p.from || 1;
        const roleOf = (p) => (p.role === "Hiệu trưởng" ? "head" : "board");
        return html`
        <section class="sec is-tint heads">
          <div class="wrap">
            <div class="sec-head">
              <div>
                <p class="eyebrow">Người đứng đầu qua các thời kỳ</p>
                <h2 class="h2">Tám người chèo lái, từ Ban phụ trách đến Ban Giám hiệu</h2>
                <p>Từ năm 1990, Ban Giám hiệu thay cho Ban phụ trách quản lý, điều hành công việc nhà trường.</p>
              </div>
              <a class="more" href="#/con-nguoi">Ban Giám hiệu hiện nay${icon("arrow")}</a>
            </div>
            <div class="strip" aria-hidden="true">
              ${CN.principals.map((p) => html`<i style="--years:${span(p)}" data-role="${roleOf(p)}"${p.to ? "" : html` class="is-now"`}></i>`)}
            </div>
            <p class="scale num" aria-hidden="true"><span>${CN.principals[0].from}</span><span>Mỗi đoạn dài theo số năm đảm nhiệm</span><span>nay</span></p>
            <ol class="terms">
              ${CN.principals.map(
                  (p) => html`
              <li data-role="${roleOf(p)}"${p.to ? "" : html` class="is-now"`}>
                <span class="num">${p.from}–${p.to || "nay"}</span>
                <b>${p.name}</b>
                <small>${p.role}</small>
              </li>`,
              )}
            </ol>
          </div>
        </section>`;
    };

    const render = () => {
        const events = CN.history.reduce((n, y) => n + y.e.length, 0);
        return html`
        <div class="history-t7b">
          ${CN.shell.pageHead({
              crumbs: [{label: "Giới thiệu", href: "#/gioi-thieu"}, {label: "Những mốc lịch sử"}],
              title: "Những mốc lịch sử",
              lead: `Từ các lớp phổ thông chuyên ngoại ngữ đầu tiên năm 1969 đến hôm nay: ${CN.history.length} năm đáng nhớ, ${events} dấu mốc.`,
          })}
          <section class="sec">
            <div class="wrap layout">
              <div data-side>${side("")}</div>
              <ol class="years" data-years>${timeline(CN.history)}</ol>
            </div>
          </section>
          ${heads(today().getFullYear())}
        </div>`;
    };

    const jumpToYear = (root, year, behavior) => {
        const target = CN.history.map((y) => y.y).find((y) => y >= Number(year));
        if (target) CN.scrollToSection(root, String(target), behavior);
    };

    const mount = (root, route) => {
        const list = root.querySelector("[data-years]");
        const sideBox = root.querySelector("[data-side]");
        let kind = "";

        const onClick = (e) => {
            const chip = e.target.closest("[data-kind].chip");
            if (chip) {
                kind = chip.dataset.kind;
                sideBox.innerHTML = side(kind);
                list.innerHTML = html`${timeline(filterYears(CN.history, kind))}`;
                return;
            }
            const jump = e.target.closest("[data-jump]");
            if (jump) {
                const el = list.querySelector(`[data-decade="${jump.dataset.jump}"]`);
                if (el) el.scrollIntoView({behavior: "smooth", block: "start"});
            }
        };
        root.addEventListener("click", onClick);
        if (route.sub) jumpToYear(root, route.sub, "instant");
        return () => root.removeEventListener("click", onClick);
    };

    CN.pages = CN.pages || {};
    CN.pages.history = {
        title: "Những mốc lịch sử",
        render,
        mount,
        update: (root, route) => (route.sub ? jumpToYear(root, route.sub, "smooth") : window.scrollTo({top: 0, behavior: "smooth"})),
    };
})();
