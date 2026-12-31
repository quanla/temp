// Our Story: why Revive exists, the numbers, the history, the team wall and the brag gallery.
(() => {
    const RV = (window.RV = window.RV || {});
    const {html, initials} = RV.util;
    const icon = RV.icon;
    const P = RV.parts;
    const S = RV.shell;

    const TOP_WORDS = 12;

    // ---------- team rules ----------
    const countBy = (list, keyOf) =>
        list.reduce((acc, item) => {
            const key = keyOf(item);
            acc[key] = (acc[key] || 0) + 1;
            return acc;
        }, {});

    const wordCounts = countBy(
        RV.team.people.flatMap((p) => p.words),
        (w) => w,
    );
    const deptCounts = countBy(RV.team.people, (p) => p.dept);
    const topWords = Object.keys(wordCounts)
        .sort((a, b) => wordCounts[b] - wordCounts[a])
        .slice(0, TOP_WORDS);

    const peopleFor = ({dept, word}) => RV.team.people.filter((p) => (!dept || p.dept === dept) && (!word || p.words.includes(word)));

    // ---------- views ----------
    const person = (p, filter) => html`
        <li class="person">
          <span class="photo">
            <b aria-hidden="true">${initials(p.name)}</b>
            ${p.photo && html`<img src="${RV.team.photoBase}${p.photo}" alt="" loading="lazy" width="200" height="200">`}
          </span>
          <span class="who">
            <b>${p.name}</b>
            <span>${p.role}</span>
          </span>
          <span class="words">
            ${p.words.map((w) => html`<button type="button" data-word="${w}" aria-pressed="${String(filter.word === w)}">${w}</button>`)}
          </span>
          ${p.linkedin && html`<a class="in" href="${p.linkedin}" target="_blank" rel="noopener" aria-label="${p.name} on LinkedIn">${icon("linkedin")}</a>`}
        </li>`;

    const wall = (filter) => {
        const people = peopleFor(filter);
        const words = topWords.includes(filter.word) || !filter.word ? topWords : [...topWords, filter.word];
        return html`
        <div class="controls">
          <div class="group">
            <p class="label">Department</p>
            <div class="keys">
              <button type="button" class="key" data-dept="" aria-pressed="${String(!filter.dept)}">Everyone<i class="num">${RV.team.people.length}</i></button>
              ${RV.team.departments.map(
                  (d) => html`<button type="button" class="key" data-dept="${d}" aria-pressed="${String(filter.dept === d)}">${d}<i class="num">${deptCounts[d]}</i></button>`,
              )}
            </div>
          </div>
          <div class="group">
            <p class="label">In three words · pick one</p>
            <div class="words">
              ${words.map(
                  (w) => html`<button type="button" class="chip" data-word="${w}" aria-pressed="${String(filter.word === w)}">${w}<i class="num">${wordCounts[w]}</i></button>`,
              )}
            </div>
          </div>
        </div>
        <p class="tally label" aria-live="polite">
          ${people.length} ${people.length === 1 ? "person" : "people"}${filter.dept && ` · ${filter.dept}`}${filter.word && ` · ${filter.word}`}
        </p>
        ${people.length > 0
            ? html`<ul class="people">${people.map((p) => person(p, filter))}</ul>`
            : html`<p class="none">Nobody in ${filter.dept} picked “${filter.word}”.</p>`}`;
    };

    const timeline = (h) => html`
        <ol class="years">
          ${h.years.map(
              (y) => html`
              <li>
                <b class="num">${y.year}</b>
                <ul>
                  ${y.events.map((e) => html`<li><span class="label">${e.date}</span><span>${e.text}</span></li>`)}
                </ul>
              </li>`,
          )}
        </ol>`;

    const brag = (b) => {
        const inner = html`<b>${b.mark}</b><span>${b.name}</span>`;
        return b.href
            ? html`<li><a class="badge" href="${b.href}" target="_blank" rel="noopener">${inner}${icon("out")}</a></li>`
            : html`<li><span class="badge">${inner}</span></li>`;
    };

    const render = () => {
        const s = RV.story;
        return html`
        <div class="story-e9c">
          ${S.pageHead({
              crumbs: [{label: "Our Story"}],
              eyebrow: "Our Story",
              title: s.title,
              lead: s.lead,
          })}

          <section class="sec is-tight origin">
            <div class="wrap grid">
              <article class="why">
                <p class="eyebrow">${s.why.title}</p>
                <h2 class="h2">${s.why.kicker}</h2>
                <p class="lead">${s.why.text}</p>
              </article>
              <article class="mission">
                <p class="label">${s.mission.title}</p>
                <p>${s.mission.text}</p>
              </article>
            </div>
          </section>

          <section class="sec is-tight is-plate numbers">
            <div class="wrap">
              <h2 class="h3">${s.numbers.title}</h2>
              <div class="cards">${s.numbers.items.map((it) => P.readout(it, "is-bare"))}</div>
            </div>
          </section>

          <section class="sec history">
            <div class="wrap">
              <div class="sec-head">
                <p class="eyebrow">2019 → 2023</p>
                <h2 class="h2">${s.history.title}</h2>
              </div>
              ${timeline(s.history)}
            </div>
          </section>

          <section class="sec is-plate team">
            <div class="wrap">
              <div class="sec-head">
                <p class="eyebrow">${RV.team.people.length} people</p>
                <h2 class="h2">${s.team.title}</h2>
                <p class="lead">${s.team.lead}</p>
              </div>
              <div data-wall>${wall({dept: "", word: ""})}</div>
            </div>
          </section>

          <section class="sec is-tight brags">
            <div class="wrap">
              <h2 class="h3">${s.brags.title}</h2>
              <ul>${s.brags.items.map(brag)}</ul>
            </div>
          </section>

          ${S.closing()}
        </div>`;
    };

    // The team wall owns its filter: a department and one of the "three words". Pressing the active one clears it.
    const mount = (root) => {
        const slot = root.querySelector("[data-wall]");
        let filter = {dept: "", word: ""};

        const onClick = (e) => {
            const deptKey = e.target.closest("[data-dept]");
            const wordKey = e.target.closest("[data-word]");
            if (!deptKey && !wordKey) return;
            const pressed = (deptKey || wordKey).dataset;
            filter = deptKey ? {...filter, dept: pressed.dept} : {...filter, word: filter.word === pressed.word ? "" : pressed.word};
            slot.innerHTML = wall(filter);
            const selector = deptKey ? `.keys > [data-dept="${CSS.escape(pressed.dept)}"]` : `.controls [data-word="${CSS.escape(pressed.word)}"]`;
            const again = slot.querySelector(selector);
            if (again) again.focus({preventScroll: true});
        };
        slot.addEventListener("click", onClick);
        return () => slot.removeEventListener("click", onClick);
    };

    RV.pages = RV.pages || {};
    RV.pages.story = {title: "Our Story", render, mount};
})();
