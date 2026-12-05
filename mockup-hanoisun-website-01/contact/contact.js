// Trang Liên hệ: thông tin trụ sở, bản đồ và biểu mẫu gửi yêu cầu.
// Biểu mẫu tự kèm danh sách báo giá đang có và kết quả tính thử (đọc từ đường dẫn #/lien-he?hoa-don=...&kwp=...&tam=...&luu-tru=1).
// Đây là mockup: bấm gửi không gửi đi đâu cả, chỉ soạn sẵn nội dung để người dùng tự gửi qua email.
(() => {
    const HS = (window.HS = window.HS || {});
    const {html, on, num, money} = HS.util;
    const icon = HS.icon;
    const S = HS.site;

    const TOPICS = [...HS.services.map((s) => s.name), "Mua thiết bị"];
    const EQUIPMENT = TOPICS[TOPICS.length - 1];

    // ---------- kết quả tính thử mang sang từ máy tính ----------
    const calcOf = (query) => {
        const bill = Number(query["hoa-don"]);
        const kwp = Number(query.kwp);
        const panels = Number(query.tam);
        if (![bill, kwp, panels].every((v) => Number.isFinite(v) && v > 0)) return null;
        return {bill, kwp, panels, store: query["luu-tru"] === "1"};
    };
    const calcLine = (c) => `Hóa đơn điện khoảng ${money(c.bill)} mỗi tháng. Hệ gợi ý ${num(c.kwp, 2)} kWp, ${c.panels} tấm pin, ${c.store ? "có" : "không"} pin lưu trữ.`;

    const quoteLine = ({product, qty}) => `${qty} × ${product.name}`;

    // ---------- nội dung sẽ gửi ----------
    const compose = (form, calc, lines) =>
        [
            `Họ tên: ${form.name}`,
            `Email: ${form.email}`,
            form.phone && `Điện thoại: ${form.phone}`,
            form.topic && `Quan tâm: ${form.topic}`,
            form.message && `\n${form.message}`,
            calc && `\nKết quả tính thử trên trang:\n${calcLine(calc)}`,
            lines.length > 0 && `\nDanh sách cần báo giá:\n${lines.map((l) => `- ${quoteLine(l)}`).join("\n")}`,
        ]
            .filter(Boolean)
            .join("\n");

    const mailto = (form, body) => `mailto:${S.email}?subject=${encodeURIComponent(`Yêu cầu tư vấn từ ${form.name}`)}&body=${encodeURIComponent(body)}`;

    // ---------- các phần hiển thị ----------
    const quoteBox = (lines) =>
        lines.length
            ? html`
            <div class="attach-k2s">
              <p><b>${icon("list")}Danh sách báo giá kèm theo</b><button type="button" data-open-quote>Sửa danh sách</button></p>
              <ul>${lines.map((l) => html`<li><span class="num">${l.qty} ×</span>${l.product.name}</li>`)}</ul>
            </div>`
            : "";

    const calcBox = (calc) => html`
        <div class="attach-k2s">
          <p><b>${icon("sun")}Kết quả tính thử kèm theo</b><a href="#/lien-he">Bỏ</a></p>
          <ul><li>${calcLine(calc)}</li></ul>
        </div>`;

    const info = () => html`
        <aside class="info">
          <ul class="cards">
            <li>
              <span class="ic">${icon("pin")}</span>
              <div><small>Địa chỉ trụ sở chính</small><b>${S.address}</b>
                <a href="https://www.google.com/maps/dir/?api=1&destination=${S.map.lat},${S.map.lng}" target="_blank" rel="noopener">Chỉ đường${icon("out")}</a>
              </div>
            </li>
            <li>
              <span class="ic">${icon("phone")}</span>
              <div><small>Điện thoại</small><a class="big num" href="tel:${S.phone.tel}">${S.phone.display}</a></div>
            </li>
            <li>
              <span class="ic">${icon("mail")}</span>
              <div><small>Email</small><a class="big" href="mailto:${S.email}">${S.email}</a></div>
            </li>
            <li>
              <span class="ic">${icon("facebook")}</span>
              <div><small>Facebook</small><a class="big" href="${S.facebook}" target="_blank" rel="noopener">facebook.com/cthhanoi</a></div>
            </li>
          </ul>
          <div class="map">
            <iframe src="https://maps.google.com/maps?q=${S.map.lat},${S.map.lng}&z=16&output=embed" title="Bản đồ tới trụ sở ${S.short}" loading="lazy" referrerpolicy="no-referrer"></iframe>
          </div>
        </aside>`;

    HS.pages = HS.pages || {};
    HS.pages.contact = {
        title: "Liên hệ",
        footCta: false,
        render: (route) => {
            const calc = calcOf(route.query);
            const topic = calc ? TOPICS[0] : route.query["bao-gia"] ? EQUIPMENT : "";
            return html`
            <div class="contact-k2s">
              ${HS.shell.pageHead({
                  crumbs: [{label: "Liên hệ"}],
                  eyebrow: "Liên hệ",
                  title: "Sẵn sàng chuyển đổi sang năng lượng xanh?",
                  lead: "Hãy liên hệ với chúng tôi ngay hôm nay để nhận tư vấn và báo giá chi tiết.",
              })}
              <div class="wrap">
                <div class="grid">
                  <section class="card">
                    <form novalidate data-form>
                      <h2 class="h3">Gửi yêu cầu cho CTH</h2>
                      <div class="pair">
                        <label class="field-k2s"><span>Họ và tên <i>*</i></span><input name="name" type="text" autocomplete="name" required></label>
                        <label class="field-k2s"><span>Điện thoại</span><input name="phone" type="tel" autocomplete="tel" inputmode="tel"></label>
                      </div>
                      <label class="field-k2s"><span>Email <i>*</i></span><input name="email" type="email" autocomplete="email" required></label>
                      <fieldset class="topics">
                        <legend>Bạn quan tâm tới</legend>
                        <div>
                          ${TOPICS.map(
                              (t) => html`<label><input type="radio" name="topic" value="${t}" ${t === topic ? "checked" : ""}><span class="chip">${t}</span></label>`,
                          )}
                        </div>
                      </fieldset>
                      <label class="field-k2s"><span>Nội dung tin nhắn</span><textarea name="message" rows="5" placeholder="Địa điểm, loại mái, tiền điện hàng tháng, thời gian mong muốn..."></textarea></label>
                      ${calc && calcBox(calc)}
                      <div data-quote-box>${quoteBox(HS.quote.lines())}</div>
                      <p class="error" role="alert" data-error hidden>Vui lòng điền họ tên và một địa chỉ email hợp lệ.</p>
                      <button class="btn is-sun is-wide" type="submit">Gửi yêu cầu${icon("arrow")}</button>
                      <p class="fine">Bản mockup: biểu mẫu chưa nối với máy chủ nào, bấm gửi sẽ không gửi dữ liệu đi đâu cả.</p>
                    </form>

                    <div class="done" data-done hidden tabindex="-1">
                      <span class="sun" aria-hidden="true"></span>
                      <h2 class="h3">Nội dung đã soạn xong, nhưng chưa được gửi</h2>
                      <p>Đây là bản mockup nên biểu mẫu không gửi được. Bạn có thể mở email soạn sẵn tới ${S.email}, hoặc sao chép nội dung dưới đây.</p>
                      <pre data-message></pre>
                      <div class="acts">
                        <a class="btn is-sun" href="mailto:${S.email}" data-mailto>${icon("mail")}Mở email soạn sẵn</a>
                        <button class="btn is-line" type="button" data-copy>Sao chép nội dung</button>
                        <button class="btn is-line" type="button" data-again>Soạn lại</button>
                      </div>
                    </div>
                  </section>
                  ${info()}
                </div>
              </div>
            </div>`;
        },
        mount: (root, route) => {
            const calc = calcOf(route.query);
            const form = root.querySelector("[data-form]");
            const done = root.querySelector("[data-done]");
            const error = root.querySelector("[data-error]");
            const message = root.querySelector("[data-message]");
            const copy = root.querySelector("[data-copy]");

            const showDone = (sent) => {
                form.hidden = sent;
                done.hidden = !sent;
                copy.textContent = "Sao chép nội dung";
            };

            const onSubmit = (e) => {
                e.preventDefault();
                const valid = form.checkValidity();
                error.hidden = valid;
                if (!valid) {
                    form.querySelector(":invalid").focus();
                    return;
                }
                const values = Object.fromEntries(new FormData(form));
                const text = compose(values, calc, HS.quote.lines());
                message.textContent = text;
                root.querySelector("[data-mailto]").href = mailto(values, text);
                showDone(true);
                done.focus({preventScroll: true});
                done.scrollIntoView({behavior: "smooth", block: "center"});
            };
            form.addEventListener("submit", onSubmit);

            const offs = [
                on(root, "click", "[data-again]", () => showDone(false)),
                on(root, "click", "[data-copy]", () => {
                    // Không có quyền ghi clipboard (ví dụ mở bằng file://) thì giữ nguyên nhãn nút.
                    const written = navigator.clipboard ? navigator.clipboard.writeText(message.textContent) : Promise.reject(new Error("no clipboard"));
                    written.then(
                        () => (copy.textContent = "Đã sao chép"),
                        () => (copy.textContent = "Không sao chép được, hãy bôi đen và chép tay"),
                    );
                }),
                // Danh sách báo giá đổi (sửa trong ngăn kéo) thì phần kèm theo đổi theo.
                HS.quote.subscribe(() => (root.querySelector("[data-quote-box]").innerHTML = quoteBox(HS.quote.lines()))),
            ];
            return () => {
                form.removeEventListener("submit", onSubmit);
                offs.forEach((off) => off());
            };
        },
    };
})();
