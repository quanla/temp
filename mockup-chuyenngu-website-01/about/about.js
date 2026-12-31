// Giới thiệu: tổng quan, sứ mệnh và giá trị, chiến lược đến 2030, thành tích, hồ sơ công khai.
(() => {
    const CN = (window.CN = window.CN || {});
    const {html, upload, fileKind} = CN.util;
    const icon = CN.icon;

    const SECTIONS = [
        {id: "tong-quan", label: "Tổng quan"},
        {id: "su-menh", label: "Sứ mệnh, tầm nhìn"},
        {id: "chien-luoc", label: "Chiến lược đến 2030"},
        {id: "thanh-tich", label: "Thành tích"},
        {id: "cong-khai", label: "Hồ sơ công khai"},
    ].map((s) => ({...s, href: `#/gioi-thieu/${s.id}`}));

    const TARGET_YEARS = [2025, 2030, 2045];

    const overview = () => html`
        <section class="sec overview" data-section="tong-quan">
          <div class="wrap">
            <div class="facts">
              ${CN.about.overview.map(
                  (o, i) => html`
              <article>
                <span class="no num">0${i + 1}</span>
                <h2 class="h3">${o.head}</h2>
                <p>${o.text}</p>
              </article>`,
              )}
            </div>
            <div class="govern">
              <p class="eyebrow">Một trường, hai cơ quan quản lý</p>
              <div class="pair">
                ${CN.about.governance.map((g) => html`<div><b>${g.who}</b><span>${g.what}</span></div>`)}
              </div>
            </div>
          </div>
        </section>`;

    const mission = () => {
        const st = CN.strategy;
        return html`
        <section class="sec is-tint mission" data-section="su-menh">
          <div class="wrap">
            <div class="duo">
              <article class="card">
                <p class="eyebrow">Sứ mệnh</p>
                <p class="say">${st.mission}</p>
              </article>
              <article class="card is-navy">
                <p class="eyebrow">Tầm nhìn</p>
                <p class="say">${st.vision}</p>
              </article>
            </div>
            <div class="values">
              <div class="sec-head">
                <div>
                  <p class="eyebrow">Giá trị cốt lõi</p>
                  <h2 class="h2">7 phẩm chất chủ yếu, 10 năng lực cốt lõi</h2>
                </div>
              </div>
              <ol class="virtues">${st.virtues.map((v, i) => html`<li><i class="num">${i + 1}</i>${v}</li>`)}</ol>
              <div class="skills">
                ${st.competencies.map(
                    (g) => html`
                <div>
                  <h3>${g.group}<span class="num">${g.items.length}</span></h3>
                  <ul>${g.items.map((it) => html`<li>${icon("check")}${it}</li>`)}</ul>
                </div>`,
                )}
              </div>
              <p class="foot">
                Các phẩm chất và năng lực này được quy định trong Khung phẩm chất và năng lực học sinh Trường THPT Chuyên Ngoại ngữ.
                <a class="more" href="${upload(CN.documents[0].items[0].file)}" target="_blank" rel="noopener">Chân dung học sinh CNN (PDF)${icon("out")}</a>
              </p>
            </div>
          </div>
        </section>`;
    };

    const targetRow = (t) => html`
        <div class="row">
          <div class="area">
            <span class="glyph">${icon(t.icon)}</span>
            <div><b>${t.area}</b>${t.extra && html`<p>${t.extra}</p>`}</div>
          </div>
          ${TARGET_YEARS.map((y) => {
              const mark = t.marks.find((m) => m.year === y);
              return html`<div class="cell${mark ? "" : " is-empty"}" data-year="${y}">${mark ? mark.text : ""}</div>`;
          })}
        </div>`;

    const strategy = () => {
        const st = CN.strategy;
        return html`
        <section class="sec strategy" data-section="chien-luoc">
          <div class="wrap">
            <div class="sec-head">
              <div>
                <p class="eyebrow">Chiến lược phát triển</p>
                <h2 class="h2">${st.title}</h2>
                <p>${st.basis}</p>
              </div>
              <a class="more" href="${CN.site.origin}gioi-thieu/chien-luc-phat-trien/" target="_blank" rel="noopener">Đọc toàn văn${icon("out")}</a>
            </div>

            <div class="targets">
              <div class="row is-head">
                <div class="area">Mục tiêu cụ thể</div>
                <div class="cell">Đến 2025</div>
                <div class="cell">Đến 2030</div>
                <div class="cell">Tầm nhìn 2045</div>
              </div>
              ${st.targets.map(targetRow)}
            </div>

            <h3 class="h3 sub">Đánh giá thực trạng</h3>
            <div class="swot">
              ${st.swot.map(
                  (q) => html`
              <article data-kind="${q.id}">
                <h4>${q.name}</h4>
                <ul>${q.items.map((it) => html`<li>${it}</li>`)}</ul>
              </article>`,
              )}
            </div>

            <h3 class="h3 sub">Sáu nhóm giải pháp</h3>
            <div class="solutions">
              ${st.solutions.map(
                  (s, i) => html`
              <details${i === 0 ? html` open` : ""}>
                <summary><i class="num">${i + 1}</i><span>${s.name}</span>${icon("down")}</summary>
                <ul>${s.items.map((it) => html`<li>${it}</li>`)}</ul>
              </details>`,
              )}
            </div>
          </div>
        </section>`;
    };

    const feats = () => {
        const a = CN.achievements;
        return html`
        <section class="sec is-tint feats" data-section="thanh-tich">
          <div class="wrap">
            <div class="top">
              <div>
                <p class="eyebrow">Thành tích đã đạt được</p>
                <h2 class="h2">Hơn nửa thế kỷ, ba thế hệ ghi dấu</h2>
              </div>
              <span class="photo" data-mark="CNN"><img src="${upload(a.photo)}" alt="Nhà trường đón nhận bằng khen" loading="lazy" decoding="async"></span>
            </div>
            <div class="groups">
              ${a.groups.map(
                  (g) => html`
              <article class="card" data-group="${g.id}">
                <h3 class="h3">${g.name}</h3>
                ${g.asOf && html`<p class="as-of">${g.asOf}</p>`}
                <ul class="medals">${g.items.map((it) => html`<li><b class="num">${it.n}</b><span>${it.t}</span></li>`)}</ul>
                ${g.more && html`<ul class="more-list">${g.more.map((m) => html`<li>${m}</li>`)}</ul>`}
              </article>`,
              )}
            </div>
          </div>
        </section>`;
    };

    const disclosure = () => html`
        <section class="sec public" data-section="cong-khai">
          <div class="wrap">
            <div class="sec-head">
              <div>
                <p class="eyebrow">Hồ sơ công khai</p>
                <h2 class="h2">Cơ cấu tổ chức và các báo cáo</h2>
              </div>
              <a class="more" href="#/con-nguoi">Ban Giám hiệu và thầy cô${icon("arrow")}</a>
            </div>
            <div class="cols">
              <a class="chart photo" data-mark="Sơ đồ tổ chức" href="${upload(CN.disclosure.chart)}" target="_blank" rel="noopener">
                <img src="${upload(CN.disclosure.chart)}" alt="Sơ đồ cơ cấu tổ chức Trường THPT Chuyên Ngoại ngữ" loading="lazy" decoding="async">
              </a>
              <div class="files">
                ${CN.disclosure.items.map(
                    (d) => html`
                <a class="file" href="${upload(d.file)}" target="_blank" rel="noopener">
                  <span class="kind">${fileKind(d.file)}</span><b>${d.name}</b>${icon("download")}
                </a>`,
                )}
                <div class="years">
                  <b>Thông báo tuyển sinh các năm</b>
                  <div class="chips">
                    ${CN.admissions.notices.map((n) => html`<a class="chip" href="${CN.site.origin}${n.slug}/" target="_blank" rel="noopener">${n.year}${icon("out")}</a>`)}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>`;

    const render = (route) => html`
        <div class="about-h4n">
          ${CN.shell.pageHead({crumbs: [{label: "Giới thiệu"}], title: "Một trường chuyên ngoại ngữ, từ năm 1969", lead: CN.site.summary})}
          ${CN.shell.subnav(SECTIONS, route.sub || "tong-quan")}
          ${overview()}
          ${mission()}
          ${strategy()}
          ${feats()}
          ${disclosure()}
        </div>`;

    const goTo = (root, route, behavior) => {
        CN.shell.setSubnav(root, route.sub || "tong-quan");
        if (route.sub) CN.scrollToSection(root, route.sub, behavior);
        else window.scrollTo({top: 0, behavior});
    };

    CN.pages = CN.pages || {};
    CN.pages.about = {
        title: "Giới thiệu",
        render,
        mount: (root, route) => {
            if (route.sub) goTo(root, route, "instant");
        },
        update: (root, route) => goTo(root, route, "smooth"),
    };
})();
