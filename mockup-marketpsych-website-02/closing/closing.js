// The closing call to action (a page section) and the site footer.
(() => {
    const MP = (window.MP = window.MP || {});
    const {html, ext} = MP.util;
    const icon = MP.icon;

    const render = () => html`
      <section class="cta-g4s on-gold" data-section="closing">
        <div class="wrap">
          <h2 data-reveal>Make your next investment decision <em>more informed.</em></h2>
          <p class="actions">
            <button class="btn is-ink" type="button" data-open-contact="demo">Request demo${icon("arrow")}</button>
            <button class="btn" type="button" data-open-contact="info">Contact us</button>
          </p>
        </div>
      </section>`;

    const column = (title, links) => html`
      <nav aria-label="${title}">
        <h3 class="label">${title}</h3>
        <ul>
          ${links.map((link) => html`<li><a ${ext(link.href)}>${link.label}</a></li>`)}
        </ul>
      </nav>`;

    const renderFooter = () => {
        const S = MP.site;
        return html`
          <footer class="foot-u1e on-ink">
            <div class="tape-rule" aria-hidden="true"></div>
            <div class="wrap">
              <div class="cols">
                <div class="about">
                  <a class="brand" href="#top" aria-label="MarketPsych, back to top">${MP.mark()}<span>${S.name}</span></a>
                  <p>${S.tagline}</p>
                </div>
                ${column("Products", S.footer.products)}
                ${column("Solutions", S.footer.solutions)}
                ${column("Company", S.footer.company)}
              </div>
              <div class="base">
                <p>© ${S.name} 2026</p>
                <ul>
                  ${S.footer.legal.map((link) => html`<li><a ${ext(link.href)}>${link.label}</a></li>`)}
                </ul>
              </div>
              <p class="mock">Redesign mockup 02. Content from marketpsych.com, condensed. Charts, feed examples and the mood tape are illustrative.</p>
            </div>
          </footer>`;
    };

    MP.sections = MP.sections || {};
    MP.sections.closing = {render};
    MP.footer = {render: renderFooter};
})();
