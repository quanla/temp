// Book a demo (#/demo) and Contact us (#/contact): one page in two modes, sharing the lead form.
(() => {
    const RV = (window.RV = window.RV || {});
    const {html} = RV.util;
    const icon = RV.icon;
    const P = RV.parts;

    const MODES = [
        {id: "demo", name: "Book a demo", href: "#/demo"},
        {id: "contact", name: "Contact us", href: "#/contact"},
    ];
    const modeOf = (route) => (route.section === "contact" ? "contact" : "demo");

    const render = (route) => {
        const mode = modeOf(route);
        const copy = RV.lead[mode];
        return html`
        <div class="contact-u3m">
          <div class="wrap grid">
            <div class="pitch">
              <nav class="keys" aria-label="What would you like to do?">
                ${MODES.map((m) => html`<a class="key" href="${m.href}" aria-current="${String(m.id === mode)}">${m.name}</a>`)}
              </nav>
              <h1 class="h1">${copy.title}</h1>
              <p class="lead">${copy.lead}</p>
              ${copy.points.length > 0 && html`<ul class="points">${copy.points.map((p) => html`<li>${icon("check")}<span>${p}</span></li>`)}</ul>`}
              <dl class="direct">
                <div>
                  <dt class="label">Email</dt>
                  <dd><a href="mailto:${RV.site.email}">${RV.site.email}</a></dd>
                </div>
                <div>
                  <dt class="label">LinkedIn</dt>
                  <dd><a href="${RV.site.linkedin}" target="_blank" rel="noopener">Revive Media${icon("out")}</a></dd>
                </div>
              </dl>
            </div>
            <div class="panel">
              <p class="label"><i class="led is-ok"></i>${mode === "demo" ? "Demo request" : "Message"}</p>
              ${P.leadForm(mode)}
            </div>
          </div>
        </div>`;
    };

    RV.pages = RV.pages || {};
    RV.pages.contact = {
        title: (route) => RV.lead[modeOf(route)].title,
        render,
        mount: (root) => P.mountAll(root),
    };
})();
