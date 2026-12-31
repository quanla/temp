// Học tập: bảy ngoại ngữ chuyên (mỗi thứ tiếng một địa chỉ riêng), ngoại ngữ 2, chương trình, học bổng và du học.
(() => {
    const CN = (window.CN = window.CN || {});
    const {html} = CN.util;
    const icon = CN.icon;

    const SECTIONS = [
        {id: "ngoai-ngu", label: "Bảy ngoại ngữ chuyên"},
        {id: "ngoai-ngu-2", label: "Ngoại ngữ 2"},
        {id: "chuong-trinh", label: "Chương trình học"},
        {id: "hoc-bong", label: "Học bổng, du học"},
    ].map((s) => ({...s, href: `#/hoc-tap/${s.id}`}));

    const langOf = (id) => CN.languages.find((l) => l.id === id);
    // Mục con trên địa chỉ có thể là một thứ tiếng (#/hoc-tap/ja) hoặc một phần của trang (#/hoc-tap/chuong-trinh).
    const readSub = (sub) => (langOf(sub) ? {lang: sub, section: "ngoai-ngu"} : {lang: "", section: sub});

    const teachersOf = (lang) => {
        const dept = CN.departments.find((d) => d.subjects.some((s) => s.name === lang.subject));
        const subject = dept && dept.subjects.find((s) => s.name === lang.subject);
        return subject ? subject.people : [];
    };
    const relatedPosts = (lang) => CN.posts.filter((p) => lang.related.test(p.t)).slice(0, 3);

    const langTab = (l, active) => html`
        <a class="tab${l.id === active ? " is-on" : ""}" href="#/hoc-tap/${l.id}" data-lang="${l.id}"${l.id === active ? html` aria-current="true"` : ""}>
          <b lang="${l.id}">${l.native}</b>
          <span>${l.vi}</span>
        </a>`;

    const langPanel = (l) => {
        const teachers = teachersOf(l);
        const posts = relatedPosts(l);
        const index = CN.languages.indexOf(l);
        return html`
        <article class="panel" data-lang-panel="${l.id}">
          <header>
            <span class="hello${l.wide ? " is-wide" : ""}" lang="${l.id}" aria-hidden="true">${l.hello}</span>
            <p class="no num">0${index + 1} / 0${CN.languages.length}</p>
            <h3 class="h2">${l.vi}</h3>
            <p class="since">${icon("clock")}${l.since}</p>
          </header>
          <ul class="facts">${l.facts.map((f) => html`<li>${icon("spark")}<span>${f}</span></li>`)}</ul>
          <div class="cols">
            <div class="who">
              <h4>Thầy cô bộ môn<span class="num">${teachers.length}</span></h4>
              <ul>${teachers.slice(0, 6).map((p) => html`<li>${p.d && html`<i>${p.d}</i>`}${p.n}</li>`)}</ul>
              <a class="more" href="#/con-nguoi?q=${encodeURIComponent(l.subject)}">${teachers.length > 6 ? `Xem cả ${teachers.length} thầy cô` : "Xem trong danh bạ"}${icon("arrow")}</a>
            </div>
            <div class="reads">
              <h4>Bài viết liên quan</h4>
              ${posts.length > 0 ? posts.map(CN.postViews.row) : html`<p class="none">Chưa có bài viết nào gần đây nhắc tới ${l.vi}.</p>`}
            </div>
          </div>
        </article>`;
    };

    const explorer = (active) => html`
        <section class="sec langs" data-section="ngoai-ngu">
          <div class="wrap">
            <div class="sec-head">
              <div>
                <p class="eyebrow">Ngoại ngữ chuyên</p>
                <h2 class="h2">Chọn một thứ tiếng để xem kỹ hơn</h2>
                <p>Anh, Nga, Pháp, Trung, Đức, Nhật, Hàn Quốc: mỗi học sinh theo một ngoại ngữ chuyên trong suốt ba năm học.</p>
              </div>
              <a class="more" href="#/tuyen-sinh">Thi vào lớp 10${icon("arrow")}</a>
            </div>
            <div class="explorer">
              <nav class="tabs" aria-label="Ngoại ngữ chuyên" data-tabs>${CN.languages.map((l) => langTab(l, active))}</nav>
              <div data-panel>${langPanel(langOf(active))}</div>
            </div>
          </div>
        </section>`;

    const second = () => html`
        <section class="sec is-tint second" data-section="ngoai-ngu-2">
          <div class="wrap">
            <div class="box">
              <div>
                <p class="eyebrow">Ngoại ngữ 2</p>
                <h2 class="h2">Thêm một thứ tiếng theo nguyện vọng</h2>
                <p>${CN.secondLanguages.note}</p>
              </div>
              <ul>
                ${CN.secondLanguages.items.map((it) => html`<li${it.note ? html` class="is-new"` : ""}><b>${it.name}</b>${it.note && html`<small>${it.note}</small>`}</li>`)}
              </ul>
            </div>
          </div>
        </section>`;

    const program = () => {
        const p = CN.program;
        return html`
        <section class="sec program" data-section="chuong-trinh">
          <div class="wrap">
            <div class="sec-head">
              <div>
                <p class="eyebrow">Chương trình học</p>
                <h2 class="h2">Chương trình của Bộ, bồi thêm từng lớp qua mỗi năm học</h2>
                <p>${p.intro[1]}</p>
              </div>
              <a class="more" href="#/gioi-thieu/su-menh">Khung phẩm chất và năng lực${icon("arrow")}</a>
            </div>
            <ol class="layers">
              ${p.layers.map(
                  (l, i) => html`
              <li style="--i:${i}">
                <span class="year num">${l.year}</span>
                <h3 class="h3">${l.title}</h3>
                <p>${l.text}</p>
              </li>`,
              )}
            </ol>
            <div class="field-trip">
              <span class="glyph">${icon("compass")}</span>
              <div>
                <h3 class="h3">${p.field.title}</h3>
                <p>${p.field.text}</p>
              </div>
              <ul class="chips">${p.field.subjects.map((s) => html`<li class="chip is-static">${s}</li>`)}</ul>
            </div>
          </div>
        </section>`;
    };

    const abroad = () => {
        const V = CN.postViews;
        const [lead, ...rest] = V.postsIn("hocbong");
        const trips = V.postsIn("tintuc").slice(0, 3);
        return html`
        <section class="sec is-tint abroad" data-section="hoc-bong">
          <div class="wrap">
            <div class="sec-head">
              <div>
                <p class="eyebrow">Học bổng, du học, giao lưu</p>
                <h2 class="h2">Ngoại ngữ là nhịp cầu ra thế giới</h2>
              </div>
              <a class="more" href="#/bang-tin?cat=hocbong">Tất cả bài về học bổng, du học${icon("arrow")}</a>
            </div>
            <div class="grid">
              <div class="lead">${V.card(lead)}</div>
              <div class="list">${rest.slice(0, 4).map(V.item)}</div>
            </div>
            <h3 class="h3 sub">Những chuyến giao lưu gần đây</h3>
            <div class="trips">${trips.map(V.card)}</div>
          </div>
        </section>`;
    };

    const render = (route) => {
        const sub = readSub(route.sub);
        return html`
        <div class="study-n6e">
          ${CN.shell.pageHead({
              crumbs: [{label: "Học tập"}],
              title: "Giỏi ngoại ngữ, vững các môn văn hóa",
              lead: CN.program.intro[0],
          })}
          ${CN.shell.subnav(SECTIONS, sub.section || "ngoai-ngu")}
          ${explorer(sub.lang || CN.languages[0].id)}
          ${second()}
          ${program()}
          ${abroad()}
        </div>`;
    };

    // Trên màn hình hẹp các tab nằm trên một hàng cuộn ngang: đưa tab đang chọn vào giữa hàng.
    const centerActiveTab = (tabs) => {
        const tab = tabs.querySelector(".tab.is-on");
        if (!tab) return;
        const box = tabs.getBoundingClientRect();
        const r = tab.getBoundingClientRect();
        tabs.scrollLeft += r.left - box.left - (box.width - r.width) / 2;
    };

    const showLang = (root, id) => {
        const tabs = root.querySelector("[data-tabs]");
        tabs.innerHTML = html`${CN.languages.map((l) => langTab(l, id))}`;
        root.querySelector("[data-panel]").innerHTML = langPanel(langOf(id));
        centerActiveTab(tabs);
    };

    const inView = (el) => {
        const r = el.getBoundingClientRect();
        return r.top > -40 && r.top < window.innerHeight * 0.5;
    };

    const goTo = (root, route, behavior) => {
        const sub = readSub(route.sub);
        CN.shell.setSubnav(root, sub.section || "ngoai-ngu");
        if (sub.lang) {
            showLang(root, sub.lang);
            // Đang đứng ở khối ngoại ngữ thì chỉ đổi nội dung, không kéo trang.
            const box = root.querySelector('[data-section="ngoai-ngu"] .explorer');
            if (!inView(box)) CN.scrollToSection(root, "ngoai-ngu", behavior);
        } else if (sub.section) CN.scrollToSection(root, sub.section, behavior);
        else window.scrollTo({top: 0, behavior});
    };

    CN.pages = CN.pages || {};
    CN.pages.study = {
        title: "Học tập",
        render,
        mount: (root, route) => {
            const sub = readSub(route.sub);
            centerActiveTab(root.querySelector("[data-tabs]"));
            if (sub.section) CN.scrollToSection(root, sub.section, "instant");
        },
        update: (root, route) => goTo(root, route, "smooth"),
    };
})();
