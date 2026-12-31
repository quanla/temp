// What the "Explore" button on the live site leads to: the Data App and its five public market summaries.
(() => {
    const MP = (window.MP = window.MP || {});
    const {html, ext} = MP.util;
    const icon = MP.icon;

    const render = () => {
        const M = MP.content.markets;
        return html`
          <section class="mkts-l5a on-ink" data-section="markets">
            <div class="wrap" data-reveal>
              <div class="intro">
                <p class="label">Data App</p>
                <h3>${M.title}</h3>
                <p>${M.text}</p>
                <a class="btn is-gold" ${ext(MP.site.app)}>${M.cta}${icon("out")}</a>
              </div>
              <ul class="tiles">
                ${M.items.map(
                    (item) => html`
                    <li>
                      <a ${ext(MP.site.app)}>
                        <b>${item.n}</b>
                        <span>${item.name}</span>
                        <small>${item.note}</small>
                        ${icon("out")}
                      </a>
                    </li>`,
                )}
              </ul>
            </div>
          </section>`;
    };

    MP.sections = MP.sections || {};
    MP.sections.markets = {render};
})();
