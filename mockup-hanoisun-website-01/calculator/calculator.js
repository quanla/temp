// "Mái nhà bạn cần hệ bao nhiêu kWp?": kéo tiền điện hàng tháng, xem ngay quy mô hệ, số tấm pin và thiết bị gợi ý từ danh mục.
// Giữ trạng thái của riêng nó (tiền điện, mức gánh, lưu trữ, giá điện); kết quả luôn được tính lại từ trạng thái.
(() => {
    const HS = (window.HS = window.HS || {});
    const {html, num, money, on} = HS.util;
    const icon = HS.icon;
    const Z = HS.sizing;
    const C = HS.catalog;

    const BILL = {min: 500000, max: 30000000, start: 3000000};
    const TRACK = 1000; // số nấc của thanh kéo
    const ROOF_MAX = 72; // số ô tấm pin vẽ tối đa trên hình mái

    // Thanh kéo chia theo tỉ lệ, không chia đều: phần lớn hóa đơn nằm ở khoảng vài triệu nên cần nhiều chỗ hơn.
    const roundBill = (v) => {
        const unit = v < 5e6 ? 1e5 : v < 15e6 ? 2.5e5 : 5e5;
        return Math.round(v / unit) * unit;
    };
    const billAt = (pos) => roundBill(BILL.min * (BILL.max / BILL.min) ** (pos / TRACK));
    const posOf = (bill) => Math.round((Math.log(bill / BILL.min) / Math.log(BILL.max / BILL.min)) * TRACK);

    const render = () => html`
        <div class="calc-m3k" data-calc>
          <div class="inputs">
            <label class="bill">
              <span class="lbl">Tiền điện mỗi tháng</span>
              <output class="num" data-out="bill"></output>
              <input type="range" min="0" max="${TRACK}" step="1" value="${posOf(BILL.start)}" aria-label="Tiền điện mỗi tháng" data-bill>
              <span class="scale num"><i>500 nghìn</i><i>30 triệu</i></span>
            </label>

            <fieldset class="share">
              <legend>Muốn mái nhà gánh bao nhiêu phần hóa đơn?</legend>
              <div>${Z.SHARES.map((s) => html`<button class="chip" type="button" data-share="${s.id}" aria-pressed="false">${s.label}<small>${num(s.value * 100)}%</small></button>`)}</div>
            </fieldset>

            <button class="store" type="button" role="switch" aria-checked="false" data-store>
              <i></i>
              <span><b>Thêm pin lưu trữ</b><small>Dùng điện mặt trời vào buổi tối và có điện khi mất lưới.</small></span>
            </button>

            <details class="assume">
              <summary>Phép tính dựa trên giả định nào?${icon("down")}</summary>
              <ul>
                <li>
                  <label>Giá điện bình quân <input class="num" type="number" min="1000" max="10000" step="100" value="${Z.DEFAULT_PRICE}" data-price> đ/kWh</label>
                  <span>(giả định, bạn chỉnh theo hóa đơn nhà mình).</span>
                </li>
                <li>Sản lượng: 1 kWp cho khoảng ${num(Z.KWH_PER_KWP_YEAR)} kWh mỗi năm, theo số ước tính thiết kế của CTH cho <a href="${HS.postHref(HS.postById(Z.REFERENCE.post))}">công trình Hà Đô Charm</a> (${num(Z.REFERENCE.kwp, 2)} kWp ≈ ${num(Z.REFERENCE.kwhPerYear)} kWh/năm).</li>
                <li data-out="panel-note"></li>
                <li>CO₂: ${num(Z.CO2_KG_PER_KWH, 4)} kg cho mỗi kWh điện mặt trời, số của Bộ Tài nguyên và Môi trường dẫn trong bài <a href="${HS.postHref(HS.postById(Z.CO2_POST))}">Điện mặt trời áp mái Hoài Nhơn</a>.</li>
                <li>Pin lưu trữ tính cho khoảng 40% điện dùng trong ngày (phần buổi tối); biến tần chọn theo tỉ lệ DC/AC 1,15.</li>
              </ul>
            </details>
          </div>

          <div class="result">
            <p class="tagline">Hệ gợi ý cho bạn</p>
            <p class="kwp"><b class="num" data-out="kwp"></b><span>kWp</span></p>
            <p class="cover" data-out="cover"></p>

            <div class="roof" data-roof aria-hidden="true"></div>

            <dl class="facts">
              <div><dt>Tấm pin</dt><dd class="num" data-out="panels"></dd></div>
              <div><dt>Diện tích tấm pin</dt><dd class="num" data-out="area"></dd></div>
              <div><dt>Sản lượng ước tính</dt><dd class="num" data-out="yield"></dd></div>
              <div><dt>Giảm phát thải CO₂</dt><dd class="num" data-out="co2"></dd></div>
            </dl>

            <div class="gear">
              <p>Thiết bị gợi ý từ danh mục</p>
              <div data-gear></div>
            </div>

            <div class="acts">
              <button class="btn is-sun" type="button" data-to-quote data-open-quote>${icon("list")}Đưa vào danh sách báo giá</button>
              <a class="btn is-glass" href="#/lien-he" data-to-contact>Nhờ CTH khảo sát${icon("arrow")}</a>
            </div>
            <p class="fine">Ước tính sơ bộ để hình dung quy mô. Cấu hình chính xác cần khảo sát mái nhà và thói quen dùng điện; kỹ sư CTH sẽ chốt sau khi khảo sát.</p>
          </div>
        </div>`;

    const gearItem = (product, qty, role) => html`
        <a href="${HS.productHref(product)}">
          <span class="ic">${icon(HS.catOf(product.cat).icon)}</span>
          <span><small>${role}</small><b>${qty > 1 ? `${qty} × ` : ""}${C.splitName(product).title}</b></span>
        </a>`;

    const mount = (root) => {
        const calc = root.querySelector("[data-calc]");
        const panel = Z.panelOf(HS.productById(Z.PANEL_PRODUCT));
        const state = {bill: BILL.start, share: "phan-lon", store: false, price: Z.DEFAULT_PRICE};
        const out = Object.fromEntries([...calc.querySelectorAll("[data-out]")].map((el) => [el.dataset.out, el]));
        const billInput = calc.querySelector("[data-bill]");

        // Mọi con số hiển thị đều suy ra từ state tại đây.
        const derive = () => {
            const share = Z.SHARES.find((s) => s.id === state.share).value;
            const sized = Z.size({bill: state.bill, price: state.price, share, panel});
            return {
                sized,
                inverter: Z.pickInverter(HS.products, sized.kwp, state.store),
                storage: state.store ? Z.pickStorage(HS.products, sized.dailyKwh) : null,
            };
        };
        const quoteLines = ({sized, inverter, storage}) => [
            {id: panel.product.id, qty: sized.panels},
            ...(inverter ? [{id: inverter.id, qty: 1}] : []),
            ...(storage ? [{id: storage.product.id, qty: storage.count}] : []),
        ];

        const paint = () => {
            const d = derive();
            const {sized} = d;
            out.bill.textContent = money(state.bill);
            out.kwp.textContent = num(sized.kwp, 2);
            out.cover.textContent = `Gánh khoảng ${num(sized.covered * 100)}% hóa đơn, tương đương ${money(Math.round((state.bill * sized.covered) / 10000) * 10000)} mỗi tháng nếu dùng hết điện tạo ra.`;
            out.panels.textContent = `${num(sized.panels)} tấm ${panel.watts} W`;
            out.area.textContent = `≈ ${num(sized.area)} m²`;
            out.yield.textContent = `≈ ${num(Math.round(sized.yearlyKwh / 100) * 100)} kWh/năm`;
            out.co2.textContent = `≈ ${num(sized.co2Tons, 1)} tấn/năm`;
            out["panel-note"].innerHTML = html`Tấm pin: <a href="${HS.productHref(panel.product)}">${panel.product.brand} ${panel.watts} W</a> trong danh mục, kích thước ${panel.size}.`;

            const shown = Math.min(sized.panels, ROOF_MAX);
            calc.querySelector("[data-roof]").innerHTML = html`${Array.from({length: shown}, () => html`<i></i>`)}${sized.panels > shown && html`<b class="num">+${sized.panels - shown}</b>`}`;
            calc.querySelector("[data-gear]").innerHTML = html`
                ${gearItem(panel.product, sized.panels, "Tấm pin")}
                ${d.inverter && gearItem(d.inverter, 1, state.store ? "Biến tần hybrid" : "Biến tần hòa lưới")}
                ${d.storage && gearItem(d.storage.product, d.storage.count, "Pin lưu trữ")}`;

            calc.querySelectorAll("[data-share]").forEach((b) => b.setAttribute("aria-pressed", String(b.dataset.share === state.share)));
            calc.querySelector("[data-store]").setAttribute("aria-checked", String(state.store));
            billInput.style.setProperty("--at", `${(posOf(state.bill) / TRACK) * 100}%`);
            billInput.setAttribute("aria-valuetext", money(state.bill));
            // Trang liên hệ đọc lại cấu hình này từ đường dẫn.
            calc.querySelector("[data-to-contact]").href = HS.util.href("lien-he", {
                "hoa-don": state.bill,
                kwp: sized.kwp.toFixed(2),
                tam: sized.panels,
                "luu-tru": state.store ? 1 : "",
            });
        };

        billInput.addEventListener("input", () => {
            state.bill = billAt(Number(billInput.value));
            paint();
        });
        const offs = [
            on(calc, "click", "[data-share]", (e, btn) => {
                state.share = btn.dataset.share;
                paint();
            }),
            on(calc, "click", "[data-store]", () => {
                state.store = !state.store;
                paint();
            }),
            on(calc, "change", "[data-price]", (e, input) => {
                state.price = Math.min(10000, Math.max(1000, Number(input.value) || Z.DEFAULT_PRICE));
                input.value = state.price;
                paint();
            }),
            // Nút này đồng thời mở ngăn kéo báo giá (data-open-quote).
            on(calc, "click", "[data-to-quote]", () =>
                quoteLines(derive()).forEach(({id, qty}) => {
                    HS.quote.add(id);
                    HS.quote.setQty(id, qty);
                }),
            ),
        ];

        paint();
        return () => offs.forEach((off) => off());
    };

    HS.calculator = {render, mount};
})();
