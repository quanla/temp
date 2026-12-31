// Tuyển sinh: hai hệ trên cùng một trang (lớp 10 THPT và lớp bồi dưỡng kiến thức), chuyển qua lại bằng tab.
(() => {
    const CN = (window.CN = window.CN || {});
    const {html, parseDay, today, fmtDate, dayParts} = CN.util;
    const icon = CN.icon;

    const TABS = [
        {id: "lop-10", label: "Lớp 10 THPT", href: "#/tuyen-sinh"},
        {id: "bdkt", label: "Lớp bồi dưỡng kiến thức", href: "#/tuyen-sinh/bdkt"},
    ];
    const tabOf = (route) => (route.sub === "bdkt" ? "bdkt" : "lop-10");

    // Mốc đã qua hay chưa, so với hôm nay.
    const stepState = (step, now) => (parseDay(step.d) <= now ? "done" : "next");

    const step = (s, now) => {
        const V = CN.postViews;
        const post = V.findPost({c: "tsthpt", d: s.d});
        const d = dayParts(s.d);
        return html`
        <li data-state="${stepState(s, now)}">
          <time class="date" datetime="${s.d}"><b class="num">${d.day}</b><i>${d.month}</i></time>
          <div class="body">
            <h3 class="h3">${s.label}</h3>
            <p>${s.note}</p>
            ${post && html`<a class="more" ${V.linkAttrs(post)}>Xem thông báo${icon("arrow")}</a>`}
          </div>
        </li>`;
    };

    const grade10 = (now) => {
        const A = CN.admissions;
        const V = CN.postViews;
        const stories = V.postsIn("tsthpt").filter((p) => p.d < `${A.season}-01-01`);
        const done = A.steps.filter((s) => stepState(s, now) === "done").length;
        return html`
        <div class="pane" data-pane="lop-10">
          <section class="sec journey">
            <div class="wrap layout">
              <div class="main">
                <p class="eyebrow">Mùa tuyển sinh ${A.season}</p>
                <h2 class="h2">Bảy mốc từ cấu trúc đề thi đến kết quả phúc khảo</h2>
                <p class="progress">
                  <span class="meter" style="--p:${done / A.steps.length}"></span>
                  <span><b class="num">${done}/${A.steps.length}</b> mốc đã diễn ra · cập nhật ${fmtDate(A.steps[A.steps.length - 1].d)}</span>
                </p>
                <ol class="steps">
                  ${A.steps.map((s) => step(s, now))}
                  <li data-state="wait">
                    <span class="date"><b class="num">${A.season + 1}</b></span>
                    <div class="body">
                      <h3 class="h3">Mùa tuyển sinh ${A.season + 1}</h3>
                      <p>Thông báo của mùa tuyển sinh mới sẽ xuất hiện ở đây, theo đúng trình tự các mốc phía trên.</p>
                    </div>
                  </li>
                </ol>
              </div>
              <aside class="side">
                <div class="card facts">
                  <h3>Quy mô</h3>
                  <p>${A.scale}</p>
                  <dl>${A.facts.map((f) => html`<div><dd class="num">${f.n}</dd><dt>${f.t}</dt></div>`)}</dl>
                </div>
                <div class="card">
                  <h3>Ngoại ngữ chuyên</h3>
                  <div class="chips">
                    ${CN.languages.map((l) => html`<a class="chip" href="#/hoc-tap/${l.id}">${l.vi.replace("Tiếng ", "")}</a>`)}
                  </div>
                </div>
                <div class="card">
                  <h3>Thông báo tuyển sinh các năm</h3>
                  <ul class="years">
                    ${A.notices.map(
                        (n) => html`<li><a href="${CN.site.origin}${n.slug}/" target="_blank" rel="noopener"><b class="num">${n.year}</b><span>Thông báo tuyển sinh lớp 10</span>${icon("out")}</a></li>`,
                    )}
                  </ul>
                </div>
                <a class="card prep" href="#/tuyen-sinh/bdkt">
                  <span class="glyph">${icon("book")}</span>
                  <span><b>Cần ôn luyện trước kỳ thi?</b><small>Xem các lớp bồi dưỡng kiến thức của trường</small></span>
                  ${icon("arrow")}
                </a>
              </aside>
            </div>
          </section>
          <section class="sec is-tint stories">
            <div class="wrap">
              <div class="sec-head">
                <div>
                  <p class="eyebrow">Vì sao chọn CNN</p>
                  <h2 class="h2">Thủ khoa, á khoa các tỉnh đã chọn CNN</h2>
                </div>
                <a class="more" href="#/bang-tin?cat=tsthpt">Tất cả tin tuyển sinh${icon("arrow")}</a>
              </div>
              <div class="grid">${stories.slice(0, 3).map(V.card)}</div>
            </div>
          </section>
        </div>`;
    };

    const prep = () => {
        const B = CN.admissions.bdkt;
        const V = CN.postViews;
        const posts = V.postsIn("bdkt");
        return html`
        <div class="pane" data-pane="bdkt">
          <section class="sec tracks">
            <div class="wrap">
              <div class="top">
                <div>
                  <p class="eyebrow">Trung tâm Bồi dưỡng kiến thức</p>
                  <h2 class="h2">Ba nhóm lớp, mở quanh năm</h2>
                  <p>${B.intro}</p>
                </div>
                <div class="hotline">
                  <span>Hotline tư vấn</span>
                  ${B.hotline.map((h) => html`<a class="num" href="tel:${h.replace(/\D/g, "")}">${icon("phone")}${h}</a>`)}
                </div>
              </div>
              <div class="grid">
                ${B.tracks.map(
                    (t, i) => html`
                <article class="card">
                  <span class="no num">0${i + 1}</span>
                  <h3 class="h3">${t.name}</h3>
                  <p class="who">${icon("users")}${t.who}</p>
                  <p class="text">${t.text}</p>
                  <ul class="chips">${t.chips.map((c) => html`<li class="chip is-static">${c}</li>`)}</ul>
                </article>`,
                )}
              </div>
            </div>
          </section>
          <section class="sec is-tint openings">
            <div class="wrap">
              <div class="sec-head">
                <div>
                  <p class="eyebrow">Thông báo khai giảng</p>
                  <h2 class="h2">Các lớp vừa mở và những đợt trước</h2>
                </div>
                <a class="more" href="#/bang-tin?cat=bdkt">Tất cả thông báo khai giảng${icon("arrow")}</a>
              </div>
              <div class="grid">
                <div class="latest">${posts.slice(0, 2).map(V.card)}</div>
                <div class="list">${posts.slice(2, 8).map(V.row)}</div>
              </div>
            </div>
          </section>
        </div>`;
    };

    const showTab = (root, tab) => {
        root.querySelectorAll("[data-pane]").forEach((p) => (p.hidden = p.dataset.pane !== tab));
        CN.shell.setSubnav(root, tab);
    };

    const render = (route) => html`
        <div class="admit-w3k">
          ${CN.shell.pageHead({
              crumbs: [{label: "Tuyển sinh"}],
              title: "Đường vào Chuyên Ngoại ngữ",
              lead: "Mọi mốc, mọi thông báo của kỳ thi vào lớp 10 nằm trên một dòng thời gian. Các lớp ôn luyện của Trung tâm Bồi dưỡng kiến thức ở ngay tab bên cạnh.",
          })}
          ${CN.shell.subnav(TABS, tabOf(route), "Chọn hệ tuyển sinh")}
          ${grade10(today())}
          ${prep()}
        </div>`;

    CN.pages = CN.pages || {};
    CN.pages.admissions = {
        title: "Tuyển sinh",
        render,
        mount: (root, route) => showTab(root, tabOf(route)),
        update: (root, route) => {
            showTab(root, tabOf(route));
            window.scrollTo({top: 0, behavior: "smooth"});
        },
    };
})();
