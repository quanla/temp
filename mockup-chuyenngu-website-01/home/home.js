// Trang chủ: lời chào bảy thứ tiếng, việc đang có hạn, lối vào theo người xem, bảng tin, phương châm, con số, CNNer.
(() => {
    const CN = (window.CN = window.CN || {});
    const {html, fmtDate, parseDay, today, daysBetween, postUrl} = CN.util;
    const icon = CN.icon;
    const V = CN.postViews;
    const S = CN.site;

    const CYCLE_MS = 3200;
    const RESUME_MS = 14000;

    // Vài mốc tiêu biểu rút từ "Những mốc lịch sử".
    const MILESTONES = [
        {y: 1969, t: "Các lớp phổ thông chuyên ngoại ngữ được thành lập ngày 28/6."},
        {y: 1990, t: "Thành lập trường Phổ thông Chuyên Ngoại ngữ trên cơ sở các lớp chuyên."},
        {y: 2005, t: "Khai giảng lớp chuyên Tiếng Đức và Tiếng Nhật: sáu môn chuyên."},
        {y: 2009, t: "Chính thức thành lập theo quy chế trường chuyên mới."},
        {y: 2017, t: "Tiếng Hàn Quốc trở thành môn chuyên thứ bảy."},
        {y: 2019, t: "Kỉ niệm 50 năm thành lập trường."},
    ];

    // ---------- việc đang có hạn ----------
    const deadlineState = (dl, now) => {
        const from = parseDay(dl.from);
        const until = parseDay(dl.until);
        const left = daysBetween(now, until);
        const span = Math.max(1, daysBetween(from, until));
        const progress = Math.min(100, Math.max(0, Math.round((daysBetween(from, now) / span) * 100)));
        if (now < from) return {kind: "soon", label: `Bắt đầu sau ${daysBetween(now, from)} ngày`, progress: 0};
        if (left > 0) return {kind: "open", label: `Còn ${left} ngày`, progress};
        if (left === 0) return {kind: "open", label: "Hạn cuối hôm nay", progress: 100};
        return {kind: "closed", label: "Đã hết hạn nhận đơn", progress: 100};
    };

    const deadlineTicket = (dl, now) => {
        const post = V.findPost(dl.post);
        const state = deadlineState(dl, now);
        return html`
        <section class="now" aria-label="Đang diễn ra">
          <div class="wrap">
            <a class="ticket" data-kind="${state.kind}" ${post ? V.linkAttrs(post) : html`href="#/bang-tin?cat=thongbao"`}>
              <span class="state">${icon("clock")}${state.label}</span>
              <span class="what">
                <small>${dl.tag} · từ ${fmtDate(dl.from)} đến hết ${fmtDate(dl.until)}</small>
                <b>${dl.title}</b>
                <span>${dl.note}</span>
              </span>
              <span class="btn is-navy">${dl.action}${icon("arrow")}</span>
              <span class="meter" aria-hidden="true"><i style="--p:${state.progress}%"></i></span>
            </a>
          </div>
        </section>`;
    };

    // ---------- lời chào + quỹ đạo bảy ngoại ngữ ----------
    const helloWord = (l) => html`<p class="word${l.wide ? " is-wide" : ""}" lang="${l.id}" aria-hidden="true"><span>${l.hello}</span><i>.</i></p>`;
    const helloCap = (l) => html`
        <p class="cap">
          <b>${l.vi}</b>
          <span>${l.since}</span>
          <a href="#/hoc-tap/${l.id}">Tìm hiểu${icon("arrow")}</a>
        </p>`;

    const hero = (first) => html`
        <section class="hero">
          <div class="wrap grid">
            <div class="copy">
              <p class="kicker">${S.parent} · Từ 1969</p>
              <div class="hello" data-hello>${helloWord(first)}${helloCap(first)}</div>
              <h1 class="h1">${S.name}</h1>
              <p class="lead">${S.summary}</p>
              <div class="cta">
                <a class="btn is-flame" href="#/tuyen-sinh">Tuyển sinh lớp 10${icon("arrow")}</a>
                <a class="btn is-glass" href="#/hoc-tap">Bảy ngoại ngữ chuyên</a>
              </div>
            </div>
            <div class="orbit" data-orbit>
              <svg class="rings" viewBox="0 0 400 400" aria-hidden="true">
                <circle class="r1" cx="200" cy="200" r="176"/>
                <circle class="r2" cx="200" cy="200" r="138"/>
                <circle class="r3" cx="200" cy="200" r="98"/>
                <g class="dots"><circle cx="200" cy="62" r="4"/><circle cx="319.5" cy="269" r="3"/><circle cx="80.500" cy="269" r="5"/></g>
              </svg>
              <div class="core">${CN.shell.logo("core")}</div>
              <div class="nodes" role="group" aria-label="Chọn một trong bảy ngoại ngữ chuyên">
                ${CN.languages.map(
                    (l, i) => html`<button class="node" type="button" style="--i:${i}" data-lang="${l.id}" aria-pressed="${String(i === 0)}" aria-label="${l.vi}"><span lang="${l.id}">${l.native}</span></button>`,
                )}
              </div>
            </div>
          </div>
          ${CN.shell.wing()}
        </section>`;

    // ---------- "Bạn đang tìm gì?" ----------
    const taskAttrs = (t) => {
        if (t.post) {
            const post = V.findPost(t.post);
            return post ? V.linkAttrs(post) : html`href="#/bang-tin"`;
        }
        return t.url ? html`href="${t.url}" target="_blank" rel="noopener"` : html`href="${t.href}"`;
    };
    const tasks = (aud) => html`
        <p class="who-note">${aud.who}</p>
        <div class="tiles">
          ${aud.tasks.map(
              (t) => html`
          <a class="tile" ${taskAttrs(t)}>
            <span class="glyph">${icon(t.icon)}</span>
            <b>${t.title}</b>
            <span>${t.hint}</span>
            ${icon(t.url ? "out" : "arrow", "go")}
          </a>`,
          )}
        </div>`;

    const who = (first) => html`
        <section class="sec who">
          <div class="wrap">
            <div class="sec-head">
              <div>
                <p class="eyebrow">Lối vào nhanh</p>
                <h2 class="h2">Bạn đang tìm gì hôm nay?</h2>
              </div>
              <div class="chips" role="tablist" aria-label="Bạn là ai">
                ${CN.audiences.map((a) => html`<button class="chip" type="button" role="tab" data-aud="${a.id}" aria-selected="${String(a.id === first.id)}">${a.label}</button>`)}
              </div>
            </div>
            <div class="panel" role="tabpanel" data-aud-panel>${tasks(first)}</div>
          </div>
        </section>`;

    // ---------- bảng tin ----------
    const board = () => {
        const notices = V.postsIn("thongbao").slice(0, 5);
        const stories = CN.posts.filter((p) => ["tintuc", "cnner", "hocbong"].includes(p.c) && p.i);
        const [lead, ...rest] = stories;
        return html`
        <section class="sec is-tint board">
          <div class="wrap">
            <div class="sec-head">
              <div>
                <p class="eyebrow">Bảng tin</p>
                <h2 class="h2">Thông báo và tin tức mới</h2>
              </div>
              <a class="more" href="#/bang-tin">Vào bảng tin${icon("arrow")}</a>
            </div>
            <div class="cols">
              <div class="notices card">
                <h3>${icon("flame")}Thông báo</h3>
                ${notices.map(V.row)}
                <a class="more" href="#/bang-tin?cat=thongbao">Tất cả thông báo${icon("arrow")}</a>
              </div>
              <div class="stories">
                <a class="lead-story" ${V.linkAttrs(lead)}>
                  ${V.photo(lead)}
                  <span class="body">
                    <span class="meta">${V.tag(lead)}<time datetime="${lead.d}">${fmtDate(lead.d)}</time></span>
                    <strong>${lead.t}</strong>
                    <span class="excerpt">${lead.x}</span>
                  </span>
                </a>
                ${rest.slice(0, 2).map(V.item)}
              </div>
            </div>
          </div>
        </section>`;
    };

    const motto = () => html`
        <section class="motto">
          <div class="wrap">
            <blockquote>
              <p>“Cháy lên để mà <em>tỏa sáng!</em>”</p>
              <footer>${S.motto.by}</footer>
            </blockquote>
          </div>
        </section>`;

    const stats = () => html`
        <section class="sec stats">
          <div class="wrap">
            <div class="sec-head">
              <div>
                <p class="eyebrow">CNN qua những con số</p>
                <h2 class="h2">Một trường chuyên, bảy thứ tiếng</h2>
              </div>
              <a class="more" href="#/gioi-thieu">Về trường${icon("arrow")}</a>
            </div>
            <dl class="grid">
              ${CN.stats.map((s) => html`<div><dt>${s.label}</dt><dd class="num">${s.value}</dd><p>${s.note}</p></div>`)}
            </dl>
          </div>
        </section>`;

    const faces = () => html`
        <section class="sec is-tint faces">
          <div class="wrap">
            <div class="sec-head">
              <div>
                <p class="eyebrow">Gương mặt CNNer</p>
                <h2 class="h2">Những câu chuyện làm nên tên trường</h2>
              </div>
              <div class="rail-nav">
                <button type="button" data-rail="-1" aria-label="Xem các bài trước">${icon("left")}</button>
                <button type="button" data-rail="1" aria-label="Xem các bài tiếp">${icon("right")}</button>
                <a class="more" href="#/bang-tin?cat=cnner">Tất cả${icon("arrow")}</a>
              </div>
            </div>
          </div>
          <div class="rail" data-rail-track>
            ${V.postsIn("cnner").map(
                (p) => html`
            <a class="face" ${V.linkAttrs(p)}>
              ${V.photo(p)}
              <span class="body"><time datetime="${p.d}">${fmtDate(p.d)}</time><strong>${p.t}</strong></span>
            </a>`,
            )}
          </div>
        </section>`;

    const path = () => html`
        <section class="sec path">
          <div class="wrap">
            <div class="sec-head">
              <div>
                <p class="eyebrow">Từ 1969 đến nay</p>
                <h2 class="h2">Hơn nửa thế kỷ dạy và học ngoại ngữ</h2>
              </div>
              <a class="more" href="#/lich-su">Xem toàn bộ các mốc${icon("arrow")}</a>
            </div>
            <ol class="line">
              ${MILESTONES.map((m) => html`<li><a href="#/lich-su/${m.y}"><b class="num">${m.y}</b><span>${m.t}</span></a></li>`)}
            </ol>
          </div>
        </section>`;

    const links = () => html`
        <section class="sec is-tight links">
          <div class="wrap">
            <p class="eyebrow">Đơn vị chủ quản và liên kết</p>
            <div class="list">
              ${CN.partners.map((p) => html`<a href="${p.url}" target="_blank" rel="noopener"><b>${p.short}</b><span>${p.name}</span>${icon("out")}</a>`)}
            </div>
          </div>
        </section>`;

    const render = () => html`
        <div class="home-v9c">
          ${hero(CN.languages[0])}
          ${deadlineTicket(CN.deadline, today())}
          ${who(CN.audiences[0])}
          ${board()}
          ${motto()}
          ${stats()}
          ${faces()}
          ${path()}
          ${links()}
        </div>`;

    const mount = (root) => {
        const hello = root.querySelector("[data-hello]");
        const orbit = root.querySelector("[data-orbit]");
        const panel = root.querySelector("[data-aud-panel]");
        const track = root.querySelector("[data-rail-track]");
        const calm = matchMedia("(prefers-reduced-motion: reduce)").matches;
        let index = 0;
        let timer = null;
        let resume = null;

        const setLang = (i) => {
            index = (i + CN.languages.length) % CN.languages.length;
            const l = CN.languages[index];
            hello.innerHTML = html`${helloWord(l)}${helloCap(l)}`;
            orbit.querySelectorAll(".node").forEach((n) => n.setAttribute("aria-pressed", String(n.dataset.lang === l.id)));
        };
        const stop = () => {
            clearInterval(timer);
            timer = null;
        };
        const start = () => {
            if (calm || timer) return;
            timer = setInterval(() => {
                if (!document.hidden) setLang(index + 1);
            }, CYCLE_MS);
        };

        const onClick = (e) => {
            const node = e.target.closest(".node");
            if (node) {
                stop();
                clearTimeout(resume);
                resume = setTimeout(start, RESUME_MS);
                return setLang(CN.languages.findIndex((l) => l.id === node.dataset.lang));
            }
            const tab = e.target.closest("[data-aud]");
            if (tab) {
                root.querySelectorAll("[data-aud]").forEach((b) => b.setAttribute("aria-selected", String(b === tab)));
                panel.innerHTML = tasks(CN.audiences.find((a) => a.id === tab.dataset.aud));
                return;
            }
            const arrow = e.target.closest("[data-rail]");
            if (arrow) track.scrollBy({left: Number(arrow.dataset.rail) * track.clientWidth * 0.8, behavior: "smooth"});
        };

        root.addEventListener("click", onClick);
        start();
        return () => {
            stop();
            clearTimeout(resume);
            root.removeEventListener("click", onClick);
        };
    };

    CN.pages = CN.pages || {};
    CN.pages.home = {title: "", render, mount};
})();
