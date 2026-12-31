// Trang "Những mốc lịch sử": dải người đứng đầu qua các thời kỳ và dòng thời gian lọc được theo loại mốc.
(() => {
    const CN = (window.CN = window.CN || {});
    const {html} = CN.util;

    const KINDS = [
        {id: "org", name: "Tổ chức"},
        {id: "lead", name: "Lãnh đạo"},
        {id: "prog", name: "Đào tạo"},
        {id: "place", name: "Nơi học"},
        {id: "award", name: "Khen thưởng"},
        {id: "event", name: "Sự kiện"},
    ];
    const kindName = (id) => KINDS.find((k) => k.id === id).name;

    const allEvents = CN.history.flatMap((y) => y.e);
    const lastYear = CN.history[CN.history.length - 1].y;
    const decades = [...new Set(CN.history.map((y) => Math.floor(y.y / 10) * 10))];

    const principals = () => {
        const end = new Date().getFullYear();
        return html`
            <section class="leads" data-reveal>
                <h2 class="t-md">Người đứng đầu qua các thời kỳ</h2>
                <ol>
                    ${CN.principals.map(
                        (p) => html`
                            <li style="flex-grow: ${(p.to || end) - p.from}">
                                <span class="years">${p.from}–${p.to || "nay"}</span>
                                <b>${p.name}</b>
                                <span class="role">${p.role}</span>
                            </li>
                        `,
                    )}
                </ol>
            </section>
        `;
    };

    const controls = () => html`
        <div class="controls">
            <div class="kinds" role="group" aria-label="Lọc theo loại mốc">
                <button class="chip is-on" type="button" data-kind="" aria-pressed="true">Tất cả<small>${allEvents.length}</small></button>
                ${KINDS.map(
                    (k) => html`<button class="chip" type="button" data-kind="${k.id}" aria-pressed="false">${k.name}<small>${allEvents.filter((e) => e.k === k.id).length}</small></button>`,
                )}
            </div>
            <div class="jump" aria-label="Tới thập niên">
                ${decades.map((d) => html`<button type="button" data-decade="${d}">${d}s</button>`)}
            </div>
        </div>
    `;

    const timeline = () => html`
        <ol class="years">
            ${CN.history.map(
                (y) => html`
                    <li class="year" data-year="${y.y}">
                        <h2>${y.y}</h2>
                        <ul>
                            ${y.e.map(
                                (e) => html`
                                    <li class="is-${e.k}" data-kind="${e.k}">
                                        <span class="when">${e.w || "Trong năm"}</span>
                                        <span class="kind">${kindName(e.k)}</span>
                                        <p>${e.t}</p>
                                    </li>
                                `,
                            )}
                        </ul>
                    </li>
                `,
            )}
        </ol>
        <p class="none" hidden>Không có mốc nào thuộc loại này.</p>
    `;

    const render = () => html`
        ${CN.pageHead({
            crumbs: [{label: "Về trường", href: "#/ve-truong"}, {label: "Những mốc lịch sử"}],
            title: html`Từ lớp học sơ tán <em>đến hôm nay.</em>`,
            lead: `Những mốc lịch sử của Trường THPT Chuyên Ngoại ngữ, từ ngày các lớp phổ thông chuyên ngoại ngữ được thành lập năm 1969 đến năm ${lastYear}.`,
            facts: [
                {n: "1969", t: "năm thành lập, theo Quyết định số 488/KH"},
                {n: String(allEvents.length), t: "mốc được ghi lại"},
                {n: String(CN.principals.length), t: "đời Trưởng ban và Hiệu trưởng"},
            ],
        })}
        <div class="history-page-n2v wrap">${principals()}${controls()}${timeline()}</div>
    `;

    const mount = (root) => {
        const page = root.querySelector(".history-page-n2v");
        const chips = [...page.querySelectorAll("[data-kind].chip")];
        const years = [...page.querySelectorAll(".year")];
        const none = page.querySelector(".none");

        const setKind = (kind) => {
            chips.forEach((c) => {
                const on = c.dataset.kind === kind;
                c.classList.toggle("is-on", on);
                c.setAttribute("aria-pressed", String(on));
            });
            let shown = 0;
            years.forEach((y) => {
                let inYear = 0;
                y.querySelectorAll("li[data-kind]").forEach((e) => {
                    const show = !kind || e.dataset.kind === kind;
                    e.hidden = !show;
                    if (show) inYear += 1;
                });
                y.hidden = inYear === 0;
                shown += inYear;
            });
            none.hidden = shown > 0;
        };

        const onClick = (e) => {
            const chip = e.target.closest(".chip[data-kind]");
            if (chip) return setKind(chip.dataset.kind);
            const jump = e.target.closest("[data-decade]");
            if (!jump) return;
            const from = Number(jump.dataset.decade);
            // Năm đầu tiên còn hiện của thập niên đó (hoặc của thập niên kế tiếp nếu bộ lọc đã ẩn hết).
            const target = years.find((y) => !y.hidden && Number(y.dataset.year) >= from);
            if (target) target.scrollIntoView({behavior: "smooth", block: "start"});
        };
        page.addEventListener("click", onClick);
    };

    (CN.pages = CN.pages || {}).history = {title: "Những mốc lịch sử", render, mount};
})();
