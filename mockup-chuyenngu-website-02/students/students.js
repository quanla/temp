// Trang "Góc học sinh": thời khóa biểu, văn bản và biểu mẫu, hành chính một cửa, học bổng, sức khỏe học đường.
(() => {
    const CN = (window.CN = window.CN || {});
    const {html, fmtDate, matcher, postUrl} = CN.util;
    const icon = CN.icon;
    const {postsOf, postCard, postRow} = CN.postViews;

    const fileCount = CN.documents.reduce((n, g) => n + g.items.length, 0);

    const shortcuts = () => {
        const tkb = postsOf("tkb")[0];
        return html`
            <section class="shortcuts">
                <a class="is-blue" href="${postUrl(tkb)}" data-post="${tkb.u}" data-reveal>
                    ${icon("calendar")}
                    <span class="kicker">Thời khóa biểu mới nhất · ${fmtDate(tkb.d)}</span>
                    <b class="t-md">${tkb.t}</b>
                    <span class="go">Mở xem${icon("arrow")}</span>
                </a>
                <a class="is-orange" href="${CN.site.oneStop}" target="_blank" rel="noopener" data-reveal>
                    ${icon("desk")}
                    <span class="kicker">Thủ tục hành chính</span>
                    <b class="t-md">Hành chính một cửa</b>
                    <span class="go">Nộp và theo dõi thủ tục trực tuyến${icon("out")}</span>
                </a>
                <a class="is-white" href="#/hoc-sinh/bieu-mau" data-reveal>
                    ${icon("file")}
                    <span class="kicker">${fileCount} tệp để tải về</span>
                    <b class="t-md">Văn bản, biểu mẫu</b>
                    <span class="go">Đơn xin nghỉ học, mượn học bạ, bảng điểm${icon("arrow")}</span>
                </a>
            </section>
        `;
    };

    const timetable = () => html`
        <section class="timetable" data-section="thoi-khoa-bieu">
            <div class="sec-head">
                <p class="eyebrow"><b>01</b>Thời khóa biểu</p>
                <h2 class="t-lg">Bản mới nhất và các bản trước.</h2>
                <a class="more" href="#/bang-tin?cat=tkb">Tất cả thời khóa biểu${icon("arrow")}</a>
            </div>
            <div class="list">${postsOf("tkb").slice(0, 6).map(postRow)}</div>
        </section>
    `;

    const fileGroups = (q) => {
        const hit = q.trim() ? matcher(q) : () => true;
        const groups = CN.documents.map((g) => ({...g, items: g.items.filter((f) => hit(f.name))})).filter((g) => g.items.length);
        if (!groups.length) return html`<p class="none">Không có văn bản nào khớp với “${q}”.</p>`;
        return html`
            ${groups.map(
                (g) => html`
                    <div class="group">
                        <h3>${g.name}<small>${g.items.length}</small></h3>
                        <div class="files">${g.items.map(CN.fileRow)}</div>
                    </div>
                `,
            )}
        `;
    };

    const forms = () => html`
        <section class="forms" data-section="bieu-mau">
            <div class="sec-head">
                <p class="eyebrow"><b>02</b>Văn bản, biểu mẫu</p>
                <h2 class="t-lg">Tải đúng mẫu, khỏi phải hỏi.</h2>
                <label class="find">${icon("search")}<input type="search" placeholder="Tìm văn bản, ví dụ “nghỉ học”" aria-label="Tìm văn bản, biểu mẫu"></label>
            </div>
            <div class="groups" data-files>${fileGroups("")}</div>
        </section>
    `;

    const scholarships = () => html`
        <section class="grants">
            <div class="sec-head">
                <p class="eyebrow"><b>03</b>Học bổng, du học</p>
                <h2 class="t-lg">Hội thảo, học bổng và các chuyến trao đổi.</h2>
                <a class="more" href="#/bang-tin?cat=hocbong">Tất cả${icon("arrow")}</a>
            </div>
            <div class="cards">${postsOf("hocbong").slice(0, 3).map((p) => postCard(p))}</div>
        </section>
    `;

    const health = () => html`
        <section class="health">
            <div class="copy">
                <p class="eyebrow"><b>04</b>Sức khỏe học đường</p>
                <h2 class="t-lg">Khuyến cáo phòng bệnh theo mùa.</h2>
                <a class="more" href="#/bang-tin?cat=suckhoe">Tất cả${icon("arrow")}</a>
            </div>
            <div class="list">${postsOf("suckhoe").slice(0, 4).map(postRow)}</div>
        </section>
    `;

    const render = () => html`
        ${CN.pageHead({
            crumbs: [{label: "Góc học sinh"}],
            title: html`Góc <em>học sinh.</em>`,
            lead: "Thời khóa biểu, biểu mẫu, thủ tục và những điều cần biết trong năm học, dành cho học sinh và phụ huynh của trường.",
        })}
        <div class="stu-page-k3m wrap">${shortcuts()}${timetable()}${forms()}${scholarships()}${health()}</div>
    `;

    const mount = (root, route) => {
        const filesEl = root.querySelector("[data-files]");
        const input = root.querySelector(".forms .find > input");
        input.addEventListener("input", () => {
            filesEl.innerHTML = fileGroups(input.value);
        });
        if (route.sub) CN.scrollToSection(root, route.sub, "instant");
    };

    const update = (root, route) => {
        if (!CN.scrollToSection(root, route.sub)) window.scrollTo({top: 0, behavior: "smooth"});
    };

    (CN.pages = CN.pages || {}).students = {title: "Góc học sinh", render, mount, update};
})();
