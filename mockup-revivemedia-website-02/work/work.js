// Case studies: the filterable index (#/work?cat=amc&mix=stv,display) and one page per case (#/work/:slug).
// The URL holds the filter state, so every filter key is a plain link and a filtered view can be shared.
(() => {
    const RV = (window.RV = window.RV || {});
    const {html, pad2, live} = RV.util;
    const icon = RV.icon;
    const P = RV.parts;
    const S = RV.shell;

    const RELATED_COUNT = 3;
    const channelIds = RV.channels.map((c) => c.id);
    const tagById = Object.fromEntries(RV.caseTags.map((t) => [t.id, t]));

    // ---------- filter rules ----------
    const readFilters = (query) => ({
        cat: tagById[query.cat] ? query.cat : "",
        mix: channelIds.filter((id) => (query.mix || "").split(",").includes(id)),
    });
    const matches = (c, {cat, mix}) => (!cat || c.tags.includes(cat)) && mix.every((id) => c.channels.includes(id));
    const casesFor = (filters) => RV.cases.filter((c) => matches(c, filters));
    const hrefFor = ({cat, mix}) => {
        const parts = [cat && `cat=${cat}`, mix.length > 0 && `mix=${mix.join(",")}`].filter(Boolean);
        return `#/work${parts.length ? `?${parts.join("&")}` : ""}`;
    };
    const toggled = (mix, id) => channelIds.filter((x) => (x === id) !== mix.includes(x));

    const relatedTo = (c) =>
        RV.cases
            .filter((other) => other !== c)
            .map((other) => ({other, shared: other.channels.filter((id) => c.channels.includes(id)).length}))
            .sort((a, b) => b.shared - a.shared)
            .slice(0, RELATED_COUNT)
            .map((x) => x.other);

    // ---------- index ----------
    const catKey = (filters, tag) => {
        const next = {...filters, cat: tag ? tag.id : ""};
        return html`
        <a class="key" href="${hrefFor(next)}" data-fkey="cat:${next.cat}" aria-current="${String(filters.cat === next.cat)}">
          ${tag ? tag.name : "All"}<i class="num">${casesFor(next).length}</i>
        </a>`;
    };

    const mixKey = (filters, ch) => {
        const on = filters.mix.includes(ch.id);
        const next = {...filters, mix: toggled(filters.mix, ch.id)};
        const count = casesFor(next).length;
        const inner = html`${P.cap(ch.id)}<b>${ch.name}</b>`;
        if (!on && count === 0) return html`<li><span class="strip ch-${ch.id} is-dead">${inner}<i class="num">0</i></span></li>`;
        return html`
        <li>
          <a class="strip ch-${ch.id}" href="${hrefFor(next)}" data-fkey="mix:${ch.id}" aria-current="${String(on)}">
            ${inner}${on ? icon("close") : html`<i class="num">${count}</i>`}
          </a>
        </li>`;
    };

    const describe = ({cat, mix}) =>
        [cat && `filed under ${tagById[cat].name}`, mix.length > 0 && `running ${mix.map((id) => RV.channelById[id].name).join(" + ")}`]
            .filter(Boolean)
            .join(", ");

    const board = (filters) => {
        const cases = casesFor(filters);
        const filtered = Boolean(filters.cat || filters.mix.length);
        return html`
        <aside class="filters" aria-label="Filter case studies">
          <div class="group">
            <p class="label">Category</p>
            <div class="keys">
              ${catKey(filters, null)}
              ${RV.caseTags.map((t) => catKey(filters, t))}
            </div>
          </div>
          <div class="group">
            <p class="label"><span>Channel mix</span><span>match all</span></p>
            <ul class="strips">${RV.channels.map((ch) => mixKey(filters, ch))}</ul>
          </div>
        </aside>
        <div class="results">
          <div class="bar" aria-live="polite">
            <p class="count"><b class="num">${pad2(cases.length)}</b> case ${cases.length === 1 ? "study" : "studies"}${filtered && html`<span> ${describe(filters)}</span>`}</p>
            ${filtered && html`<a class="tlink" href="#/work" data-fkey="clear">Clear filters</a>`}
          </div>
          ${cases.length > 0
              ? html`<div class="grid">${cases.map(P.caseCard)}</div>`
              : html`
              <div class="empty">
                <p class="h3">No case study matches that combination.</p>
                <p>Take a channel out of the mix, or pick another category.</p>
              </div>`}
        </div>`;
    };

    const indexPage = (route) => html`
        <div class="work-j2x">
          ${S.pageHead({
              crumbs: [{label: "Case Studies"}],
              eyebrow: "Revive in action",
              title: "Case Studies",
              lead: `${RV.cases.length} campaigns, results first. Filter by category, or build a channel mix to see who ran it.`,
          })}
          <section class="board">
            <div class="wrap" data-board>${board(readFilters(route.query))}</div>
          </section>
          ${S.closing()}
        </div>`;

    // A filter click re-renders only the board; focus returns to the key that was pressed.
    const updateIndex = (root, route) => {
        const slot = root.querySelector("[data-board]");
        if (!slot) return;
        const focused = document.activeElement && document.activeElement.dataset.fkey;
        slot.innerHTML = board(readFilters(route.query));
        const again = focused && [...slot.querySelectorAll("[data-fkey]")].find((el) => el.dataset.fkey === focused);
        if (again) again.focus({preventScroll: true});
    };

    // ---------- one case ----------
    const paras = (list) => list.map((p) => html`<p>${p}</p>`);

    const partsOf = (c) =>
        [
            c.about && ["About", html`<p>${c.about}</p>`],
            (c.challenge.length > 0 || c.pains) && [
                "Challenge",
                html`
                ${paras(c.challenge)}
                ${c.pains && html`<ul class="pains">${c.pains.map((p) => html`<li><i class="led"></i><span>${p}</span></li>`)}</ul>`}`,
            ],
            (c.approach.length > 0 || c.approachPoints) && [
                "Approach",
                html`
                ${paras(c.approach)}
                ${c.approachPoints && html`<ul class="moves">${c.approachPoints.map((p) => html`<li>${icon("check")}<span>${p}</span></li>`)}</ul>`}`,
            ],
            c.summary && ["Summary", html`<p>${c.summary}</p>`],
            c.takeaways && [
                c.takeaways.title,
                html`
                <p>${c.takeaways.lead}</p>
                <ul class="moves">${c.takeaways.items.map((p) => html`<li>${icon("check")}<span>${p}</span></li>`)}</ul>`,
            ],
        ].filter(Boolean);

    const sheet = (c) => html`
        <aside class="sheet">
          <p class="label">Spec sheet</p>
          <dl>
            ${(c.meta || [["Client", c.client], ["Industry", c.industry]]).map(([k, v]) => html`<div><dt>${k}</dt><dd>${v}</dd></div>`)}
          </dl>
          ${c.channels.length > 0 &&
          html`
          <p class="label">Channel mix</p>
          <span class="chip-row">${c.channels.map(P.channelChip)}</span>`}
          <a class="btn is-primary" href="#/demo">Book a demo</a>
          <a class="tlink" href="${live(`/case-study/${c.live}`)}" target="_blank" rel="noopener">Full case study on revivemedia.com${icon("out")}</a>
        </aside>`;

    const casePage = (c) => html`
        <div class="case-v6p">
          ${S.pageHead({
              crumbs: [{label: "Case Studies", href: "#/work"}, {label: c.client}],
              eyebrow: `Case study · ${c.industry}`,
              title: c.title,
              extra: html`
                <div class="sig">
                  ${P.mixbar(c.channels)}
                  <span class="chip-row">${P.caseChips(c)}</span>
                </div>`,
          })}
          ${c.stats.length > 0 &&
          html`
          <section class="results" aria-label="Results">
            <div class="wrap">${c.stats.map((s, i) => P.readout(s, i === 0 && "is-lcd"))}</div>
          </section>`}
          <section class="sec is-tight story">
            <div class="wrap">
              <div class="parts">
                ${partsOf(c).map(
                    ([title, body], i) => html`
                    <section class="part">
                      <p class="label num">${pad2(i + 1)}</p>
                      <h2 class="h3">${title}</h2>
                      <div class="body">${body}</div>
                    </section>`,
                )}
              </div>
              ${sheet(c)}
            </div>
          </section>
          ${c.quote &&
          html`
          <section class="sec is-tight is-lcd said">
            <figure class="wrap">
              <blockquote>${c.quote.text}</blockquote>
              <figcaption class="label">${c.quote.by}</figcaption>
            </figure>
          </section>`}
          <section class="sec is-plate more">
            <div class="wrap">
              <div class="sec-head">
                <p class="eyebrow">Keep reading</p>
                <h2 class="h2">More Revive in action</h2>
              </div>
              <div class="cards">${relatedTo(c).map(P.caseCard)}</div>
              <a class="tlink" href="#/work">All case studies${icon("arrow")}</a>
            </div>
          </section>
          ${S.closing()}
        </div>`;

    RV.pages = RV.pages || {};
    RV.pages.work = {
        title: (route) => (RV.caseBySlug[route.sub] ? RV.caseBySlug[route.sub].title : "Case Studies"),
        render: (route) => (RV.caseBySlug[route.sub] ? casePage(RV.caseBySlug[route.sub]) : indexPage(route)),
        update: updateIndex,
    };
})();
