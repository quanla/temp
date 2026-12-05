// Partners and clients: who MarketPsych works with, and what two of them reported.
(() => {
    const MP = (window.MP = window.MP || {});
    const {html, ext} = MP.util;
    const icon = MP.icon;

    const listed = (items) => items.map((item, i) => html`${i ? " and " : ""}<b>${item}</b>`);

    const render = () => {
        const {partners, clients, voices} = MP.content.proof;
        return html`
          <section class="proof-m3w on-paper-2" id="proof" data-section="proof">
            <div class="wrap">
              ${MP.ui.secHead({
                  n: "02",
                  label: "Partners and clients",
                  title: html`Trusted by leading financial <em>institutions.</em>`,
              })}
              <div class="grid" data-reveal>
                <div class="partners">
                  <p class="label">Strategic partnerships</p>
                  <p class="lead">${partners.lead}</p>
                  <p class="label note">${partners.note}</p>
                  <ul class="brands">
                    ${partners.brands.map((brand) => html`<li>${brand}</li>`)}
                  </ul>
                  <a class="video" ${ext(partners.video.href)}>${icon("play")}${partners.video.label}</a>
                </div>
                <div class="clients">
                  <p class="label">Clients</p>
                  <p class="count"><b>${clients.countries}</b><span>countries</span></p>
                  <ul class="kinds">
                    ${clients.kinds.map((kind) => html`<li>${kind}</li>`)}
                  </ul>
                  <p class="also">Also powering ${listed(clients.also)}.</p>
                </div>
              </div>
              <div class="voices" data-reveal>
                ${voices.map(
                    (voice) => html`
                    <figure class="voice">
                      <p class="label">${voice.kind}</p>
                      <p class="text">${voice.text}</p>
                      <figcaption><b>${voice.who}</b><span>${voice.role}</span></figcaption>
                    </figure>`,
                )}
              </div>
              <p class="fine">Remarks are condensed for this mockup. Use the published wording at build time.</p>
            </div>
          </section>`;
    };

    MP.sections = MP.sections || {};
    MP.sections.proof = {render};
})();
