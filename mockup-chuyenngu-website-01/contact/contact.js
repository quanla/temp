// Liên hệ: địa chỉ, điện thoại, email, lối đi nhanh theo việc cần làm, và các đơn vị liên quan.
(() => {
    const CN = (window.CN = window.CN || {});
    const {html} = CN.util;
    const icon = CN.icon;

    const telHref = (number) => `tel:${number.replace(/[^\d+]/g, "")}`;

    // "Bạn cần gì?": mỗi việc trỏ tới đúng nơi xử lý, thay cho một biểu mẫu liên hệ chung chung.
    const needs = () => {
        const hotline = CN.admissions.bdkt.hotline;
        return [
            {icon: "compass", title: "Hỏi về tuyển sinh lớp 10", hint: "Các mốc, thông báo và cấu trúc đề thi", href: "#/tuyen-sinh"},
            {icon: "book", title: "Đăng ký lớp bồi dưỡng kiến thức", hint: `Hotline ${hotline.join(" · ")}`, href: "#/tuyen-sinh/bdkt"},
            {icon: "desk", title: "Làm thủ tục, xin giấy tờ", hint: "Nộp và theo dõi ở cổng Hành chính một cửa", href: CN.site.oneStop},
            {icon: "file", title: "Tải biểu mẫu, đơn từ", hint: "Đơn xin nghỉ học, mượn học bạ, bảng điểm", href: "#/hoc-sinh/bieu-mau"},
            {icon: "users", title: "Tìm một thầy cô", hint: "Danh bạ theo tổ và bộ môn", href: "#/con-nguoi"},
            {icon: "search", title: "Tìm một thông báo", hint: "Lọc bảng tin theo chuyên mục, từ khóa", href: "#/bang-tin"},
        ];
    };

    const render = () => {
        const c = CN.site.contact;
        const S = CN.shell;
        return html`
        <div class="contact-u5f">
          ${S.pageHead({
              crumbs: [{label: "Liên hệ"}],
              title: "Liên hệ",
              lead: "Địa chỉ, điện thoại, email của trường và những lối đi nhanh tới đúng nơi giải quyết việc bạn cần.",
          })}
          <section class="sec reach">
            <div class="wrap layout">
              <div class="place">
                <p class="eyebrow">${CN.site.parent}</p>
                <h2 class="h2">${CN.site.name}</h2>
                <p class="addr">${icon("pin")}${c.address}</p>
                <a class="btn is-flame" href="${c.map}" target="_blank" rel="noopener">Mở trên Google Maps${icon("out")}</a>
                ${S.logo("core")}
              </div>
              <div class="ways">
                <a class="way" href="${telHref(c.tel)}">
                  <span class="glyph">${icon("phone")}</span>
                  <span><small>Điện thoại</small><b class="num">${c.tel}</b></span>
                  ${icon("arrow")}
                </a>
                <a class="way" href="mailto:${c.email}">
                  <span class="glyph">${icon("mail")}</span>
                  <span><small>Email</small><b>${c.email}</b></span>
                  ${icon("arrow")}
                </a>
                <a class="way" href="${CN.site.oneStop}" target="_blank" rel="noopener">
                  <span class="glyph">${icon("desk")}</span>
                  <span><small>Hành chính một cửa</small><b>flssfasttrack.edu.vn</b></span>
                  ${icon("out")}
                </a>
                <div class="way is-plain">
                  <span class="glyph">${icon("book")}</span>
                  <span>
                    <small>Trung tâm Bồi dưỡng kiến thức</small>
                    <b class="num">${CN.admissions.bdkt.hotline.map((h, i) => html`${i > 0 ? " · " : ""}<a href="${telHref(h)}">${h}</a>`)}</b>
                  </span>
                </div>
              </div>
            </div>
          </section>
          <section class="sec is-tint needs">
            <div class="wrap">
              <div class="sec-head">
                <div>
                  <p class="eyebrow">Bạn cần gì?</p>
                  <h2 class="h2">Đi thẳng tới nơi giải quyết</h2>
                </div>
              </div>
              <div class="grid">
                ${needs().map(
                    (n) => html`
                <a class="need" href="${n.href}" ${S.extAttrs(n.href)}>
                  <span class="glyph">${icon(n.icon)}</span>
                  <span><b>${n.title}</b><small>${n.hint}</small></span>
                  ${icon(S.isExternal(n.href) ? "out" : "arrow")}
                </a>`,
                )}
              </div>
            </div>
          </section>
          <section class="sec partners">
            <div class="wrap">
              <div class="sec-head">
                <div>
                  <p class="eyebrow">Đơn vị liên quan</p>
                  <h2 class="h2">Trường trong hệ thống Đại học Quốc gia Hà Nội</h2>
                </div>
              </div>
              <div class="grid">
                ${CN.partners.map(
                    (p) => html`
                <a class="partner" href="${p.url}" target="_blank" rel="noopener">
                  <b>${p.short}</b>
                  <span>${p.name}</span>
                  ${icon("out")}
                </a>`,
                )}
              </div>
            </div>
          </section>
        </div>`;
    };

    CN.pages = CN.pages || {};
    CN.pages.contact = {title: "Liên hệ", render};
})();
