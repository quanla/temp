// Trang "Tuyển sinh": các mốc của mùa tuyển sinh lớp 10, thông báo từng năm, bài viết mới và lớp bồi dưỡng kiến thức.
(() => {
    const CN = (window.CN = window.CN || {});
    const {html, pad, dayParts, postUrl} = CN.util;
    const icon = CN.icon;
    const {postsOf, findPost, postRow, postCard} = CN.postViews;
    const adm = CN.admissions;

    const step = (s, i) => {
        const d = dayParts(s.d);
        const post = findPost({c: "tsthpt", d: s.d});
        return html`
            <li data-reveal>
                <span class="no">${pad(i + 1)}</span>
                <time datetime="${s.d}"><b>${d.day}</b>${d.month} ${d.year}</time>
                <h3 class="t-sm">${s.label}</h3>
                <p>${s.note}</p>
                ${post && html`<a class="more" href="${postUrl(post)}" data-post="${post.u}">Xem thông báo${icon("arrow")}</a>`}
            </li>
        `;
    };

    const journey = () => html`
        <section class="journey" data-section="lo-trinh">
            <div class="sec-head">
                <p class="eyebrow"><b>01</b>Mùa tuyển sinh ${adm.season}</p>
                <h2 class="t-lg">${adm.steps.length} mốc của một mùa thi.</h2>
                <p class="lead">Xếp theo ngày các thông báo được đăng. Kéo ngang để xem hết; bấm vào từng mốc để đọc thông báo.</p>
            </div>
            <ol class="track">
                ${adm.steps.map(step)}
            </ol>
        </section>
    `;

    const notices = () => html`
        <section class="notices">
            <div class="sec-head">
                <p class="eyebrow"><b>02</b>Thông báo tuyển sinh</p>
                <h2 class="t-lg">Thông báo chính thức từng năm.</h2>
            </div>
            <div class="years">
                ${adm.notices.map(
                    (n) => html`
                        <a href="${CN.site.origin}${n.slug}/" target="_blank" rel="noopener" data-reveal>
                            <b>${n.year}</b>
                            <span>Thông báo tuyển sinh lớp 10 năm ${n.year}</span>
                            ${icon("out")}
                        </a>
                    `,
                )}
            </div>
            <div class="latest">
                <div class="head">
                    <h3 class="t-md">Mới đăng về tuyển sinh</h3>
                    <a class="more" href="#/bang-tin?cat=tsthpt">Tất cả${icon("arrow")}</a>
                </div>
                ${postsOf("tsthpt").slice(0, 6).map(postRow)}
            </div>
        </section>
    `;

    const bdkt = () => {
        const b = adm.bdkt;
        return html`
            <section class="bdkt" data-section="bdkt">
                <div class="top">
                    <div class="copy">
                        <p class="eyebrow"><b>03</b>Lớp bồi dưỡng kiến thức</p>
                        <h2 class="t-lg">Ôn tập và luyện thi quanh năm.</h2>
                        <p>${b.intro}</p>
                    </div>
                    <div class="hotline">
                        <span>Đường dây nóng</span>
                        ${b.hotline.map((h) => html`<a href="tel:${h.replace(/\D/g, "")}">${h}</a>`)}
                    </div>
                </div>
                <div class="tracks">
                    ${b.tracks.map(
                        (t, i) => html`
                            <article data-reveal>
                                <span class="no">${pad(i + 1)}</span>
                                <h3 class="t-sm">${t.name}</h3>
                                <p class="who">${t.who}</p>
                                <p>${t.text}</p>
                                <ul>
                                    ${t.chips.map((c) => html`<li>${c}</li>`)}
                                </ul>
                            </article>
                        `,
                    )}
                </div>
                <div class="posts">${postsOf("bdkt").slice(0, 3).map((p) => postCard(p))}</div>
                <a class="more" href="#/bang-tin?cat=bdkt">Tất cả thông báo của lớp bồi dưỡng${icon("arrow")}</a>
            </section>
        `;
    };

    const render = () => html`
        ${CN.pageHead({
            crumbs: [{label: "Tuyển sinh"}],
            title: html`Tuyển sinh <em>lớp 10.</em>`,
            lead: adm.scale,
            facts: adm.facts,
        })}
        <div class="adm-page-c6f">
            <div class="wrap">${journey()}${notices()}</div>
            <div class="wrap">${bdkt()}</div>
        </div>
    `;

    const mount = (root, route) => {
        if (route.sub) CN.scrollToSection(root, route.sub, "instant");
    };

    const update = (root, route) => {
        if (!CN.scrollToSection(root, route.sub)) window.scrollTo({top: 0, behavior: "smooth"});
    };

    (CN.pages = CN.pages || {}).admissions = {title: "Tuyển sinh", render, mount, update};
})();
