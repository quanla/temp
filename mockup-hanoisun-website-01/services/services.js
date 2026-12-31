// Giải pháp: trang tổng quan bốn mảng dịch vụ (#/giai-phap) và trang từng mảng (#/giai-phap/<id>).
// Nội dung chi tiết của từng mảng lấy từ bài dịch vụ gốc (data/posts.js), chia mục theo tiêu đề trong bài.
(() => {
    const HS = (window.HS = window.HS || {});
    const {html, up, pad, on} = HS.util;
    const icon = HS.icon;
    const K = HS.cards;
    const S = HS.site;

    const worksOf = (service) => HS.projects().filter((p) => p.field === service.field);
    const sectionsOf = (service) => HS.blocks.sections(HS.postById(service.post).body);

    const figures = (service) => html`
        <ul class="figures-f3t">${service.figures.map((f) => html`<li><b>${f.v}</b><span>${f.l}</span></li>`)}</ul>`;

    const reasons = () => html`
        <section class="sec reasons-f3t">
          <div class="wrap">
            ${K.head({eyebrow: "Cam kết", title: "Tại sao chọn chúng tôi?"})}
            <ul>${HS.reasons.map((r) => html`<li><span class="ic">${icon(r.icon)}</span><b>${r.t}</b><p>${r.d}</p></li>`)}</ul>
          </div>
        </section>`;

    // ---------- trang tổng quan ----------
    const overviewRow = (service, i) => {
        const topics = sectionsOf(service).filter((s) => s.title && s.blocks.length);
        const works = worksOf(service).length;
        return html`
            <article class="row">
              <a class="frame pic" href="#/giai-phap/${service.id}" tabindex="-1" aria-hidden="true">
                <img src="${up(service.img)}" alt="" loading="lazy">
                <span class="n num">${pad(i + 1)}</span>
              </a>
              <div class="text">
                <p class="name"><span class="ic">${icon(service.icon)}</span>${service.name}</p>
                <h2 class="h3">${service.title}</h2>
                <p class="sum">${service.summary}</p>
                ${figures(service)}
                <ul class="topics">${topics.slice(0, 5).map((s) => html`<li>${icon("check")}${s.title}</li>`)}</ul>
                <div class="acts">
                  <a class="btn is-night" href="#/giai-phap/${service.id}">Xem giải pháp${icon("arrow")}</a>
                  ${works > 0 && html`<a class="more" href="${HS.util.href("du-an", {"linh-vuc": service.field})}">${works} công trình đã làm${icon("arrow")}</a>`}
                </div>
              </div>
            </article>`;
    };

    HS.pages = HS.pages || {};
    HS.pages.services = {
        title: "Giải pháp",
        render: () => html`
            <div class="services-f3t">
              ${HS.shell.pageHead({
                  crumbs: [{label: "Giải pháp"}],
                  eyebrow: "Giải pháp",
                  title: "Giải pháp năng lượng mặt trời tối ưu cho doanh nghiệp",
                  lead: "Cung cấp các dịch vụ lắp đặt và bảo trì hệ thống điện mặt trời chất lượng cao, giúp bạn tiết kiệm chi phí và bảo vệ môi trường.",
                  aside: html`<a class="btn is-sun" href="#/lien-he">Nhận tư vấn miễn phí${icon("arrow")}</a>`,
              })}
              <div class="wrap rows">${HS.services.map(overviewRow)}</div>
              ${reasons()}
            </div>`,
    };

    // ---------- trang từng mảng ----------
    // Mục có tiêu đề nhưng không có nội dung là tiêu đề nhóm cho các mục đứng sau.
    const isGroup = (s) => s.title && !s.blocks.length;

    const sectionNav = (sections) => html`
        <nav class="toc" aria-label="Các mục trong trang">
          <p>Trong trang này</p>
          <ol>
            ${sections.map((s, i) => (s.title && !isGroup(s) ? html`<li><button type="button" data-goto="s${i}">${s.title}</button></li>` : ""))}
          </ol>
        </nav>`;

    const sectionBody = (sections) =>
        sections.map((s, i) => {
            if (!s.title) return s.blocks.length ? html`<section class="part is-intro">${HS.blocks.render(s.blocks)}</section>` : "";
            if (isGroup(s)) return html`<h2 class="group">${s.title}</h2>`;
            return html`
                <section class="part" data-section="s${i}">
                  <h2>${s.title}</h2>
                  ${HS.blocks.render(s.blocks)}
                </section>`;
        });

    const steps = (service) => html`
        <section class="steps">
          <div class="wrap">
            <h2 class="h3">Quy trình ${service.steps.length} bước</h2>
            <ol>${service.steps.map((s, i) => html`<li><span class="n num">${pad(i + 1)}</span><b>${s.t}</b><p>${s.d}</p></li>`)}</ol>
          </div>
        </section>`;

    const switcher = (active) => html`
        <nav class="switch" aria-label="Các giải pháp">
          ${HS.services.map(
              (s) => html`<a class="chip" href="#/giai-phap/${s.id}" ${s.id === active.id ? html`aria-current="true"` : ""}>${icon(s.icon)}${s.name}</a>`,
          )}
        </nav>`;

    HS.pages.service = {
        exists: (route) => Boolean(HS.serviceById(route.sub)),
        title: (route) => HS.serviceById(route.sub).name,
        render: (route) => {
            const service = HS.serviceById(route.sub);
            const sections = sectionsOf(service);
            const works = worksOf(service);
            const isSolar = service.field === "solar";
            return html`
            <div class="service-f3t">
              ${HS.shell.pageHead({
                  crumbs: [{href: "#/giai-phap", label: "Giải pháp"}, {label: service.name}],
                  eyebrow: service.name,
                  title: service.title,
                  lead: service.summary,
              })}
              <div class="wrap">
                ${switcher(service)}
                <div class="banner">
                  <span class="frame pic"><img src="${up(service.img)}" alt=""></span>
                  ${figures(service)}
                </div>
                <div class="split">
                  ${sectionNav(sections)}
                  <div class="content">${sectionBody(sections)}</div>
                  <aside class="cta">
                    <b>Sẵn sàng chuyển đổi sang năng lượng xanh?</b>
                    <p>Hãy liên hệ với chúng tôi ngay hôm nay để nhận tư vấn và báo giá chi tiết.</p>
                    <a class="btn is-sun is-wide" href="#/lien-he">Nhận tư vấn miễn phí${icon("arrow")}</a>
                    ${isSolar && html`<a class="btn is-glass is-wide" href="#/?muc=calc">Tính hệ cho mái nhà bạn</a>`}
                    <a class="phone" href="tel:${S.phone.tel}">${icon("phone")}<span class="num">${S.phone.display}</span></a>
                  </aside>
                </div>
              </div>

              ${service.steps && steps(service)}

              ${works.length > 0 && html`
              <section class="sec works">
                <div class="wrap">
                  ${K.head({
                      eyebrow: "Dự án",
                      title: `Công trình ${service.name.toLowerCase()} đã làm`,
                      more: {href: HS.util.href("du-an", {"linh-vuc": service.field}), label: `Tất cả ${works.length} công trình`},
                  })}
                  <div class="grid">${works.slice(0, 3).map((p) => K.post(p))}</div>
                </div>
              </section>`}

              ${reasons()}
            </div>`;
        },
        mount: (root) =>
            on(root, "click", "[data-goto]", (e, btn) => root.querySelector(`[data-section="${btn.dataset.goto}"]`).scrollIntoView({behavior: "smooth", block: "start"})),
    };
})();
