// Trang "Con người": Ban Giám hiệu và danh bạ cán bộ, giáo viên theo tổ, tìm được theo tên hoặc bộ môn.
(() => {
    const CN = (window.CN = window.CN || {});
    const {html, upload, matcher} = CN.util;
    const icon = CN.icon;

    const count = (dept) => dept.subjects.reduce((n, s) => n + s.people.length, 0);
    const total = CN.departments.reduce((n, d) => n + count(d), 0);

    // Hai chữ cái: họ và tên gọi (tên gọi của người Việt đứng cuối).
    const initials = (name) => {
        const parts = name.trim().split(/\s+/);
        return (parts[0][0] + parts[parts.length - 1][0]).toUpperCase();
    };

    const leader = (l) => html`
        <article class="leader" data-reveal>
            <figure><img src="${upload(l.photo)}" alt="${l.name}" loading="lazy"></figure>
            <div class="text">
                <p class="role">${l.role}</p>
                <h2 class="t-md">${l.name}</h2>
                <p class="lead">${l.lead}</p>
                <ul>
                    ${l.duties.map((d) => html`<li>${d}</li>`)}
                </ul>
            </div>
        </article>
    `;

    const person = (p) => html`
        <li class="${p.r ? "is-lead" : ""}">
            <span class="av" aria-hidden="true">${initials(p.n)}</span>
            <span class="who"><b>${p.d}. ${p.n}</b>${p.r && html`<small>${p.r}</small>`}</span>
        </li>
    `;

    // Danh bạ sau khi lọc theo tổ và từ khóa (khớp tên, chức vụ hoặc bộ môn).
    const directory = ({dept, q}) => {
        const hit = q.trim() ? matcher(q) : () => true;
        const depts = CN.departments
            .filter((d) => !dept || d.name === dept)
            .map((d) => ({
                ...d,
                subjects: d.subjects.map((s) => ({...s, people: s.people.filter((p) => hit(`${p.n} ${p.r} ${s.name}`))})).filter((s) => s.people.length),
            }))
            .filter((d) => d.subjects.length);
        if (!depts.length) return html`<p class="none">Không tìm thấy ai khớp với “${q}”.</p>`;
        return html`
            ${depts.map(
                (d) => html`
                    <section class="dept">
                        <header>
                            <h3 class="t-md">${d.name}</h3>
                            <span>${count(d)} người</span>
                        </header>
                        ${!q.trim() &&
                        html`
                            <div class="photos">
                                ${d.photos.map((ph) => html`<figure><img src="${upload(ph)}" alt="Tập thể ${d.name}" loading="lazy"></figure>`)}
                            </div>
                        `}
                        ${d.subjects.map(
                            (s) => html`
                                <div class="subject">
                                    <h4>${s.name}<small>${s.people.length}</small></h4>
                                    <ul>
                                        ${s.people.map(person)}
                                    </ul>
                                </div>
                            `,
                        )}
                    </section>
                `,
            )}
        `;
    };

    const render = (route) => html`
        ${CN.pageHead({
            crumbs: [{label: "Về trường", href: "#/ve-truong"}, {label: "Con người"}],
            title: html`Những người <em>giữ lửa.</em>`,
            lead: CN.staffIntro.text[0],
            facts: CN.staffIntro.facts,
        })}
        <div class="people-page-w8s wrap">
            <section class="board">
                <p class="eyebrow"><b>01</b>Ban Giám hiệu</p>
                <div class="leaders">${CN.leadership.map(leader)}</div>
                <p class="more-text" data-reveal>${CN.staffIntro.text[1]}</p>
            </section>
            <section class="staff" data-section="danh-ba">
                <div class="sec-head">
                    <p class="eyebrow"><b>02</b>Cán bộ, giáo viên</p>
                    <h2 class="t-lg">Danh bạ ${total} thầy cô và cán bộ.</h2>
                </div>
                <div class="tools">
                    <div class="depts" role="group" aria-label="Lọc theo tổ">
                        <button class="chip is-on" type="button" data-dept="" aria-pressed="true">Tất cả<small>${total}</small></button>
                        ${CN.departments.map((d) => html`<button class="chip" type="button" data-dept="${d.name}" aria-pressed="false">${d.name}<small>${count(d)}</small></button>`)}
                    </div>
                    <label class="find">${icon("search")}<input type="search" placeholder="Tìm theo tên hoặc bộ môn" value="${route.query.q || ""}" aria-label="Tìm thầy cô"></label>
                </div>
                <div class="list" data-list>${directory({dept: "", q: route.query.q || ""})}</div>
            </section>
        </div>
    `;

    // Trạng thái bộ lọc của trang đang mở (null khi trang chưa được dựng).
    let view = null;

    const mount = (root, route) => {
        const page = root.querySelector(".people-page-w8s");
        const list = page.querySelector("[data-list]");
        const input = page.querySelector(".find > input");
        const chips = [...page.querySelectorAll("[data-dept]")];
        const state = {dept: "", q: route.query.q || ""};

        const draw = () => {
            chips.forEach((c) => {
                const on = c.dataset.dept === state.dept;
                c.classList.toggle("is-on", on);
                c.setAttribute("aria-pressed", String(on));
            });
            list.innerHTML = directory(state);
        };
        const search = (q) => {
            state.q = q;
            state.dept = "";
            input.value = q;
            draw();
            CN.scrollToSection(root, "danh-ba");
        };

        input.addEventListener("input", () => {
            state.q = input.value;
            draw();
        });
        page.addEventListener("click", (e) => {
            const chip = e.target.closest("[data-dept]");
            if (!chip) return;
            state.dept = chip.dataset.dept;
            draw();
        });

        view = {search};
        if (state.q) CN.scrollToSection(root, "danh-ba", "instant");
        return () => {
            view = null;
        };
    };

    // Tới từ ô tìm nhanh với ?q=...: lọc danh bạ theo tên đó.
    const update = (root, route) => {
        if (route.query.q) view.search(route.query.q);
        else window.scrollTo({top: 0, behavior: "smooth"});
    };

    (CN.pages = CN.pages || {}).people = {title: "Con người", render, mount, update};
})();
