// Con người: Ban Giám hiệu và danh bạ thầy cô theo tổ, bộ môn (tìm theo tên, không cần gõ dấu).
(() => {
    const CN = (window.CN = window.CN || {});
    const {html, upload, matcher} = CN.util;
    const icon = CN.icon;

    const DEGREES = {TS: "Tiến sĩ", ThS: "Thạc sĩ", CN: "Cử nhân"};

    // Lọc danh bạ: giữ lại các tổ, bộ môn và người khớp với từ khóa hoặc tổ đang chọn.
    const filterStaff = (departments, {q, dept}) => {
        const hit = matcher(q);
        return departments
            .filter((d) => !dept || d.name === dept)
            .map((d) => ({
                ...d,
                subjects: d.subjects
                    .map((s) => ({...s, people: s.people.filter((p) => hit(`${p.n} ${p.d} ${p.r} ${s.name}`))}))
                    .filter((s) => s.people.length > 0),
            }))
            .filter((d) => d.subjects.length > 0);
    };
    const countPeople = (departments) => departments.reduce((n, d) => n + d.subjects.reduce((m, s) => m + s.people.length, 0), 0);

    const leader = (l, i) => html`
        <article class="leader${i === 0 ? " is-head" : ""}">
          <span class="photo" data-mark="${l.role}"><img src="${upload(l.photo)}" alt="${l.name}" loading="lazy" decoding="async"></span>
          <div class="body">
            <p class="role">${l.role}</p>
            <h2 class="h3">${l.name}</h2>
            <p class="lead">${l.lead}</p>
            <ul>${l.duties.map((d) => html`<li>${d}</li>`)}</ul>
          </div>
        </article>`;

    const person = (p) => html`
        <li>
          <i class="deg" data-deg="${p.d}" title="${DEGREES[p.d] || ""}">${p.d}</i>
          <span><b>${p.n}</b>${p.r && html`<small>${p.r}</small>`}</span>
        </li>`;

    const deptBlock = (d, showPhotos) => html`
        <section class="dept">
          <header>
            <h3 class="h3">${d.name}</h3>
            <span class="num">${countPeople([d])} người</span>
          </header>
          ${showPhotos && html`
          <div class="photos" data-count="${d.photos.length}">
            ${d.photos.map((p) => html`<span class="photo" data-mark="${d.name}"><img src="${upload(p)}" alt="Tập thể ${d.name}" loading="lazy" decoding="async"></span>`)}
          </div>`}
          <div class="subjects">
            ${d.subjects.map(
                (s) => html`
            <div class="subject">
              <h4>${s.name}<span class="num">${s.people.length}</span></h4>
              <ul>${s.people.map(person)}</ul>
            </div>`,
            )}
          </div>
        </section>`;

    const directory = (state) => {
        const found = filterStaff(CN.departments, state);
        const n = countPeople(found);
        return html`
        <p class="count" aria-live="polite">
          <b class="num">${n}</b> cán bộ, giáo viên${state.q && html` khớp với “${state.q}”`}${state.dept && html` · ${state.dept}`}
        </p>
        ${n === 0 ? html`<p class="empty">Không tìm thấy ai. Thử gõ họ tên ngắn hơn hoặc tên bộ môn, ví dụ “Toán”, “tiếng Nhật”.</p>` : found.map((d) => deptBlock(d, !state.q))}`;
    };

    const deptChips = (dept) => html`
        <button class="chip" type="button" data-dept="" aria-pressed="${String(!dept)}">Tất cả<b>${countPeople(CN.departments)}</b></button>
        ${CN.departments.map((d) => html`<button class="chip" type="button" data-dept="${d.name}" aria-pressed="${String(dept === d.name)}">${d.name}<b>${countPeople([d])}</b></button>`)}`;

    const render = (route) => {
        const state = {q: route.query.q || "", dept: ""};
        return html`
        <div class="people-c2y">
          ${CN.shell.pageHead({
              crumbs: [{label: "Giới thiệu", href: "#/gioi-thieu"}, {label: "Con người"}],
              title: "Con người",
              lead: CN.staffIntro.text[0],
          })}
          <section class="sec leaders">
            <div class="wrap">
              <div class="sec-head">
                <div>
                  <p class="eyebrow">Ban Giám hiệu</p>
                  <h2 class="h2">Ba người, ba mảng việc rõ ràng</h2>
                </div>
                <a class="more" href="#/gioi-thieu/cong-khai">Sơ đồ tổ chức${icon("arrow")}</a>
              </div>
              <div class="grid">${CN.leadership.map(leader)}</div>
            </div>
          </section>
          <section class="sec is-tint staff" data-section="doi-ngu">
            <div class="wrap">
              <div class="intro">
                <div>
                  <p class="eyebrow">Đội ngũ cán bộ, giáo viên</p>
                  <h2 class="h2">Danh bạ thầy cô</h2>
                  <p class="text">${CN.staffIntro.text[1]}</p>
                </div>
                <dl class="facts">${CN.staffIntro.facts.map((f) => html`<div><dd class="num">${f.n}</dd><dt>${f.t}</dt></div>`)}</dl>
              </div>
              <div class="tools">
                <label class="field">
                  ${icon("search")}
                  <span class="sr-only">Tìm thầy cô</span>
                  <input type="search" placeholder="Tìm theo họ tên hoặc bộ môn" value="${state.q}" autocomplete="off" data-q>
                </label>
                <div class="chips" data-depts>${deptChips(state.dept)}</div>
              </div>
              <div class="list" data-list>${directory(state)}</div>
            </div>
          </section>
        </div>`;
    };

    const mount = (root, route) => {
        const list = root.querySelector("[data-list]");
        const chips = root.querySelector("[data-depts]");
        const input = root.querySelector("[data-q]");
        const state = {q: route.query.q || "", dept: ""};
        const refresh = () => (list.innerHTML = html`${directory(state)}`);

        const onInput = () => {
            state.q = input.value.trim();
            refresh();
        };
        const onClick = (e) => {
            const chip = e.target.closest("[data-dept]");
            if (!chip) return;
            state.dept = chip.dataset.dept;
            chips.innerHTML = html`${deptChips(state.dept)}`;
            refresh();
        };
        input.addEventListener("input", onInput);
        chips.addEventListener("click", onClick);
        if (state.q) CN.scrollToSection(root, "doi-ngu", "instant");

        // Tới từ hộp tìm kiếm khi đang ở sẵn trang này: nhận từ khóa mới.
        root.setQuery = (q) => {
            state.q = q;
            input.value = q;
            refresh();
            CN.scrollToSection(root, "doi-ngu", "smooth");
        };
        return () => {
            input.removeEventListener("input", onInput);
            chips.removeEventListener("click", onClick);
            delete root.setQuery;
        };
    };

    CN.pages = CN.pages || {};
    CN.pages.people = {
        title: "Con người",
        render,
        mount,
        update: (root, route) => root.setQuery && root.setQuery(route.query.q || ""),
    };
})();
