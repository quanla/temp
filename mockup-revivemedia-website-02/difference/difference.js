// The Revive Difference: transparency, the numbers, culture, the Amazon partnership, the vision, and why choose different.
(() => {
    const RV = (window.RV = window.RV || {});
    const {html, pad2} = RV.util;
    const icon = RV.icon;
    const P = RV.parts;
    const S = RV.shell;

    // The meter has 20 segments up to 100% and two more in the red for anything above it.
    const METER_SEGMENTS = 22;
    const METER_FULL = 20;
    const litSegments = (value) => Math.min(METER_SEGMENTS, Math.round((parseFloat(value.replace(/[^\d.]/g, "")) / 100) * METER_FULL));

    // One key in a row of identical ones: the page's argument in a glyph.
    const ODD_ONE_OUT = {count: 9, odd: 5};
    const oddOneOut = () => html`
        <div class="odd" aria-hidden="true">
          ${Array.from({length: ODD_ONE_OUT.count}, (_, i) => html`<i class="${i === ODD_ONE_OUT.odd && "is-odd"}"></i>`)}
        </div>`;

    const numbered = (items) =>
        items.map(
            (it, i) => html`
            <article class="card">
              <span class="label num">${pad2(i + 1)}</span>
              <h3 class="h3">${it.name}</h3>
              <p>${it.text}</p>
            </article>`,
        );

    const meter = (it) => {
        const lit = litSegments(it.value);
        return html`
        <li>
          <b class="num">${it.value}</b>
          <span class="scale" aria-hidden="true">
            ${Array.from({length: METER_SEGMENTS}, (_, i) => html`<i class="${i < lit && "is-lit"} ${i >= METER_FULL && "is-over"}"></i>`)}
          </span>
          <span>${it.label}</span>
        </li>`;
    };

    const render = () => {
        const d = RV.difference;
        return html`
        <div class="difference-d1z">
          ${S.pageHead({
              crumbs: [{label: "The Revive Difference"}],
              eyebrow: "The Revive Difference",
              title: d.title,
              extra: oddOneOut(),
          })}

          <section class="sec is-tight">
            <div class="wrap split">
              <div class="side">
                <p class="eyebrow">How we work</p>
                <h2 class="h2">${d.transparency.title}</h2>
                <p class="lead">${d.transparency.lead}</p>
              </div>
              <div class="main cards">${numbered(d.transparency.items)}</div>
            </div>
          </section>

          <section class="sec is-lcd numbers">
            <div class="wrap">
              <h2 class="h2">${d.numbers.title}</h2>
              <ul>${d.numbers.items.map(meter)}</ul>
            </div>
          </section>

          <section class="sec culture">
            <div class="wrap">
              <p class="eyebrow">Our people</p>
              <h2 class="h2">${d.culture.title}</h2>
              <p class="statement">${d.culture.text}</p>
              <a class="btn" href="#/story">${d.culture.cta}${icon("arrow")}</a>
            </div>
          </section>

          <section class="sec is-tight is-plate">
            <div class="wrap split">
              <div class="side">
                <span class="chip ch-sponsored">${d.partnership.badge}</span>
                <h2 class="h2">${d.partnership.title}</h2>
                <p class="lead">${d.partnership.lead}</p>
              </div>
              <div class="main cards">${numbered(d.partnership.items)}</div>
            </div>
          </section>

          <section class="sec vision">
            <div class="wrap grid">
              <div class="big">
                <p class="eyebrow">Where we are going</p>
                <h2 class="h2">${d.vision.title}</h2>
                <p class="statement">${d.vision.text}</p>
              </div>
              <article class="how">
                <p class="label">${d.vision.howTitle}</p>
                <p>${d.vision.how}</p>
              </article>
            </div>
          </section>

          <section class="sec is-plate choosing">
            <div class="wrap">
              <div class="sec-head">
                <p class="eyebrow">Why choose different</p>
                <h2 class="h2">${d.choosing.title}</h2>
              </div>
              ${P.tabs({
                  id: "choosing",
                  label: d.choosing.title,
                  items: d.choosing.items.map((it, i) => ({key: pad2(i + 1), name: it.q, body: html`<p class="lead">${it.a}</p>`})),
              })}
              <a class="btn is-primary" href="#/contact">${d.choosing.cta}</a>
            </div>
          </section>

          ${S.closing()}
        </div>`;
    };

    RV.pages = RV.pages || {};
    RV.pages.difference = {title: "The Revive Difference", render, mount: (root) => P.mountAll(root)};
})();
