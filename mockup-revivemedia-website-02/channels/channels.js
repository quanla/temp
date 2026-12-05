// Channels: the index (#/channels), one page per channel (#/channels/stv) and the Financial Services vertical.
// A channel page is a list of typed sections from data/channels.js; SECTION maps each type to its view.
(() => {
    const RV = (window.RV = window.RV || {});
    const {html, pad2} = RV.util;
    const icon = RV.icon;
    const P = RV.parts;
    const S = RV.shell;

    const RELATED_LIMIT = 6;

    const casesOn = (channelId) => RV.desk.casesRunningAll([channelId]);

    // ---------- section views ----------
    const body = (it) => html`
        ${it.text && html`<p>${it.text}</p>`}
        ${it.points && html`<ul>${it.points.map((pt) => html`<li>${pt}</li>`)}</ul>`}
        ${it.chips && html`<span class="chip-row">${it.chips.map((c) => html`<span class="chip">${c}</span>`)}</span>`}`;

    const side = (s) => html`
        <div class="side">
          <h2 class="h2">${s.title}</h2>
          ${s.lead && html`<p class="lead">${s.lead}</p>`}
        </div>`;

    const block = (s, main, mod = "") => html`
        <section class="sec is-tight is-ruled block ${mod}">
          <div class="wrap split">
            ${side(s)}
            <div class="main">${main}</div>
          </div>
        </section>`;

    const SECTION = {
        prose: (s) =>
            block(
                s,
                html`
                ${s.kicker && html`<p class="h3">${s.kicker}</p>`}
                ${s.paras.map((p) => html`<p>${p}</p>`)}`,
                "is-prose",
            ),
        features: (s) =>
            block(s, html`<div class="cards">${s.items.map((it) => html`<article class="card"><h3 class="h3">${it.name}</h3>${body(it)}</article>`)}</div>`),
        split: (s) => html`
            <section class="sec is-tight is-ruled versus">
              <div class="wrap pair">
                ${s.items.map(
                    (it, i) => html`
                    <article class="${i > 0 && "is-answer"}">
                      <p class="label"><i class="led ${i > 0 && "is-ok"}"></i>${it.label}</p>
                      <h2 class="h3">${it.title}</h2>
                      <p>${it.text}</p>
                    </article>`,
                )}
              </div>
            </section>`,
        tabs: (s, i) =>
            block(
                s,
                P.tabs({
                    id: `sec-${i}`,
                    label: s.title,
                    items: s.items.map((it) => ({name: it.name, body: it.paras.map((p) => html`<p>${p}</p>`)})),
                }),
                "has-tabs",
            ),
        steps: (s) =>
            block(
                s,
                html`
                <ol class="steps">
                  ${s.items.map(
                      (it, i) => html`
                      <li>
                        <span class="label num">Step ${pad2(i + 1)}</span>
                        <h3 class="h3">${it.name}</h3>
                        <p>${it.text}</p>
                      </li>`,
                  )}
                </ol>`,
            ),
        faq: (s) =>
            block(
                s,
                html`
                <div class="faq">
                  ${s.items.map(
                      (it, i) => html`
                      <details ${i === 0 && "open"}>
                        <summary><span>${it.q}</span>${icon("plus")}</summary>
                        ${it.a.map((p) => html`<p>${p}</p>`)}
                      </details>`,
                  )}
                </div>`,
            ),
        specs: (s) =>
            block(
                s,
                html`
                ${s.kicker && html`<p class="h3">${s.kicker}</p>`}
                <div class="specs">
                  ${s.groups.map(
                      (g) => html`
                      <div class="sheet">
                        <p class="label">${g.name}</p>
                        <dl>${g.rows.map(([k, v]) => html`<div><dt>${k}</dt><dd>${v}</dd></div>`)}</dl>
                        ${g.note && html`<p class="note">${g.note}</p>`}
                      </div>`,
                  )}
                </div>`,
            ),
        chips: (s) =>
            block(
                s,
                html`
                <span class="chip-row is-big">${s.items.map((c) => html`<span class="chip">${c}</span>`)}</span>
                ${s.note && html`<p class="note">${s.note}</p>`}`,
            ),
        bars: (s) =>
            block(
                s,
                html`
                <ul class="bars">
                  ${s.items.map((it) => html`<li><span>${it.label}</span><i><b style="--v: ${it.value}%"></b></i><span class="num">${it.value}%</span></li>`)}
                </ul>`,
            ),
        list: (s) => block(s, html`<ul class="rows">${s.items.map((it) => html`<li>${it}</li>`)}</ul>`),
        stats: (s) => block(s, html`<div class="cards is-stats">${s.items.map((it) => P.readout(it))}</div>`),
    };

    const sections = (list) => list.map((s, i) => SECTION[s.type](s, i));

    const related = (title, cases, allHref) =>
        cases.length &&
        html`
        <section class="sec is-plate action">
          <div class="wrap">
            <div class="sec-head">
              <p class="eyebrow">Case studies</p>
              <h2 class="h2">${title}</h2>
            </div>
            <div class="cards">${cases.slice(0, RELATED_LIMIT).map(P.caseCard)}</div>
            ${allHref && cases.length > RELATED_LIMIT && html`<a class="tlink" href="${allHref}">See all ${cases.length}${icon("arrow")}</a>`}
          </div>
        </section>`;

    // ---------- channel page ----------
    const channelPage = (ch) => {
        const total = RV.channels.length;
        const prev = RV.channels[(ch.num - 2 + total) % total];
        const next = RV.channels[ch.num % total];
        const cases = casesOn(ch.id);
        return html`
        <div class="channel-g8t ch-${ch.id}">
          ${S.pageHead({
              crumbs: [{label: "Channels", href: "#/channels"}, {label: ch.name}],
              kicker: ch.kicker,
              title: ch.title,
              lead: ch.intro,
              extra: html`
                <p class="ident label">${P.cap(ch.id)}Channel ${P.count(ch.num, total)} · ${ch.long}</p>
                <div class="btn-row">
                  <a class="btn is-primary" href="#/demo">Book a Meeting</a>
                  ${cases.length > 0 && html`<a class="btn" href="#/work?mix=${ch.id}">Case studies on ${ch.name}</a>`}
                </div>`,
          })}
          ${ch.stats.length > 0 &&
          html`
          <section class="meters">
            <div class="wrap cards">${ch.stats.map((s, i) => P.readout(s, i === 0 && "is-lcd"))}</div>
          </section>`}
          ${sections(ch.sections)}
          ${related("See us in action", cases, `#/work?mix=${ch.id}`)}
          <section class="sec is-tight getstarted">
            <div class="wrap band">
              <div>
                <h2 class="h2">Get started with ${ch.long}</h2>
                <p class="lead">Book a meeting and see how it fits your mix.</p>
              </div>
              <a class="btn is-light" href="#/demo">Book a Meeting${icon("arrow")}</a>
            </div>
          </section>
          <nav class="wrap pager" aria-label="More channels">
            <a class="ch-${prev.id}" href="#/channels/${prev.id}"><span class="label">Channel ${pad2(prev.num)}</span><b>${P.cap(prev.id)}${prev.name}</b></a>
            <a class="ch-${next.id}" href="#/channels/${next.id}"><span class="label">Channel ${pad2(next.num)}</span><b>${next.name}${P.cap(next.id)}</b></a>
          </nav>
          ${S.closing()}
        </div>`;
    };

    // ---------- vertical page ----------
    const verticalPage = (v) => html`
        <div class="channel-g8t is-vertical">
          ${S.pageHead({
              crumbs: [{label: "Channels", href: "#/channels"}, {label: v.name}],
              eyebrow: v.eyebrow,
              kicker: v.kicker,
              title: v.title,
              lead: v.intro,
              extra: html`<div class="btn-row"><a class="btn is-primary" href="#/contact">Let's Connect</a></div>`,
          })}
          ${sections(v.sections)}
          <section class="sec is-tight getstarted">
            <div class="wrap band">
              <div>
                <h2 class="h2">${v.offer.title}</h2>
                <p class="lead">${v.offer.text}</p>
              </div>
              <a class="btn is-light" href="#/contact">${v.offer.cta}${icon("arrow")}</a>
            </div>
          </section>
          ${related("Revive In Action", v.cases.map((slug) => RV.caseBySlug[slug]))}
          ${S.closing()}
        </div>`;

    // ---------- index ----------
    const tile = (ch) => {
        const count = casesOn(ch.id).length;
        return html`
        <li>
          <a class="tile ch-${ch.id}" href="#/channels/${ch.id}">
            <span class="top"><span class="label num">${P.count(ch.num, RV.channels.length)}</span>${P.cap(ch.id)}</span>
            <h2>${ch.name}</h2>
            <p>${ch.blurb}</p>
            ${ch.stats[0] && html`<span class="stat"><b class="num">${ch.stats[0].value}</b><span>${ch.stats[0].label}</span></span>`}
            <span class="foot label"><span>${count > 0 ? `${count} case ${count === 1 ? "study" : "studies"}` : "Channel guide"}</span>${icon("arrow")}</span>
          </a>
        </li>`;
    };

    const indexPage = () => html`
        <div class="channels-n5d">
          ${S.pageHead({
              crumbs: [{label: "Channels"}],
              eyebrow: "Our Services · Expertise",
              title: "Eight channels, one desk",
              lead: "One platform to Plan, Launch, and Optimize Ads across every channel. Pick a channel to see how it works, what it reaches, and the results it has returned.",
          })}
          <section class="sec is-tight">
            <div class="wrap">
              <ul class="grid">${RV.channels.map(tile)}</ul>
            </div>
          </section>
          <section class="sec is-tight is-plate verticals">
            <div class="wrap split">
              <div class="side">
                <p class="eyebrow">Vertical Expertise</p>
                <h2 class="h2">By industry</h2>
              </div>
              <ul class="main rows">
                ${RV.site.verticals.map((v) => html`<li><a href="${v.href}"><b>${v.name}</b>${icon("arrow")}</a></li>`)}
              </ul>
            </div>
          </section>
          ${S.closing()}
        </div>`;

    const find = (route) => RV.channelById[route.sub] || RV.verticals[route.sub];

    const render = (route) => {
        if (RV.channelById[route.sub]) return channelPage(RV.channelById[route.sub]);
        if (RV.verticals[route.sub]) return verticalPage(RV.verticals[route.sub]);
        return indexPage();
    };

    RV.pages = RV.pages || {};
    RV.pages.channels = {
        title: (route) => {
            const item = find(route);
            return item ? item.long || item.name : "Channels";
        },
        render,
        mount: (root) => P.mountAll(root),
    };
})();
