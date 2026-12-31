// The product suite as one readable table: the five lead products in full, the other four as short links.
(() => {
    const MP = (window.MP = window.MP || {});
    const {html, ext} = MP.util;
    const icon = MP.icon;

    const render = () => {
        const C = MP.catalog;
        const total = MP.indexSheet.count(C, "product");
        const featured = new Set(C.featuredProducts.map((p) => p.href));
        const others = C.items.filter((item) => C.groups.find((g) => g.id === item.group).kind === "product" && !featured.has(item.href));
        return html`
          <section class="prod-v9n on-ink" id="products" data-section="products">
            <div class="wrap">
              ${MP.ui.secHead({
                  n: "04",
                  label: "Product suite",
                  title: html`Financial data <em>products.</em>`,
                  aside: `Five lead products, ${total} in the suite.`,
              })}
              <ol class="rows" data-reveal>
                ${C.featuredProducts.map(
                    (p, i) => html`
                    <li>
                      <a class="row" ${ext(p.href)}>
                        <b class="n">${String(i + 1).padStart(2, "0")}</b>
                        <span class="name"><small class="label">${p.family}</small><strong>${p.name}</strong></span>
                        <span class="text">${p.text}</span>
                        <span class="go">${p.cta}${icon("arrow")}</span>
                      </a>
                    </li>`,
                )}
              </ol>
              <div class="also" data-reveal>
                <p class="label">Also in the suite</p>
                <ul>
                  ${others.map((item) => html`<li><a ${ext(item.href)}><b>${item.name}</b><span>${item.text}</span></a></li>`)}
                </ul>
                <button class="btn" type="button" data-open-index="product">Browse all ${total}${icon("arrow")}</button>
              </div>
            </div>
          </section>`;
    };

    MP.sections = MP.sections || {};
    MP.sections.products = {render};
})();
