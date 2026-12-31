// Trang chủ: lời chào bằng bảy thứ tiếng, bảng "hôm nay", bảy ngoại ngữ chuyên, giới thiệu, bảng tin, châm ngôn, lối vào.
(() => {
    const CN = (window.CN = window.CN || {});
    const {html, pad, fmtDate, parseDay, today, daysBetween, dayParts, postUrl} = CN.util;
    const icon = CN.icon;
    const site = CN.site;
    const {sorted, postsOf, findPost, postCard, postRow} = CN.postViews;

    // ---------- lời chào ----------
    const GREETINGS = [
        {id: "vi", hello: "Xin chào", stop: ".", native: "Tiếng Việt", fact: "Bảy ngoại ngữ chuyên: Anh, Nga, Pháp, Trung, Đức, Nhật, Hàn Quốc", link: {label: "Xem cả bảy", href: "#/hoc-tap"}},
        ...CN.languages.map((l) => ({
            id: l.id,
            hello: l.hello,
            stop: l.id === "zh" || l.id === "ja" ? "。" : ".",
            wide: l.wide,
            native: l.native,
            name: l.vi,
            fact: l.since,
            link: {label: `Tìm hiểu ${l.vi}`, href: `#/hoc-tap/${l.id}`},
        })),
    ];

    const helloWord = (g) => html`<span class="word${g.wide ? " is-wide" : ""}" lang="${g.id}">${g.hello}<i>${g.stop}</i></span>`;
    const helloFact = (g) => html`${g.name && html`<b>${g.name}</b>`}<span>${g.fact}</span><a href="${g.link.href}">${g.link.label}${icon("arrow")}</a>`;

    const hero = () => html`
        <section class="home-hero-t9c">
            ${CN.ribbons("hero")}
            <div class="wrap">
                <p class="since"><span>Từ năm 1969</span><span>Hà Nội</span><span>Bảy ngoại ngữ chuyên</span></p>
                <div class="stage">
                    <div class="hello" data-hello aria-hidden="true">${helloWord(GREETINGS[0])}</div>
                    <div class="langs" role="group" aria-label="Chọn một thứ tiếng">
                        ${GREETINGS.map(
                            (g, i) => html`
                                <button type="button" data-lang="${g.id}" class="${i === 0 ? "is-on" : ""}" aria-pressed="${i === 0}">
                                    <span class="no">${pad(i + 1)}</span>
                                    <span class="word" lang="${g.id}">${g.hello}</span>
                                    <span class="name" lang="${g.id}">${g.native}</span>
                                </button>
                            `,
                        )}
                    </div>
                </div>
                <p class="fact" data-fact>${helloFact(GREETINGS[0])}</p>
                <div class="intro">
                    <h1>Trường THPT <em>Chuyên Ngoại ngữ</em></h1>
                    <p>${site.summary}</p>
                    <div class="cta">
                        <a class="btn is-orange" href="#/tuyen-sinh">Tuyển sinh lớp 10${icon("arrow")}</a>
                        <a class="btn is-glass" href="#/bang-tin">Bảng tin${icon("arrow")}</a>
                    </div>
                </div>
            </div>
        </section>
    `;

    // ---------- hôm nay ----------
    // Trạng thái của việc đang có hạn: trước hạn, đang mở, hoặc đã qua.
    const deadlineState = (d, now = today()) => {
        const from = parseDay(d.from);
        const until = parseDay(d.until);
        if (now < from) return {id: "soon", label: "Sắp mở", n: daysBetween(now, from), unit: "ngày nữa", sub: `mở từ ${fmtDate(d.from)}`, pct: 0};
        if (now > until) return {id: "done", label: "Đã hết hạn", n: 0, unit: "ngày", sub: `hết hạn từ ${fmtDate(d.until)}`, pct: 100};
        const left = daysBetween(now, until);
        const pct = Math.round((daysBetween(from, now) / Math.max(1, daysBetween(from, until))) * 100);
        return left === 0
            ? {id: "live", label: "Hạn cuối hôm nay", n: 0, unit: "ngày", sub: `hết hạn hôm nay, ${fmtDate(d.until)}`, pct: 100}
            : {id: "live", label: "Đang nhận đơn", n: left, unit: "ngày nữa", sub: `hết hạn ${fmtDate(d.until)}`, pct};
    };

    const deadlineCard = () => {
        const d = CN.deadline;
        const st = deadlineState(d);
        const post = findPost(d.post);
        return html`
            <article class="deadline is-${st.id}" data-reveal>
                <p class="state"><i></i>${st.label}</p>
                <p class="about">${d.tag}</p>
                <h2 class="t-md">${d.title}</h2>
                <div class="count"><b>${pad(st.n)}</b><span>${st.unit}<br>${st.sub}</span></div>
                <div class="meter" role="img" aria-label="Đã qua ${st.pct}% thời gian nhận đơn"><i style="width: ${st.pct}%"></i></div>
                <p class="note">${d.note}</p>
                <a class="btn is-navy is-sm" href="${postUrl(post)}" data-post="${post.u}">${d.action}${icon("arrow")}</a>
            </article>
        `;
    };

    const quickTiles = () => {
        const tkb = postsOf("tkb")[0];
        const files = CN.documents.reduce((n, g) => n + g.items.length, 0);
        const tiles = [
            {tone: "blue", icon: "calendar", title: "Thời khóa biểu", hint: `Bản mới nhất: ${fmtDate(tkb.d)}`, href: "#/hoc-sinh/thoi-khoa-bieu"},
            {tone: "sky", icon: "desk", title: "Hành chính một cửa", hint: "Nộp và theo dõi thủ tục trực tuyến", url: site.oneStop},
            {tone: "white", icon: "file", title: "Văn bản, biểu mẫu", hint: `${files} tệp để tải về`, href: "#/hoc-sinh/bieu-mau"},
        ];
        return html`
            <div class="quick" data-reveal>
                ${tiles.map(
                    (t) => html`
                        <a class="tile is-${t.tone}" href="${t.href || t.url}" ${t.url ? html`target="_blank" rel="noopener"` : ""}>
                            ${icon(t.icon)}${icon(t.url ? "out" : "arrow", "go")}
                            <b>${t.title}</b>
                            <span>${t.hint}</span>
                        </a>
                    `,
                )}
            </div>
        `;
    };

    const now = () => html`
        <section class="home-now-b2k" aria-label="Hôm nay ở Chuyên Ngoại ngữ">
            <div class="wrap">
                ${deadlineCard()}
                <div class="notices card" data-reveal>
                    <div class="head">
                        <h2 class="t-sm">Thông báo mới</h2>
                        <a class="more" href="#/bang-tin?cat=thongbao">Tất cả${icon("arrow")}</a>
                    </div>
                    ${postsOf("thongbao")
                        .filter((p) => p !== findPost(CN.deadline.post))
                        .slice(0, 4)
                        .map(postRow)}
                </div>
                ${quickTiles()}
            </div>
        </section>
    `;

    // ---------- bảy ngoại ngữ ----------
    const langPanel = (l, i) => html`
        <article class="panel lang-${l.tone}${i === 0 ? " is-open" : ""}">
            <button class="tab" type="button" aria-expanded="${i === 0}" aria-controls="home-lang-${l.id}">
                <span class="no">${pad(i + 1)}</span>
                <span class="native" lang="${l.id}">${l.native}</span>
                <span class="vi">${l.vi}</span>
            </button>
            <div class="body" id="home-lang-${l.id}">
                <div class="inner">
                    <p class="hello" lang="${l.id}">${l.hello}</p>
                    <p class="since">${l.vi} · ${l.since}</p>
                    <ul class="facts">
                        ${l.facts.slice(0, 2).map((f) => html`<li>${f}</li>`)}
                    </ul>
                    <a class="btn is-sm ${l.dark ? "is-glass" : "is-navy"}" href="#/hoc-tap/${l.id}">Tìm hiểu ${l.vi}${icon("arrow")}</a>
                </div>
            </div>
        </article>
    `;

    const langs = () => html`
        <section class="sec home-langs-h4w">
            <div class="wrap">
                <div class="sec-head">
                    <p class="eyebrow"><b>01</b>Bảy ngoại ngữ chuyên</p>
                    <h2 class="t-lg">Bảy thứ tiếng,<br>một mái trường.</h2>
                    <a class="more" href="#/hoc-tap">Chương trình học${icon("arrow")}</a>
                </div>
                <div class="panels" data-reveal>${CN.languages.map(langPanel)}</div>
                <p class="second">
                    <b>Ngoại ngữ 2</b>
                    <span>${CN.secondLanguages.note}</span>
                    ${CN.secondLanguages.items.map((s) => html`<i>${s.name}</i>`)}
                </p>
            </div>
        </section>
    `;

    // ---------- về trường ----------
    const about = () => html`
        <section class="sec home-about-r2x">
            <div class="wrap">
                <div class="intro">
                    <div class="copy" data-reveal>
                        <p class="eyebrow"><b>02</b>Về trường</p>
                        <h2 class="t-lg">Hơn nửa thế kỷ đào tạo học sinh giỏi ngoại ngữ.</h2>
                        <p class="lead">${CN.about.overview[0].text}</p>
                        <div class="acts">
                            <a class="btn is-navy" href="#/ve-truong">Tìm hiểu về trường${icon("arrow")}</a>
                            <a class="more" href="#/lich-su">Những mốc lịch sử${icon("arrow")}</a>
                        </div>
                    </div>
                    <div class="film" data-reveal>
                        <button type="button" data-film aria-label="Phát phim ${site.film.title}">
                            <img src="https://i.ytimg.com/vi/${site.film.id}/hqdefault.jpg" alt="" loading="lazy">
                            <span class="play">${icon("play")}</span>
                            <span class="cap"><b>${site.film.title}</b><small>Phim của ${site.film.by} · YouTube</small></span>
                        </button>
                    </div>
                </div>
                <ul class="stats">
                    ${CN.stats.map((s) => html`<li data-reveal><b data-count>${s.value}</b><span class="label">${s.label}</span><span class="note">${s.note}</span></li>`)}
                </ul>
            </div>
        </section>
    `;

    // ---------- bảng tin ----------
    const stories = () => {
        const picks = sorted.filter((p) => ["tintuc", "cnner", "hocbong"].includes(p.c) && p.i).slice(0, 4);
        return html`
            <section class="sec home-stories-c3p">
                <div class="wrap">
                    <div class="sec-head">
                        <p class="eyebrow"><b>03</b>Bảng tin</p>
                        <h2 class="t-lg">Chuyện đang kể ở CNN.</h2>
                        <a class="more" href="#/bang-tin">Tất cả bài viết${icon("arrow")}</a>
                    </div>
                    <div class="grid">
                        <div class="lead" data-reveal>${postCard(picks[0], "feature")}</div>
                        <div class="side" data-reveal>${picks.slice(1).map((p) => postCard(p, "wide"))}</div>
                    </div>
                    <div class="cats">
                        ${CN.categories.map((c) => html`<a class="chip" href="#/bang-tin?cat=${c.id}">${c.name}<small>${postsOf(c.id).length}</small></a>`)}
                    </div>
                </div>
            </section>
        `;
    };

    // ---------- châm ngôn ----------
    const motto = () => html`
        <section class="home-motto-j8d">
            <div class="band" data-reveal>
                ${CN.ribbons("band")}
                <blockquote>
                    <p class="t-mega">“${site.motto.text}”</p>
                    <footer>${site.motto.by}</footer>
                </blockquote>
            </div>
        </section>
    `;

    // ---------- lối vào ----------
    const paths = () => {
        const ulis = CN.partners.find((p) => p.short === "ULIS");
        const cards = [
            {title: "Tuyển sinh lớp 10", text: "Các mốc của mùa tuyển sinh, cấu trúc đề thi, thi thử và tra cứu kết quả.", href: "#/tuyen-sinh"},
            {title: "Lớp bồi dưỡng kiến thức", text: CN.admissions.bdkt.intro, href: "#/tuyen-sinh/bdkt"},
            {title: ulis.name, text: "Trường đại học quản lý Chuyên Ngoại ngữ về tổ chức, nhân sự, cơ sở vật chất và tài chính.", url: ulis.url},
        ];
        return html`
            <section class="sec home-paths-u5e">
                <div class="wrap">
                    <div class="sec-head">
                        <p class="eyebrow"><b>04</b>Tuyển sinh</p>
                        <h2 class="t-lg">Bắt đầu từ đâu?</h2>
                    </div>
                    <div class="cards">
                        ${cards.map(
                            (c, i) => html`
                                <a class="path" href="${c.href || c.url}" ${c.url ? html`target="_blank" rel="noopener"` : ""} data-reveal>
                                    <span class="no">${pad(i + 1)}</span>
                                    <b class="t-md">${c.title}</b>
                                    <span class="text">${c.text}</span>
                                    ${icon(c.url ? "out" : "arrow")}
                                </a>
                            `,
                        )}
                    </div>
                </div>
            </section>
        `;
    };

    const render = () => html`${hero()}${now()}${langs()}${about()}${stories()}${motto()}${paths()}`;

    const mount = (root) => {
        // Lời chào: tự đổi thứ tiếng cho tới khi người xem chọn một thứ tiếng.
        const helloEl = root.querySelector("[data-hello]");
        const factEl = root.querySelector("[data-fact]");
        const chips = [...root.querySelectorAll("[data-lang]")];
        let at = 0;
        const showGreeting = (i) => {
            at = i;
            const g = GREETINGS[i];
            helloEl.innerHTML = helloWord(g);
            factEl.innerHTML = helloFact(g);
            chips.forEach((c, k) => {
                c.classList.toggle("is-on", k === i);
                c.setAttribute("aria-pressed", String(k === i));
            });
            if (!CN.fx.calm()) {
                helloEl.firstElementChild.animate(
                    [
                        {opacity: 0, transform: "translateY(.28em)"},
                        {opacity: 1, transform: "none"},
                    ],
                    {duration: 620, easing: "cubic-bezier(.2,.7,.2,1)"},
                );
            }
        };
        let timer = CN.fx.calm() ? null : setInterval(() => showGreeting((at + 1) % GREETINGS.length), 2600);
        const stopCycle = () => {
            clearInterval(timer);
            timer = null;
        };
        chips.forEach((c, i) =>
            c.addEventListener("click", () => {
                stopCycle();
                showGreeting(i);
            }),
        );

        // Bảy ngoại ngữ: mỗi lúc mở một dải.
        const panels = [...root.querySelectorAll(".home-langs-h4w .panel")];
        const openPanel = (target) =>
            panels.forEach((p) => {
                const on = p === target;
                p.classList.toggle("is-open", on);
                p.querySelector(".tab").setAttribute("aria-expanded", String(on));
            });
        const canHover = window.matchMedia("(hover: hover) and (min-width: 900px)");
        panels.forEach((p) => {
            p.querySelector(".tab").addEventListener("click", () => openPanel(p));
            p.addEventListener("mouseenter", () => {
                if (canHover.matches) openPanel(p);
            });
        });

        // Phim giới thiệu: chỉ tải trình phát YouTube khi người xem bấm phát.
        const film = root.querySelector("[data-film]");
        film.addEventListener("click", () => {
            const frame = document.createElement("iframe");
            frame.src = `https://www.youtube-nocookie.com/embed/${site.film.id}?autoplay=1&rel=0`;
            frame.title = site.film.title;
            frame.allow = "autoplay; encrypted-media; picture-in-picture; fullscreen";
            film.replaceWith(frame);
        });

        return stopCycle;
    };

    (CN.pages = CN.pages || {}).home = {title: "", render, mount};
})();
