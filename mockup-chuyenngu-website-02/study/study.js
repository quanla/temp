// Trang "Học tập": bảy ngoại ngữ chuyên (chọn một thứ tiếng để xem chi tiết), ngoại ngữ 2 và chương trình đào tạo.
(() => {
    const CN = (window.CN = window.CN || {});
    const {html, pad} = CN.util;
    const icon = CN.icon;

    const langOf = (id) => CN.languages.find((l) => l.id === id) || CN.languages[0];

    // Thầy cô của một ngoại ngữ, lấy từ Tổ Ngoại ngữ.
    const teachersOf = (lang) => {
        const subject = CN.departments.flatMap((d) => d.subjects).find((s) => s.name === lang.subject);
        return subject ? subject.people : [];
    };

    const tabs = (current) => html`
        <div class="tabs" role="tablist" aria-label="Bảy ngoại ngữ chuyên">
            ${CN.languages.map(
                (l, i) => html`
                    <a class="${l.id === current.id ? "is-on" : ""}" role="tab" aria-selected="${l.id === current.id}" href="#/hoc-tap/${l.id}">
                        <span class="no">${pad(i + 1)}</span>
                        <b lang="${l.id}">${l.native}</b>
                        <small>${l.vi}</small>
                    </a>
                `,
            )}
        </div>
    `;

    const detail = (l) => {
        const teachers = teachersOf(l);
        const related = CN.postViews.sorted.filter((p) => l.related.test(p.t)).slice(0, 3);
        return html`
            <div class="detail lang-${l.tone}">
                <div class="face">
                    <p class="name">${l.vi}</p>
                    <p class="hello${l.wide ? " is-wide" : ""}" lang="${l.id}">${l.hello}</p>
                    <p class="since">${l.since}</p>
                </div>
                <div class="info">
                    <h3>Dấu ấn</h3>
                    <ul class="facts">
                        ${l.facts.map((f) => html`<li>${f}</li>`)}
                    </ul>
                    <h3>Thầy cô bộ môn<small>${teachers.length}</small></h3>
                    <ul class="teachers">
                        ${teachers.map((t) => html`<li><a href="#/con-nguoi?q=${encodeURIComponent(t.n)}">${t.d}. ${t.n}${t.r && html`<small>${t.r}</small>`}</a></li>`)}
                    </ul>
                </div>
            </div>
            ${related.length > 0 &&
            html`
                <div class="related">
                    <h3>Chuyện của ${l.vi}</h3>
                    ${related.map(CN.postViews.postRow)}
                </div>
            `}
        `;
    };

    const second = () => html`
        <section class="second" data-reveal>
            <div class="copy">
                <p class="eyebrow"><b>02</b>Ngoại ngữ 2</p>
                <h2 class="t-lg">Thêm một thứ tiếng theo nguyện vọng.</h2>
                <p>${CN.secondLanguages.note}</p>
            </div>
            <ul>
                ${CN.secondLanguages.items.map((s) => html`<li><b>${s.name}</b>${s.note && html`<small>${s.note}</small>`}</li>`)}
            </ul>
        </section>
    `;

    const program = () => {
        const p = CN.program;
        return html`
            <section class="program" data-section="chuong-trinh">
                <div class="sec-head">
                    <p class="eyebrow"><b>03</b>Chương trình đào tạo</p>
                    <h2 class="t-lg">Chương trình của Bộ, bổ trợ thêm qua từng năm học.</h2>
                </div>
                <div class="intro" data-reveal>
                    ${p.intro.map((t) => html`<p>${t}</p>`)}
                </div>
                <ol class="layers">
                    ${p.layers.map(
                        (l) => html`
                            <li data-reveal>
                                <span class="year">${l.year}</span>
                                <h3 class="t-sm">${l.title}</h3>
                                <p>${l.text}</p>
                            </li>
                        `,
                    )}
                </ol>
                <div class="field" data-reveal>
                    <div>
                        <h3 class="t-md">${p.field.title}</h3>
                        <p>${p.field.text}</p>
                    </div>
                    <ul>
                        ${p.field.subjects.map((s) => html`<li>${s}</li>`)}
                    </ul>
                </div>
                <a class="btn is-navy" href="#/ve-truong/chien-luoc">Khung phẩm chất và năng lực${icon("arrow")}</a>
            </section>
        `;
    };

    const explorer = (lang) => html`${tabs(lang)}${detail(lang)}`;

    const render = (route) => html`
        ${CN.pageHead({
            crumbs: [{label: "Học tập"}],
            title: html`Giỏi ngoại ngữ, <em>vững văn hóa.</em>`,
            lead: CN.program.intro[0],
            facts: [
                {n: String(CN.languages.length), t: "ngoại ngữ chuyên"},
                {n: String(CN.secondLanguages.items.length), t: "lựa chọn ngoại ngữ 2"},
                {n: "2009", t: "bắt đầu dạy môn khoa học bằng tiếng nước ngoài"},
            ],
        })}
        <div class="study-page-q5b wrap">
            <section class="langs" data-section="ngoai-ngu">
                <div class="sec-head">
                    <p class="eyebrow"><b>01</b>Bảy ngoại ngữ chuyên</p>
                    <h2 class="t-lg">Chọn một thứ tiếng.</h2>
                </div>
                <div data-explorer>${explorer(langOf(route.sub))}</div>
            </section>
            ${second()}${program()}
        </div>
    `;

    // Trên điện thoại dải thẻ cuộn ngang: đưa thẻ đang chọn vào giữa (trên màn hình rộng dải không cuộn nên không đổi gì).
    const showActiveTab = (root) => {
        const strip = root.querySelector("[data-explorer] > .tabs");
        const tab = strip.querySelector(".is-on").getBoundingClientRect();
        const box = strip.getBoundingClientRect();
        strip.scrollLeft += tab.left - box.left - (box.width - tab.width) / 2;
    };

    const mount = (root, route) => {
        showActiveTab(root);
        if (route.sub === "chuong-trinh") CN.scrollToSection(root, route.sub, "instant");
    };

    // Đổi thứ tiếng: chỉ dựng lại khối chi tiết, giữ nguyên vị trí cuộn.
    const update = (root, route) => {
        if (CN.scrollToSection(root, route.sub)) return;
        root.querySelector("[data-explorer]").innerHTML = explorer(langOf(route.sub));
        showActiveTab(root);
        if (!route.sub) window.scrollTo({top: 0, behavior: "smooth"});
    };

    (CN.pages = CN.pages || {}).study = {title: "Học tập", render, mount, update};
})();
