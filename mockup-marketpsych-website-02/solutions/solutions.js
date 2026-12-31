// The six workflows the home page leads with, and a door into the full index for the other thirteen.
(() => {
    const MP = (window.MP = window.MP || {});
    const {html, ext} = MP.util;
    const icon = MP.icon;

    const render = () => {
        const C = MP.catalog;
        const total = MP.indexSheet.count(C, "solution");
        const groups = C.groups.filter((g) => g.kind === "solution").map((g) => g.label);
        return html`
          <section class="sol-h5c on-paper" id="solutions" data-section="solutions">
            <div class="wrap">
              ${MP.ui.secHead({
                  n: "03",
                  label: "Solutions",
                  title: html`Solutions for financial <em>workflows.</em>`,
                  aside: "Start from the job you need done.",
              })}
              <ol class="tiles" data-reveal>
                ${C.featuredSolutions.map(
                    (s, i) => html`
                    <li>
                      <a class="tile" ${ext(s.href)}>
                        <span class="top"><b>${String(i + 1).padStart(2, "0")}</b><span class="label">${s.tag}</span></span>
                        <h3>${s.title}</h3>
                        <p>${s.text}</p>
                        <span class="go">Learn more${icon("arrow")}</span>
                      </a>
                    </li>`,
                )}
              </ol>
              <div class="more">
                <p><b>${total} solutions in all</b>, grouped the way desks are: ${groups.join(", ").toLowerCase()}.</p>
                <button class="btn" type="button" data-open-index="solution">Browse all ${total}${icon("arrow")}</button>
              </div>
            </div>
          </section>`;
    };

    MP.sections = MP.sections || {};
    MP.sections.solutions = {render};
})();
