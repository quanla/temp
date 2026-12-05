// Góc học sinh: việc hay làm, thời khóa biểu, thư viện biểu mẫu và văn bản, sức khỏe học đường.
(() => {
    const CN = (window.CN = window.CN || {});
    const {html, matcher, upload, fileKind, fmtDate, parseDay, groupBy} = CN.util;
    const icon = CN.icon;

    const SECTIONS = [
        {id: "viec-can-lam", label: "Việc hay làm"},
        {id: "thoi-khoa-bieu", label: "Thời khóa biểu"},
        {id: "bieu-mau", label: "Biểu mẫu, văn bản"},
        {id: "suc-khoe", label: "Sức khỏe học đường"},
    ].map((s) => ({...s, href: `#/hoc-sinh/${s.id}`}));

    // Năm học bắt đầu từ tháng 8.
    const schoolYear = (iso) => {
        const d = parseDay(iso);
        const start = d.getMonth() >= 7 ? d.getFullYear() : d.getFullYear() - 1;
        return `${start}–${start + 1}`;
    };

    const allFiles = () => CN.documents.flatMap((g) => g.items.map((it) => ({...it, group: g.id, groupName: g.name})));
    const filterFiles = (files, {q, group}) => {
        const hit = matcher(q);
        return files.filter((f) => (!group || f.group === group) && hit(`${f.name} ${f.groupName}`));
    };

    const firstPost = (cat, pattern) => CN.postViews.postsIn(cat).find((p) => pattern.test(p.t));

    // Bốn việc học sinh, phụ huynh hay tìm nhất; mỗi ô trỏ thẳng tới bài hoặc trang cần mở.
    const actions = () => {
        const V = CN.postViews;
        const timetable = V.postsIn("tkb")[0];
        const bus = firstPost("thongbao", /xe tuyến/i);
        return [
            {icon: "calendar", title: "Thời khóa biểu mới nhất", hint: `Đăng ngày ${fmtDate(timetable.d)}`, link: V.linkAttrs(timetable)},
            {icon: "desk", title: "Hành chính một cửa", hint: "Nộp và theo dõi thủ tục trực tuyến", link: html`href="${CN.site.oneStop}" target="_blank" rel="noopener"`, out: true},
            {icon: "file", title: "Thông báo thu học phí", hint: "Các đợt thu của năm học này", link: html`href="#/bang-tin?cat=thongbao&amp;q=${encodeURIComponent("thu học phí")}"`},
            bus && {icon: "pin", title: "Đăng ký xe tuyến", hint: `Thông báo ngày ${fmtDate(bus.d)}`, link: V.linkAttrs(bus)},
        ].filter(Boolean);
    };

    const todo = () => {
        const V = CN.postViews;
        return html`
        <section class="sec todo" data-section="viec-can-lam">
          <div class="wrap layout">
            <div class="tiles">
              ${actions().map(
                  (a) => html`
              <a class="tile" ${a.link}>
                <span class="glyph">${icon(a.icon)}</span>
                <b>${a.title}</b>
                <small>${a.hint}</small>
                ${icon(a.out ? "out" : "arrow", "go")}
              </a>`,
              )}
            </div>
            <div class="notices">
              <div class="head">
                <h2 class="h3">Thông báo mới</h2>
                <a class="more" href="#/bang-tin?cat=thongbao">Tất cả${icon("arrow")}</a>
              </div>
              ${V.postsIn("thongbao").slice(0, 4).map(V.row)}
            </div>
          </div>
        </section>`;
    };

    const timetables = () => {
        const V = CN.postViews;
        const [latest, ...older] = V.postsIn("tkb");
        const years = groupBy(older, (p) => schoolYear(p.d));
        return html`
        <section class="sec is-tint tkb" data-section="thoi-khoa-bieu">
          <div class="wrap">
            <div class="sec-head">
              <div>
                <p class="eyebrow">Thời khóa biểu</p>
                <h2 class="h2">Bản mới nhất ở trên cùng, các bản cũ xếp theo năm học</h2>
              </div>
            </div>
            <div class="layout">
              <a class="latest" ${V.linkAttrs(latest)}>
                <span class="label">Bản mới nhất · năm học ${schoolYear(latest.d)}</span>
                <strong class="h3">${latest.t}</strong>
                <span class="when">${icon("calendar")}Đăng ngày ${fmtDate(latest.d)}</span>
                <span class="btn is-flame is-small">Mở thời khóa biểu${icon("arrow")}</span>
              </a>
              <div class="archive">
                ${[...years].map(
                    ([year, posts]) => html`
                <div class="year">
                  <h3 class="num">${year}</h3>
                  <ul>
                    ${posts.map((p) => html`<li><a ${V.linkAttrs(p)}><time class="num" datetime="${p.d}">${fmtDate(p.d)}</time><span>${p.t}</span></a></li>`)}
                  </ul>
                </div>`,
                )}
              </div>
            </div>
          </div>
        </section>`;
    };

    const fileRow = (f) => html`
        <a class="file" href="${upload(f.file)}" target="_blank" rel="noopener" data-kind="${fileKind(f.file)}">
          <span class="kind">${fileKind(f.file)}</span>
          <span class="name"><b>${f.name}</b><small>${f.groupName}</small></span>
          ${icon("download")}
        </a>`;

    const fileList = (state) => {
        const found = filterFiles(allFiles(), state);
        return found.length === 0 ? html`<p class="empty">Không có tệp nào khớp. Thử “đơn”, “quy chế” hoặc “bảng điểm”.</p>` : found.map(fileRow);
    };

    const groupChips = (group) => {
        const files = allFiles();
        return html`
        <button class="chip" type="button" data-group="" aria-pressed="${String(!group)}">Tất cả<b>${files.length}</b></button>
        ${CN.documents.map((g) => html`<button class="chip" type="button" data-group="${g.id}" aria-pressed="${String(group === g.id)}">${g.name}<b>${g.items.length}</b></button>`)}`;
    };

    const library = () => html`
        <section class="sec docs" data-section="bieu-mau">
          <div class="wrap">
            <div class="sec-head">
              <div>
                <p class="eyebrow">Biểu mẫu, văn bản</p>
                <h2 class="h2">Tìm đúng tờ đơn trong vài giây</h2>
                <p>Mọi tệp tải thẳng từ trang của trường. Thủ tục cần nộp trực tuyến thì làm ở cổng Hành chính một cửa.</p>
              </div>
              <a class="btn is-line" href="${CN.site.oneStop}" target="_blank" rel="noopener">Hành chính một cửa${icon("out")}</a>
            </div>
            <div class="tools">
              <label class="field">
                ${icon("search")}
                <span class="sr-only">Tìm biểu mẫu, văn bản</span>
                <input type="search" placeholder="Tìm biểu mẫu, ví dụ “nghỉ học”" autocomplete="off" data-file-q>
              </label>
              <div class="chips" data-groups>${groupChips("")}</div>
            </div>
            <div class="files" data-files>${fileList({q: "", group: ""})}</div>
          </div>
        </section>`;

    const health = () => {
        const V = CN.postViews;
        return html`
        <section class="sec is-tint health" data-section="suc-khoe">
          <div class="wrap">
            <div class="sec-head">
              <div>
                <p class="eyebrow">Sức khỏe học đường</p>
                <h2 class="h2">Khuyến cáo phòng bệnh theo mùa</h2>
              </div>
              <a class="more" href="#/bang-tin?cat=suckhoe">Tất cả khuyến cáo${icon("arrow")}</a>
            </div>
            <div class="grid">${V.postsIn("suckhoe").slice(0, 6).map(V.card)}</div>
          </div>
        </section>`;
    };

    const render = (route) => html`
        <div class="students-p9d">
          ${CN.shell.pageHead({
              crumbs: [{label: "Góc học sinh"}],
              title: "Góc học sinh",
              lead: "Thời khóa biểu, biểu mẫu, thủ tục và thông báo dành cho học sinh, phụ huynh của trường, gom về một chỗ.",
          })}
          ${CN.shell.subnav(SECTIONS, route.sub || "viec-can-lam")}
          ${todo()}
          ${timetables()}
          ${library()}
          ${health()}
        </div>`;

    const goTo = (root, route, behavior) => {
        CN.shell.setSubnav(root, route.sub || "viec-can-lam");
        if (route.sub) CN.scrollToSection(root, route.sub, behavior);
        else window.scrollTo({top: 0, behavior});
    };

    const mount = (root, route) => {
        const files = root.querySelector("[data-files]");
        const groups = root.querySelector("[data-groups]");
        const input = root.querySelector("[data-file-q]");
        const state = {q: "", group: ""};
        const refresh = () => (files.innerHTML = html`${fileList(state)}`);

        const onInput = () => {
            state.q = input.value.trim();
            refresh();
        };
        const onClick = (e) => {
            const chip = e.target.closest("[data-group]");
            if (!chip) return;
            state.group = chip.dataset.group;
            groups.innerHTML = groupChips(state.group);
            refresh();
        };
        input.addEventListener("input", onInput);
        groups.addEventListener("click", onClick);
        if (route.sub) goTo(root, route, "instant");
        return () => {
            input.removeEventListener("input", onInput);
            groups.removeEventListener("click", onClick);
        };
    };

    CN.pages = CN.pages || {};
    CN.pages.students = {
        title: "Góc học sinh",
        render,
        mount,
        update: (root, route) => goTo(root, route, "smooth"),
    };
})();
