// Trang "Về trường": tổng quan, chiến lược phát triển, thành tích, hồ sơ công khai. Một trang dài với mục lục dính bên trái.
(() => {
    const CN = (window.CN = window.CN || {});
    const {html, pad, upload} = CN.util;
    const icon = CN.icon;

    const SECTIONS = [
        {id: "tong-quan", label: "Tổng quan"},
        {id: "chien-luoc", label: "Chiến lược"},
        {id: "thanh-tich", label: "Thành tích"},
        {id: "cong-khai", label: "Hồ sơ công khai"},
    ];
    const YEARS = [2025, 2030, 2045];

    const toc = () => html`
        <nav class="toc" aria-label="Trong trang này">
            ${SECTIONS.map((s, i) => html`<a href="#/ve-truong/${s.id}" data-toc="${s.id}"><span>${pad(i + 1)}</span>${s.label}</a>`)}
            <a class="is-out" href="#/lich-su">Những mốc lịch sử${icon("arrow")}</a>
            <a class="is-out" href="#/con-nguoi">Con người${icon("arrow")}</a>
        </nav>
    `;

    const overview = () => html`
        <section class="blk is-overview" data-section="tong-quan">
            <p class="eyebrow"><b>01</b>Tổng quan</p>
            <ol class="points">
                ${CN.about.overview.map(
                    (o, i) => html`
                        <li data-reveal>
                            <span class="no">${pad(i + 1)}</span>
                            <h2 class="t-md">${o.head}</h2>
                            <p>${o.text}</p>
                        </li>
                    `,
                )}
            </ol>
            <div class="gov" data-reveal>
                <p class="cap">Một trường, hai cơ quan quản lý</p>
                ${CN.about.governance.map((g) => html`<article><h3 class="t-sm">${g.who}</h3><p>${g.what}</p></article>`)}
            </div>
        </section>
    `;

    const targetRow = (t) => html`
        <div class="row">
            <b>${icon(t.icon)}${t.area}</b>
            ${YEARS.map((y) => {
                const mark = t.marks.find((m) => m.year === y);
                return mark ? html`<p data-year="${y}">${mark.text}</p>` : html`<p class="is-empty" data-year="${y}"></p>`;
            })}
            ${t.extra && html`<p class="extra">${t.extra}</p>`}
        </div>
    `;

    const strategy = () => {
        const s = CN.strategy;
        return html`
            <section class="blk is-strategy" data-section="chien-luoc">
                <p class="eyebrow"><b>02</b>Chiến lược phát triển</p>
                <h2 class="t-lg">${s.title}</h2>
                <p class="basis">${s.basis}</p>

                <div class="mv">
                    <article class="is-mission" data-reveal><h3>Sứ mệnh</h3><p>${s.mission}</p></article>
                    <article class="is-vision" data-reveal><h3>Tầm nhìn</h3><p>${s.vision}</p></article>
                </div>

                <div class="virtues" data-reveal>
                    <h3>Bảy phẩm chất của học sinh Chuyên Ngoại ngữ</h3>
                    <ul>
                        ${s.virtues.map((v, i) => html`<li><span>${pad(i + 1)}</span>${v}</li>`)}
                    </ul>
                </div>

                <div class="comps">
                    ${s.competencies.map(
                        (c) => html`
                            <article data-reveal>
                                <h3>${c.group}</h3>
                                <ul>
                                    ${c.items.map((it) => html`<li>${it}</li>`)}
                                </ul>
                            </article>
                        `,
                    )}
                </div>

                <div class="targets" data-reveal>
                    <h3 class="t-md">Mục tiêu cụ thể theo ba mốc</h3>
                    <div class="table">
                        <div class="row is-head"><b>Lĩnh vực</b>${YEARS.map((y) => html`<p>${y}</p>`)}</div>
                        ${s.targets.map(targetRow)}
                    </div>
                </div>

                <div class="swot">
                    ${s.swot.map(
                        (q) => html`
                            <article class="is-${q.id}" data-reveal>
                                <h3 class="t-sm">${q.name}</h3>
                                <ul>
                                    ${q.items.map((it) => html`<li>${it}</li>`)}
                                </ul>
                            </article>
                        `,
                    )}
                </div>

                <div class="solutions" data-reveal>
                    <h3 class="t-md">Sáu nhóm giải pháp</h3>
                    ${s.solutions.map(
                        (sol, i) => html`
                            <details ${i === 0 ? "open" : ""}>
                                <summary><span>${pad(i + 1)}</span>${sol.name}${icon("down")}</summary>
                                <ul>
                                    ${sol.items.map((it) => html`<li>${it}</li>`)}
                                </ul>
                            </details>
                        `,
                    )}
                </div>
            </section>
        `;
    };

    const awards = () => {
        const a = CN.achievements;
        const students = a.groups.find((g) => g.more);
        return html`
            <section class="blk is-awards" data-section="thanh-tich">
                <p class="eyebrow"><b>03</b>Thành tích đã đạt được</p>
                <h2 class="t-lg">Huân chương, bằng khen và những tấm huy chương.</h2>
                <div class="groups">
                    ${a.groups.map(
                        (g) => html`
                            <article data-reveal>
                                <h3 class="t-sm">${g.name}</h3>
                                ${g.asOf && html`<p class="asof">${g.asOf}</p>`}
                                <ul>
                                    ${g.items.map((it) => html`<li><b>${it.n}</b><span>${it.t}</span></li>`)}
                                </ul>
                            </article>
                        `,
                    )}
                </div>
                <div class="also" data-reveal>
                    <figure><img src="${upload(a.photo)}" alt="Lễ đón nhận bằng khen của Nhà trường" loading="lazy"></figure>
                    <div class="list">
                        <h3 class="t-sm">Học sinh còn giành được</h3>
                        <ul>
                            ${students.more.map((m) => html`<li>${m}</li>`)}
                        </ul>
                    </div>
                </div>
            </section>
        `;
    };

    const disclosure = () => html`
        <section class="blk is-open" data-section="cong-khai">
            <p class="eyebrow"><b>04</b>Hồ sơ công khai</p>
            <h2 class="t-lg">Công khai, ai cũng xem được.</h2>
            <div class="grid" data-reveal>
                <a class="chart" href="${upload(CN.disclosure.chart)}" target="_blank" rel="noopener">
                    <img src="${upload(CN.disclosure.chart)}" alt="Sơ đồ tổ chức của Trường THPT Chuyên Ngoại ngữ" loading="lazy">
                    <span>Sơ đồ tổ chức${icon("out")}</span>
                </a>
                <div class="files">
                    ${CN.disclosure.items.map(CN.fileRow)}
                    <a class="more" href="#/hoc-sinh/bieu-mau">Văn bản điều hành và biểu mẫu${icon("arrow")}</a>
                </div>
            </div>
        </section>
    `;

    const render = () => html`
        ${CN.pageHead({
            crumbs: [{label: "Về trường"}],
            title: html`Trường chuyên ngoại ngữ <em>từ năm 1969.</em>`,
            lead: CN.site.summary,
            facts: CN.stats.slice(1).map((s) => ({n: s.value, t: s.label})),
        })}
        <div class="about-page-e4k wrap">
            ${toc()}
            <div class="content">${overview()}${strategy()}${awards()}${disclosure()}</div>
        </div>
    `;

    const mount = (root, route) => {
        // Mục lục: đánh dấu mục đang nằm trong khung nhìn.
        const links = [...root.querySelectorAll("[data-toc]")];
        const spy = new IntersectionObserver(
            (entries) => {
                entries.forEach((entry) => {
                    if (!entry.isIntersecting) return;
                    links.forEach((l) => l.classList.toggle("is-on", l.dataset.toc === entry.target.dataset.section));
                });
            },
            {rootMargin: "-30% 0px -60% 0px"},
        );
        root.querySelectorAll("[data-section]").forEach((s) => spy.observe(s));
        if (route.sub) CN.scrollToSection(root, route.sub, "instant");
        return () => spy.disconnect();
    };

    const update = (root, route) => {
        if (!CN.scrollToSection(root, route.sub)) window.scrollTo({top: 0, behavior: "smooth"});
    };

    (CN.pages = CN.pages || {}).about = {title: "Về trường", render, mount, update};
})();
