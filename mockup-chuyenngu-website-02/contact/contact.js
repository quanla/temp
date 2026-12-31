// Trang "Liên hệ": địa chỉ, điện thoại, email, chỉ đường và các cổng liên quan.
(() => {
    const CN = (window.CN = window.CN || {});
    const {html} = CN.util;
    const icon = CN.icon;
    const site = CN.site;
    const c = site.contact;

    const render = () => html`
        ${CN.pageHead({
            crumbs: [{label: "Liên hệ"}],
            title: html`Ghé thăm <em>CNN.</em>`,
            lead: "Địa chỉ, điện thoại, email của trường và các cổng thủ tục dành cho học sinh, phụ huynh.",
        })}
        <div class="contact-page-p7d wrap">
            <section class="ways">
                <a class="way is-map" href="${c.map}" target="_blank" rel="noopener" data-reveal>
                    ${CN.ribbons("head")}
                    <span class="kicker">${icon("pin")}Địa chỉ</span>
                    <b class="t-lg">${c.address}</b>
                    <span class="go">Chỉ đường trên Google Maps${icon("out")}</span>
                </a>
                <a class="way" href="tel:${c.tel.replace(/\s/g, "")}" data-reveal>
                    <span class="kicker">${icon("phone")}Điện thoại</span>
                    <b class="t-md">${c.tel}</b>
                    <span class="go">Gọi cho trường${icon("arrow")}</span>
                </a>
                <a class="way" href="mailto:${c.email}" data-reveal>
                    <span class="kicker">${icon("mail")}Email</span>
                    <b class="t-md">${c.email}</b>
                    <span class="go">Viết thư${icon("arrow")}</span>
                </a>
            </section>

            <section class="desk" data-reveal>
                <div class="copy">
                    <p class="eyebrow"><b>01</b>Thủ tục hành chính</p>
                    <h2 class="t-lg">Việc cần giấy tờ? Đi cửa này.</h2>
                    <p>Cổng Hành chính một cửa nhận và theo dõi thủ tục trực tuyến. Các mẫu đơn thường dùng có sẵn ở Góc học sinh.</p>
                </div>
                <div class="acts">
                    <a class="btn is-orange" href="${site.oneStop}" target="_blank" rel="noopener">Hành chính một cửa${icon("out")}</a>
                    <a class="btn is-glass" href="#/hoc-sinh/bieu-mau">Văn bản, biểu mẫu${icon("arrow")}</a>
                </div>
            </section>

            <section class="links">
                <div class="sec-head">
                    <p class="eyebrow"><b>02</b>Liên kết</p>
                    <h2 class="t-lg">Các đơn vị liên quan.</h2>
                </div>
                <ul>
                    ${CN.partners.map(
                        (p) => html`
                            <li data-reveal>
                                <a href="${p.url}" target="_blank" rel="noopener">
                                    <b>${p.short}</b>
                                    <span>${p.name}</span>
                                    ${icon("out")}
                                </a>
                            </li>
                        `,
                    )}
                </ul>
            </section>
        </div>
    `;

    (CN.pages = CN.pages || {}).contact = {title: "Liên hệ", render};
})();
